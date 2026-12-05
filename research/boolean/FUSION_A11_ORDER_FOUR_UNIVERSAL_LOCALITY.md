# FEP × Boole A11 — Obstruction sectorielle et classification universelle de l'ordre quatre

Note non normative prolongeant [A6](FUSION_A6_ORDER_FOUR_CYCLIC_METRIC.md), [A7](FUSION_A7_ORDER_FOUR_LOCAL_UPPER.md), [A8](FUSION_A8_ORDER_FOUR_ODD_LOCAL.md), [A9](FUSION_A9_ORDER_FOUR_EVEN_EXCLUSION.md) et [A10](FUSION_A10_PERIODIC_CANDIDATE_FILTER.md).

## 1. Résultat principal

**Théorème (D).** Pour tout K=2m>=12, aucun mot de longueur m ne représente un élément d'un groupe local d'ordre quatre, quel que soit son rang. La preuve est analytique et ne comporte aucune borne supérieure sur K.

Avec les constructions universelles de A7 et A8 et les petits cas exacts de A3/A6, on obtient la classification complète suivante (DA, car les constructions précédentes utilisent des certificats paramétriques) :

    K<=6 : ordre quatre absent.
    K>=7 :
       c(K,4) = 6 si K=7,
                5 si K=8,
                6 si K=10,
                8 si K=14,
                ceil(K/2) sinon.
       Delta(K,4) = 1 si K=12 ou (K pair et K>=16),
                    0 sinon.
       g(K,4)=c(K,4)+Delta(K,4).

La conjecture paire de A9–A10 est donc résolue. Le nouveau théorème est une impossibilité de localité à longueur m, non une impossibilité d'existence de cycles d'ordre quatre à cette longueur.

## 2. Lemme de perte de rang dans un secteur (D)

Sur C_K avec K=2m, le générateur T_b a un relèvement monotone de degré un sur Z. Ses seules collisions entre entrées distinctes sont les fibres triples de centre b modulo K : {b-1,b,b+1}. Pour m>=6, les autres fibres non vides sont des singletons. Cette propriété découle directement de la règle : +1 sur les m-1 positions précédant b, -1 sur les m-1 positions suivant b, zéro en b et b+m.

Considérer deux trajectoires marquées qui restent distinctes, dont les positions relevées actuelles p<q satisfont q-p<=m, et qui ne subissent aucune immobilité. Considérer un ensemble S de positions distinctes dans l'intervalle entier fermé [p,q], contenant ses deux extrémités. Alors :

* le nombre de points dans son image diminue d'au plus deux ;
* cette diminution ne peut être non nulle que si un représentant du centre b se trouve strictement entre p et q. En effet, pour que deux positions du secteur appartiennent à une même fibre triple, le centre doit appartenir à l'intervalle, et ne peut en être une extrémité puisque les deux trajectoires marquées ne sont pas immobiles ;
* dans ce cas les deux distances au centre sont strictement inférieures à m, et les déplacements des extrémités sont respectivement +1 et -1.

La nouvelle image reste dans l'intervalle fermé des nouvelles extrémités, par monotonie. Puisque celles-ci restent distinctes, la perte du nombre de points strictement intérieurs est exactement celle du nombre de points du secteur fermé. Un secteur ne peut donc perdre des points intérieurs que lors d'une lettre qui fait reculer son extrémité droite, et il en perd au plus deux lors d'une telle lettre. On ne suppose pas que tous les reculs entraînent effectivement deux pertes. □

## 3. Preuve de l'impossibilité universelle (D)

Supposons qu'un mot W de longueur m, de transformation F, représente un élément de groupe local d'ordre quatre. Par A3, l'image I=Im(F) est entièrement périodique et F|I est une permutation circulaire. Toutes ses orbites ont la même longueur, donc quatre. Il existe un entier h>=1 tel que |I|=4h.

Sur la suite ordonnée périodique des points de I, prolongée sur Z avec période spatiale K, le relèvement F agit par une translation d'index entière s. Puisque l'ordre est quatre, s=h*w pour un entier w premier avec quatre. Chacune des orbites de quatre points a un déplacement total w*K. Or la valeur absolue de ce total est au plus 4m=2K. Ainsi w=+1 ou -1. Une réflexion conjugue les transformations et inverse le signe ; on suppose w=+1. L'action sur I est donc une rotation de h indices en sens croissant.

Par la rigidité A9, applicable à chacun des h cycles séparément, **chaque lettre fait avancer exactement trois points de chaque cycle et en fait reculer un seul, sans immobilité**. À toute profondeur, les écarts entre deux représentants consécutifs d'un cycle marqué sont positifs et au plus m.

### 3.1. Inégalité nécessaire sur quatre écarts

Choisir un cycle quelconque parmi les h, et noter ses quatre positions initiales relevées a_0<a_1<a_2<a_3<a_0+K, a_(j+4)=a_j+K. Poser d_j=a_(j+1)-a_j. Comme F(a_j)=a_(j+1) dans le relèvement, la trajectoire j recule exactement (m-d_j)/2 fois.

Le secteur initial fermé [a_j,a_(j+1)] contient d_j-1 points strictement intérieurs du registre entier. Suivre leurs images à travers le mot, en incluant les deux extrémités. Par le lemme de la section 2, le nombre de points intérieurs distincts peut perdre au plus deux par recul de l'extrémité droite. Son nombre final est donc au moins

    d_j - 1 - (m-d_(j+1)).

D'autre part, puisque F est local, toutes ces images appartiennent à I. Le secteur de sortie [a_(j+1),a_(j+2)] contient exactement h-1 points de I strictement intérieurs, car les deux extrémités sont séparées de h indices dans I. Ainsi le nombre final de points intérieurs est au plus h-1. (En fait il lui est égal, puisque la restriction de F à I est bijective, mais la majoration suffit.)

On obtient pour chaque j, sans aucune hypothèse de rang minimal :

    d_j+d_(j+1) <= m+h.

La somme des quatre écarts étant K=2m, l'inégalité appliquée aux deux écarts complémentaires donne également

    d_j+d_(j+1) >= m-h.

Ces deux bornes sont nécessaires pour chaque cycle de I. Elles proviennent du budget total de contractions, et non d'une hypothèse sur le choix des centres.

### 3.2. Contradiction sur la première lettre

Noter b le centre de la première lettre. Les points positifs de I sont au nombre de 3h par rigidité. Ils se trouvent tous dans le même arc entier ouvert de b-m à b, soit les m-1 positions consécutives [b-m+1,b-1]. Les h autres points sont négatifs, et aucun n'est immobile.

Choisir des représentants croissants p_0,...,p_(4h-1) de I de sorte que p_0 soit le premier point positif de cet arc. Les points p_0,...,p_(3h-1) sont exactement les 3h points positifs. Comme F agit par rotation de h indices, les points p_0,p_h,p_(2h),p_(3h) forment un cycle marqué. Pour ce cycle, la borne de la section 3.1 donne

    p_(2h)-p_0 = d_0+d_1 >= m-h.

Il reste h-1 points positifs strictement après p_(2h). Les représentants sont des entiers distincts, donc

    p_(3h-1)-p_(2h) >= h-1.

En additionnant,

    p_(3h-1)-p_0 >= m-1.

Pourtant l'arc positif du générateur T_b a une largeur (différence entre ses représentants extrêmes) égale à m-2. Il impose

    p_(3h-1)-p_0 <= m-2,

contradiction. Cela exclut l'hypothèse locale à la longueur m pour tout h et tout m>=6. □

La distinction entre cardinalité et largeur est essentielle : l'arc positif contient m-1 positions, mais sa largeur n'est que m-2. Il n'y a pas de passage à la limite ni d'argument statistique. La preuve utilise le relèvement entier, la rigidité A9 et les fibres élémentaires. Elle ne s'appuie pas sur les exclusions finies A9–A10 ni sur le banc de la section 5.

## 4. Classification finale (DA)

Pour K=12 et pour tout K pair >=16, A6 donne c(K,4)=m. Le théorème ci-dessus exclut g=m, tandis que A7 donne g<=m+1. D'où g=m+1 exactement. Les trois autres modules pairs admissibles K=8,10,14 ont respectivement c=g=5,6,8 par A3, soit m+1 dans chaque cas. Pour les impairs admissibles, A8 donne g=c. Le tableau du §1 suit. □

## 5. Filtre sectoriel réutilisable et contrôle fini (V)

Avant la preuve universelle, le lemme de la section 2 a permis d'améliorer le parcours comprimé de A10. Pour un état de préfixe de profondeur i, image S, candidats périodiques N et quatre déficits E_j, noter s_j le nombre de points de S strictement à l'intérieur du secteur actuel j. Le nombre de reculs restants de l'extrémité droite est (m-d_(j+1)-E_(j+1))/2. Le nombre final de points intérieurs est donc minoré par

    s_j - (m-d_(j+1)-E_(j+1)).

Toute continuation locale possède le même nombre h-1 de points intérieurs dans chacun des quatre secteurs initiaux, lesquels sont permutés par F. Si J_j désigne le secteur ouvert initial j, alors h-1<=|N inter J_j| pour chacun des quatre secteurs. On peut ainsi exclure le préfixe lorsque

    max_j {s_j - (m-d_(j+1)-E_(j+1))}
      > min_j |N inter J_j|.

Cette condition nécessaire est indépendante des relations de sortie ponctuelles d'A10 et leur est ajoutée. Elle n'exige pas de choisir le rang final. La preuve analytique du §3 est une conséquence plus forte du même budget sectoriel, en utilisant le choix d'un cycle marqué dans l'ensemble périodique complet.

Le certificat exécutable contrôle indépendamment le lemme sur les intervalles fermés entiers de longueur <=m dont les extrémités ne sont pas immobiles et restent distinctes, avec centre zéro par covariance, pour m=3..60. Il vérifie aussi tous les sous-ensembles de ces intervalles contenant leurs extrémités pour m=3..8. Le contrôle arithmétique final de l'obstruction est rejoué pour toutes les valeurs h>=1, 4h<=2m dans le même domaine fini ; ces tests sont des contrôles de cohérence, non la preuve universelle.

Le parcours A10 augmenté du filtre sectoriel est exécuté sur les treize modules 12,16,18,...,38, sans limite de recherche. Pour K=36,38, cela apporte des contrôles exhaustifs supplémentaires du théorème. Pour les autres, il recoupe les exclusions déjà acquises.

| K | Visites A10 | Visites avec filtre sectoriel |
|---:|---:|---:|
| 24 | 1056 | 166 |
| 28 | 14938 | 735 |
| 30 | 25760 | 1238 |
| 32 | 297213 | 9674 |
| 34 | 626676 | 17422 |
| 36 | non exécuté | 93544 |
| 38 | non exécuté | 520116 |

Les volumes sont comparables en nombre de visites du parcours, et non en temps d'exécution ou en coût total. À K=34, la réduction des visites est de 97,22 % ; le nouveau filtre comporte un calcul supplémentaire à chaque visite.

Résultat exécuté : 140360 intervalles contrôlés, 5586 sous-ensembles, 899 contrôles arithmétiques de l'obstruction ; 974 racines, 677 coaccessibles, 59241 états marqués, 224039 extensions marquées, 643059 visites comprimées (dont 450116 exclusions ponctuelles, 83648 exclusions sectorielles et 24974 doublons), 642382 extensions comprimées, 3749464 suppressions de candidats avec multiplicité, 472 comparaisons aux oracles de relations, 643059 contrôles de cohérence marquée, zéro terminal et zéro assertion échouée.

Rejeu : node verification/boolean/verify_order_four_sector_rank.js. Certificat : results/boolean/order_four_sector_rank.json. Le nouveau théorème d'impossibilité est de statut D, la classification complète est DA en raison des constructions antérieures, les vérifications finies sont V. Le choix de développer d'abord le filtre sectoriel est méthodologique ; le résultat analytique rend inutile l'exploration exhaustive de modules pairs plus grands pour l'ordre quatre. Aucune classification universelle n'est revendiquée pour q>=5. Aucun entraînement IA ni transfert logiciel externe. Référentiel normatif inchangé ; relecture indépendante et antériorité bibliographique non établies.
