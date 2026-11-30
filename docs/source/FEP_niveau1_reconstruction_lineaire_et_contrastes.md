# FEP — Reconstruction adaptative linéaire universelle et contrastes tensoriels

Référentiel ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1. Prolonge les PR #16 (dissociativité et reconstruction), #17 (extension signée et entière), #21 (tensorisation), #23 (séparation exacte au module 4), et les travaux de Claude de la PR #18, désormais fusionnée. Aucune loi fondamentale modifiée. D : démonstration ; V : vérification finie.

## 1. Énoncé : reconstruction adaptative pour K≥5 (D)

Notons A={0,1,2}, et q_ad(n,K;A) le nombre optimal d'interrogations adaptatives de A^n nécessaires pour reconstruire un parenthésage fixe inconnu sur n feuilles, dans le pire cas. Pour tout |K|≥5, ainsi que pour K=0 et les limites locales de la PR #17,

ceil(log_2 C_(n−1)) ≤ q_ad(n,K;A) ≤ 2(n−2)+floor((n−2)/2), n≥2.

En particulier, q_ad(n,K;A)=Theta(n), améliorant la borne O(n log n) de la PR #16. Les super-premiers sont couverts, mais l'algorithme ne dépend pas de la primalité. Il n'est pas revendiqué optimal au premier ordre : le coefficient optimal reste entre 2 et 5/2 asymptotiquement. Pour |K|=4, les quatre phases permettent la borne plus forte 2n−5 de la PR #23 (n≥3), donnant q_ad(n,4)~2n ; cette dernière borne n'est pas revendiquée pour des interrogations restreintes à A.

## 2. Interrogation d'un préfixe de branche (D)

Sur A et pour les modules de la section 1, l'opération est L(a,b)=a+sign(b−a). La phase 1 est absorbante à droite et neutre à gauche. Pour une phase active p dans {0,2}, L(a,p)=p si a=1 ou a=p, et vaut 1 si a=2−p.

Utilisons la bijection entre parenthésages et arbres enracinés ordonnés numérotés en postordre 1,...,n, rappelée dans la PR #23. La racine est n. Dans cet arbre, l'évaluation au sommet j est le pli à droite sur les valeurs de ses enfants, avec l'entrée x_j à droite. Elle vaut soit 1 soit x_j ; si x_j est active, elle reste active si et seulement si aucun enfant n'a une valeur active opposée.

Traiter les sommets dans l'ordre décroissant n,n−1,...,1 : c'est un parcours préordre avec les enfants visités de droite à gauche. Après traitement des sommets supérieurs à i, la branche connue de la racine au dernier sommet traité est (v_0=n,v_1,...,v_d=i+1). Le parent de i est nécessairement un sommet v_h de cette branche. En effet, dans le parcours préordre, le prochain sommet est soit un enfant du sommet courant, soit un enfant d'un de ses ancêtres dont le sous-arbre précédent vient d'être entièrement parcouru.

Pour un entier 0≤t≤d, construire une interrogation :
- tous les sommets reçoivent 1, sauf i et v_0,...,v_t ;
- x_i=0 ;
- x_(v_j)=2 si t−j est pair, et 0 sinon, pour 0≤j≤t.

En l'absence de la phase active en i, la valeur au sommet v_t est 2, puis le long de la branche elle alterne entre 1 et 2 : les sommets v_j tels que t−j est pair valent 2, les autres valent 1. Tous les sous-arbres hors de la branche sont neutres. La réponse de référence à la racine est donc B_t=2 si t est pair, 1 sinon.

En présence de x_i=0, le sommet i vaut 0 (tous ses descendants ont un indice plus petit, et sont neutres). Si h>t, son parent est neutre et bloque toute influence. Si h≤t avec t−h impair, le parent est déjà neutralisé par son enfant actif de la branche ; la présence de i ne change rien. Si h≤t avec t−h pair, le parent v_h valait 2 et devient 1. La différence se propage à la racine, en inversant à chaque niveau l'état actif ou neutre, puisque les phases des ancêtres alternent et que tous les autres enfants sont neutres. Ainsi, pour la réponse Y_t de l'oracle, le bit

b_t=[Y_t ≠ B_t]

vaut exactement

b_t=[h≤t et h=t mod 2].

Cette identité est valable même si i est extérieur au sous-arbre v_t : elle tient précisément compte de son rattachement éventuel à un ancêtre plus haut. Elle ne suppose pas connue la totalité des enfants de v_h.

## 3. Algorithme et analyse amortie (D)

Initialiser la branche par n. Pour chaque prochain sommet i, déterminer h comme suit.

Si d=0, h=0 sans interrogation. Sinon interroger t=d−1. Si b_t=1, h a la parité de d−1 ; sinon h a celle de d. Initialiser c=d−1 ou d selon le résultat. Tant que c≥2, interroger t=c−2. Si le résultat est 1, remplacer c par c−2 ; sinon arrêter. À la fin h=c. En effet, à chaque étape h≤c et h a la parité de c, donc un résultat nul pour t=c−2 impose h=c ; à c=0 ou 1 le candidat est unique.

Attribuer v_h comme parent de i, supprimer les d−h sommets de fin de branche et y ajouter i. L'ordre des enfants est retrouvé par leur numérotation en postordre. Répéter jusqu'à ce que tous les sommets soient traités. La bijection de la PR #23 reconstruit alors le parenthésage.

Le premier sommet après la racine est rattaché sans interrogation. Pour chacun des n−2 sommets suivants, le coût est au plus 2+floor((d−h)/2) : une interrogation de parité, floor((d−h)/2) tests réussis en descendant de deux niveaux, et au plus un dernier test nul. Chaque suppression d'un sommet de la branche est définitive ; au total il y a au plus n−2 suppressions (la branche finale contient au moins la racine et le dernier sommet). En sommant, le coût est au plus 2(n−2)+floor((n−2)/2).

La borne inférieure provient de la dissociativité complète et du fait que, pour une entrée fixée dans A^n, la sortie est soit 1 soit l'entrée de la dernière feuille. Un arbre de décision de profondeur q a donc au plus 2^q feuilles. Il faut distinguer C_(n−1) histoires, d'où la minoration et l'ordre linéaire.

La complexité annoncée porte sur le nombre d'interrogations, pas sur le coût en opérations élémentaires ni sur la préparation de chaque vecteur de n phases. Dans une interface matérialisant chaque entrée, le volume de données interrogées peut être quadratique. L'histoire est un arbre fixe réinterrogeable : il ne s'agit pas de récupérer une séquence perdue à partir d'un état unique.

## 4. Rang tensoriel des différences : la primalité n'est pas nécessaire (D)

Reprenons les conventions de la PR #21 sur un corps F quelconque, l'espace vectoriel libre V_K sur les phases, et les applications E_T:V_K^⊗n→V_K. Pour deux arbres distincts T,U, posons Delta=E_T−E_U. Les applications sont équivariantes par rotation (par translation sur Z). La somme des coefficients de Delta est nulle : son image est incluse dans W=ker epsilon, où epsilon(e_a)=1.

Pour tout |K|≥5, la preuve ternaire de dissociativité de la PR #16 donne une entrée de A^n séparant T et U. Leurs deux sorties sont nécessairement 1 et 0 ou 2. Il existe donc dans l'image de Delta un vecteur de contraste de deux phases voisines, ±(e_(a+1)−e_a). Par covariance, toutes ses translatées sont dans l'image. Les différences de voisins engendrent W sur tout corps : pour un module fini, les K−1 différences le long du chemin 0,1,...,K−1 engendrent les différences e_j−e_0, indépendantes. Par conséquent im Delta=W, rang Delta=|K|−1. Sur la droite entière, les mêmes différences engendrent toutes les combinaisons à support fini de somme nulle ; l'image est de codimension 1.

Pour |K|=4, le bit faible de la sortie est fixé par la dernière feuille, d'après la PR #6. Toute différence de deux sorties non égales est donc ±(e_(a+2)−e_a). L'image est incluse dans W_2, défini par les deux sommes de coefficients nulles sur les phases paires et impaires. La dissociativité fournit au moins un tel contraste non nul, et ses rotations engendrent W_2. Ainsi im Delta=W_2, rang Delta=2, sur tout corps, y compris en caractéristique 2. Pour |K|=1,2,3 les différences sont nulles car la loi est associative.

Ce théorème précise le §4 de la PR #21 : le rang maximal avant projection n'est pas une singularité des modules premiers. Il ne faut donc pas l'utiliser comme indicateur de super-primalité. La dichotomie 0 ou p−1 après projection en caractéristique zéro, démontrée par irréductibilité cyclotomique, reste valable pour les premiers ; sa spécificité par rapport à des modules composés doit être examinée pour chaque projecteur et chaque arité.

## 5. Symétrisation complète au module 4 (D)

En caractéristique zéro (ou si n! est inversible), notons Sym_n le projecteur de symétrisation. Pour |K|=4, tout arbre T et tout tenseur pur d'éléments de base,

E_T Sym_n(e_(a_1)⊗...⊗e_(a_n)) = (1/n) sum_i e_(a_i).

Preuve. Distinguer les n occurrences, même si plusieurs phases sont égales, et les permuter uniformément. Conditionnellement à la disposition des bits faibles dans les n positions, le sélecteur de la PR #6 choisit une position déterministe dont le bit faible égale le bit faible de la dernière position. Les occurrences ayant ce bit faible sont réparties uniformément sur les positions correspondantes. La probabilité que chacune d'entre elles soit sélectionnée est donc l'inverse de leur nombre, conditionnellement à cette disposition. La probabilité que le dernier bit faible soit celui de cette classe est précisément son effectif divisé par n. En multipliant, chaque occurrence a une probabilité totale 1/n d'être sélectionnée. L'espérance de la sortie est la moyenne des vecteurs de base. L'égalité de comptage sous-jacente est entière : chaque occurrence est sélectionnée (n−1)! fois parmi les n! permutations. Elle se transporte donc à tout corps où la normalisation existe. Par linéarité,

E_T Sym_n(x_1⊗...⊗x_n) = (1/n) sum_i x_i prod_(j≠i) epsilon(x_j).

En particulier Delta Sym_n=0 pour tous T,U et toutes arités. La symétrisation complète efface exactement toute information de parenthésage au module 4, bien que les évaluations non projetées soient deux à deux différentes. Cela ne signifie pas que les composantes antisymétriques ou mixtes s'annulent.

### Contraste avec K≥5 à l'arité 3

Soit A_3(x,y,z)=(x⋆y)⋆z−x⋆(y⋆z). Sur trois phases consécutives, le calcul ternaire donne

A_3 Sym_3(e_0⊗e_0⊗e_2) = (2/3)(e_0−e_1).

En effet, les trois placements distincts du 2 donnent respectivement 0, e_0−e_1 et e_0−e_1 pour l'associateur. Leurs multiplicités parmi les six permutations sont 2,2,2. Pour |K|≥5 et la droite entière, ce contraste de phases voisines et ses translatées engendrent W, en caractéristique zéro ou en caractéristique >3. Donc im(A_3 Sym_3)=W ; rang |K|−1 en module fini. Au module 4, A_3 Sym_3=0 par le théorème précédent. Il s'agit d'une distinction arithmétique et structurelle entre le module 4 et les autres modules complètement dissociatifs, non entre premiers ordinaires et super-premiers.

## 6. Contrôles indépendants et reproduction (V)

Trois vérificateurs, exécutés réellement, évaluent la loi de phase originale et non les formules de la preuve.

- verify_linear_adaptive.js : 23 713 reconstructions exhaustives pour K=5, n=2..11, 353 834 tests exacts de préfixes ; 1 300 reconstructions supplémentaires sur 13 modules (incluant K=0, −17, −24 et les super-premiers 5,11,17,31,59,127), n=16,32,64,128 ; 157 605 tests de préfixes supplémentaires. La vraie relation parent-enfant est vérifiée indépendamment par lecture de l'arbre.
- verify_tensor_contrasts.js : 6 741 paires distinctes d'arbres, K∈{4,5,6,9,11,17,31}, n=3..6, 4 554 333 différences d'évaluation ternaires ; rang des contrastes translatés vérifié par connexité du graphe des différences ; 124 témoins de l'associateur symétrisé, K=5..128.
- verify_symmetry_K4.js : toutes les entrées de quatre phases pour tous les arbres, n=1..7 ; regroupement par multisets des entrées, vérification entière de l'identité de moyenne, 197 instances arbre/arité, 2 350 484 évaluations modulaires, 81 524 égalités exactes.

Toutes les assertions ont réussi. L'algorithme de reconstruction a utilisé au plus 20 interrogations parmi les 16 796 arbres à onze feuilles, contre une borne générale de 22 ; ce maximum observé n'est pas l'optimum. Les preuves analytiques ne dépendent pas de ces bornes expérimentales.

Reproduction, depuis la racine du dépôt :
`node verification/FEP_6.0_niveau1_voies/verify_linear_adaptive.js`
`node verification/FEP_6.0_niveau1_voies/verify_tensor_contrasts.js`
`node verification/FEP_6.0_niveau1_voies/verify_symmetry_K4.js`

Sorties correspondantes dans results/FEP_6.0_niveau1_voies/. Les scripts JavaScript sont des outils de vérification scientifique indépendants, non des modifications de l'architecture.

## 7. Périmètre et perspectives

L'extension à l'assemblage saturé vaut sous les hypothèses du théorème 7.1 et de la PR #17, par restriction de l'oracle à ce secteur. Pour la loi complète hors de ce secteur, aucun gain supplémentaire n'est démontré.

La conjecture P originale est réfutée (PR #18 et #22) ; P′, le nombre exact non adaptatif pour les autres modules, le coefficient optimal du coût adaptatif pour le sous-magma L, la classification des composantes tensorielles mixtes et une signature exclusive aux super-premiers restent ouverts. La nouveauté bibliographique des résultats spécifiques à FEP reste à établir. PDF cumulatif inchangé. Aucun avantage d'apprentissage automatique revendiqué.
