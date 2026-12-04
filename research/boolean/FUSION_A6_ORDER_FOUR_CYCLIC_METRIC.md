# FEP × Boole A6 — Métrique cyclique universelle de l'ordre quatre

Note non normative prolongeant [A3](FUSION_A3_MARKED_SUBSET_METRICS.md), [A4](FUSION_A4_ORDER_TWO_LOCALITY.md) et [A5](FUSION_A5_ORDER_THREE_METRIC.md). On conserve les définitions c(K,q), g(K,q), Delta(K,q)=g-c, en nombre de générateurs élémentaires.

## 1. Théorème (DA)

Pour tout entier K>=15, la longueur minimale d'un mot possédant un cycle de quatre points est

    c(K,4)=ceil(K/2).

Les cas inférieurs sont exactement : absence pour K<=6 ; c(7,4)=6, c(8,4)=5, c(9,4)=5, c(10,4)=6, c(11,4)=6, c(12,4)=6, c(13,4)=7, c(14,4)=8. Ainsi les quatre exceptions à la formule ceil(K/2) dans le domaine admissible sont K=7,8,10,14.

De plus, pour tout K>=9 avec K=1 mod 4,

    g(K,4)=c(K,4)=ceil(K/2),
    Delta(K,4)=0.

La borne cyclique inférieure est analytique ; les constructions sont certifiées uniformément en K par calcul affine exact et les exceptions par parcours fini. L'ensemble constitue un résultat DA. Aucune classification universelle de g(K,4) dans les trois autres classes de congruence n'est revendiquée.

## 2. Borne inférieure analytique

Pour K>=7, supposons un mot de longueur L<ceil(K/2) possédant un cycle de quatre points. Le relèvement monotone entier du chapitre 17 agit sur la suite ordonnée périodique de ces points par une translation d'index w premier avec 4. La somme signée de leurs déplacements est wK. Comme |w|K<=4L<2K, w=+1 ou -1. Après réflexion éventuelle, prendre w=+1.

Noter a_j les positions initiales relevées, avec a_(j+4)=a_j+K, et d_j=a_(j+1)-a_j leurs écarts, strictement positifs. À profondeur i, poser E_j(i)=i-(x_j(i)-a_j). Les déficits sont non décroissants et vérifient 0<=E_j(i)<=L-d_j, puisque la sortie prescrite est a_(j+1). Par conséquent les écarts courants vérifient

    0 < D_j(i)=d_j+E_j(i)-E_(j+1)(i)<=L.

La stricte positivité vient de l'irréversibilité des collisions et de la monotonie du relèvement. Les quatre écarts ont pour somme K.

Poser m=floor(K/2), h=floor((K-1)/2). Les positions de déplacement +1 à une lettre de cible b sont les h points consécutifs de b-h à b-1 modulo K. Une somme de déplacements >=3 exige soit quatre déplacements +1, soit trois +1 et un déplacement nul. Dans le premier cas, les quatre points sont contenus dans un arc entier de largeur h-1 : un écart consécutif est donc >=K-h+1. Dans le deuxième cas, le point immobile est b, ou (si K pair) b-m. Pour b, tous les points sont contenus dans l'arc [b-h,b] de largeur h ; pour b-m, tous sont contenus dans [b-m,b-1] de largeur m-1=h. Dans les deux cas, un écart consécutif vaut au moins K-h>=m+1.

Ces trois possibilités contredisent D_j<=L, puisque L<=m pour K impair et L<=m-1 pour K pair. Ainsi chaque lettre a une somme de déplacements <=2. En sommant, K<=2L<K, contradiction. Donc c(K,4)>=ceil(K/2). La borne g>=c suit du critère de groupe local d'A3. □

## 3. Constructions universelles de cycles de quatre points

Noter [a..b] le bloc de cibles consécutives a,a+1,...,b, lu de gauche à droite et réduit modulo K. Écrire K=4t+r, t>=4, r dans {0,1,2,3}. Les mots ci-dessous ont exactement ceil(K/2) lettres.

| r | Mot | Cycle, dans l'ordre des images successives |
|---:|---|---|
| 0 | [2t+1..3t-1] [2-t..0] 3 4 | 0,2,4,2t |
| 1 | [2t+1..3t] [3t+2..4t] 0 2 | 0,1,2,2t+1 |
| 2 | [2t+2..3t] [2-t..0] 4 5 6 | 0,3,6,2t+1 |
| 3 | [2t+2..3t+1] [3t+4..4t+2] (4t+2) 2 3 | 0,1,3,2t+1 |

La preuve de réalisation est le certificat symbolique du §5. Les quatre points sont distincts et dans le cercle pour t>=4. Le certificat rejoue leurs trajectoires, y compris le retour du dernier au premier. Il n'est pas nécessaire que le rang de la transformation entière soit quatre pour prouver le minimum cyclique.

### 3.1. Structure analytique des témoins pairs (D)

Une construction équivalente pour K=2m consiste à prendre a=2 si m pair, a=3 si m impair, et n=(m-a)/2. Les quatre écarts initiaux sont (a,a,m-2a,m) ; les quatre points initiaux sont (0,a,2a,m). À chaque lettre, trois points avancent de +1, le quatrième recule de -1. Les indices du point reculant sont successivement 0 pendant n lettres, 1 pendant n lettres, puis 2 pendant a lettres. Le quatrième point ne recule jamais.

Pour chacun de ces blocs, prendre la cible un cran après le point qui précède le point reculant dans l'ordre circulaire. Ce choix donne les blocs [m+1..m+n], [1-n..0], [a+1..2a]. Les trois points positifs occupent un arc de largeur m-a pendant les deux premiers blocs, et de largeur 2a pendant le dernier. Ces largeurs sont <=m-2 dès que m>=3a. Le point négatif est séparé du point précédent par au moins a+2 avant chaque recul ; cet écart est <=m, donc la cible choisie se trouve dans son demi-cercle négatif et n'est ni le centre ni l'antipode. Les collisions sont évitées. Après les trois blocs, chaque point a avancé exactement de son écart initial : m-2n=a, m-2n=a, m-2a, m. Le cycle est donc réalisé. Cette construction analytique vaut déjà pour K=12 et K=18 dans les deux classes paires respectives.

### 3.2. Une famille locale optimale (DA)

Pour K=4t+1, t>=2, la rotation cyclique du mot de la ligne r=1 après son premier bloc fournit

    V=[3t+2..4t] 0 2 [2t+1..3t].

Son image exacte est I={t+1,t+2,3t,3t+1}. Sa restriction à I est la rotation d'un cran dans cet ordre. Il a donc rang quatre, appartient directement à un groupe local d'ordre quatre, et sa longueur est 2t+1=ceil(K/2). Le certificat symbolique vérifie cette affirmation pour t>=4 ; les cas t=2,3 sont rejoués directement. La rotation cyclique d'un mot n'est pas supposée préserver sa localité : la propriété est démontrée pour cette rotation particulière par contrôle de l'image complète.

## 4. Petits modules : minima cycliques exacts (V)

Pour K=5..16, un parcours indépendant du graphe des parties de quatre points marquées par un décalage modulo quatre calcule les minima. Les parties sont ordonnées par leurs représentants ; une lettre n'est conservée que si ses quatre sorties restent distinctes. On contrôle qu'elle agit par un décalage circulaire d'index. Le graphe marqué est celui d'A3, avec quatre décalages et coûts unitaires. Par covariance, chaque racine peut être translatée pour contenir zéro. Le parcours en largeur recherche un retour à la même partie avec décalage impair (1 ou 3). Les expansions à une profondeur supérieure ou égale à une borne déjà réalisée sont omises, mais tout état terminal de profondeur égale est testé. Le calcul conserve un témoin pour chaque minimum réalisé. Si aucun retour admissible n'est atteint, l'ordre quatre est absent. Pour K<=4, la borne de rang du chapitre 17 suffit.

| K | c(K,4) | Témoin cyclique |
|---:|---:|---|
| 5,6 | absent | — |
| 7 | 6 | 4,6,1,3,6,2 |
| 8 | 5 | 4,5,0,0,2 |
| 9 | 5 | 7,5,4,2,1 |
| 10 | 6 | 5,6,7,0,0,2 |
| 11 | 6 | 6,7,9,0,2,3 |
| 12 | 6 | 7,8,11,0,3,4 |
| 13 | 7 | 9,7,6,5,3,2,1 |
| 14 | 8 | 7,8,9,10,12,0,0,1 |
| 15 | 8 | 8,9,10,12,13,0,2,3 |
| 16 | 8 | 9,10,11,14,15,0,3,4 |

L'ordre quatre existe donc exactement pour K>=7. Ce tableau concorde avec A3, mais le nouveau parcours ne réutilise ni les composantes fortement connexes ni les potentiels de ce banc. Il n'établit pas à lui seul les minima locaux ; les valeurs locales de A3 restent valides jusqu'à K=16.

## 5. Certificat affine sans plafond sur K (DA)

Le vérificateur utilise la même arithmétique affine exacte et l'élimination de Fourier-Motzkin que le certificat d'A5. Les paramètres entiers sont t et x, avec t>=4 et 0<=x<K. Les coefficients sont des entiers sûrs, les additions et multiplications étant contrôlées. Les comparaisons strictes entre entiers sont codées avec une marge de un. Les embranchements des lettres et des blocs consécutifs utilisent la règle élémentaire et la formule fermée d'A4 §2.1 ; toutes les cellules rationnellement faisables sont conservées. Pour chaque réduction modulo K, le certificat contrôle d'abord que -2K<=expression<3K, puis énumère les quotients -2..2. La positivité des longueurs de blocs est vérifiée.

Pour les quatre familles cycliques, le certificat vérifie symboliquement les quatre sorties prescrites, sans imposer de contrainte sur les autres points. Pour la famille locale supplémentaire, il propage aussi une entrée arbitraire x et exclut, par infaisabilité rationnelle, toutes les régions de sortie complémentaires à I. Il vérifie ensuite les quatre sorties de la permutation sur I. Ces conditions couvrent tous les paramètres entiers : une cellule rationnellement infaisable ne peut contenir de paramètres entiers, et une cellule faisable n'est jamais écartée sur la seule base d'une approximation numérique. Les cinq familles ont t>=4 pour seule borne inférieure, sans borne supérieure. Les quatre témoins cycliques et le témoin local sont en outre rejoués numériquement sur le domaine fini décrit ci-dessous.

## 6. Qualification et suite

Résultat exécuté : 1964 tests de faisabilité, 10628 combinaisons d'élimination, 1417 embranchements, 462 contrôles de couverture, 85 contrôles de sorties, 106 cellules de couches comptées avec multiplicité. Parcours des petits modules : 1819 racines, 4469608 visites d'états, 45845643 extensions examinées. Rejeu direct pour les 295 modules 7..301 : 28566 lettres, comprenant les témoins cycliques et la famille locale K=1 mod 4. Zéro assertion échouée.

Rejeu : node verification/boolean/verify_order_four_cyclic_metric.js. Certificat : results/boolean/order_four_cyclic_metric.json. La classification de c(K,4) est complète. La classification de g(K,4) est complète pour la classe K=1 mod 4 et les petits modules déjà couverts par A3, mais demeure ouverte ailleurs. En particulier, A3 a établi Delta(12,4)=Delta(16,4)=1 ; aucun résultat universel sur le déficit dans les autres classes n'est déduit des seuls témoins cycliques. Le choix de privilégier la métrique cyclique avant la locale est méthodologique. Aucun entraînement IA ni transfert logiciel externe n'a été exécuté. Référentiel normatif inchangé ; relecture indépendante et antériorité bibliographique non établies.
