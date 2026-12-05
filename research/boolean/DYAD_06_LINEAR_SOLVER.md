# FEP-DYAD 06 — Solveur dyadique exact et purification des représentations réelles

Prolongement non normatif de [DYAD-05](DYAD_05_MINIMAL_WEIGHTED_FUNCTIONS.md). On distingue la dimension affine à fonctions libres, définie sur un spectre de valeurs, et la résolution de poids pour un dictionnaire booléen imposé. Le premier problème exige en général une recherche de profils ; le second est un problème linéaire exact. Ce lot implémente le second pour une matrice entière rectangulaire quelconque et établit deux résultats structurels sur le premier.

## 1. DY10 — Décision et certificats dans Z[1/2] (D)

Noter D=Z[1/2]. Soient A une matrice entière m x n et b un vecteur entier de longueur m. Le cas d'un second membre dyadique se ramène au cas entier en multipliant b et les poids inconnus par une même puissance de deux. Le solveur prend des matrices non vides et des entiers exacts, sans limite théorique sur le nombre de lignes ou de colonnes.

On diagonalise A par opérations élémentaires unimodulaires de lignes et de colonnes :

    U*A*V = B = diag(d_1,...,d_k,0,...),

où U,V sont carrées et inversibles sur Z, les d_i sont non nuls, et k est le rang. Contrairement à la forme normale de Smith canonique, on ne requiert pas la chaîne de divisibilité d_i | d_(i+1). Une diagonalisation suffit à la décision.

### 1.1. Algorithme et terminaison

Dans le bloc résiduel, prendre un coefficient non nul comme pivot et l'amener en haut à gauche par permutations. Pour chaque entrée de la colonne pivot sous le pivot, soustraire un multiple entier de la ligne pivot en utilisant la division entière tronquée. Si le reste est non nul, permuter cette ligne avec la ligne pivot : la valeur absolue du pivot décroît strictement. Reprendre le nettoyage de la colonne. Lorsque la colonne est nulle sous le pivot, effectuer l'opération analogue sur la ligne pivot par opérations de colonnes. Une permutation due à un reste non nul entraîne de nouveau une diminution stricte de la valeur absolue du pivot. Sinon les coefficients hors pivot deviennent nuls. Entre deux diminutions, le nombre d'opérations de nettoyage est fini. Le pivot est un entier non nul : il ne peut décroître en valeur absolue indéfiniment. Le bloc pivot est finalement isolé, et l'on continue sur le bloc restant, sans modifier les blocs déjà isolés. La dimension du bloc décroît. Toutes les opérations utilisées sont inversibles sur Z. L'algorithme termine donc sur toute matrice entière finie.

La construction conserve explicitement U et V. En posant c=U*b et w=V*y, le système Aw=b devient B*y=c.

### 1.2. Trois issues exactes

* Si une ligne nulle de B a un second membre c_i non nul, il n'existe même pas de solution réelle. Une ligne lambda de U fournit le certificat lambda*A=0 et lambda*b!=0.
* Sinon, pour chaque pivot d_i, écrire |d_i|=2^e_i*o_i avec o_i impair positif. Une solution dyadique existe si et seulement si o_i divise c_i pour tout i. En cas d'échec, la ligne lambda de U correspondante fournit un certificat de congruence : lambda*A est nul modulo o_i mais lambda*b ne l'est pas. Pour des poids dyadiques, multiplier par une puissance de deux commune rendrait cette égalité entière, sans changer l'inversibilité de cette puissance modulo o_i. Contradiction. Une solution réelle existe cependant puisque toutes les lignes nulles sont compatibles.
* Si toutes ces conditions passent, calculer y_i=c_i/d_i, mettre les coordonnées libres à zéro, puis w=V*y. Les divisions n'ont que des dénominateurs puissances de deux après annulation des parties impaires. Le solveur restitue un vecteur entier N et un exposant commun p>=0 tels que A*N=2^p*b ; w=N/2^p. La réduction commune par facteurs deux élimine la précision excédentaire de ce témoin, mais ne garantit pas la précision minimale parmi tous les témoins lorsque le noyau est non trivial.

Les trois issues sont mutuellement exclusives et exhaustives. Chaque certificat peut être contrôlé directement par un produit matrice-vecteur ou une congruence, sans rejouer la diagonalisation. Pour le diagnostic réel seul, les lignes nulles sont examinées avant les obstructions impaires. Aucune approximation numérique n'est utilisée. □

### 1.3. Exemple d'obstruction à dictionnaire fixé

Prendre la matrice binaire 4x4 A=J_4-I_4 (zéro sur la diagonale, un ailleurs). Pour b=(1,1,1,1), la seule solution réelle est w=(1/3,1/3,1/3,1/3), non dyadique. Le certificat effectivement retourné est

    lambda=(1,1,1,-2),
    lambda*A=(0,0,0,3),
    lambda*b=1.

La congruence modulo 3 exclut tout poids dyadique. Même en exigeant des valeurs distinctes et des poids réels positifs, le phénomène subsiste : pour b=(4,5,6,7), la solution est (10/3,7/3,4/3,1/3), et le même lambda donne lambda*b=1. Avec les fonctions imposées, changer la précision binaire ne résout pas une obstruction de dénominateur impair.

Ces deux exemples ne sont pas des contre-exemples à l'égalité des dimensions à fonctions libres : dans ce dernier modèle, on peut changer la matrice de profils et les poids.

## 2. DY10a — Purification par densité du spectre (D)

Soit V un spectre dyadique de cardinal v. Supposer qu'une représentation affine réelle à r fonctions existe :

    V inclus dans c+{sum_i w_i*a_i : a_i dans {0,1}}.

Si au moins un poids w_j n'est pas dyadique, partitionner les 2^r profils en 2^(r-1) paires ne différant que par la coordonnée j. Les deux valeurs associées à une paire diffèrent de w_j. Elles ne peuvent donc pas toutes deux être dyadiques, puisque la différence de deux dyadiques est dyadique. Il existe au plus 2^(r-1) profils dont la valeur est dyadique, et donc au plus autant de valeurs distinctes dyadiques.

Par conséquent, si

    v > 2^(r-1),

alors tous les poids de toute représentation réelle à r fonctions sont dyadiques. La constante c l'est aussi, car au moins un profil représente une valeur dyadique. Ce résultat n'exige aucune rationalité préalable des poids réels.

Corollaire : si une représentation réelle atteint la borne de cardinalité r=ceil(log2(v)), elle est automatiquement dyadique (le cas v=1 est trivial). Un écart de dimension réel/dyadique ne peut donc apparaître que dans les spectres non saturés pour lesquels la dimension réelle est strictement supérieure à la borne de cardinalité. □

## 3. DY10b — Egalité des dimensions libre réelle et dyadique jusqu'à quatre fonctions (D+V)

Noter r_R(V) la dimension minimale affine avec poids réels arbitraires et fonctions booléennes libres, et r_D(V) celle avec poids dyadiques. On prouve :

    r_R(V)<=4 => r_D(V)=r_R(V).

Pour v=1, c suffit. Pour v>=2, normaliser le spectre en entiers non négatifs contenant zéro, par translation et multiplication par une puissance de deux, ce qui conserve les deux dimensions. Dans une représentation réelle minimale, choisir un profil pour chaque valeur et complémenter les coordonnées nécessaires pour que zéro ait le profil nul. La constante disparaît. On obtient une matrice binaire A de k=v-1 lignes et r=r_R(V) colonnes avec Aw=d, où d est entier. La matrice doit avoir rang colonne r : sinon un sous-ensemble de colonnes formant une base de son espace colonne donnerait une représentation avec moins de poids réels. Choisir un mineur carré non singulier de taille r. Par Cramer, le témoin réel est rationnel et unique pour cette matrice.

Pour r<=3, les déterminants binaires non nuls ont valeur absolue 1 ou 2 (DYAD-05 pour taille 3, immédiatement pour 1 et 2). Les poids sont donc dyadiques. Pour r=4, tous les déterminants binaires sont dans {-3,-2,-1,0,1,2,3}, vérifié exhaustivement sur les 65536 matrices par le certificat. Si le mineur choisi a déterminant absolu 1 ou 2, le résultat suit déjà. Le seul cas supplémentaire est un dénominateur 3.

Supposer alors que certains poids ne sont pas dyadiques. Ecrire w_i=z_i/3, z_i entiers. Poser t le nombre de z_i non nuls modulo 3. Ainsi 1<=t<=4. Tous les profils effectivement utilisés satisfont sum_i z_i*a_i=0 mod 3. Pour chaque coefficient de résidu 2, complémenter sa coordonnée afin de remplacer son résidu par 1 ; cette transformation est une bijection affine du cube et conserve la dimension affine des profils. Il en résulte une condition de la forme

    sum_(i actif) a_i = c mod 3,

pour un c fixé dans {0,1,2}. Les 4-t coordonnées inactives sont libres.

Si t=1 ou 2, les profils actifs compatibles appartiennent à une seule couche de poids de Hamming fixé (ou sont vides). Leur dimension affine est au plus t-1. Si t=3, soit les poids de Hamming possibles sont 0 et 3, ce qui donne au plus deux profils et une dimension affine au plus 1, soit il n'y a qu'une couche de poids fixé, de dimension au plus 2. Dans tous ces cas, l'ajout des coordonnées inactives donne une dimension affine totale strictement inférieure à 4.

Or l'ensemble des profils initiaux, contenant le profil zéro et les lignes d'une matrice de rang 4, doit avoir dimension affine 4. Il faut donc t=4. Pour quatre coordonnées actives, les poids de Hamming possibles par classe modulo 3 sont {0,3}, {1,4} et {2}. Le dernier cas est contenu dans l'hyperplan de somme 2, de dimension 3. Les deux premiers cas contiennent chacun exactement cinq profils (1+4 ou 4+1). La pleine dimension impose donc que le spectre ait au plus cinq valeurs.

Mais tout spectre dyadique de v<=5 valeurs admet une représentation libre par v-1<=4 indicateurs, d'après DYAD-05. Puisque r_R=4 et r_D>=r_R, on a r_D=4. Le témoin à fonctions imposées peut être non dyadique, mais une autre représentation libre suffit. □

La conclusion est valable pour tout spectre dyadique fini, sans borne sur les magnitudes, et ne repose pas sur une enumeration de tous les spectres à quatre bits. Les deux petites classifications de déterminants nécessaires sont finies et exactes. Le certificat recoupe en plus les 240 classes affines de résidus (80 vecteurs non nuls modulo 3 et 3 seconds membres) : 32 ont dimension affine 4, et toutes contiennent exactement cinq profils. Aucune égalité des dimensions au-delà de quatre n'est démontrée.

## 4. Qualification du solveur

Rejeu : node verification/boolean/verify_dyadic_linear_solver.js.
Certificat : results/boolean/dyadic_linear_solver.json.

Le solveur est exécuté sur toutes les matrices binaires 3x4 et 4x3, avec un second membre entier fixé par dimension, plus des seconds membres construits à partir de poids entiers. Un oracle distinct utilise les diviseurs déterminantaux : pour une matrice de rang k, le pgcd des mineurs d'ordre k mesure l'indice de son réseau de colonnes dans sa saturation entière. Pour la matrice augmentée [A|b], un rang différent exclut l'appartenance rationnelle ; à rang égal, l'indice de l'ancien réseau dans le nouveau est le rapport des pgcd. Le second membre appartient au réseau après localisation en 2 exactement si ce rapport est une puissance de deux. Ainsi, l'égalité des parties impaires des deux pgcd est un critère indépendant de la diagonalisation exécutée. Le cas de rang zéro est traité séparément. Ce raisonnement suit la forme de Smith, ou son interprétation en indices de réseaux.

Le banc énumère aussi les 65536 déterminants binaires 4x4 et compare le solveur à Cramer pour les 120 matrices à déterminant de valeur absolue 3 et un sous-ensemble déterministe des autres matrices inversibles. Des matrices entières signées, rectangulaires, de dimensions 1..6 x 1..7 sont construites avec une graine déterministe et comparées à l'oracle des mineurs. Le calcul est BigInt. Pour chaque exécution, on vérifie U*A*V=B et la forme diagonale. Chaque solution ou obstruction est vérifiée directement.

Résultat PASS_EXACT :

| Contrôle | Nombre |
|---|---:|
| Systèmes résolus ou classifiés | 9677 |
| Solutions dyadiques | 3877 |
| Solutions réelles uniquement | 121 |
| Systèmes incohérents même sur R | 5679 |
| Certificats de diagonalisation | 9677 |
| Certificats de solutions | 3877 |
| Certificats d'obstruction | 5800 |
| Comparaisons aux mineurs / seconds membres construits | 8778 |
| Comparaisons à Cramer | 898 |
| Déterminants 4x4 binaires | 65536 |
| Classes résiduelles contrôlées | 240 |

Zéro assertion échouée. Le nombre de matrices à déterminant 0, +/-1, +/-2, +/-3 vaut respectivement 42976, 20040, 2400 et 120 (signes regroupés).

Le solveur a une preuve de terminaison et de correction sur les matrices entières finies, mais le banc reste borné. Aucun temps de calcul ni complexité polynomiale en taille binaire ne sont revendiqués : les transformations entières peuvent faire croître les coefficients. Le solveur ne recherche pas encore la matrice de profils optimale au-delà de trois fonctions ; il décide le système pour une matrice donnée. Il est donc un composant exact réutilisable du futur moteur de minimisation, pas le moteur complet.

## 5. Portée et prochaine étape

Résultats analytiques D : décision et certificats, purification par densité. L'égalité des dimensions jusqu'à quatre combine ces arguments analytiques et les petites classifications finies de déterminants (D+V). La séparation pour un dictionnaire fixé est vérifiée ; une séparation des dimensions libres au-delà de quatre n'est ni démontrée ni réfutée. Choix méthodologique : diagonalisation entière non canonique plutôt que Smith canonique, conservation des certificats et non minimisation de la précision dans le noyau. Aucun transfert vers SML-GENIUS, SciRust ou FLAT-ATTENTION n'a été exécuté ; aucun avantage de latence ou d'inférence IA n'est mesuré. Les résultats sont des développements mathématiques et leur antériorité bibliographique reste à vérifier. Référentiel normatif FEP inchangé, relecture indépendante requise.

Prochaine étape : étudier si la dimension libre réelle et dyadique peuvent effectivement se séparer pour cinq fonctions ou davantage, en exploitant les profils modulaires associés aux diviseurs impairs des déterminants. Étudier également la minimisation de la précision pour les systèmes sous-déterminés.
