# FEP — Composante tensorielle standard et reconstruction par les profondeurs

Référentiel ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1. Prolonge les PR #16, #21, #23 et #24. Aucune modification du noyau FEP. Les résultats concernent la linéarisation de la loi de phase. D = démonstration ; V = contrôle fini.

## 1. Énoncé principal (D)

Sur Q, pour tout module effectif M=|K|≥4, ainsi que sur la droite entière (K=0 et limites locales de la PR #17), la restriction des applications E_T: V_K^⊗n → V_K à la composante isotypique standard de S_n, indexée par (n−1,1), distingue tous les C_(n−1) parenthésages de n feuilles (n≥2).

En notation de projecteur central P_std, pour T≠U :

(E_T−E_U) P_std ≠ 0.

Il s'agit d'une distinction fonctionnelle sur un espace de tenseurs, non de l'injectivité d'une seule évaluation, ni de l'indépendance linéaire des applications. La composante isotypique contient éventuellement plusieurs copies de la représentation standard de dimension n−1 ; on ne prétend pas que sa dimension totale soit n−1.

La symétrisation complète annule toutes les différences d'histoires au module 4 (PR #24) ; la première composante non triviale du groupe symétrique suffit pourtant à retrouver toutes les histoires. Pour les autres modules complètement dissociatifs, la composante standard suffit également, indépendamment de ce que conserve la composante totalement symétrique.

## 2. Interrogations à une position distinguée

Pour x,y dans V_K, notons w_i(x,y) le tenseur pur dont la position i contient y et toutes les autres x. Cette notation s'étend à des coefficients polynomiaux en t. Les n tenseurs se permutent sous S_n. L'application du module de permutation Q^n vers V_K^⊗n qui envoie le i-ème vecteur de base sur w_i est équivariante.

Le module de permutation se décompose en la droite triviale et le sous-espace de somme nulle, qui est la représentation standard irréductible de S_n, de type (n−1,1). L'irréductibilité de ce dernier est élémentaire : dans tout sous-espace invariant non nul, choisir un vecteur non constant et soustraire sa transposée pour obtenir un multiple non nul de e_i−e_j ; les permutations engendrent ensuite toutes les différences. La droite constante a une intersection nulle avec la somme nulle sur Q.

Ainsi w_i−w_j et w_i−(1/n)sum_j w_j appartiennent à la composante isotypique standard. La moyenne est exactement Sym_n(w_i), car chaque position du marqueur apparaît (n−1)! fois parmi les n! permutations. Il suffit de travailler avec les différences entre positions marquées : aucun calcul explicite d'idempotent de Young n'est nécessaire.

## 3. Arbre et signature de profondeur

Comme dans les PR #23 et #24, un parenthésage correspond bijectivement à un arbre enraciné ordonné dont les sommets sont numérotés en postordre 1,...,n, la racine étant n. Chaque nœud binaire (L,R) crée une arête de la dernière feuille de R vers celle de L.

Notons d_i la profondeur du sommet i, c'est-à-dire le nombre d'arêtes entre la racine et i. Le vecteur (d_1,...,d_n) détermine le parenthésage : parcourir les sommets en ordre décroissant, qui est le préordre avec les enfants visités de droite à gauche. Maintenir une pile des ancêtres du dernier sommet visité. Le parent du prochain sommet à profondeur d_i est le sommet de profondeur d_i−1 sur la pile ; supprimer les sommets plus profonds, puis ajouter i. L'ordre des enfants est déterminé par les indices. Le pli à droite sur les enfants ordonnés inverse ensuite la correspondance avec les parenthésages.

## 4. Module 4 : formule binomiale exacte (D)

Écrivons les phases a=2h+l, h,l dans {0,1}. Le sélecteur de la PR #23 part de la racine, suit le premier enfant dont le bit faible égale celui du sommet courant, et s'arrête si aucun enfant ne convient. La phase de sortie est la phase de la feuille sélectionnée.

Choisir x(t)=e_0+t e_1, y=e_2, et définir C_i(T;t) comme le coefficient de e_2 dans E_T w_i(x(t),y). L'occurrence i, de bit faible 0, est la seule à porter le bit fort 1. Donc C_i compte les configurations sélectionnant i, avec poids t par bit faible 1 parmi les autres sommets.

Pour sélectionner i, tous les d_i ancêtres de i doivent avoir le bit faible 0. À chaque ancêtre, les enfants précédant l'enfant sur le chemin doivent avoir le bit faible 1. Tous les enfants de i doivent également avoir le bit faible 1 pour que le sélecteur s'arrête en i. Ces contraintes portent sur des sommets distincts ; elles sont nécessaires et suffisantes par la règle du premier enfant compatible.

Notons b_i le nombre total de sommets contraints à 1 (enfants précédents sur le chemin, plus les enfants de i). Les autres n−1−d_i−b_i bits sont libres. Par conséquent :

C_i(T;t)=t^(b_i)(1+t)^(n−1−d_i−b_i).

Le coefficient de t^m est binom(n−1−d_i−b_i,m−b_i), avec zéro hors domaine. Le degré de C_i est n−1−d_i et son coefficient dominant est 1. Le vecteur des profondeurs se lit donc directement dans les degrés de ces polynômes.

La PR #24 donne la symétrisation complète de E_T indépendamment de T. Appliquée à w_i, le coefficient de e_2 dans E_T Sym_n(w_i) vaut (1+t)^(n−1)/n. Ainsi, à partir de la seule restriction de E_T à la composante standard, évaluer w_i−Sym_n(w_i), puis ajouter cette quantité connue. On récupère C_i exactement, donc d_i, puis le parenthésage. Cela démontre le théorème principal au module 4.

Le rang de (E_T−E_U)P_std vaut exactement 2 pour T≠U. En effet, pour un i où les profondeurs diffèrent, la différence de C_i est non nulle ; elle est aussi le coefficient de e_2 de la différence standard. Ce vecteur est supporté sur {0,1,2} et appartient au sous-espace dont les sommes de coefficients sont nulles sur chaque parité (PR #24). Il est donc un multiple non nul de e_2−e_0. La rotation d'une unité donne e_3−e_1. Ces deux contrastes engendrent l'image entière possible.

## 5. Modules M≥5 et droite entière : valuation de l'influence (D)

La sous-algèbre A={0,1,2} a la loi L(a,b)=a+sign(b−a). Dans l'arbre ordonné, le résultat au sommet j appartient à {1,a_j} : si a_j est active (0 ou 2), le résultat reste actif exactement lorsqu'aucun enfant n'a de résultat actif opposé. Si a_j=1, le résultat est toujours 1.

Choisir x(t)=e_1+t(e_0+e_2), y=e_0−e_1, et poser D_i(T;t)=E_T w_i(x(t),y). Le polynôme vectoriel est la différence entre les évaluations avec un marqueur 0 ou 1 en i, les autres entrées étant développées par multilinéarité. Un monôme de degré m correspond à m autres sommets actifs.

Si un ancêtre de i est neutre (phase 1), l'influence du marqueur ne peut parvenir à la racine : son résultat est 1 dans les deux cas. Il faut donc au moins d_i autres phases actives pour obtenir une différence. Au degré exactement d_i, seuls les ancêtres peuvent être actifs ; tous les autres sommets sont neutres. Pour que la différence se propage, chaque ancêtre doit porter la phase opposée à celle de son enfant sur le chemin. Il existe exactement une telle configuration, où les phases alternent à partir du marqueur 0. L'influence commute entre actif et neutre à chaque niveau.

Il s'ensuit :

D_i(T;t)= t^(d_i) v_(d_i) + O(t^(d_i+1)),
v_d=e_0−e_1 si d est pair,
v_d=e_1−e_2 si d est impair.

Ici O signifie seulement que les termes restants ont des degrés strictement supérieurs ; c'est une identité de polynômes, non une approximation numérique. Le coefficient initial non nul vaut ±1 dans la base canonique, donc la valuation en t est exactement d_i. Ce résultat reste valable sur tout corps pour ces polynômes formels.

### Isolation de la composante standard

Les polynômes D_i−D_n proviennent uniquement des tenseurs w_i−w_n, appartenant à la composante standard sur Q. Ils suffisent eux-mêmes à reconstituer les D_i sans utiliser Sym_n :

- D_n est dans la droite engendrée par e_0−e_1, puisque le marqueur est à la racine, dont la valeur ne peut être que 0 ou 1.
- D_(n−1) est dans la droite engendrée par e_1−e_2. En effet n−1 est toujours un enfant direct de n. Le changement de ce marqueur entre 0 et 1 donne à ce sous-arbre seulement des valeurs 0 ou 1. Lorsque la phase à la racine est 0, ni 0 ni 1 ne peuvent l'annuler : le résultat ne change pas. Si la phase à la racine est 1, elle reste neutre. Seule la phase 2 de la racine peut être affectée.

Les deux droites ont une intersection nulle. En particulier, le coefficient de e_0 dans D_(n−1)−D_n est l'opposé du coefficient de e_0 dans D_n, ce qui détermine D_n exactement. On ajoute D_n aux autres différences pour retrouver chaque D_i. Leur valuation fournit toutes les profondeurs, puis l'arbre complet. Cela démontre le théorème principal pour M≥5 et la droite entière.

Pour un corps de caractéristique positive, les différences de positions marquées et cette reconstruction polynomiale restent valables pour M≥5. On ne doit toutefois pas les identifier à un projecteur central isotypique si la représentation n'est plus semi-simple (notamment lorsque la caractéristique divise n!). En caractéristique >n, la décomposition standard précédente s'applique également.

## 6. Rangs de la projection standard (D et V)

Pour M≥5 fini, les différences d'évaluation restreintes à la composante standard ont des vecteurs de contraste non nuls supportés sur trois phases consécutives, par la section 5 (prendre un coefficient polynomial d'une différence entre positions marquées). Leur image est stable par rotation et incluse dans W=ker epsilon.

Sur Q, identifier le vecteur de contraste à un polynôme non nul P(X) de degré ≤2, avec P(1)=0. L'espace engendré par ses rotations dans Q[X]/(X^M−1) a dimension M−deg gcd(P,X^M−1). En effet, le sous-espace est l'idéal engendré par P dans ce quotient, donc celui engendré par le pgcd. Puisque X^M−1 est sans racine multiple sur Q et que P possède déjà la racine 1, la seule autre racine rationnelle possible commune est −1 (les racines de l'unité rationnelles sont 1 et −1 ; si P est quadratique son autre racine est rationnelle). Donc :
- M impair≥5 : rang de (E_T−E_U)P_std = M−1, pour tout T≠U ;
- M pair≥6 : M−2 ≤ rang ≤ M−1.

Dans le second cas, la question est de savoir si toutes les différences standard ont des sommes de coefficients nulles séparément sur les parités. Le test de la section 7 certifie le rang M−1 pour toutes les paires étudiées à M=6, n=3..7 (9609 paires), mais la formule exacte universelle paire reste ouverte. Il ne faut pas transformer ce contrôle fini en théorème.

Sur Z, la même idée donne une image de codimension au plus 2 et au moins 1 : le sous-espace invariant par translations contient l'idéal (P) de Q[X,X^(-1)], dont le quotient a dimension au plus 2 (après retrait d'une éventuelle puissance de X, inversible). La somme totale des coefficients impose au moins une dimension de quotient. On ne tranche pas ici laquelle des deux codimensions est atteinte pour chaque paire.

Ce résultat montre notamment que le rang maximal de la composante standard n'est pas propre aux premiers : il vaut pour tous les modules impairs ≥5, composés inclus. Aucune singularité des super-premiers n'est établie.

## 7. Contrôles indépendants (V)

Deux vérificateurs ont été effectivement exécutés avec la loi modulaire originale, sans utiliser les formules de la preuve pour évaluer les parenthésages :

1. verify_partial_symmetry_depth.js : 2055 arbres au module 4, n=2..9, 3 802 524 évaluations modulaires et 151 718 contrôles de coefficients et de parité ; 784 instances arbre/module pour K=5,6,11,17, n=2..7, 5 928 816 évaluations et 5096 contrôles de valuation et de coefficient dominant. Reconstruction du parenthésage par les profondeurs, comparaison indépendante avec les parents extraits de l'arbre original.
2. verify_standard_component.js : mêmes quatre modules ternaires, n=3..7 ; 5 928 768 évaluations, vérification des supports des deux marqueurs finaux et des signatures centrées D_i−D_n ; 38 436 paires d'arbres. Pour K=6, 9609 paires sur 9609 ont un coefficient de phase 1 non nul dans une différence centrée : un tel contraste ne s'annule pas en X=−1 et engendre W par rotation. Ce test ne constitue pas une preuve pour n≥8.

Toutes les assertions ont réussi. Les deux vérificateurs sont des contrôles complémentaires et non la justification de l'universalité.

Reproduction :
`node verification/FEP_6.0_niveau1_voies/verify_partial_symmetry_depth.js`
`node verification/FEP_6.0_niveau1_voies/verify_standard_component.js`
Sorties correspondantes dans results/FEP_6.0_niveau1_voies/.

## 8. Périmètre et perspectives

La représentation standard de S_n et sa construction à partir du module de permutation sont classiques. Voir par exemple Karen E. Smith, notes de théorie des représentations, §3.1, https://sites.lsa.umich.edu/kesmith/wp-content/uploads/sites/1309/2024/06/rep.pdf ; *Encyclopedia of Mathematics*, Representation of the symmetric groups, https://encyclopediaofmath.org/wiki/Representation_of_the_symmetric_groups (consultés le 30 novembre 2026). La formule binomiale des sélecteurs et la valuation de l'influence pour la loi FEP sont les résultats spécifiques de cette note ; leur antériorité bibliographique reste à établir.

Les interrogations polynomiales portent sur une extension linéaire formelle de FEP ; l'accès à leurs coefficients n'est pas une interrogation ordinaire de phase et peut nécessiter de nombreux calculs ou évaluations. Aucun avantage de compression, mémoire ou IA n'en découle automatiquement. La classification des autres composantes de S_n, les rangs standards pairs universels, les caractéristiques modulaires et l'effet éventuel de la super-primalité restent ouverts. Le PDF cumulatif n'est pas modifié ; cette source est destinée au manuel unique.
