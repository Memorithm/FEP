# FEP — Arithmétique des délais dans les registres rationnels

Référentiel ZEKRITI TAREK. Extension expérimentale à pas unitaire, dans la continuité des PR68–70. D : démonstration ; V : vérification finie. Le noyau normatif est inchangé.

## 1. Cadre et saturation à la jonction (D)

Étudier les fractions réduites α=q/p, 2≤q<p/2. Le module M=p/(mp+q), m entier non négatif, possède p phases et le même α pour tout m. Pour m≥1, M<1. L'opposé K=−M conserve les résultats. On part du couple minimal {0,h}, n=floor(p/q), h=floor(n/2)+1, r=n+1, τ=ceil(3n/4). Le paramètre e∈{0,1} est celui de PR69. Le temps de saturation T_sat de PR70 vaut max(τ,ceil((p−h−1+2e)/2)).

Théorème : T_sat=τ si et seulement si q=2 ou (p,q)=(7,3).

Preuve : la longueur de l'intervalle relevé à la jonction est
    L=2τ+h+1−2e=2n+3−(h mod 2)−2e.
La condition de saturation est p≤L. Pour q=2, p=2n+1 et e=0 : si n impair, r=2h, sinon n=2j, p=4j+1 et 2(3h−2)q=12j+4>3p=12j+3. Donc L≥2n+2>p.
Pour q≥3, p≥qn+1≥3n+1. Si n≥3, 3n+1>2n+3≥L. Si n=2, L≤7, d'où seul p=7,q=3 est possible. Il donne h=2,e=0,τ=2,L=7. Cela clôt la classification.

## 2. Ensemble de profils bornés (D)

Soit P≥5 entier. Choisir uniformément une fraction réduite du domaine
    A_P={(p,q): p≤P, 2≤q<p/2, gcd(p,q)=1}.
C'est une mesure de comptage sur les profils de phase, distincte de la mesure de Lebesgue en M utilisée dans PR70. Elle ne pondère pas les copies réciproques. On note E_P et Pr_P les moyennes et probabilités de comptage.

Le cardinal est
    |A_P|=(1/2) Σ_(p=3)^P φ(p) − (P−2),
où φ est l'indicatrice d'Euler. Pour p≥3, la symétrie q↦p−q partage les φ(p) résidus inversibles en deux moitiés strictes ; retirer q=1 donne la formule. On a
    |A_P|=3P²/(2π²)+O(P log P).

Plus généralement, pour 0<x≤1/2, compter les profils q/p<x. Introduire la fonction de Möbius μ et utiliser 1_(gcd(p,q)=1)=Σ_(d|p,d|q) μ(d). Sans retirer q=1, le comptage devient Σ_(d≤P) μ(d) Σ_(a≤P/d)(ceil(xa)−1). La somme intérieure vaut x(P/d)²/2+O(P/d), uniformément en x. La série Σ μ(d)/d²=1/ζ(2)=6/π² suit du produit eulérien absolument convergent. Le remplacement de la somme tronquée par cette série coûte O(P), et les erreurs intérieures totalisent O(P log P). Retirer q=1 coûte O(P). Ainsi le comptage est 3xP²/π²+O(P log P) uniformément en x, d'où la convergence en loi de α vers l'uniforme (0,1/2), avec erreur uniforme O(log P/P).

## 3. Queue exacte et coupure maximale (D)

Pour T≥2 entier, L_T=floor(4(T−1)/3)+1. La condition τ≥T est équivalente à p>L_T q (l'égalité est exclue puisque q≥2 et gcd(p,q)=1). Le nombre exact de profils au-dessus du seuil est
    A_P(T)=Σ_(q=2)^floor((P−1)/L_T) Σ_(d|q) μ(d)(floor(P/d)−L_T q/d).
C'est le comptage des p multiples de d dans (L_T q,P]. Pour T=2, il redonne |A_P|.

Par le §2,
    Pr_P(τ≥T)=2/L_T+O(log P/P),
uniformément en T≥2. L'erreur relative tend vers zéro si T=o(P/log P). La distribution limite est identique à la limite géométrique de PR70, mais le mécanisme de sélection est ici le comptage de fractions primitives.

Le délai maximal exact vaut
    τ_max(P)=ceil(3 floor((P−1)/2)/4).
Le plus grand p impair ≤P, associé à q=2, atteint n=floor((P−1)/2). Aucun profil q≥2 ne dépasse ce n (si P est pair, q=2 ne permet pas p=P, et q≥3 implique n≤floor(P/3)). Le maximum est donc obtenu, sans affirmer l'unicité de tous les profils maximisants.

Le nombre de profils saturant à la jonction est floor((P−1)/2)−1+[P≥7], par le §1. Leur proportion tend vers zéro.

## 4. Moyenne et moments (D)

Noter W_P=Σ_((p,q)∈A_P) p/q. Pour q fixé, Σ_(p≤P,gcd(p,q)=1) p=P²φ(q)/(2q)+O(P d(q)), où d(q) est le nombre de diviseurs. Cette formule découle de l'inclusion-exclusion et de la somme des multiples de chaque diviseur. Retirer p≤2q coûte au plus O(q²) avant division par q. En sommant pour 2≤q≤P/2 :
    W_P=(P²/2) Σ_(2≤q≤P/2) φ(q)/q² + O(P²+P log² P).
On utilise Σ_(q≤X) d(q)/q=O(log² X), par la somme double sur les factorisations q=ab. Or φ(q)/q=Σ_(d|q) μ(d)/d, donc
    Σ_(q≤X) φ(q)/q²=Σ_(d≤X) μ(d)/d² H_floor(X/d)
                          =(6/π²) log X+O(1).
Ici H_j=Σ_(i=1)^j 1/i, H_j=log j+O(1), et la convergence de Σ log(d)/d² justifie l'erreur bornée. Diviser par |A_P| donne E_P[p/q]=2 log P+O(1). Comme τ=3p/(4q)+O(1) et h=p/(2q)+O(1) uniformément :
    E_P[τ]=(3/2) log P+O(1),
    E_P[h]=log P+O(1).

De même T_sat=p/2−p/(4q)+O(1), uniformément. En effet le terme ceil((p−h−1+2e)/2) a cette forme ; le terme τ ne peut le dépasser que de O(1), car p/2−p/(4q)−3p/(4q)=p(q−2)/(2q)≥0. Par conséquent
    E_P[p/2−T_sat]=(1/2) log P+O(1).

Pour tout exposant réel s>1, les moments admettent une autre échelle :
    lim_(P→∞) E_P[τ^s]/P^(s−1)
       = (3/4)^s · 2π²/[3(s+1)] · (ζ(s)/ζ(s+1)−1).

Preuve : pour q fixé, les p copremiers ont densité φ(q)/q ; par somme de Riemann sur les classes résiduelles et τ=3p/(4q)+O(1), on obtient
    lim_(P→∞) P^(-s−1) Σ_(2q<p≤P,gcd(p,q)=1) τ^s
       =(3/4)^s φ(q)/[(s+1)q^(s+1)].
La somme normalisée pour chaque q est dominée par C_s/q^s indépendamment de P, puisque τ≤p/q sur ce domaine. La série Σ q^(−s) converge, ce qui autorise la limite dans la somme sur q. Enfin Σ_(q≥1) φ(q)/q^(s+1)=ζ(s)/ζ(s+1) découle de l'identité de Möbius précédente, par convergence absolue. Retirer q=1 et diviser par le cardinal asymptotique donne la formule.

En particulier E_P[τ²]/P→π²/8 · (ζ(2)/ζ(3)−1), et Var_P(τ)/P a la même limite, puisque (log P)²/P→0. La moyenne croît logarithmiquement, mais les moments d'ordre supérieur sont dominés par les profils de petit q et grand p. Ce n'est pas une affirmation de chaos.

## 5. Vérification exacte (V)

Énumération directe des 158 459 profils de A_1024. Les formules de PR69–70 servent ici de base : ce contrôle ne rejoue pas chaque produit FEP sur tous ces profils. Il compare le comptage des seuils par Möbius à l'histogramme direct, les deux premiers moments à leurs sommes de queues, la classification de la saturation à la formule exacte, les cardinaux totients et le maximum. Résultat : 511 profils saturent à la jonction, dont 510 avec q=2 et l'exception (7,3) ; 762 seuils, 1 022 cardinaux totients, 1 020 maxima. À P=1024, Στ=1 269 409, Στ²=73 945 763, τ_max=384. Toutes les assertions ont réussi dans le moteur JavaScript. Les limites asymptotiques résultent des preuves, non de l'extrapolation des mesures finies.

![Comptage des délais rationnels](../figures/FEP_statistiques_delais_rationnels.svg)

Figure : moyenne et maximum des délais calculés sur A_P pour P=16,32,64,128,256,512,1024 ; comparaison avec la pente asymptotique (3/2) log P. Les valeurs sont des comptages exacts, la représentation graphique arrondit les coordonnées seulement.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_rational_delay_statistics.js

Sources internes : [PR69](https://github.com/Memorithm/FEP/pull/69), [PR70](https://github.com/Memorithm/FEP/pull/70), [PR68](https://github.com/Memorithm/FEP/pull/68). Les identités arithmétiques classiques utilisées ci-dessus sont justifiées dans le texte ; aucune revendication de priorité bibliographique. Portée : phase saturée, pas unitaire, fermeture synchrone et domaine q≥2. Relecture indépendante et rejeu distant restent ouverts.
