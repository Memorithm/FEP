# FEP — Extension contrôlée de la dynamique par mobilité des phases libres

Référentiel ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1. Prolonge les chapitres 17–18 et les PR #18, #22, #27. Motivation : une compatibilité d'invariants ne garantit pas l'existence d'un chemin. On étudie une nouvelle famille de transitions sur les transformations de phase, distincte du monoïde original M_K. Aucune modification de f_K ni des lois du noyau consolidé. D = démonstration ; V = contrôle fini.

## 1. Compatibilité, accessibilité et invariants

Pour un graphe orienté G=(E,A), un invariant I:E→X constant sur toutes les arêtes est constant le long de tout chemin. L'égalité I(x)=I(y) est donc nécessaire à l'accessibilité de y depuis x, mais n'est suffisante que si chaque fibre de I est fortement connexe. Si la dynamique est irréversible, on peut aussi avoir un ordre de valeurs monotones, et non une égalité.

Une extension conservant I ajoute seulement des arêtes à l'intérieur des fibres de I. L'ajout d'arêtes entre les composantes fortement connexes d'une même fibre peut rendre certains chemins possibles. Les arêtes autorisées et leurs coûts doivent être précisés : l'ajout arbitraire d'une arête x→y serait une solution tautologique. Exemple arithmétique : sur un intervalle entier, ajouter les transitions ±4 entre états appartenant à l'intervalle relie exactement chaque classe de reste modulo 4. Sur le cycle C_K, les pas ±4 engendrent les classes modulo gcd(K,4) ; le reste ordinaire modulo 4 des représentants canoniques est un invariant de ces pas si 4 divise K, mais pas en général. Le reste modulo 4 n'est pas un invariant de tous les pas originaux de FEP.

Nous allons donner une extension locale qui élimine une obstruction démontrée de FEP, tout en préservant d'autres invariants structurels précis.

## 2. Pourquoi ajouter seulement des symétries ne suffit pas (D)

Notons C=Z/KZ, K≥4, T_b(x)=f_K(x,b), M_K le monoïde original engendré par les T_b. Toute rotation ou réflexion g du cycle satisfait g T_b g^(-1)=T_(g(b)), par covariance de la loi de plus court chemin et de son traitement de l'antipode. Le groupe diédral G_K normalise donc M_K.

Tout mot formé des T_b et d'automorphismes diédraux peut être réécrit g f avec g∈G_K et f∈M_K, en utilisant T_b g = g T_(g^(-1)(b)). Réciproquement, tout g f est réalisable dans cette extension. Or ker(g f)=ker(f), car g est bijective. Ainsi cette extension ne rend accessible aucun nouveau noyau. En particulier, les noyaux absents de la PR #22 demeurent absents pour tous les modules pairs concernés. Ajouter des rotations, même arbitraires, ne résout pas ce problème. Ce résultat porte sur l'ajout d'automorphismes diédraux, pas sur l'ajout de permutations quelconques.

## 3. Une modification locale et réversible (définition)

Considérons le graphe des transformations C→C, initialisé par id. On garde les transitions originales f→T_b∘f. On ajoute une seule famille d'arêtes conditionnelles :

S_(x,y): f→s_(x,y)∘f,
où x∈Im f, y∉Im f, y=x±1 mod K,
et s_(x,y) envoie x sur y et fixe tous les autres points.

C'est le déplacement d'un bloc de fibres vers une phase voisine libre. Il est réversible sur les configurations : après le déplacement x est libre et y est occupé, donc S_(y,x) est autorisé et rétablit exactement f. Il préserve le rang, le noyau (toutes les fibres comme ensembles de points du domaine), et l'ordre circulaire des blocs étiquetés. Pour la transformation identité aucun déplacement n'est autorisé puisqu'il n'existe aucune phase libre.

Attention : s_(x,y) n'est pas ajouté comme générateur inconditionnel du monoïde sur C. L'appliquer à une image où y est occupé fusionnerait deux fibres et introduirait potentiellement des transformations de rang K−1. La condition d'activation est une partie essentielle de l'extension. On ne prétend pas préserver chaque invariant du système original, notamment l'admissibilité de l'image en module impair ni le reste modulo 4 de chaque phase.

## 4. Lemme de mobilité (D)

Soit 1≤r<K. Marquons r phases occupées par des étiquettes distinctes. Les déplacements S relient toutes les configurations ayant le même ordre circulaire des étiquettes, sans aucune fusion.

Preuve constructive. Choisir une étiquette de référence. Dans l'ordre circulaire à partir de celle-ci, rapprocher successivement les autres étiquettes vers la précédente en les déplaçant d'un cran vers les phases libres jusqu'à ce qu'elles soient contiguës. On n'a traversé aucune étiquette : le bloc obtenu respecte l'ordre. Il reste à faire glisser le bloc compact à la position de référence absolue 0. Plus généralement, une rotation d'un cran de l'ensemble des r étiquettes se réalise par r déplacements : choisir une phase libre h ; parcourir les positions initiales dans l'ordre h−1,h−2,...,h−K ; déplacer chaque étiquette initialement présente d'un cran dans le sens positif. Sa destination est libre, soit parce qu'elle l'était initialement, soit parce que l'étiquette qui l'occupait a déjà été déplacée. Répéter jusqu'à ce que l'étiquette de référence soit en 0. Cette procédure donne une configuration canonique étiquetée unique. Pour relier deux configurations, aller à la configuration canonique, puis parcourir en sens inverse le chemin canonique de la cible. □

Une majoration simple du coût de ce chemin est 2r(K−r+K−1) déplacements : le compactage déplace chaque étiquette d'au plus K−r crans, puis au plus K−1 rotations de r déplacements sont nécessaires. Ce n'est pas une borne optimale du diamètre.

## 5. Caractérisation exacte de l'accessibilité étendue (D)

Notons E_K l'ensemble des transformations atteignables depuis id dans le graphe étendu.

**Théorème.** Pour tout K≥4, E_K contient exactement :
- l'identité ;
- les K constantes ;
- toutes les transformations préservant l'ordre circulaire de rang 2≤r≤K−2 dont le noyau est admissible, sans restriction supplémentaire sur l'image.

Comme au chapitre 18, un noyau admissible possède une fibre contenant au moins trois positions consécutives du cercle. Les coupures sont les indices i tels que f(i)≠f(i+1) ; leur complément contient donc une paire d'indices consécutifs.

Nécessité. Le premier pas non trivial depuis id est un T_b, de rang K−2, qui fusionne le triplet {b−1,b,b+1}. Les T_b ultérieurs ne peuvent séparer aucune fibre et ne peuvent augmenter le rang. Les déplacements S ne changent pas le noyau ni le rang. L'ordre circulaire est préservé par les T_b et les déplacements S autorisés. L'identité demeure la seule transformation atteignable de rang K.

Suffisance. Pour une cible g de noyau admissible, choisir un premier T_b dont le triplet est dans une fibre de g. Le noyau courant raffine donc celui de g. Tant que les noyaux diffèrent, il existe deux fibres courantes voisines appartenant à une même fibre cible. Soit s le rang courant, au plus K−2. Il y a au moins deux phases libres. Par le lemme de mobilité, placer les deux représentants à fusionner sur 0 et 1, laisser 2 libre, et disposer les autres représentants dans l'ordre circulaire sur les positions 3,...,K−1. T_1 fusionne exactement 0 et 1 parmi les représentants présents, car sa seule fibre non singleton est {0,1,2}. Le rang diminue de un et le noyau reste un raffinement de celui de g. Continuer jusqu'à obtenir le noyau cible. Le lemme de mobilité permet alors de placer les représentants étiquetés sur l'image exacte de g. Si g est constante, procéder de la même façon jusqu'au rang 1, puis déplacer le représentant unique jusqu'à sa phase cible. □

### Accessibilité depuis un état intermédiaire

Pour f,g∈E_K, l'accessibilité dans ce graphe étendu est caractérisée exactement par

f →* g  si et seulement si  ker(f) raffine ker(g).

La nécessité résulte de l'irréversibilité des fusions. Pour la suffisance, si f=id utiliser le théorème ; si f est singulière et les noyaux diffèrent, utiliser la construction de fusion précédente directement à partir de f. Si les noyaux sont égaux, appliquer uniquement la mobilité, puisque les deux images portent les mêmes étiquettes de fibres dans le même ordre circulaire. Le cas constant est inclus. Le cas g=id impose f=id.

Les composantes fortement connexes sont donc exactement les classes de même noyau. Leur condensation, ordonnée par l'accessibilité, est le poset des noyaux atteignables ordonné par raffinement (avec l'égalité comme noyau de l'identité). Au rang r≥2, chaque composante singulière contient r binom(K,r) transformations, car une fois le noyau fixé, toute image de r points et tout alignement circulaire sont possibles. La composante des constantes contient K transformations ; celle de l'identité un seul état.

Cette caractérisation est une propriété de l'extension, pas de M_K. Elle montre exactement quels obstacles sont levés : le placement des représentants et la connexité interne des fibres du noyau. Elle conserve l'impossibilité de défaire une fusion.

## 6. Cardinal exact (D)

E_K est fermé sous composition : la composition conserve l'ordre circulaire et ne peut séparer une fibre de son facteur droit. Si ce facteur est singulier, son noyau admissible et sa borne de rang sont respectés (le noyau peut seulement devenir plus grossier) ; si c'est l'identité, rien ne change. Les constantes sont incluses. E_K est donc un monoïde en tant qu'ensemble de transformations, bien que ses déplacements élémentaires soient conditionnels dans le graphe.

Reprendre la formule du chapitre 18 pour le nombre A(K,r) de noyaux admissibles :

A(K,r)=binom(K,r)−(K/r)binom(r,K−r),

avec binom(r,h)=0 si h>r. La preuve par comptage des trous isolés ne dépend pas de la parité du module. À noyau fixé, on dispose maintenant de toutes les images de r points et des r alignements.

N_ext(K,r)=r A(K,r) binom(K,r), 2≤r≤K−2.

|E_K|=1+K+sum_{r=2}^{K−2} r A(K,r) binom(K,r).

Cette formule vaut pour les deux parités. Elle ne modifie pas les formules de M_K. En particulier, pour K impair, l'ancienne formule contenait A(K,r)^2 et non A(K,r)binom(K,r) : l'extension autorise aussi des images dont les trous sont isolés.

## 7. Contre-exemples de la PR #22 : chemins minimaux (V)

Au module K=16, les ensembles de coupures manquantes C5={0,1,4,6,11} et C6={0,1,4,6,11,13} étaient irréalisables par les seuls T_b. Dans le nouveau graphe :

- C5 : T_1, S_(7,8), T_6, T_12, T_5. Résultat (images de 0 à 15) : (2,2,2,3,5,5,6,6,7,8,10,11,11,13,0,1).
- C6 : T_1, S_(7,8), T_6, T_15, T_13, T_3. Résultat : (1,1,1,2,3,3,4,4,7,9,13,14,14,15,15,0).

Les listes sont dans l'ordre d'exécution (chaque étape postcompose la précédente). Dans les deux cas, un seul déplacement réversible suffit. Le parcours en largeur indépendant, avec coût unitaire pour chaque transition, prouve que les longueurs 5 et 6 sont minimales pour atteindre les noyaux respectifs, pas nécessairement une image prédéterminée. Le premier générateur doit être T_1, car le noyau final ne possède qu'un triplet admissible ; toute fusion incompatible avec C6 peut être écartée, et toute trajectoire vers C5 est également compatible avec C6. Une recherche par niveaux jusqu'à la première apparition de chaque noyau donne exactement les longueurs annoncées. 1630 états découverts, 8846 successeurs examinés. Au moins un déplacement est nécessaire puisque les deux noyaux sont absents de M_16.

## 8. Contrôles et périmètre (V)

Deux vérificateurs indépendants ont été exécutés :

- verify_vacancy_extension.js : énumération exhaustive depuis id pour K=4..9, 244563 états étendus distincts et 3282336 successeurs. Contrôle du rang, du noyau, de l'ordre circulaire et des cardinaux par rang. Construction effective de 590 chemins vers des transformations cibles, dont 50 possèdent les noyaux auparavant inaccessibles de la PR #22 (K pairs 16..64). Le générateur des autres cibles utilise une graine fixe, des noyaux admissibles et des images contiguës. Chaque déplacement est vérifié comme préservant rang et raffinement ; chaque fusion est vérifiée compatible avec la cible. 7170 applications des T_b et 5514807 déplacements, toutes assertions réussies. La construction par configuration canonique est volontairement simple et peut être très coûteuse : elle ne vise pas le plus court chemin.
- verify_vacancy_shortest_K16.js : contrôle indépendant des chemins minimaux vers C5 et C6, avec les statistiques ci-dessus.

Reproduction :
`node verification/FEP_6.0_monoides/verify_vacancy_extension.js`
`node verification/FEP_6.0_monoides/verify_vacancy_shortest_K16.js`

Sorties correspondantes dans results/FEP_6.0_monoides/ (la seconde au format JSON). Aucune CI exécutée pour ce lot.

Sources primaires : [chapitre 18](FEP_niveau1_chapitre18.md), [obstruction universelle des noyaux pairs](FEP_niveau1_obstruction_noyaux_pairs.md). Le vocabulaire de graphe de transitions, de composantes fortement connexes, de recherche en largeur et de raffinement de partitions est classique. L'extension définie ici et sa caractérisation exacte sont des résultats spécifiques à cette construction, dont l'antériorité bibliographique reste à établir. Elle constitue une proposition de dynamique supplémentaire, et non une révision validée de FEP 6.0. Les résultats ne concernent pas l'accessibilité du noyau consolidé complet. La préservation éventuelle d'invariants supplémentaires, la minimisation générale des déplacements ajoutés, et l'étude de défauts topologiques plus fins restent ouvertes. Le PDF cumulatif demeure inchangé.
