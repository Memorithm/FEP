# FEP — Loi des délais extrêmes et transition d'échelles

Référentiel ZEKRITI TAREK. Extension expérimentale à pas unitaire, dans la continuité des PR68–71. D : démonstration ; V : vérification finie. Le noyau normatif est inchangé.

## 1. Cadre

Pour P≥5, A_P={(p,q): p≤P, 2≤q<p/2, pgcd(p,q)=1}, muni de la mesure de comptage uniforme de PR71. Le registre de phase de paramètre α=q/p comporte p indices ; les modules M=p/(mp+q), m≥0 entier, et leurs opposés ont les mêmes lois. On conserve le couple minimal générateur {0,h}, avec n=⌊p/q⌋, h=⌊n/2⌋+1, τ=⌈3n/4⌉. Les résultats de PR70–71 donnent

    τ = 3p/(4q)+O(1),
    T_sat = (2q−1)p/(4q)+O(1),
    |A_P| = c P²+O(P log P), c=3/(2π²).

Les deux erreurs sur les temps sont uniformément bornées. L'objectif est de préciser la queue sur l'échelle τ≈xP, qui ne se déduit pas de l'approximation uniforme de PR71 seule.

## 2. Théorème des événements extrêmes (D)

Pour tout réel x>0, définir (z)_+=max(z,0), et

    H(x) = (2π²/3) Σ_(q≥2) (φ(q)/q) (1−4qx/3)_+.

La somme est finie pour tout x>0. Alors

    lim_(P→∞) P Pr_P(τ/P≥x) = H(x).

La convergence est uniforme sur x≥ε>0, avec erreur O_ε(log P/P).

Preuve : poser T=⌈xP⌉ et L=⌊4(T−1)/3⌋+1. Pour P assez grand (T≥2), la condition τ≥T est p>Lq (PR71). L=4xP/3+O(1), plus précisément |L−4xP/3|≤2. Pour q fixé, le nombre B(P,q,x) des p admissibles est exactement

    B(P,q,x)=Σ_(d|q) μ(d) max(0,⌊P/d⌋−Lq/d).

Lq/d est entier ; si Lq≥P, chaque terme est nul. L≥2 garantit p>2q. Avec D(q) le nombre de diviseurs de q, l'inclusion-exclusion et l'erreur de plancher donnent

    |B(P,q,x)−P φ(q)/q·(1−4qx/3)_+| ≤ D(q)+2φ(q).

En effet, le comptage des multiples diffère de la longueur réelle divisée par d de moins de 1 ; la perturbation du seuil Lq par 4xPq/3 change cette longueur d'au plus 2q, et la densité primitive est φ(q)/q. Ces bornes restent valables lorsque la longueur positive s'annule.

Pour x≥ε et P assez grand, les deux expressions sont nulles pour q>Q_ε, avec Q_ε entier indépendant de P (par exemple Q_ε=⌈3/(2ε)⌉). La somme des erreurs est donc O_ε(1). Diviser par |A_P| et multiplier par P donne la conclusion.

H est une fonction de queue renormalisée, pas la queue d'une probabilité normalisée sur (0,∞). En effet H diverge à l'origine. Elle est continue, décroissante et affine par morceaux, avec ruptures de pente aux points x=3/(4q), q≥2. Elle est nulle pour x≥3/8. La densité de la mesure limite sur x>0, hors de ces points, vaut

    −H'(x)=(8π²/9) Σ_(2≤q<3/(4x)) φ(q).

Il n'y a pas d'atome aux ruptures de pente. Pour x=3/8, la queue renormalisée tend vers zéro même si un nombre borné de profils franchit le seuil pour certains P.

## 3. Sélection arithmétique et géométrie jointe (D)

Pour x∈(0,3/8), conditionnellement à τ/P≥x, le numérateur réduit q possède la loi limite

    w_q(x)= [(φ(q)/q)(1−4qx/3)_+] / Σ_(j≥2) [(φ(j)/j)(1−4jx/3)_+].

Pour une valeur q de poids positif, y=p/P converge conditionnellement en loi vers l'uniforme sur [4qx/3,1]. Preuve : compter les p primitifs dans (Lq,bP] pour b≤1 par la même inversion de Möbius, puis diviser par B(P,q,x) ; la densité φ(q)/q s'annule au quotient. Aux bornes de support, les contributions O(1) sont négligeables devant le total asymptotiquement proportionnel à P.

Le couple des temps normalisés (τ/P,T_sat/P) converge conditionnellement vers le mélange des segments paramétrés par

    (u,v)=(3y/(4q),(2q−1)y/(4q)), y∈[4qx/3,1].

Ainsi chaque q possède une pente exacte dans la limite :

    v/u=(2q−1)/3.

Pour 1/4≤x<3/8, seul q=2 a un poids limite non nul ; la pente vaut 1. À x=1/4, q=3 peut encore donner des profils finis, mais leur nombre reste borné. Pour x strictement supérieur à 1/4, q=2 est même la seule possibilité pour P suffisamment grand, par τ≤3p/(4q)+1. Pour x∈(3/16,1/4), les poids positifs sont q=2,3, et ainsi de suite.

Sur la bande extrême 1/4≤x≤3/8, H(x)=π²/3·(1−8x/3). Le rapport de saturation devient donc asymptotiquement 1 dans cette bande. Ce résultat explique la sélection des petits numérateurs q par les événements extrêmes. Il n'est pas une loi sur des modules choisis selon Lebesgue.

## 4. Transition d'échelles (D)

Poser Q=3/(4x). Pour x→0+, la somme peut être réécrite en fonction de Q :

    H(x)=(2π²/3) [Σ_(2≤q≤Q) φ(q)/q − (1/Q)Σ_(2≤q≤Q) φ(q)].

L'identité φ(q)/q=Σ_(d|q) μ(d)/d donne, par sommation et erreur de plancher,

    Σ_(q≤Q) φ(q)/q = 6Q/π²+O(log(2Q)),
    Σ_(q≤Q) φ(q) = 3Q²/π²+O(Q log(2Q)).

Ces estimations découlent directement de Σ μ(d)/d²=6/π² ; la seconde emploie Σ_(j≤Q/d) j. Le retrait de q=1 ne change que des termes bornés. Ainsi

    H(x)=3/(2x)+O(log(2+1/x)).

Pour T entier avec T→∞ et T/P→0, poser x=T/P. La borne du §2 peut être sommée avec Q'=O(P/T), car L≥4T/3−4/3 et les deux queues sont nulles au-delà de Q'. Comme D(q)≤q et φ(q)≤q, l'erreur totale de comptage est O((P/T)²). Il en résulte

    Pr_P(τ≥T)
      = 3/(2T) · [1+O(1/T+(T/P)log(2P/T)+log(P)/P)].

En particulier T Pr_P(τ≥T)→3/2 pour toute suite T→∞, T=o(P). Ce résultat couvre toute l'échelle intermédiaire, au-delà de T=o(P/log P) obtenu par l'erreur absolue de PR71. Il relie quantitativement la queue limite des délais ordinaires à celle des événements extrêmes.

## 5. Raccord aux séries de Dirichlet (D)

Pour s>1, la transformée de Mellin de la queue extrême est convergente et vaut

    ∫_0^∞ s x^(s−1) H(x) dx
     = (3/4)^s · 2π²/[3(s+1)] · (ζ(s)/ζ(s+1)−1).

Preuve : échanger la somme positive et l'intégrale. Chaque terme a pour support [0,3/(4q)] et son intégrale pondérée est (3/(4q))^s/(s+1). Appliquer ensuite Σ φ(q)/q^(s+1)=ζ(s)/ζ(s+1) et retirer q=1. Le résultat retrouve exactement la constante des moments de PR71. Pour s≤1 et s>0 l'intégrale diverge à l'origine, par H(x)~3/(2x). Cette divergence concerne la mesure extrême renormalisée, pas les moments de la probabilité ordinaire à P fixé.

![Loi extrême et rayons de saturation](../figures/FEP_loi_delais_extremes.svg)

Figure : H(x) sur [1/16,3/8], ruptures aux points 3/(4q), et segments du mélange conditionnel pour x=1/8. Les lignes sont calculées à partir des expressions exactes, non ajustées à des observations.

## 6. Vérification exacte (V)

Pour P=128,256,512,1024,2048, le vérificateur énumère 845 723 profils cumulés, dont 635 746 à P=2048 (les coupures imbriquées répètent certains profils). Il utilise les formules certifiées de PR69–70 ; il ne recalcule pas tous les produits FEP à cette échelle. Il vérifie 300 seuils (grilles rationnelles de dénominateurs 8,16,32,64), 1 234 fibres de q et leur borne d'erreur entière, ainsi que 845 723 bornes sur les rapports des temps. Les comparaisons de la borne par fibre sont faites après multiplication par 3Bq pour x=A/B ; aucun test flottant de convergence n'est substitué à la preuve. À P=2048 et x=5/16, les 171 profils extrêmes sont tous de numérateur q=2 ; à x=1/4, 342 ont q=2 et 2 ont q=3. Toutes les assertions ont réussi dans le moteur JavaScript.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_extreme_delay_law.js

Sources internes : [PR69](https://github.com/Memorithm/FEP/pull/69), [PR70](https://github.com/Memorithm/FEP/pull/70), [PR71](https://github.com/Memorithm/FEP/pull/71). Les identités arithmétiques classiques sont rappelées et justifiées dans le texte ; aucune revendication de priorité bibliographique. Portée : phase saturée, fermeture cumulative synchrone et domaine q≥2. Relecture indépendante et rejeu distant requis. Le manuel normatif et les autres axes de recherche demeurent inchangés.
