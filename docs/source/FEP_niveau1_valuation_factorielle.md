# Filtration factorielle intégrale et perte de rang p-adique

FEP 6.0, release 1.0, niveau 1, référentiel ZEKRITI TAREK. D = démonstration ; V = contrôle fini. Suite de la section 5 de [Congruences et caractéristique 2](FEP_niveau1_congruences_caracteristique_2.md) et de [Reconstruction et contrastes](FEP_niveau1_reconstruction_lineaire_et_contrastes.md). Aucun changement de loi.

## 1. Somme des permutations sur un réseau entier (D)

Soit V=Z^M, n≥1, N_n la somme des permutations des facteurs de V^{⊗n}. Pour chaque vecteur de multiplicités a=(a_1,...,a_M), somme a_i=n, l'orbite des mots de base a taille d=n!/c, où c=prod a_i!. Sur son réseau, la matrice de N_n est c J_d (J_d matrice de uns). Soustraire la première ligne aux autres puis la première colonne aux autres donne une matrice diagonale (c,0,...,0) par opérations unimodulaires. La décomposition en orbites donne donc une diagonalisation entière, pas nécessairement ordonnée par divisibilité.

Pour un premier p, sur Z/p^k Z, chaque bloc a image cyclique de cardinal p^{max(0,k-v_p(c))}. Le cardinal total de l'image est p^{sum_a max(0,k-v_p(c))}. Sur F_p (et toute extension), le rang est le nombre de a dont toutes les coordonnées sont <p, soit le coefficient de X^n dans (1+X+...+X^{p-1})^M. En particulier il est nul exactement si n>M(p−1). Pour p=2 on retrouve binom(M,n).

## 2. Filtration exacte (D)

La valuation du bloc est v_p(c)=sum_i sum_{j≥1} floor(a_i/p^j), par comptage des multiples de chaque puissance de p dans les factorielles (formule classique de Legendre). Équivalemment elle vaut (n−sum_i s_p(a_i))/(p−1), où s_p est la somme des chiffres en base p, par développement positionnel.

Si L(k)=log_p |im(N_n mod p^k)|, L(0)=0, alors L(k+1)−L(k) compte exactement les orbites de valuation ≤k. La seconde différence L(k+1)−2L(k)+L(k−1), k≥1, compte celles de valuation k. L(1) compte celles de valuation zéro. Ainsi les tailles d'images aux précisions successives déterminent tout l'histogramme p-adique. Ce résultat relève du calcul classique sur les réseaux de permutation, non d'une nouveauté intrinsèque de FEP.

## 3. Application spécifique au module 4 (D)

Soit E_T l'évaluation linéarisée d'un parenthésage T. L'identité entière démontrée dans la note de reconstruction donne E_T N_n sur un mot de multiplicités a : (n−1)! a dans la base de phase. Le réseau engendré par tous les a est exactement {z∈Z^4 : somme z_i divisible par n}. En effet chaque a a somme n ; les vecteurs n e_0 et (n−1)e_0+e_i sont disponibles pour i=1,2,3. Leurs différences e_i−e_0 et n e_0 engendrent le réseau annoncé. Dans la base unimodulaire e_0,e_1−e_0,e_2−e_0,e_3−e_0, la matrice d'inclusion est diagonale de coefficients n,1,1,1.

Les quatre facteurs invariants non nuls de E_T N_n sont donc (n−1)! trois fois et n! une fois, indépendamment de T. Posons a=v_p((n−1)!), b=v_p(n!). Sur Z/p^k Z, l'image a cardinal p^{3 max(0,k−a)+max(0,k−b)}. Sur F_p, le rang est 4 si n<p, 3 si n=p, 0 si n>p. Cette classification généralise exactement le résultat antérieur en caractéristique 2. Elle ne s'étend pas sans preuve aux autres modules FEP.

Le seuil de visibilité de la composante d'augmentation est k=a+1, celui de la direction quotient d'augmentation est k=b+1. Leur écart vaut v_p(n). Il s'agit de seuils de précision arithmétique, non de transitions de phase. Exemple n=8,p=2 : a=4,b=7 ; aux précisions k=5,6,7,8 les logarithmes des tailles d'image sont 3,6,9,13.

## 4. Contrôles (V)

Le script indépendant énumère 203481 vecteurs de multiplicités pour 96 couples M=1..8,n=1..12 ; il compare les valuations de produits factoriels calculés en BigInt aux sommes de planchers pour p=2,3,5,7 et vérifie la somme des tailles d'orbites. Il énumère directement les mots distincts pour 329 multisets au module 4, n=1..7, avec parenthésage en peigne gauche, puis compare les sorties pondérées par le stabilisateur à l'identité entière. Toutes assertions réussies. Ce contrôle ne teste pas tous les arbres ni une élimination de Smith générale ; la preuve repose sur la diagonalisation et l'identité antérieure.

Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_factorial_valuation.js`. Sortie dans results/FEP_6.0_niveau1_voies/verify_factorial_valuation.txt.

Prochaine question : facteurs invariants des évaluations symétrisées aux modules ≥5, et dépendance au parenthésage. PDF cumulatif inchangé. Antériorité des applications spécifiques à FEP non établie.
