"""Prototype : couche de mémoire FEP différentiable vs baselines (JAX, CPU).

Tâches
  mqar8 / mqar32 : rappel associatif multi-requêtes (8 ou 32 paires clé-valeur)
  fold8          : suivi d'état x_t = f_K(x_{t-1}, b_t), K = 8 (loi de phase FEP)
                   entraînement T=64, test T=64 et T=256 (généralisation en longueur)
Modèles (2 couches, d=64)
  attn      : attention softmax causale + RoPE
  ssm_real  : attention linéaire à oubli réel gamma_t in (0,1) (famille Mamba/GLA)
  ssm_phase : idem avec rotation de phase e^{i theta_t} dépendant de l'entrée
  gru       : RNN non linéaire (référence de suivi d'état)
  fep       : mémoire à L slots, admission par seuil, renforcement, éviction douce,
              filtrage par cohérence de phase (⊕ FEP rendu différentiable)
"""
import sys, time, json, functools
import numpy as np
import jax, jax.numpy as jnp
import optax

D = 64
L_SLOTS = 16

# ------------------------------------------------------------------ données
def f_K(a, b, K):
    d = (b - a) % K
    u = np.where((2 * d > 0) & (2 * d < K), 1, np.where(2 * d > K, -1, 0))
    return (a + u) % K

def gen_fold(rng, B, T, K=8):
    b = rng.integers(0, K, size=(B, T))
    x = np.zeros((B, T), dtype=np.int64); s = np.zeros(B, dtype=np.int64)
    for t in range(T):
        s = f_K(s, b[:, t], K); x[:, t] = s
    return b, x, np.ones((B, T), dtype=np.float32)

def gen_mqar(rng, B, N, nk=64):
    T = 3 * N
    inp = np.zeros((B, T), dtype=np.int64); tgt = np.zeros((B, T), dtype=np.int64)
    msk = np.zeros((B, T), dtype=np.float32)
    for i in range(B):
        ks = rng.choice(nk, N, replace=False); vs = rng.integers(0, nk, N) + nk
        inp[i, 0:2 * N:2] = ks; inp[i, 1:2 * N:2] = vs
        order = rng.permutation(N)
        inp[i, 2 * N:] = ks[order]; tgt[i, 2 * N:] = vs[order]; msk[i, 2 * N:] = 1
    return inp, tgt, msk

# ------------------------------------------------------------------ modules
def dense(key, i, o, scale=None):
    s = scale if scale is not None else 1 / np.sqrt(i)
    return jax.random.normal(key, (i, o)) * s

def ln(x):
    m = x.mean(-1, keepdims=True); v = ((x - m) ** 2).mean(-1, keepdims=True)
    return (x - m) / jnp.sqrt(v + 1e-5)

# --- attention softmax + RoPE
def rope(x):
    T, d = x.shape; h = d // 2
    freq = 1.0 / (10000 ** (jnp.arange(h) / h)); ang = jnp.arange(T)[:, None] * freq[None]
    c, s = jnp.cos(ang), jnp.sin(ang); x1, x2 = x[:, :h], x[:, h:]
    return jnp.concatenate([x1 * c - x2 * s, x1 * s + x2 * c], -1)

def init_attn(key):
    k = jax.random.split(key, 4)
    return dict(q=dense(k[0], D, D), k=dense(k[1], D, D), v=dense(k[2], D, D), o=dense(k[3], D, D))

def attn(p, x):  # x: (T, D), 4 têtes
    T = x.shape[0]; H = 4; dh = D // H
    q, k, v = x @ p['q'], x @ p['k'], x @ p['v']
    outs = []
    for h in range(H):
        sl = slice(h * dh, (h + 1) * dh)
        qh, kh = rope(q[:, sl]), rope(k[:, sl])
        a = qh @ kh.T / np.sqrt(dh)
        a = jnp.where(jnp.tril(jnp.ones((T, T))) > 0, a, -1e9)
        outs.append(jax.nn.softmax(a, -1) @ v[:, sl])
    return jnp.concatenate(outs, -1) @ p['o']

# --- attention linéaire à oubli (réel / phase)
DK = 32
def init_ssm(key):
    k = jax.random.split(key, 6)
    return dict(q=dense(k[0], D, DK), k=dense(k[1], D, DK), v=dense(k[2], D, D), g=dense(k[3], D, DK),
                th=dense(k[4], D, DK), o=dense(k[5], 2 * D, D), gb=jnp.full((DK,), 2.0))

def ssm(p, x, phase):
    q, k, v = x @ p['q'], jax.nn.silu(x @ p['k']), x @ p['v']
    q = q / (jnp.linalg.norm(q, axis=-1, keepdims=True) + 1e-6)
    k = k / (jnp.linalg.norm(k, axis=-1, keepdims=True) + 1e-6)
    g = jax.nn.sigmoid(x @ p['g'] + p['gb'])                    # (T, DK) oubli réel
    th = (jnp.pi * jnp.tanh(x @ p['th'])) if phase else jnp.zeros_like(g)
    a = g * jnp.exp(1j * th)                                      # rotation de phase
    def step(S, inp):
        at, kt, vt, qt = inp
        S = at[:, None] * S + kt[:, None].astype(jnp.complex64) * vt[None, :]
        o = (qt.astype(jnp.complex64) @ S)
        return S, o
    S0 = jnp.zeros((DK, D), jnp.complex64)
    _, o = jax.lax.scan(step, S0, (a, k, v, q))
    return jnp.concatenate([o.real, o.imag], -1) @ p['o']

# --- GRU
def init_gru(key):
    k = jax.random.split(key, 2)
    return dict(w=dense(k[0], D, 3 * D), u=dense(k[1], D, 3 * D), b=jnp.zeros(3 * D))

def gru(p, x):
    def step(h, xt):
        a = xt @ p['w'] + p['b']; r_ = h @ p['u']
        z = jax.nn.sigmoid(a[:D] + r_[:D]); r = jax.nn.sigmoid(a[D:2*D] + r_[D:2*D])
        n = jnp.tanh(a[2*D:] + r * r_[2*D:])
        h = (1 - z) * n + z * h
        return h, h
    _, hs = jax.lax.scan(step, jnp.zeros(D), x)
    return hs

# --- mémoire FEP différentiable (⊕ relaxé)
def init_fep(key):
    k = jax.random.split(key, 8)
    return dict(k=dense(k[0], D, DK), v=dense(k[1], D, D), q=dense(k[2], D, DK),
                th=dense(k[3], D, 1), thq=dense(k[4], D, 1), e=dense(k[5], D, 1),
                o=dense(k[6], D, D), K0=jax.random.normal(k[7], (L_SLOTS, DK)) * 0.1,
                beta=jnp.array(8.0), tau=jnp.array(0.5), lam=jnp.array(4.0),
                alpha=jnp.array(1.0), eta=jnp.array(0.0), tauA=jnp.array(0.0))

def fep(p, x):
    k = x @ p['k']; k = k / (jnp.linalg.norm(k, axis=-1, keepdims=True) + 1e-6)
    q = x @ p['q']; q = q / (jnp.linalg.norm(q, axis=-1, keepdims=True) + 1e-6)
    v = x @ p['v']
    th = jnp.pi * jnp.tanh(x @ p['th'])[:, 0]; thq = jnp.pi * jnp.tanh(x @ p['thq'])[:, 0]
    e = jax.nn.sigmoid(x @ p['e'])[:, 0]
    lam = jax.nn.sigmoid(p['lam']); eta = jax.nn.sigmoid(p['eta'])
    def step(st, inp):
        Ks, Vs, Ts, Hs = st
        kt, vt, tht, et, qt, thqt = inp
        sim = Ks @ kt                                        # similarité de motif
        coh = jnp.cos(Ts - tht)                              # cohérence de phase (z FEP)
        m = jax.nn.softmax(p['beta'] * sim) * jax.nn.sigmoid(p['beta'] * (sim - p['tau']))
        m = m * (1 + coh) / 2                                # confirmation filtrée par la phase
        conf = m.sum()
        # renforcement des slots confirmés + mise à jour delta de la valeur + phase f_K douce
        Hs = Hs + et * m
        Vs = Vs + m[:, None] * (vt[None] - Vs)
        Ts = Ts + eta * m * jnp.sin(tht - Ts)
        # admission d'un candidat (seuil) et éviction douce du slot le plus faible
        adm = et * jax.nn.sigmoid(8 * (et - jax.nn.sigmoid(p['tauA']))) * (1 - jnp.clip(conf, 0, 1))
        w = jax.nn.softmax(-Hs * 8) * adm
        Ks = (1 - w)[:, None] * Ks + w[:, None] * kt[None]
        Vs = (1 - w)[:, None] * Vs + w[:, None] * vt[None]
        Ts = (1 - w) * Ts + w * tht
        Hs = (1 - w) * Hs + w * et
        Hs = lam * Hs                                         # fatigue / oubli explicite
        # lecture : contenu + intensité + cohérence de phase
        s = p['beta'] * (Ks @ qt) + jnp.log(Hs + 1e-4) + p['alpha'] * jnp.cos(Ts - thqt)
        o = jax.nn.softmax(s) @ Vs
        return (Ks, Vs, Ts, Hs), o
    st0 = (p['K0'], jnp.zeros((L_SLOTS, D)), jnp.zeros(L_SLOTS), jnp.zeros(L_SLOTS))
    _, o = jax.lax.scan(step, st0, (k, v, th, e, q, thq))
    return o @ p['o']

MIXERS = dict(attn=(init_attn, attn), ssm_real=(init_ssm, functools.partial(ssm, phase=False)),
              ssm_phase=(init_ssm, functools.partial(ssm, phase=True)),
              gru=(init_gru, gru), fep=(init_fep, fep))

def init_model(key, name, vocab, nout):
    ini, _ = MIXERS[name]; ks = jax.random.split(key, 8)
    return dict(emb=jax.random.normal(ks[0], (vocab, D)) * 0.5,
                l1=ini(ks[1]), l2=ini(ks[2]),
                m1a=dense(ks[3], D, 2 * D), m1b=dense(ks[4], 2 * D, D),
                m2a=dense(ks[5], D, 2 * D), m2b=dense(ks[6], 2 * D, D),
                out=dense(ks[7], D, nout))

def forward(p, name, toks):
    _, mix = MIXERS[name]
    x = p['emb'][toks]
    x = x + mix(p['l1'], ln(x)); x = x + jax.nn.gelu(ln(x) @ p['m1a']) @ p['m1b']
    x = x + mix(p['l2'], ln(x)); x = x + jax.nn.gelu(ln(x) @ p['m2a']) @ p['m2b']
    return ln(x) @ p['out']

def run(name, task, steps, seed=0, B=32, lr=2e-3):
    rng = np.random.default_rng(seed)
    if task.startswith('mqar'):
        N = int(task[4:]); vocab, nout = 128, 128
        gen = lambda r, T=None: gen_mqar(r, B, N)
        tests = {'test': lambda r: gen_mqar(r, 256, N)}
    else:
        vocab, nout = 8, 8
        gen = lambda r: gen_fold(r, B, 64)
        tests = {'T64': lambda r: gen_fold(r, 256, 64), 'T256': lambda r: gen_fold(r, 128, 256)}
    params = init_model(jax.random.PRNGKey(seed), name, vocab, nout)
    sched = optax.warmup_cosine_decay_schedule(0, lr, 200, steps)
    opt = optax.chain(optax.clip_by_global_norm(1.0), optax.adamw(sched, weight_decay=0.01))
    ost = opt.init(params)
    def loss_fn(p, inp, tgt, msk):
        lo = jax.vmap(lambda t: forward(p, name, t))(inp)
        ll = optax.softmax_cross_entropy_with_integer_labels(lo, tgt)
        return (ll * msk).sum() / msk.sum()
    @jax.jit
    def upd(p, s, inp, tgt, msk):
        l, g = jax.value_and_grad(loss_fn)(p, inp, tgt, msk)
        u, s = opt.update(g, s, p); return optax.apply_updates(p, u), s, l
    @jax.jit
    def acc(p, inp, tgt, msk):
        lo = jax.vmap(lambda t: forward(p, name, t))(inp)
        return ((lo.argmax(-1) == tgt) * msk).sum() / msk.sum()
    t0 = time.time()
    for it in range(steps):
        params, ost, l = upd(params, ost, *map(jnp.asarray, gen(rng)))
    res = {k: float(acc(params, *map(jnp.asarray, g(np.random.default_rng(999))))) for k, g in tests.items()}
    res.update(model=name, task=task, seed=seed, loss=float(l), sec=round(time.time() - t0))
    print(json.dumps(res), flush=True)
    return res

if __name__ == '__main__':
    name, task, steps = sys.argv[1], sys.argv[2], int(sys.argv[3])
    seed = int(sys.argv[4]) if len(sys.argv) > 4 else 0
    run(name, task, steps, seed)
