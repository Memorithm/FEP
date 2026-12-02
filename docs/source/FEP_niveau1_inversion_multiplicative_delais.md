# FEP — Inversion multiplicative à seuil fixe et signature modulo 3

Référentiel ZEKRITI TAREK. Extension expérimentale à pas unitaire, dans la continuité des PR68–73. D : démonstration ; V : vérification finie. Le noyau normatif est inchangé.

## 1. Comptages observables et correction du bord (D)

Sur le domaine rationnel attractif α=q/p réduit, 2≤q<p/2, le temps de jonction du couple minimal est τ=ceil(3 floor(p/q)/4). Pour un seuil T≥2 entier, L=floor(4(T−1)/3)+1 ; les L admissibles sont les entiers ≥2 non divisibles par 4. PR71–73 définissent B_L(P)=#{(p,q): q≥2, Lq<p≤P, pgcd(p,q)=1}. Pour P<5 ce compte est nul.

Pour exploiter la dilatation des couples primitifs, réintroduire le bord q=1 par correction connue, et non par application abusive de la formule de τ à q=1 :

    C_L(P)=B_L(P)+(P−L)_+,
    a_L(p)=C_L(p)−C_L(p−1),
    b_L(p)=floor((p−1)/L), p≥1.

Le nombre a_L(p) compte tous les entiers q≥1 tels que Lq<p et pgcd(p,q)=1 ; b_L(p) compte les mêmes q sans condition de coprimalité. Le terme q=1 est artificiellement ajouté pour la démonstration et ne prétend pas mesurer un délai de ce profil exclu.

## 2. Inversion exacte à seuil fixe (D)

Chaque couple entier (p,q) se décompose de manière unique en d fois un couple primitif, d=pgcd(p,q). L'inégalité Lq<p est homogène, donc

    b_L(p)=Σ_(d|p) a_L(p/d),
    a_L=μ*b_L,

où * est la convolution de Dirichlet. La seconde identité suit de μ*1=δ_1. En particulier, b_L(j)=0 pour 1≤j≤L, et b_L(L+1)=1.

Pour n≥1, poser p=(L+1)n. Dans a_L(p)=Σ_(d|p) μ(d)b_L(p/d), les termes d>n sont nuls, celui d=n vaut μ(n), les autres ont d<n. On obtient exactement

    μ(n)=a_L((L+1)n)−Σ_(d|(L+1)n,d<n) μ(d) floor((((L+1)n)/d−1)/L).

Cette récurrence triangulaire part d'un tableau vide. La seule donnée arithmétique nécessaire pour choisir les observations est n (et L fixé). Le coefficient de l'inconnue vaut toujours 1. On en déduit φ(n)=Σ_(d|n) μ(d)n/d.

En particulier L=3 correspond à T=3. Pour reconstruire μ et φ jusqu'à N, deux comptes bruts consécutifs B_3(4n), B_3(4n−1) par entier n suffisent : a_3(4n)=B_3(4n)−B_3(4n−1)+1. Le plus grand registre demandé possède 4N phases, contre une borne suffisante O(N³ log N) dans le calendrier de PR73. Les mesures sont entières, sans limite ni arrondi d'une différence de grandes valeurs asymptotiques. Une erreur absolue strictement inférieure à 1/2 sur chaque compte brut permet de restituer ces comptes par arrondi préalable. Aucune stabilité sous erreur entière arbitraire n'est démontrée.

Une version cumulative utilise un seul compte par entier. Poser

    F_L(X)=Σ_(p≤X) b_L(p)=mX−L m(m+1)/2,
    m=floor((X−1)/L), X≥1 ; F_L(0)=0.

En sommant la convolution, C_L(P)=Σ_(d≤P) μ(d) F_L(floor(P/d)). Comme F_L(j)=0 pour j≤L et F_L(L+1)=1,

    μ(n)=C_L((L+1)n)−Σ_(d=1)^(n−1) μ(d) F_L(floor((L+1)n/d)).

Cette version demande N comptes cumulés à coupures (L+1),2(L+1),...,N(L+1), mais comporte une somme plus longue. Les deux inversions sont prouvées pour tout L admissible fixé. L=2, T=2, est un cas plus élémentaire déjà accessible par PR71 : B_2(p)−B_2(p−1)=φ(p)/2−1 pour p≥3. Il permet de lire directement les totients jusqu'à N, puis μ par inversion. Le résultat nouveau ici est la reconstruction à un seuil fixe strictement supérieur à 2, où cette lecture immédiate n'est plus disponible. Ni l'économie de taille de coupure, ni le nombre de lectures n'établissent un gain en temps total de calcul par rapport aux méthodes classiques. Le coût d'une observation brute doit être inclus dans toute comparaison.

## 3. Signature multiplicative du seuil T=3 (D)

Définir le caractère réel modulo 3 par χ(n)=0 si 3|n, +1 si n≡1 mod 3, −1 si n≡2 mod 3. La fonction est complètement multiplicative. Pour p≥1, notons r(p) le représentant de p modulo 3 dans {1,2,3}. On a

    r(p)=(3−χ(p))/2+(3/2)1_(3|p),
    b_3(p)=(p−r(p))/3.

Convoluer avec μ, en utilisant μ*id=φ, μ*1=δ_1, et μ*1_(3|·)=δ_3 (car 1_(3|·)=1*δ_3). Il en résulte l'identité exacte

    6a_3(p)=2φ(p)+(μ*χ)(p)−3δ_1(p)−3δ_3(p).

Pour p>3, définir la signature J(p)=6[B_3(p)−B_3(p−1)+1]−2φ(p). On obtient J(p)=(μ*χ)(p). Cette signature est une différence arithmétique signée ; elle ne correspond pas à un nouveau produit FEP.

La convolution μ*χ est multiplicative : pour des arguments premiers entre eux, chaque diviseur du produit se décompose de manière unique en un diviseur de chaque facteur, et les deux fonctions sont multiplicatives. Sur une puissance première ℓ^k, k≥1,

    (μ*χ)(ℓ^k)=χ(ℓ)^(k−1)(χ(ℓ)−1),

avec le terme χ(ℓ)^0=1 même pour ℓ=3. Donc J(p)=0 pour p>3 si et seulement si p contient un facteur premier ℓ≡1 mod 3, ou si 9|p.

Dans les autres cas, écrire p=3^e ∏_(ℓ≡2 mod 3) ℓ^(k_ℓ), e∈{0,1}, et ω_2 le nombre de ces facteurs premiers distincts. Alors

    J(p)=(-1)^(e+Σ k_ℓ) 2^ω_2.

En particulier, lorsque la signature est non nulle, son amplitude restitue ω_2, et son signe restitue la parité du nombre de facteurs premiers comptés avec multiplicité. La signature n'identifie pas tous les facteurs ; elle ne distingue pas les deux causes de nullité et elle ne constitue pas un algorithme de factorisation. Exemples : J(5)=−2, J(7)=0, J(9)=0, J(10)=4, J(15)=2, J(25)=2. Les registres peuvent être représentés par M=p/(mp+q), m≥1, sous l'unité, ou leurs opposés ; les comptages portent sur les profils distincts, pas sur leurs copies.

## 4. Série de Dirichlet (D)

Pour s complexe de partie réelle >2, la série A_L(s)=Σ_(p≥1) a_L(p)/p^s converge absolument puisque 0≤a_L(p)≤p. L'identité de convolution donne

    A_L(s)=Σ_(p≥1) floor((p−1)/L)/p^s / ζ(s).

Le caractère χ donne L(s,χ)=Σ_(n≥1) χ(n)/n^s absolument convergente pour Re(s)>1. Par produit absolument convergent des séries de Dirichlet,

    Σ_(p≥1) (μ*χ)(p)/p^s = L(s,χ)/ζ(s), Re(s)>1.

En particulier, pour Re(s)>2,
    6 A_3(s)=2ζ(s−1)/ζ(s)+L(s,χ)/ζ(s)−3−3·3^(−s).

La série de la signature limitée aux p>3 se déduit en retranchant les coefficients de p≤3 de μ*χ. Cette identité relie le comptage à seuil fixe aux caractères de Dirichlet, en plus de la zêta obtenue pour la statistique extrême. Elle n'établit aucune propriété nouvelle des zéros de ces fonctions.

![Inversion à seuil fixe et signature modulo 3](../figures/FEP_inversion_multiplicative.svg)

Figure : calendrier de reconstruction à L=3, et valeurs de J(p) calculées pour 4≤p≤30. Les nombres négatifs et positifs représentent une signature arithmétique, non une polarité physique.

## 5. Vérification exacte (V)

Pour huit seuils L=2,3,5,6,7,9,13,17, les observations de lignes sont calculées directement par pgcd, puis les récurrences reconstruisent μ jusqu'à N=2048 sans utiliser μ ni φ de référence comme entrée. 16 384 reconstructions de μ et 16 384 de φ sont comparées à des cribles indépendants. La version cumulative est testée jusqu'à n=128 pour les huit seuils (1 024 reconstructions), avec 4 096 autres comptages directs vérifiant la convolution. Au total 20 964 946 visites de couples candidats par pgcd, avec répétitions ; le plus grand p parmi les huit seuils est 36 864, et 8 192 pour L=3. Sur p≤65 536, les identités de signature sont contrôlées par convolution, et la règle multiplicative comparée à une factorisation indépendante par divisions : 65 536 identités et 65 536 contrôles de facteurs, 45 706 zéros et 19 830 valeurs non nulles de μ*χ (p=1,2,3 inclus). Toutes les assertions ont réussi dans le moteur JavaScript. Le banc de signatures ne rejoue pas tous les produits FEP ; il s'appuie sur le comptage précédemment établi.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_fixed_delay_multiplicative.js

Sources internes : [PR71](https://github.com/Memorithm/FEP/pull/71), [PR72](https://github.com/Memorithm/FEP/pull/72), [PR73](https://github.com/Memorithm/FEP/pull/73). Les identités classiques de convolution sont rappelées et démontrées dans le texte ; priorité bibliographique non établie. Portée : phase saturée, pas unitaire, fermeture cumulative synchrone et domaine q≥2, avec correction formelle q=1. Relecture indépendante et rejeu distant requis. Le noyau normatif et les autres axes de recherche demeurent inchangés.
