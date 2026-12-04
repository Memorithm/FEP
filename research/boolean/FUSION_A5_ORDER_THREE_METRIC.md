# FEP × Boole A5 — Métrique universelle de l'ordre trois

Note non normative prolongeant [A3](FUSION_A3_MARKED_SUBSET_METRICS.md) et [A4](FUSION_A4_ORDER_TWO_LOCALITY.md). c(K,q) est la longueur minimale d'un mot élémentaire possédant un cycle de longueur q ; g(K,q) est la longueur minimale d'un élément de groupe local d'ordre q. Delta(K,q)=g-c.

## 1. Théorème (DA)

Pour tout entier K>=5, l'ordre trois existe et

    c(K,3)=g(K,3)=5 si K=5,
                  =4 si K=6,
                  =floor(K/2)+2 si K>=7.

En particulier Delta(K,3)=0 universellement. Pour K<=4 l'ordre trois est absent (borne de rang du chapitre 17). La borne inférieure générale est analytique ; les constructions universelles sont certifiées symboliquement, sans plafond sur K, et les petits modules sont traités exhaustivement. Le résultat est donc classé DA.

## 2. Borne inférieure analytique

Écrivons K=2m ou 2m+1. Pour K>=7, supposons un mot W de longueur L<=m+1 possédant un cycle de trois points. Le relèvement monotone de degré un du chapitre 17 agit sur la suite ordonnée périodique des trois points par une translation d'index w premier avec 3. La somme des déplacements des trois points vaut wK. Comme 3L<2K pour K>=7, w=+1 ou -1. Après réflexion éventuelle, prendre w=+1.

Notons x_j(i) les positions relevées au préfixe i, j dans Z, avec x_(j+3)(i)=x_j(i)+K. Les positions initiales sont a_j=x_j(0), les sorties sont a_(j+1). Les écarts initiaux d_j=a_(j+1)-a_j sont positifs et leur somme sur trois indices vaut K. Introduisons les déficits E_j(i)=i-(x_j(i)-a_j). Ils sont non décroissants, 0<=E_j(i)<=L-d_j, car chaque déplacement élémentaire est <=1 et la sortie est prescrite. L'écart courant satisfait

    D_j(i)=x_(j+1)(i)-x_j(i)=d_j+E_j(i)-E_(j+1)(i)<=L.

Les trois écarts sont strictement positifs : une collision modulo K interdirait le cycle final.

Les positions donnant +1 pour un même centre constituent un arc de h=floor((K-1)/2) points consécutifs. Si les trois points avançaient de +1, le complément de cet arc contiendrait un écart entre deux points consécutifs d'au moins K-h+1>=m+2>L. Impossible. La somme des trois déplacements d'une lettre vaut donc au plus deux.

Pour que cette somme soit deux, il faut deux déplacements +1 et un déplacement nul. Le point immobile est au centre b, ou (seulement pour K pair) à son antipode b-m. Les deux autres points sont dans l'arc positif immédiatement avant b.

* Si le point immobile est b, les trois points tiennent dans l'arc fermé [b-h,b] de largeur h. L'écart du centre b au premier des deux points positifs, en parcourant le cercle dans le sens croissant, est >=K-h=m+1. Puisque D_j<=L<=m+1, cet écart doit valoir exactement L. Mais la lettre le ferait augmenter d'une unité (déplacement du point suivant +1, du centre 0), contradiction.
* Si K=2m et le point immobile est l'antipode b-m, les trois points tiennent dans [b-m,b-1], de largeur m-1. L'écart du dernier point positif à l'antipode est >=m+1, donc exactement L. Pour cet indice j, l'égalité D_j=L impose E_j=L-d_j et E_(j+1)=0. La lettre, où le point suivant reste immobile, augmente E_(j+1) d'une unité. Ce déficit ne pourra jamais redevenir nul ; cet écart ne pourra donc plus atteindre L à un préfixe ultérieur.

En module impair, aucune lettre n'a une somme de déplacements égale à deux. La somme totale est alors <=L<K, contradiction avec l'enroulement positif. En module pair, chaque écart peut être l'écart de longueur L associé à une lettre de somme deux au plus une fois. Il y a trois écarts, donc au plus trois telles lettres, et la somme totale est <=L+3<=m+4. Pour m>=5, m+4<2m=K, contradiction.

Ainsi c(K,3)>=m+2 pour K impair>=7 et K pair>=10. K=8, ainsi que K=5,6, sont traités par le parcours exact des petits modules au §4. La borne g>=c suit du critère de groupe local d'A3. □

## 3. Constructions universelles de rang trois (DA)

Noter [a..b] la succession des cibles a,a+1,...,b, réduites modulo K. Pour K=4t+r, t>=4, les mots suivants ont exactement floor(K/2)+2 lettres et sont directement des éléments de groupes locaux d'ordre trois.

| r | Mot | Image finale, parcourue dans le sens de la permutation |
|---:|---|---|
| 0 | 0 [2..t+2] (3t+1) (3t+1) [3t+3..4t-1] 0 | 0,3,2t+2 |
| 1 | [2..t+2] (3t+2) (3t+1) [3t+3..4t-1] 0 1 | 0,1,2t+3 |
| 2 | [2..t+3] (3t+3) (3t+4) [3t+4..4t] 0 0 | 0,2,2t+4 |
| 3 | (2t+1) (2t+2) 0 [2t+4..3t+2] (3t+5) [t+1..2t] | 0,2,2t |

La dernière colonne donne les trois points de l'image I, dans l'ordre I_0->I_1->I_2->I_0. Le rang est donc exactement trois, et chaque mot appartient au groupe local dont le neutre est sa troisième puissance. Il ne faut pas prendre cette puissance pour utiliser le mot comme générateur : le mot lui-même est local.

### 3.1. Certificat affine sans plafond sur t

Pour chaque famille, propager symboliquement la position initiale x, sous les seules contraintes t>=4 et 0<=x<K. Les expressions sont affines en deux paramètres entiers (t,x). Une lettre applique la règle FEP élémentaire ; un bloc de n cibles consécutives applique la formule fermée d'A4 §2.1. À chaque embranchement, on ajoute les inégalités linéaires correspondantes à la cellule de paramètres. La réduction modulo K teste les quotients -2..2, après vérification symbolique de la couverture -2K<=expression<3K. Les longueurs de blocs sont certifiées positives.

Pour chaque cellule finale, on teste l'infaisabilité de chacune des quatre régions complémentaires à l'ensemble des trois images prescrites : avant I_0, strictement entre I_0 et I_1, strictement entre I_1 et I_2, après I_2. Les inégalités strictes entre entiers sont traduites par un écart d'au moins un. Toutes ces régions sont éliminées. Ensuite on rejoue séparément les trois points de l'image et on certifie leurs sorties prescrites par deux tests d'infaisabilité (sortie plus petite, sortie plus grande). Cela prouve l'inclusion de l'image dans I et sa permutation cyclique, donc son égalité avec I.

Le solveur utilise l'élimination de Fourier-Motzkin exacte sur les rationnels comme dans A4 §5.4. Toute cellule rationnellement infaisable est impossible sur les entiers ; une cellule rationnellement faisable est conservée, sans hypothèse d'existence entière. Les calculs de coefficients restent dans le domaine des entiers sûrs de JavaScript, avec contrôles des additions et multiplications. Les quatre familles sont traitées uniformément en t, sans borne supérieure. Ce n'est pas une extrapolation d'un calcul sur quelques modules.

## 4. Petits modules et contrôle indépendant

Pour K=5..15, on explore en largeur le graphe des triples ordonnés de points distincts. La covariance permet de translater un point initial à zéro ; pour tout 0<a<b<K, la racine est (0,a,b), et les deux états terminaux sont (a,b,0) et (b,0,a). Chaque lettre agit sur les trois points, et une collision écarte la transition. Tout cycle d'ordre trois fournit un tel chemin et réciproquement. La distance minimale est donc exacte. Tous les états sont dédupliqués par le triple complet ; seules les expansions à profondeur supérieure ou égale à une borne déjà atteinte sont écartées. Les témoins locaux ci-dessous sont rejoués sur la transformation complète.

| K | c=g | Mot local de rang trois |
|---:|---:|---|
| 5 | 5 | 0,2,4,1,3 |
| 6 | 4 | 2,3,5,0 |
| 7 | 5 | 0,2,3,5,0 |
| 8 | 6 | 0,2,3,4,7,0 |
| 9 | 6 | 4,5,6,0,2,2 |
| 10 | 7 | 2,3,4,5,9,0,0 |
| 11 | 7 | 5,6,0,8,0,3,4 |
| 12 | 8 | 0,2,3,4,5,10,10,0 |
| 13 | 8 | 2,3,4,5,11,10,0,1 |
| 14 | 9 | 2,3,4,5,6,12,13,0,0 |
| 15 | 9 | 7,8,0,10,11,14,4,5,6 |

En complément du certificat symbolique, toutes les constructions sont rejouées sur les K points pour chacun des 297 modules 5..301. Le rang trois, l'ordre trois de la restriction et la longueur attendue sont vérifiés.

## 5. Qualification et portée

Résultat exécuté : 5684 tests de faisabilité, 70499 combinaisons d'élimination, 4142 embranchements, 1270 contrôles de couverture, 272 contrôles de sorties, 334 cellules de couches comptées avec multiplicité. Parcours des petits modules : 451 racines, 280828 visites d'états, 3469401 extensions examinées. Rejeu des 297 constructions : 23240 lettres. Zéro assertion échouée.

Rejeu : node verification/boolean/verify_order_three_metric.js. Certificat : results/boolean/order_three_metric.json. La classification de l'ordre trois est complète pour les modules entiers. Contrairement à l'ordre deux, aucune classe de congruence ne présente de déficit de localité. Cela ne prouve rien sur Delta(K,q) pour q>=4. Le choix de traiter l'ordre trois est méthodologique ; aucun entraînement IA ni transfert logiciel externe n'a été exécuté. Référentiel normatif inchangé. Relecture indépendante et antériorité bibliographique non établies.
