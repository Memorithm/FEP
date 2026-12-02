# FEP — Reconstruction arithmétique par la courbure des délais

Référentiel ZEKRITI TAREK. Extension expérimentale à pas unitaire, dans la continuité des PR68–72. D : démonstration ; V : vérification finie. Le noyau normatif est inchangé.

## 1. Cadre et spectre de courbure (D)

Reprendre la mesure uniforme sur A_P={(p,q): p≤P, 2≤q<p/2, pgcd(p,q)=1} et le couple minimal générateur {0,h}. PR72 établit, pour x>0,

    H(x)=lim_(P→∞) P Pr_P(τ/P≥x)
        = C Σ_(q≥2) (φ(q)/q) (1−qx/a)_+,

où C=2π²/3 et a=3/4. La somme est localement finie sur (0,∞). Cette fonction est convexe, affine entre ses ruptures, nulle pour x≥3/8. Sa dérivée seconde au sens des distributions sur (0,∞) est la mesure positive localement finie

    H'' = (8π²/9) Σ_(q≥2) φ(q) δ_(a/q).

En effet, chaque rampe a une dérivée constante −Cφ(q)/a à gauche de a/q et nulle à droite. Les autres rampes sont affines au voisinage de ce point. On retrouve donc exactement chaque poids par le saut de pente :

    φ(q)=(9/(8π²)) [H'_+(a/q)−H'_−(a/q)].

Le spectre de courbure désigne ici cette mesure atomique, et non le spectre d'un opérateur linéaire associé au magma. Il est distinct de la mesure de délais de PR72, dont la densité −H' n'a pas d'atomes à ces ruptures.

## 2. Inversion discrète, sans dérivées (D)

Changer de variable t=a/x>0 et poser

    G(t)=t H(a/t)/C=Σ_(q≥2) (φ(q)/q)(t−q)_+.

À chaque entier n≥2, les termes d'indice q<n sont affines sur [n−1,n+1] (y compris les extrémités), les termes q>n sont nuls sur cet intervalle et le terme q=n donne une différence seconde de φ(n)/n. Ainsi

    φ(n)=n [G(n+1)−2G(n)+G(n−1)].

Cette formule utilise trois valeurs de H seulement, à x=a/(n−1), a/n, a/(n+1). Elle permet de retrouver tous les totients jusqu'à N à partir des N+1 valeurs G(1),...,G(N+1) (les deux premières sont nulles).

En posant φ(1)=1, les valeurs reconstruites fournissent le critère n premier si et seulement si φ(n)=n−1, n≥2. L'identité φ(n)/n=Σ_(d|n) μ(d)/d donne ensuite la reconstruction triangulaire

    μ(1)=1,
    μ(n)=φ(n)−Σ_(d|n,d<n) (n/d) μ(d).

Elle ne requiert pas la factorisation préalable de n ; l'énumération des diviseurs suffit. Il ne s'agit pas d'une nouvelle méthode de primalité ou de factorisation dont la complexité serait meilleure que les méthodes classiques.

## 3. Stabilité quantitative (D)

Si les trois valeurs observées de H diffèrent de leurs valeurs exactes d'au plus ε en valeur absolue, alors l'erreur sur la reconstruction de φ(n) est bornée par

    (n/C)[(n+1)+2n+(n−1)] ε = 4n²ε/C.

Par intégralité, arrondir à l'entier le plus proche restitue φ(n) exactement dès que

    ε < C/(8n²)=π²/(12n²).

Une erreur uniforme ε<π²/(12N²) sur toutes les valeurs échantillonnées suffit à reconstruire φ et μ jusqu'à N. La borne est suffisante ; aucune optimalité minimax n'est affirmée. Le contrôle porte sur les valeurs absolues de H, non sur une courbe arbitrairement renormalisée. Aucune hypothèse de bruit indépendant ou de distribution statistique du bruit n'est utilisée.

## 4. Inversion par observations finies (D)

Le recours à une limite P→∞ n'est pas nécessaire pour une reconstruction exacte. Pour un seuil entier T≥2, poser L=⌊4(T−1)/3⌋+1. Les L admissibles sont les entiers ≥2 qui ne sont pas divisibles par 4. Pour une coupure P, définir le compte brut

    B_L(P)=#{(p,q)∈A_P : τ≥T}
          =#{(p,q): q≥2, Lq<p≤P, pgcd(p,q)=1}.

Pour P<5 le compte est vide par convention. PR71 donne, par Möbius,

    B_L(P)=Σ_(q≥2) Σ_(d|q) μ(d) max(0,⌊P/d⌋−Lq/d).

La somme est finie. Pour n≥2 fixer le même L aux trois coupures et poser

    D_L(n)=B_L((n+1)L)−2B_L(nL)+B_L((n−1)L).

Alors

    |D_L(n)−L φ(n)/n|≤E(n),
    E(n)=Σ_(2≤q≤n) Σ_(d|q,d>1) |μ(d)|.

Preuve : q>n ne contribue à aucun des trois comptes. Pour q<n, les trois termes sont actifs ou nuls exactement à la borne P=Lq ; la partie −Lq/d s'annule dans la différence seconde. La différence seconde de ⌊jL/d⌋ à j=n appartient à {−1,0,1}, car les deux accroissements successifs appartiennent à {⌊L/d⌋,⌈L/d⌉}. Pour d=1 elle vaut zéro. Pour q=n, seul le compte supérieur est non nul : sa contribution est Σ_(d|n) μ(d)⌊L/d⌋, puisque d|n. Elle diffère de L φ(n)/n d'au plus Σ_(d|n,d>1)|μ(d)|. Additionner les erreurs donne la borne.

En conséquence, si L>2nE(n), on a

    φ(n)=arrondi(n D_L(n)/L).

Pour éviter une sélection circulaire de L à partir de μ encore inconnu, utiliser

    E(n)≤E_0(n)=Σ_(d=2)^n ⌊n/d⌋ ≤ n log n.

Il suffit donc de choisir, sans connaître φ ni μ,

    L=4⌈n E_0(n)/2⌉+1,
    T=3(L−1)/4+1.

On a L≡1 mod 4, L>2nE_0(n), et le seuil T est admissible. Les trois comptes sont observables à des coupures de taille au plus (n+1)L=O(n³ log n). Cette borne concerne la taille maximale des registres considérés, non le coût en opérations d'une énumération brute des profils. Le calcul du certificat à grande coupure utilise l'inclusion-exclusion, ce qui vérifie le théorème de reconstruction mais ne constitue pas un oracle expérimental indépendant ni un algorithme de calcul de totients plus rapide.

## 5. Transformée complexe et pôle dominant (D)

Pour s complexe, Re(s)>1, la transformée M(s)=∫_0^(3/8) s x^(s−1) H(x) dx est absolument convergente et holomorphe. La sommation de PR72 s'étend à ce domaine par convergence absolue :

    M(s)=C a^s/(s+1) · (ζ(s)/ζ(s+1)−1).

La puissance a^s est définie par exp(s log a), a positif. La série de Dirichlet intervenant dans la transformée de la mesure H'' est

    ∫_(0,∞) x^(s+1) dH''(x)
       = (C/a) a^(s+1) Σ_(q≥2) φ(q)/q^(s+1)
       = (s+1) M(s).

L'intégrale converge absolument pour Re(s)>1. Elle fournit une autre représentation des mêmes coefficients, et non une information indépendante du spectre atomique.

PR72 donne H(x)=3/(2x)+O(log(2+1/x)) lorsque x→0+. Poser b=3/8 et

    R(s)=∫_0^b s x^(s−1) [H(x)−3/(2x)] dx.

L'intégrale est holomorphe pour Re(s)>0, par domination uniforme sur les compacts par des fonctions de la forme x^(σ−1) log(2+1/x), σ>0. Ainsi

    M(s)=R(s)+(3/2) s b^(s−1)/(s−1)

prolonge méromorphiquement M à Re(s)>0, avec un unique pôle simple en s=1 de résidu 3/2. Le rapport zêta possède le même prolongement dans ce domaine : pour Re(s)>0, ζ(s)=s/(s−1)−s∫_1^∞ {t}t^(−s−1)dt, obtenu par sommation partielle pour Re(s)>1 puis prolongement ; ζ(s+1) ne s'annule pas car son produit eulérien converge absolument pour Re(s)>0. L'identité des deux expressions résulte de l'unicité du prolongement analytique.

Le résultat caractérise le pôle de croissance de la statistique FEP. Il ne déduit aucune propriété nouvelle des zéros non triviaux de ζ, ne prolonge pas l'analyse à Re(s)≤0 et ne revendique aucun résultat sur l'hypothèse de Riemann.

![Courbure et reconstruction arithmétique](../figures/FEP_reconstruction_arithmetique_delais.svg)

Figure : fonction G sur les premiers entiers et poids φ(n) reconstruits ; la seconde différence isolant φ(5)/5 est mise en évidence. Les coordonnées sont calculées à partir de la formule exacte.

## 6. Vérification exacte (V)

Pour n=2..512 : 511 différences secondes de G (fractions représentées par des BigInt sur dénominateur commun), 511 tests de primalité indépendants par divisions, 511 reconstructions de μ, 511 reconstructions finies avec E(n), 511 avec E_0(n) indépendant des fonctions arithmétiques à reconstruire, et 4 599 contrôles de la borne pour neuf petits seuils. Le plus grand P requis par le calendrier E_0 est 1 454 064 129 ; ces grands comptes sont calculés par inclusion-exclusion, non par énumération de milliards de registres. Un banc séparé confronte le compte de Möbius à l'énumération primitive directe pour P≤96 : 1 104 comptes et 500 064 visites de profils (avec répétitions entre seuils et coupures). Toutes les assertions ont réussi dans le moteur JavaScript. Les résultats complexes et asymptotiques sont des démonstrations analytiques, pas des tests numériques de zéros.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_inverse_arithmetic_curvature.js

Sources internes : [PR71](https://github.com/Memorithm/FEP/pull/71), [PR72](https://github.com/Memorithm/FEP/pull/72). Identités classiques justifiées dans le texte ; priorité bibliographique non établie. Portée : phase saturée, fermeture cumulative synchrone et domaine q≥2. Relecture indépendante et rejeu distant requis. Le manuel normatif et les autres axes de recherche demeurent inchangés.
