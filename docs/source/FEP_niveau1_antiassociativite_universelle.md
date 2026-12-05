# FEP — Dissociativité complète universelle et reconstruction des parenthésages

Référentiel : ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1. Recherche indépendante dans le prolongement du chapitre 16 et de la PR #6. Aucun changement de loi. D = démonstration analytique ; V = contrôle fini.

## 1. Spectre fonctionnel et antériorité

Pour K≥5 entier, le résultat de spectre est un corollaire de Csákány et Waldhauser (2000, §§2.4, 2.5, 5.2). Après l’échange de 0 et 1, la loi restreinte aux trois phases contiguës a la table transposée de leur opération 33. Pour K=4, la restriction est une autre loi. La preuve interne ci-dessous sert aussi à la construction des requêtes. [Comparaison des neuf cases, sources et corollaire géodésique](../../research/reconstruction/ANTERIORITE_ET_LECTURE.md)


Pour tout entier K≥4 et n≥2, le spectre associatif fonctionnel est maximal :

$$s_n(f_K)=C_{n-1}=\frac1n\binom{2n-2}{n-1}.$$

Pour K=2 ou 3, la loi est respectivement la projection gauche ou droite, donc s_n=1. La preuve ci-dessous est uniforme pour tous les modules K≥4, sans limite sur n. Elle ne s'appuie ni sur la stabilisation du chapitre 11 ni sur les tests finis du chapitre 16.

## 2. Deux sous-algèbres ternaires

Dans C_K, les trois phases A={0,1,2} forment un sous-magma pour tout K≥4. Les deux tables, lues directement dans f_K(a,b)=a+u_K(b−a) modulo K, sont :

| K≥5 | 0 | 1 | 2 |
|---|---:|---:|---:|
| 0 | 0 | 1 | 1 |
| 1 | 0 | 1 | 2 |
| 2 | 1 | 1 | 2 |

| K=4 | 0 | 1 | 2 |
|---|---:|---:|---:|
| 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 2 |
| 2 | 2 | 1 | 2 |

Appelons 1 la phase neutre (elle n'est pas un neutre bilatéral de l'opération), 0 et 2 les phases actives. Dans les deux tables, 1 agit à gauche comme l'identité et à droite comme un élément absorbant ; sur {0,1} ou {1,2}, l'opération est la projection droite. Pour K≥5, deux phases actives opposées s'annulent ; pour K=4, deux phases actives donnent celle de gauche.

Par induction, la sortie d'un arbre est 1 si sa dernière feuille vaut 1. Sinon elle appartient à {1,a_n} pour K≥5 et à {0,2} pour K=4. En particulier, une interrogation avec des phases dans A ne donne jamais plus de deux résultats possibles pour une entrée fixée.

Aucun sous-magma de deux phases ne peut avoir un spectre associatif maximal : si les deux phases sont voisines, la restriction est une projection droite ; si elles sont antipodales, c'est une projection gauche ; dans les autres cas la paire n'est pas stable (un déplacement d'une unité vers l'autre phase donne une troisième phase). Trois phases constituent donc la taille minimale d'un sous-magma complètement dissociatif de f_K, pour chaque K≥4. Cela ne prétend pas que trois états sont minimaux parmi tous les magmas arbitraires.

## 3. Décomposition par la branche droite et test des frontières (D)

Tout arbre T sur un intervalle de feuilles [l,j] se décompose de façon unique le long de sa branche droite :

$$T=L_1\star(L_2\star(\cdots(L_q\star x_j)\cdots)).$$

Les sous-arbres L_i couvrent des intervalles consécutifs disjoints de [l,j−1]. Leurs dernières feuilles b_1<...<b_q=j−1 constituent l'ensemble B(T) des frontières. Si l=j, l'ensemble est vide. Une fois B(T) et les sous-arbres L_i connus, T est déterminé.

Soit S une partie arbitraire de [l,j−1]. Affectons 0 aux feuilles de S, 2 à x_j et 1 à toutes les autres feuilles de l'intervalle. Chaque L_i est évalué sur {0,1}, donc sa valeur est exactement celle de x_(b_i). Il s'ensuit :

- K≥5 : T vaut 1 si S∩B(T) est non vide, et 2 sinon. Une phase 0 rencontrée dans la branche droite annule 2 ; la valeur 1 qui en résulte est absorbante à droite.
- K=4 : T vaut 0 si S∩B(T) est non vide, et 2 sinon. Une phase 0 rencontrée dans la branche droite remplace 2, puis toute phase 0 ou 1 à gauche conserve cette valeur.

C'est un test exact de présence d'une frontière, pour toute taille du sous-arbre.

## 4. Propagation d'une interrogation locale (D)

Supposons connu un chemin depuis la racine vers un sous-arbre sur [l,j], en termes de décompositions par la branche droite. À chaque niveau, la dernière feuille du bloc parent est distincte de toutes les feuilles du sous-arbre choisi ; les blocs frères sont disjoints. Affectons 1 à tous les blocs frères et une phase active à la dernière feuille de chaque bloc ancêtre.

Pour K≥5, choisissons les phases actives alternativement : 2 au sous-arbre testé, 0 à son parent, 2 au parent suivant, etc. Si le fils donne 1 ou sa phase active p, alors le parent donne respectivement sa propre phase 2−p ou 1. Les blocs frères, tous de valeur 1, n'altèrent pas ce résultat. Le passage d'un niveau échange donc les deux résultats possibles, sans jamais les confondre. Il suffit de connaître la parité du nombre de niveaux pour décoder la réponse à la racine.

Pour K=4, un fils donnant 0 ou 2 conserve sa valeur quand le bloc parent a une dernière feuille active. Les blocs frères de valeur 1 n'altèrent pas cette valeur. Les deux résultats possibles sont directement transmis à la racine.

Ainsi le test de la section 3 peut être exécuté par une interrogation de l'arbre entier, dès lors que le chemin de décomposition vers le sous-arbre est connu. Les deux cas n'utilisent que les trois phases de A.

## 5. Preuve de la dissociativité complète (D)

Prenons deux arbres distincts T,U sur le même intervalle. Si leurs ensembles de frontières diffèrent, choisissons une feuille dans leur différence symétrique et utilisons le test de la section 3 avec ce singleton. Les sorties diffèrent.

Si leurs frontières coïncident, les intervalles des blocs coïncident. Puisque les arbres diffèrent, au moins une paire de blocs homologues diffère. Répéter la recherche dans ces blocs. Le nombre de feuilles décroît strictement et un bloc d'une seule feuille ne peut différer : on atteint nécessairement un couple de blocs dont les frontières diffèrent. On utilise le test singleton dans ces blocs puis on propage la distinction par le chemin commun, conformément à la section 4.

Toute paire d'arbres distincts est donc séparée par une entrée dans A^n. Le nombre de fonctions distinctes atteint le nombre total de parenthésages, C_(n−1), ce qui démontre le théorème. La preuve fournit une entrée séparatrice sans énumérer le domaine A^n.

Par le théorème 7.1 du manuel, l'assemblage FEP complet contient le secteur saturé isomorphe à f_K lorsque tau≤floor(S/2) et phi_0≤1/2. Pour ces profils, dont le profil de référence, l'assemblage complet est également complètement dissociatif pour K≥4 : toute identité de parenthésage universelle se restreindrait au secteur saturé. Il s'agit du spectre fonctionnel et non du spectre ponctuel maximal sur une seule entrée.

## 6. Reconstruction adaptative (D)

Le problème d'interrogation est distinct de nu_n(K) défini dans le manuel : un arbre T est inconnu mais fixe ; une interrogation soumet un vecteur de phases et reçoit sa valeur v_T. Les interrogations adaptatives peuvent dépendre des résultats précédents. Notons q_ad(n,K;A) le nombre optimal d'interrogations dans le pire cas, en restreignant les entrées à A^n.

À la racine, le dernier endpoint j−1 est connu sans interrogation. Parmi les autres indices de [l,j−2], effectuer un test de présence de frontière sur tout l'ensemble ; si le test est positif, subdiviser l'ensemble en deux parties aussi équilibrées que possible et les tester. Les parties négatives sont éliminées ; les singletons positifs sont des frontières. On obtient tous les b_i puis les intervalles des blocs. Répéter dans chaque bloc, en appliquant la propagation de la section 4.

La décomposition récursive est équivalente à un arbre enraciné ordonné à n sommets indexés par les feuilles d'origine, dont la racine est n. Les enfants d'un sommet j sont les dernières feuilles de ses blocs gauches. Chaque enfant apparaît exactement une fois : la somme des nombres d'enfants vaut n−1. Si p frontières optionnelles sont présentes parmi M candidats d'un sommet, la subdivision binaire coûte au plus 1+2p ceil(log_2 n) tests : à chaque profondeur, au plus p parties positives peuvent entraîner deux interrogations supplémentaires. On ne teste pas les ensembles vides. En sommant sur au plus n−1 sommets internes et au plus n−1 frontières optionnelles, on obtient

$$\lceil\log_2 C_{n-1}\rceil\le q_{\rm ad}(n,K;A)\le(n-1)(1+2\lceil\log_2 n\rceil).$$

La minoration résulte du fait que chaque interrogation de A^n donne au plus deux valeurs, donc un arbre de décision de profondeur q a au plus 2^q feuilles. Le nombre d'interrogations optimal est au moins linéaire et au plus O(n log n). Cette borne ne résout pas la croissance exacte de q_ad et ne s'applique pas telle quelle à des interrogations hors A.

## 7. Famille non adaptative de séparation (D)

Il existe également une famille fixée avant toute observation, valable simultanément pour tous les arbres et tous les K≥4.

Choisir un ensemble d'indices actifs contenant n et au moins un autre indice, dont les deux plus petits indices ne sont pas consécutifs. Affecter alternativement 0 et 2 aux indices actifs en terminant par 2 en n ; affecter 1 à tous les indices inactifs.

Dans la preuve de la section 5, l'indice i distinguant les frontières d'un bloc de dernière feuille j ne peut être j−1, qui est obligatoire dans les deux arbres. Les indices actifs de l'entrée séparatrice sont exactement i,j et les dernières feuilles des ancêtres, dans l'ordre croissant. Leurs deux plus petits indices sont donc non consécutifs. Les phases actives alternent ; si nécessaire, la réflexion x↦2−x (automorphisme des deux tables) normalise la phase de la dernière feuille globale à 2. La famille contient ainsi un témoin pour chaque paire d'arbres.

La famille compte exactement 2^(n−2)−1 entrées. En décrémentant de 1 tous les indices actifs sauf le plus petit, on obtient une bijection vers les parties de {1,...,n−1} contenant n−1 et au moins un autre indice. L'inverse rétablit le trou après le plus petit indice.

En conséquence :

$$\nu_n(K)\le 2^{n-2}-1\quad(K\ge4,\ n\ge2).$$

En outre la minoration générale du §15.6 devient inconditionnelle pour n≥3 et K≥4 :

$$\nu_n(K)\ge\left\lceil\frac{\log C_{n-1}}{\log\sigma_n(K)}\right\rceil.$$

Pour des interrogations restreintes à A^n, on dispose de la minoration binaire plus forte de la section 6 même lorsque K≥5. Les deux notions d'interrogation, adaptative et non adaptative, ne doivent pas être confondues.

## 8. Qualification indépendante et portée

Le vérificateur utilise la loi modulaire originale, sans réutiliser la table ternaire comme oracle. Il reconstruit chacun des 6 917 arbres des arités 2 à 10 pour K=4, puis pour K=5, soit 13 834 reconstructions exhaustives ; 480 contrôles supplémentaires utilisent une graine fixe sur n=16,32,64 et K∈{4,5,6,7,8,9,32,101}. La famille fixe de la section 7 est vérifiée exhaustivement pour n=2..8 et K=4,5. Toutes les assertions ont réussi. Les maxima observés de l'algorithme adaptatif pour n=2..10 sont 0,1,3,6,8,13,15,20,24 interrogations. Ce ne sont pas nécessairement les optima.

Reproduction : `python3 verification/FEP_6.0_niveau1_voies/verify_antiassoc_universal.py` (sans -O). Sortie : `results/FEP_6.0_niveau1_voies/verify_antiassoc_universal.txt`.

Positionnement bibliographique : Milton S. Braitt, David Hobby et Donald Silberger, *Completely dissociative groupoids*, Mathematica Bohemica 137(1), 79–97 (2012), https://arxiv.org/abs/1111.4665 et https://dml.cz/handle/10338.dmlcz/142789. Le concept et l'héritage par sous-magma sont classiques. Leur théorème 3.2 donne notamment des conditions suffisantes de dissociativité complète ; le présent argument utilise la décomposition de la branche droite et les tests groupés de frontières. Le mot « antiassociativité » est conservé dans son sens historique du manuel FEP, mais « dissociativité complète » évite la confusion avec la notion plus forte de séparation pour chaque entrée. L’antériorité du cas K≥5 est établie ci-dessus. La priorité des coûts de reconstruction et le positionnement du cas K=4 restent à examiner.

Les résultats portent sur l'identification active d'un arbre fixe à travers des expériences répétées, et non sur la récupération certaine d'une histoire depuis une seule sortie, ni sur un avantage d'apprentissage automatique. Le problème des rangs pairs inférieurs (P), l'optimum de séparation et l'étude de la consolidation hors secteur saturé restent ouverts. Le PDF cumulatif n'est pas modifié dans cette PR ; cette source est destinée à son intégration au manuel unique.
