# FEP-DYAD 07 — Purification constructive des poids jusqu'à six fonctions

Prolongement non normatif de [DYAD-05](DYAD_05_MINIMAL_WEIGHTED_FUNCTIONS.md) et [DYAD-06](DYAD_06_LINEAR_SOLVER.md). On utilise la dimension affine à fonctions booléennes libres, constante additive gratuite. D=Z[1/2]. Le résultat porte sur les spectres dyadiques finis et ne concerne pas la résolution de poids pour un dictionnaire imposé.

## 1. Théorème principal (D+V)

Pour tout spectre dyadique fini non vide V,

    r_R(V)<=6  =>  r_D(V)=r_R(V).

La preuve est constructive : à partir d'une représentation rationnelle appropriée, chaque étape remplace une seule fonction booléenne et élimine au moins une occurrence d'un facteur premier impair du dénominateur commun des poids. Elle conserve chaque valeur, pas seulement le spectre. Les petites classes modulaires nécessaires sont certifiées exhaustivement ; la réduction du problème général à ces classes est analytique.

## 2. DY11 — Lemme d'élimination d'un premier impair (D)

Normaliser les valeurs de V en entiers par translation et multiplication par une puissance de deux. On suppose que le profil de la valeur zéro est nul, ce qui s'obtient par complémentation de coordonnées et adaptation des signes (DYAD-05). La constante additive disparaît. On représente les valeurs entières par

    F(a)=sum_i a_i*N_i/D0, a dans P subset {0,1}^r,
    N_i entiers, D0 entier positif.

Prendre D0 égal au plus petit dénominateur commun de tous les poids réduits. Soit p un premier impair divisant D0. Il existe un N_i non nul modulo p, sinon D0 ne serait pas minimal. Puisque F(a) est entier, chaque profil a vérifie N dot a=0 modulo p.

Supposer qu'il existe un vecteur entier s et un indice j tels que :

    s_i = t*N_i mod p pour tout i, avec t non nul mod p ;
    |s_j| est une puissance de deux ;
    h(a)=s dot a / p appartient à {0,1} pour tout a dans P.

Remplacer la coordonnée a_j par la fonction booléenne h(a). Les autres restent inchangées. Les nouveaux poids sont

    w'_j = p*w_j/s_j,
    w'_i = w_i - w_j*s_i/s_j (i!=j).

Leur produit scalaire avec le nouveau profil est identiquement égal à F(a), par substitution. En écrivant w_i=N_i/D0, les numérateurs w'_i, sur le dénominateur D0*s_j, sont p*N_j pour j et s_j*N_i-N_j*s_i pour i!=j. Ils sont tous divisibles par p. Puisque s_j est une unité de D, la partie impaire du nouveau dénominateur commun divise celle de D0/p. Aucune nouvelle obstruction impaire n'est introduite. Le profil de zéro reste nul parce que h(0)=0. L'opération ne présuppose pas de borne sur les magnitudes ni la précision des poids. □

Le critère est suffisant, pas déclaré nécessaire à une purification quelconque. Les nouvelles fonctions peuvent être plus complexes à calculer que les anciennes.

## 3. Construction de la fonction booléenne (D+V)

### 3.1. Critère ordinaire de largeur

Choisir un multiplicateur t non nul modulo p et les représentants signés r_i de t*N_i modulo p dans [-(p-1)/2,(p-1)/2]. Si

    sum_i |r_i| < 2p

et si l'un des |r_j| non nuls est une puissance de deux, le critère du §2 est satisfait.

En effet, r dot a est un multiple de p sur toute la tranche de congruence P_p={a:N dot a=0 mod p}. Sur le cube entier, son minimum est L=sum_i min(0,r_i) et son maximum H=sum_i max(0,r_i). La largeur H-L est strictement inférieure à 2p. Donc les quotients entiers r dot a/p sur P_p appartiennent à au plus deux entiers consécutifs. Plus explicitement, L<=0<=H et le profil zéro appartient à la tranche : le nombre h_0=-ceil(L/p) est 0 ou 1. Le prédicat r dot a/p+h_0 est booléen. S'il vaut 1 au profil zéro, le complémenter. Ainsi h(a)=s dot a/p, avec s=r ou -r. Son coefficient de remplacement reste une puissance de deux signée. □

Pour une dimension inférieure à six, on peut ajouter des coordonnées nulles de poids zéro. Une coordonnée de résidu nul ne peut être retenue comme pivot non nul par le critère ordinaire. Le calcul certifie le critère en dimension six pour tous les premiers impairs possibles de la section 4, hormis un cas explicitement traité ci-après.

### 3.2. Cas exceptionnel : six résidus actifs modulo trois

Pour p=3 et six coordonnées non nulles modulo trois, la largeur des représentants signés vaut six : le critère strict du §3.1 échoue. On dispose néanmoins d'une fonction booléenne appropriée.

Complémenter les coordonnées dont le résidu vaut -1 afin de ramener les six résidus à +1. Noter x'_i les coordonnées obtenues, S=sum_i x'_i et c le nombre de compléments modulo 3. Alors S=c mod 3 sur la tranche initiale, et 0<=S<=6.

* Si c=1 ou 2, S prend deux valeurs possibles c et c+3. Le prédicat (S-c)/3 est booléen.
* Si c=0, S prend les valeurs 0,3,6. Le prédicat S/3-x'_0 est booléen : il vaut 0 à S=0, vaut 1-x'_0 à S=3, et vaut 1 à S=6.

Dans chaque cas, si le prédicat vaut 1 au profil initial nul, le complémenter. Exprimé dans les coordonnées originales, il est alors de la forme s dot a/3, sans terme constant. Les coefficients sont congrus au vecteur initial modulo trois, éventuellement à son opposé. En choisissant le pivot j=1, différent de la coordonnée spéciale 0, on a |s_j|=1. Le lemme d'élimination s'applique. □

Ce traitement n'est pas une hypothèse de fermeture sous la division par trois dans D : la division définit un prédicat entier booléen sur une tranche de congruence, et les poids résultants perdent précisément le facteur trois.

## 4. Réduction exhaustive des premiers et des résidus (D+V)

Soit r=r_R(V)<=6. Les cas r=0 et V constant sont immédiats. Après normalisation, choisir un profil par valeur. La matrice binaire des profils doit avoir rang colonne r, sinon une base de ses colonnes donnerait une représentation réelle plus courte. Un mineur inversible de taille r donne, par la règle de Cramer, des poids rationnels dont le dénominateur commun réduit divise le déterminant de ce mineur.

Pour une matrice binaire carrée A de taille r, construire une matrice de taille r+1 à coefficients +/-1, première ligne et première colonne toutes égales à 1, bloc inférieur droit 1-2A. Par soustraction de la première ligne aux autres, son déterminant est (-2)^r det A. L'inégalité de Hadamard appliquée aux lignes donne

    |det A| <= (r+1)^((r+1)/2) / 2^r.

Pour r<=6, cette borne est strictement inférieure à 15 (pour r=6, 7^7 < 15^2*4^6 ; les cinq autres tailles sont contrôlées directement). Les seuls premiers impairs possibles sont donc 3,5,7,11,13. Il n'est pas nécessaire de classifier tous les déterminants 6x6. Le dénominateur peut contenir des puissances de ces premiers, mais les étapes d'élimination n'introduisent aucun autre premier impair.

Pour chaque p dans cette liste, le critère ordinaire du §3.1 dépend seulement du multiensemble des valeurs absolues des résidus signés initiaux, puisque changer leur signe ou permuter leurs coordonnées ne modifie ni la somme des magnitudes après multiplication par t, ni la présence d'une magnitude puissance de deux. On énumère les suites non décroissantes de six éléments de {0,...,(p-1)/2}, sauf la suite nulle, puis les multiplicateurs t=1,...,p-1. Le nombre de suites est C(6+(p-1)/2,6)-1. Le certificat donne exactement :

| Premier p | Multiensembles non nuls | Exceptions au critère ordinaire |
|---:|---:|---:|
| 3 | 6 | 1 |
| 5 | 27 | 0 |
| 7 | 83 | 0 |
| 11 | 461 | 0 |
| 13 | 923 | 0 |
| Total | 1500 | 1 |

L'unique exception est le multiensemble (1,1,1,1,1,1) modulo 3, traité par le §3.2. Le certificat vérifie en outre chaque choix de signe de chaque représentant trié, sur l'intégralité de sa tranche du cube. La permutation des coordonnées est une bijection de la tranche, et la propriété d'existence est invariante sous cette permutation. Le traitement exceptionnel ne requiert pas un ordre spécifique des six coordonnées. Les dimensions r<6 sont couvertes par ajout de zéros, avec choix d'un pivot actif.

Ainsi, tant que la partie impaire du dénominateur commun n'est pas égale à 1, l'un des deux mécanismes s'applique. Le lemme du §2 la réduit par un facteur premier impair au moins. Elle est un entier positif, donc le processus termine. Les poids finaux sont tous dyadiques ; le nombre de fonctions n'a pas augmenté. On défait la normalisation initiale par les opérations dyadiques inverses et on rétablit la constante. Puisque r_R<=r_D par inclusion des domaines des poids, on obtient l'égalité annoncée. □

La réduction est valable pour des spectres de taille et de magnitude arbitraires. La preuve utilise l'exhaustivité d'une classification modulaire finie ; elle ne repose pas sur une extrapolation de spectres testés. Le théorème est donc de statut D+V selon la distinction des travaux précédents.

## 5. Qualification reproductible

Rejeu : node verification/boolean/verify_dyadic_weight_purification.js.
Certificat : results/boolean/dyadic_weight_purification.json.

Le vérificateur utilise de petits entiers exacts pour la recherche de résidus, BigInt pour les poids rationnels et les vérifications de produits scalaires. Il énumère les 1500 multiensembles décrits, tous leurs choix de signe distincts et les profils de leur tranche de congruence. Pour chaque remplacement, il vérifie la congruence, le pivot de magnitude puissance de deux, la nature booléenne du nouveau prédicat, l'élimination du facteur impair et l'égalité des valeurs sur chaque profil. Le test numérique utilise des numérateurs congrus aux résidus et un dénominateur p. Il vérifie également des purifications successives pour des dénominateurs mixtes et répétés 9,15,21,25,45,65,105,315,429,630, avec 24 cas déterministes par dénominateur et les profils d'évaluation entière correspondants. Ces derniers cas ne sont pas un test de représentativité de spectres IA : certains peuvent avoir peu de profils. La preuve du lemme couvre les numérateurs et dénominateurs quelconques sous ses hypothèses, indépendamment de ce banc.

Résultat PASS_EXACT :

| Contrôle | Nombre |
|---|---:|
| Classes absolues de résidus | 1500 |
| Classes résolues par le critère ordinaire | 1499 |
| Classes exceptionnelles traitées | 1 |
| Essais de multiplicateurs | 80218 |
| Contrôles de prédicats booléens | 457308 |
| Egalités de valeurs après remplacement direct | 455524 |
| Contrôles d'élimination du facteur impair | 62842 |
| Purifications successives complètes | 240 |
| Etapes de purification successive | 647 |
| Egalités lors de purifications successives | 1784 |
| Bornes de Hadamard contrôlées | 6 |

Zéro assertion échouée.

## 6. Portée

Le choix d'une purification par modification des profils plutôt que par recherche exhaustive du spectre est méthodologique. Le modèle autorise des fonctions booléennes libres ; les obstructions à dictionnaire fixé de DYAD-06 restent valides. Aucune garantie de réduction du coût des circuits, de la taille des coefficients, de la précision binaire finale ou du temps d'inférence n'est donnée. Aucun transfert logiciel externe réalisé. L'originalité bibliographique reste à établir. La dimension libre réelle/dyadique au-delà de six est ouverte dans ce développement. Le solveur général de profils optimaux n'est pas achevé. Référentiel normatif FEP inchangé ; relecture indépendante requise.

Prochaine direction : chercher des tranches modulaires de dimension sept ou supérieure qui ne satisfont pas le critère de largeur, caractériser toutes leurs formes affines booléennes, et distinguer l'échec de ce mécanisme de purification d'une véritable séparation des dimensions minimales. Un échec du critère suffisant ne constituerait pas un contre-exemple.
