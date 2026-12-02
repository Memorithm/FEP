# FEP — Hiérarchie des observables de Bernoulli et signatures pondérées

Référentiel ZEKRITI TAREK. Extension expérimentale à pas unitaire, prolongeant PR64, PR74–76. D : démonstration ; V : vérification finie. Le noyau normatif est inchangé.

## 1. Moments et extraction à tout degré (D)

Conserver le paramètre attractif α=q/p réduit, 2≤q<p/2. Pour m≥3 et j unité modulo m, 1≤j<m/2, la calibration C_m=floor(2mα) observe exactement la coupure mq<jp par C_m<2j. Le poids q est accessible par C_p=2q. Introduire les moments corrigés

    A_l(p;m,j)=Σ_(q≥1,mq<jp,pgcd(q,p)=1) q^l, l≥0.

Le bord q=1 ajoute 1_(jp>m) à chaque moment, sans lui attribuer le délai du couple minimal. Les coupures j>m/2 sont des prolongements arithmétiques. Les modules K=±p/(Np+q), N entier≥1, sont sous l'unité et conservent les mêmes profils (PR64).

Pour n≥2, poser r=n−1, ν_r(d)=d^r μ(d), b=floor((jp−1)/m), r_m(v) le résidu dans {1,...,m}, et B_n le polynôme de Bernoulli usuel (B_1(x)=x−1/2). Définir les fonctions P_(n,m)(v)=m^n B_n(v/m) et K_(n,m)(v)=P_(n,m)(r_m(v)). Pour n≥2, B_n(0)=B_n(1), de sorte que le représentant zéro donne la même valeur à l'origine.

L'identité B_n(x+1)−B_n(x)=n x^(n−1), sommée b fois, donne exactement

    P_(n,m)(jp)−K_(n,m)(jp)
      = n m Σ_(q=1)^b (jp−mq)^r.

Convoluer par ν_r dans la variable p. Un couple non primitif de pgcd d se dilate par d à partir d'un couple primitif ; le terme (jp−mq)^r est homogène de degré r. La somme non primitive est donc id^r * la somme primitive, et ν_r*id^r=δ_1. On obtient l'observable

    Q_(n,j)(p)=(ν_r*P_(n,m)(j·))(p)
      −nm Σ_(l=0)^r binom(r,l)(jp)^(r−l)(−m)^l A_l(p;m,j)
      =(ν_r*K_(n,m)(j·))(p).

Le premier terme est un étalonnage polynomial explicite. En écrivant B_n(x)=Σ_(k=0)^n binom(n,k) B_(n−k) x^k, il est égal à

    Σ_(k=0)^n binom(n,k) B_(n−k) m^(n−k) j^k p^k Σ_(d|p) μ(d)d^(r−k).

Le terme k=n utilise p^(n−1)φ(p). Les autres termes ne demandent que des sommes de diviseurs pondérées ; μ est reconstructible par les comptages de PR74, ou φ à L=2 puis inversion. Aucun caractère à restituer n'est fourni à l'étalonnage. On ne prétend pas disposer d'un oracle indépendant de l'arithmétique.

La symétrie B_n(1−x)=(−1)^n B_n(x) donne Q_(n,m−j)=(−1)^n Q_(n,j), y compris aux résidus nuls (pour n impair≥3, B_n(0)=0). Seules les coupures attractives sont nécessaires. Le degré 1 exige une convention d'extrémité et les corrections δ de PR75 : il n'est pas assimilé à cette symétrie sans correction.

Au degré 2, Q_(2,j) est exactement l'observable Q_j de PR76 augmentée de (m²/6)ν_1*1, terme indépendant de j. La projection sur un caractère non principal élimine ce terme. Il ne faut donc pas identifier les deux noyaux sans cette correction.

## 2. Décomposition par caractère (D)

Pour χ modulo m, U_m le groupe des unités, poser

    c_(n,m,χ)=φ(m)^(-1) Σ_(j∈U_m) conj(χ(j)) K_(n,m)(j),
    V_(n,χ)=φ(m)^(-1) Σ_(j∈U_m) conj(χ(j)) Q_(n,j).

Pour chaque diviseur k de m auquel χ descend, noter χ_k son caractère induit sur U_k, prolongé par zéro ailleurs (χ_1=1 partout). Alors

    V_(n,χ)=Σ_(k|m, χ descend à k) (m/k)^n c_(n,k,χ_k) δ_(m/k)*(ν_r*χ_k).

Preuve : sur le secteur g=pgcd(v,m), k=m/g, v'=v/g, le noyau K_(n,m)(jv)=g^n K_(n,k)(jv'). Les fibres du morphisme surjectif U_m→U_k ont toutes même cardinal. L'orthogonalité sur son noyau annule la projection si χ n'y est pas trivial. Sinon, le changement de variable jv' dans U_k fournit le coefficient c_(n,k,χ_k) multiplié par χ_k(v'). Convoluer par ν_r. Ce raisonnement inclut k=1 avec K_(n,1)=B_n(0) et n'impose aucune cyclicité.

Pour χ primitif modulo m≥3, seul k=m subsiste. La symétrie impose l'annulation si χ(−1)≠(−1)^n, même pour les caractères imprimitifs.

Dans le cas compatible, c_(n,m,χ) est non nul. La série de Fourier absolument convergente
    B_n(x)=−n!/(2πi)^n Σ_(t≠0) exp(2πitx)/t^n
et la somme de Gauss d'un caractère primitif donnent

    c_(n,m,χ)=−2 n! m^n G(1,conj χ)L(n,χ)/[(2πi)^n φ(m)].

La convention G(t,ψ)=Σ ψ(j)exp(2πitj/m) donne G(t,conj χ)=χ(t)G(1,conj χ) pour tout t, y compris les non-unités. La compatibilité de parité explique le facteur 2. Le module de G(1,conj χ) vaut sqrt(m), et L(n,χ) ne s'annule pas par le produit eulérien absolument convergent pour n≥2. Ces faits sont classiques, vérifiés dans NIST DLMF §24.4, §24.8, §27.10 et §25.15.

## 3. Hiérarchie, Euler et redondance (D)

Pour tout r≥1, le degré n=r+1 donne, sur les caractères primitifs compatibles, la signature normalisée

    S_(r,χ)=V_(r+1,χ)/c_(r+1,m,χ)=ν_r*χ.

Elle est multiplicative, avec S_(r,χ)(1)=1 et

    S_(r,χ)(ℓ^e)=χ(ℓ)^(e−1)(χ(ℓ)−ℓ^r), ℓ premier, e≥1.

Convention 0^0=1. Comme ℓ^r>1, les facteurs unitaires ne peuvent s'annuler. Ainsi S_(r,χ)(p)=0 exactement lorsqu'un premier ℓ|m vérifie ℓ²|p. Contrairement à r=0, aucun zéro ne provient d'une valeur χ(ℓ)=1 pour ℓ unité.

Par convergence absolue, pour Re(s)>r+1,

    Σ_(p≥1) S_(r,χ)(p)p^(−s)=L(s,χ)/ζ(s−r).

Ce résultat concerne la région de convergence et ne démontre aucun énoncé nouveau sur les zéros de ζ ou des fonctions L.

Poser J_r=μ*id^r, fonction totient de Jordan pour r≥1, et J_0=δ_1. Alors

    J_r*S_(r,χ)=μ*χ.
    S_(t,χ)=ν_t*id^r*S_(r,χ) pour t≥0.

Ces identités proviennent de id^r*ν_r=δ_1. Elles mettent en évidence une limite de la hiérarchie : si la signature d'un caractère est connue exactement à toutes les tailles divisant p, les autres ordres se déduisent par convolution. Les nouvelles observables ne prouvent donc pas l'existence d'une infinité d'invariants indépendants. Pour chaque r, la projection directe de degré r+1 sélectionne uniquement la parité correspondante ; l'autre parité peut être calculée à partir de son canal de degré 1 ou 2, pas isolée par cette projection seule.

La contribution FEP est la réalisation des convolutions pondérées par des moments de profils calibrés, avec une identité exacte à toute taille. Les identités analytiques et arithmétiques classiques ne sont pas revendiquées comme nouvelles.

![Hiérarchie des observables](../figures/FEP_hierarchie_bernoulli.svg)

Figure : correspondance degré, parité, poids de Möbius et décalage de la série de Dirichlet. Les lignes représentent des identités démontrées, et non des mesures physiques.

## 4. Vérification exacte (V)

Banc indépendant en BigInt : 22 modules arithmétiques m=3..24 dont sept groupes d'unités non cycliques ; p≤64 ; degrés n=2..8. Les polynômes de Bernoulli sont multipliés par des dénominateurs entiers. Les caractères sont représentés par des polynômes réduits exactement modulo le polynôme cyclotomique d'ordre φ(m). Les moments sont calculés directement par pgcd, puis l'extraction comparée à la convolution des résidus. Les projections sont comparées à la décomposition sectorielle et aux signatures calculées par diviseurs.

Résultats : 178 caractères, 749 coefficients primitifs (107 par degré), dont 372 compatibles non nuls et 377 incompatibles nuls ; 179 044 visites de couples candidats ; 79 744 extractions de moments, autant de réflexions et de projections ; 47 936 projections primitives, 23 808 restitutions de μ*χ par J_r, autant de contrôles des puissances premières par factorisation, 310 072 contributions de secteurs. Toutes les assertions ont réussi lors de l'exécution du moteur JavaScript. Le banc couvre les degrés 2 à 8 ; la preuve couvre tous les degrés n≥2. Il teste les comptages, pas tous les états complets FEP.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_bernoulli_observable_hierarchy.js

Sources internes : [PR64](https://github.com/Memorithm/FEP/pull/64), [PR74](https://github.com/Memorithm/FEP/pull/74), [PR75](https://github.com/Memorithm/FEP/pull/75), [PR76](https://github.com/Memorithm/FEP/pull/76). Sources classiques consultées le 2 décembre 2026 : NIST DLMF [24.4.1 et 24.4.3](https://dlmf.nist.gov/24.4), [24.8.3](https://dlmf.nist.gov/24.8.E3), [27.10](https://dlmf.nist.gov/27.10), [25.15.2](https://dlmf.nist.gov/25.15.E2). Priorité bibliographique de l'articulation FEP et relecture indépendante non établies. Rejeu distant requis. Le noyau normatif et les axes sur K non entier et π restent inchangés.
