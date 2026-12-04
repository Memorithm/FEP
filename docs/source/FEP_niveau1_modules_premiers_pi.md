# FEP — Modules premiers multipliés par π

Référentiel ZEKRITI TAREK, FEP 6.0 niveau 1. Chapitre de recherche autonome destiné au manuel cumulatif ; numérotation définitive réservée à l'intégration éditoriale. Extension expérimentale à pas unitaire, sans modification du noyau normatif. D = démonstration ; V = vérification finie ; O = question ouverte.

## 1. Domaine et hypothèses (D)

Noter P l'ensemble des nombres premiers positifs. Le nouvel axe est K=pπ, p∈P, avec les modules signés -pπ et les copies réciproques sous l'unité comme prolongements. Pour distinguer un phénomène premier d'un simple effet d'échelle, comparer systématiquement avec K=mπ, m entier positif composé, et avec m=1.

Pour M=mπ, le paramètre de phase est α_m=1/(mπ)∈(0,1/2). Le registre minimal est Z, plongé dans R/MZ par les classes des entiers. Il est injectif et dense : M est irrationnel. La loi saturée de la phase, en indices, est F_m(x,y)=x+u_m(y-x), où u_m(d) vaut +1 si 0<frac(d/(mπ))<1/2, -1 si 1/2<frac(d/(mπ))<1, et 0 aux frontières. La seule frontière réalisée pour d entier est l'égalité d=0.

La transcendance de mπ découle de celle de π : le quotient d'un nombre algébrique par un entier non nul serait algébrique. Cette propriété ne distingue pas les premiers des composés.

## 2. Temps transitoire exact vers les cycles (D)

Pour une cible fixe b, soit r_m(x,b)=min_{k∈Z}|x-b-kmπ| la distance physique circulaire. Elle appartient à [0,mπ/2) sur le registre minimal. On note D_m(x,b) le plus petit nombre d'itérations de T_b(x)=F_m(x,b) avant d'atteindre une phase de période 1 ou 2.

    D_m(x,b)=floor(r_m(x,b)).
    H_m=max_x D_m(x,b)=floor(mπ/2).

Preuve : si la distance r est au moins une unité, le déplacement de longueur une unité vers la cible la réduit exactement de 1. Si r=0, le point est fixe ; si 0<r<1, l'opération traverse la cible et l'opération suivante revient à la phase précédente, donnant un cycle de période exactement 2. L'antipode n'est pas accessible sur le registre entier. Ainsi floor(r) est exactement le temps transitoire, y compris pour r entier. La densité du registre et l'irrationalité de mπ/2 permettent d'atteindre l'intervalle de distances [floor(mπ/2),mπ/2), ce qui démontre le maximum.

Pour les premiers, H_p=floor(pπ/2). Cette suite est une restriction aux indices premiers d'une suite de Beatty ; la formule est également valable pour tout m composé. Elle ne constitue pas un critère de primalité.

## 3. Distribution asymptotique des délais (D)

La densité naturelle est définie sur les indices x=0,...,N-1 lorsque N tend vers l'infini. La rotation irrationnelle x/(mπ) est équidistribuée : pour tout entier h non nul, la moyenne des exp(2πih x/(mπ)) tend vers 0 par somme géométrique bornée, puis le critère classique d'équidistribution s'applique. Le même résultat vaut pour toute cible b.

Pour tout entier t>=0, la densité des indices tels que D_m>=t est

    P(D_m>=t)=max(1-2t/(mπ),0).

En effet, l'ensemble des phases à distance au moins t de la cible a longueur max(mπ-2t,0) sur le cercle. Les frontières ont mesure nulle. En sommant les queues pour t=1,...,H_m, on obtient

    μ_m=H_m-H_m(H_m+1)/(mπ).

Si f_m=frac(mπ/2), cette expression est aussi

    μ_m=mπ/4-1/2+f_m(1-f_m)/(mπ).

En particulier 0<=μ_m-(mπ/4-1/2)<=1/(4mπ). La croissance du délai moyen et du maximum est donc linéaire en m à une erreur explicitement bornée. Cela ne suppose aucune statistique particulière de π sur les nombres premiers. La proportion asymptotique des indices déjà périodiques vaut 2/(mπ) (le point fixe unique a densité zéro).

Le maximum de délai, la loi asymptotique et la moyenne portent uniquement sur les translations à cible fixe, non sur la longueur minimale d'un mot à cibles variables ni sur le noyau complet.

## 4. Décimation exacte et primalité (D)

Pour m entier positif et d diviseur positif de m, écrire n=m/d. On a l'identité

    u_m(dk)=u_n(k), pour tout k∈Z.

Elle résulte immédiatement de dk/(mπ)=k/(nπ). En particulier u_p(pk)=u_1(k). Cette identité des suites de signes est une décimation exacte, sans approximation de π.

Sur le sous-registre dZ, définir explicitement une autre loi, à pas physique d, par

    F_m^[d](x,y)=x+d u_m(y-x), x,y∈dZ.

Alors l'application k↦dk est un isomorphisme de magmas de (Z,F_n) vers (dZ,F_m^[d]) : F_m^[d](dx,dy)=dF_n(x,y).

Attention : F_m^[d] n'est pas la restriction de F_m (pas unité) lorsque d>1 ; F_m ne conserve pas en général dZ. Cette construction n'établit ni un quotient ni un sous-magma de la loi originale à pas unité.

Dans la famille de décimations dont d divise m, les possibilités sont en bijection avec les diviseurs positifs de m. Si m=p est premier, les seuls pas sont d=1 et d=p, correspondant à pπ et π. Si m est composé, il existe au moins une échelle intermédiaire d, 1<d<m, donnant un module (m/d)π. Ainsi la propriété « aucune décimation entière intermédiaire dans la famille des multiples entiers de π » équivaut exactement à la primalité de m>=2. Cette distinction découle de la divisibilité et de la définition de la famille ; elle ne prouve pas une signature intrinsèque de la primalité dans le monoïde original.

## 5. Premiers exemples (V)

| p | Module | H_p |
|---:|---|---:|
| 2 | 2π | 3 |
| 3 | 3π | 4 |
| 5 | 5π | 7 |
| 7 | 7π | 10 |
| 11 | 11π | 17 |
| 13 | 13π | 20 |
| 17 | 17π | 26 |
| 19 | 19π | 29 |
| 23 | 23π | 36 |
| 29 | 29π | 45 |
| 31 | 31π | 48 |

Le vérificateur utilise un encadrement strict de 1/π obtenu par la formule de Machin et une série alternée avec bornes entières dirigées. Les décisions de signe sont certifiées par concordance des planchers aux deux bornes ; les trajectoires sont exécutées jusqu'à un point fixe ou un cycle de deux. Le représentant rationnel médian sert à calculer la formule de délai ; les indices ne sont jamais réduits modulo le dénominateur du représentant. Les contrôles de décimation comparent les signes calculés sur les indices dilatés aux signes sur le module réduit.

Banc exécuté : m=1..64 (18 premiers, 45 composés, une référence), 16 448 délais, 915 044 évaluations de transition, 36 120 contrôles de décimation et 63 contrôles de la propriété de divisibilité. Zéro assertion échouée. Ce banc ne couvre pas tous les modules ni tous les indices ; les résultats universels reposent sur les preuves analytiques.

Reproduction : node verification/prime_pi/verify_prime_pi_modules.js

Résultat enregistré : results/prime_pi/prime_pi_modules.json. Certificat enregistré dans ci/fep-replays.json.

## 6. Programme de recherche propre aux premiers (O)

- Comparer les spectres de rang et groupes locaux à pπ à ceux des multiples composites de taille comparable ; distinguer longueur de cycle, ordre global et groupe local.
- Étudier la suite frac(pπ/2) et les fluctuations des délais normalisés sur les premiers, sans déduire une loi empirique de quelques exemples.
- Déterminer si la primalité possède une signature dans la loi F_m à pas unité elle-même, au-delà de la reconstruction du paramètre et de la famille de décimations définie au §4.
- Étudier les relations entre pπ, qπ et pqπ, et la compatibilité des décimations avec les compositions de translations.
- Examiner les copies exactes pπ/(1+jpπ), j>=1, leurs opposés et leurs accumulations sous l'unité ; celles-ci ont le même paramètre intrinsèque α_p, par la rigidité des modules réels.

L'existence de groupes locaux de tailles arbitraires à pπ, les effets propres aux premiers et l'antériorité bibliographique spécifique ne sont pas établis. Ce chapitre constitue une première base de recherche, non une qualification complète.

Sources internes : [modules non entiers à pas unité](FEP_niveau1_modules_non_entiers_pas_unite.md), [rigidité des modules réels](FEP_niveau1_rigidite_modules_reels.md), [modules premiers entiers](FEP_niveau1_modules_premiers.md). Le résultat d'équidistribution utilisé est le critère classique de Weyl ; les démonstrations de la densité, de la dynamique et de la décimation ci-dessus sont indépendantes des bancs finis. Relecture indépendante et rejeu CI distant à confirmer.