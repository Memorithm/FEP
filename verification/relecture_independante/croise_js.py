"""Comparaison exhaustive : noyau Python indépendant contre noyau JS du laboratoire (#51)."""
import base64, json, subprocess, sys, array, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from fep_noyau import Profil, assemblage, echo, effacement

HERE = pathlib.Path(__file__).parent
PROFILS = [(2, 1, 3, 2), (2, 1, 4, 4), (2, 2, 4, 2), (2, 2, 5, 2), (2, 2, 4, 3)]
total = 0
for prof in PROFILS:
    P = Profil(*prof)
    d = json.loads(subprocess.run(["node", str(HERE / "dump_js.cjs"), *map(str, prof)], check=True, capture_output=True, text=True).stdout)
    st = [(tuple(int(c) for c in m), r, t, s, tuple(h)) for m, r, t, s, h in d["states"]]
    idx = {x: i for i, x in enumerate(st)}
    N = len(st)
    for op, f in (("assemble", assemblage), ("echo", echo), ("erase", effacement)):
        T = array.array("i"); T.frombytes(base64.b64decode(d[op]))
        for j, b in enumerate(st):
            for i, a in enumerate(st):
                y = f(a, b, P)
                assert idx[y] == T[j * N + i], (prof, op, a, b, y, st[T[j * N + i]])
        total += N * N
    print("PASS", prof, N, flush=True)
print("CROISEMENT_JS_PASS", total)
