# FEP × Boole A14 — Dilatation entière, classes résiduelles et défaut de périodicité

Note non normative prolongeant [A12](FUSION_A12_ORDER_FIVE_SECTOR_METRICS.md) et [A13](FUSION_A13_ORDER_FIVE_LOCALITY_COUNTEREXAMPLES.md). L'objectif est d'étudier les grands modules sans extrapoler des tables finies de minima. On introduit une opération de dilatation exacte des mots, puis on distingue le déficit de localité des métriques et le défaut de périodicité d'un mot particulier.

## 1. Théorème de dilatation cyclique (D)

Pour K>=3 et n>=1 entiers, noter T_b^(K) le générateur du cercle C_K. Pour un mot W=(b_1,...,b_L), noter W[n] le mot sur C_(nK) obtenu en remplaçant chaque b_j par n répétitions consécutives du centre n*b_j. Sa longueur est nL. Noter F_n sa transformation, F_1 étant celle de W.

Pour tout x dans C_K,

    F_n(n*x)=n*F_1(x) modulo nK.

En effet, si d=(b-x) mod K vaut zéro ou K/2, le point est immobile et le reste après multiplication des coordonnées par n. Sinon, le point x se déplace d'une unité vers le centre b par le demi-cercle le plus court. Sur le registre dilaté, la distance entière au centre dans ce sens est au moins n ; les n répétitions du même centre font parcourir exactement n unités, sans dépasser le centre. La direction reste constante jusqu'à l'arrivée éventuelle à la dernière répétition. On obtient donc l'identité pour une lettre et, par composition, pour tout mot.

La grille des multiples de n est invariante et sa restriction est conjuguée à F_1 par x->n*x. Tout cycle de F_1 est donc conservé avec sa longueur exacte. En particulier, pour tout ordre q réalisable,

    c(nK,q) <= n*c(K,q).

Cette majoration ne repose sur aucun échantillonnage de grands modules. Elle ne s'applique pas automatiquement à g, puisque la localité exige que l'image entière, et pas seulement une sous-grille, soit périodique.

## 2. Décomposition exacte en types résiduels (D)

Considérer une entrée quelconque x=n*a+r, 0<=a<K, 0<=r<n. Dans les coordonnées divisées par n, poser u=a+r/n. Une lettre dilatée correspond exactement au déplacement saturé de longueur un vers le centre :

    d=(b-u) mod K dans [0,K),
    u' = u                         si d=0 ou 2d=K,
         u+min(1,d)                si 0<2d<K,
         u-min(1,K-d)              si 2d>K,
    résultat réduit modulo K.

Cette formule se démontre comme en section 1 : la direction ne change pas avant l'absorption au centre, et n déplacements unitaires sur C_(nK) correspondent à au plus une unité sur le cercle normalisé. La distance à parcourir avant absorption est un multiple de 1/n. En particulier, pour 0<r<n, le point conserve son résidu r lors d'une translation d'une unité ou d'une immobilité, ou rejoint la grille r=0 lors d'une absorption. Il ne peut jamais passer dans un autre résidu non nul. Une fois sur la grille, il y reste.

Les comparaisons d=0, d=K/2, d=1 ou d=K-1 déterminent toutes les branches de cette formule. Pour des centres entiers et un entier a fixé, ces comparaisons ne changent pas à l'intérieur des types suivants :

* K pair : un seul type non nul, 0<r/n<1 ;
* K impair : trois types non nuls, 0<r/n<1/2, r/n=1/2, 1/2<r/n<1.

En effet, les seuils entiers 0,1,K-1 ne peuvent être traversés à l'intérieur d'un intervalle entre deux entiers ; le seul seuil non entier éventuel est K/2, demi-entier lorsque K est impair. Dans une branche sans absorption, le nouvel entier a est obtenu par ajout de -1,0,+1 modulo K, indépendamment de la fraction à l'intérieur du type. Dans une branche absorbante, le nouvel entier est b modulo K et le résidu devient zéro.

Par induction sur les lettres, la transformation d'un mot dilaté sur chaque couche non nulle dépend seulement de son type, et de a. Les couches d'un même type sont donc des copies de la même dynamique, avec des sorties éventuelles vers une grille commune. Aucun transfert entre deux copies n'est possible.

### 2.1. Représentants finis et formules exactes

Pour K pair, le type non nul est représenté par la couche r=1 de F_2, et la grille par F_1.

Pour K impair, les types bas et haut sont représentés par les couches r=1,2 de F_3, et le type médian par la couche r=1 de F_2. La grille est représentée par F_1.

Noter A_0=Im(F_1), P_0=Per(F_1), où Per est l'ensemble des points périodiques. Pour chaque type t, définir :

    G_t = ensemble des entiers a de sortie sur la grille
          à partir de la couche représentative t ;
    A_t = ensemble des entiers a des sorties restant dans cette couche ;
    P_t = ensemble des entiers a périodiques dans cette couche.

Ces trois ensembles sont exactement calculables sur le représentant de taille 2K ou 3K. Pour un n donné, noter m_t(n) le nombre de couches du type t. Si K est pair, m_t=n-1. Si K est impair, les multiplicités des types bas, médian et haut sont respectivement

    floor((n-1)/2), 1 si n pair sinon 0, floor((n-1)/2).

Alors

    rank(F_n) = |A_0 union union_(t:m_t>0) G_t|
                + sum_t m_t(n)*|A_t|,

    |Per(F_n)| = |P_0| + sum_t m_t(n)*|P_t|.

La première formule partitionne l'image selon ses couches disjointes, avec une union (et non une somme) des absorptions sur la grille. La seconde vient de l'invariance de la grille : un point hors grille ne peut être périodique que s'il reste dans sa propre couche pendant toute son orbite. Le test de périodicité est donc indépendant des autres copies de son type.

Il en résulte que rang, nombre de points périodiques et leur différence sont des fonctions affines en n pour K pair et n>=2, et affines sur chaque parité pour K impair à partir de n>=3 (avec n=1,2 calculés directement). Cette propriété concerne la dilatation d'un mot fixé, pas les minima sur tous les mots.

### 2.2. Critère fini universel de localité sous dilatation (D)

Supposer que F_1 possède un cycle d'ordre q>=2. Toutes les orbites périodiques de F_n ont alors longueur q : F_n est circulaire monotone et possède le cycle conjugué sur la grille, donc sa permutation sur l'ensemble périodique est une rotation dont toutes les orbites ont la même longueur.

La localité équivaut exactement à rank(F_n)=|Per(F_n)|, par A3. Les formules précédentes donnent :

* K pair, n>=2 : F_n est local d'ordre q si et seulement si F_2 l'est ;
* K impair, n impair>=3 : F_n est local d'ordre q si et seulement si F_3 l'est ;
* K impair, n pair>=4 : F_n est local d'ordre q si et seulement si F_2 et F_3 le sont.

Pour prouver le dernier point, la condition de localité impose l'absence de toute sortie transitoire dans chacun des trois types présents et dans la grille commune. Cela équivaut aux conditions sur le type médian et sur les deux types latéraux séparément, c'est-à-dire à la localité des deux représentants. Une union d'ensembles de sorties sur la grille ne peut annuler une sortie transitoire. Les autres cas suivent du même argument. Ainsi, tester n=1,2,3 suffit à décider si toutes les dilatations entières d'un mot fixé sont locales. □

## 3. Application à l'ordre cinq

### 3.1. Famille cyclique universelle le long des multiples de 27

Le témoin cyclique minimal d'A13,

    W=(17,18,19,24,25,0,4,5,10,11,12), K=27,

a longueur onze et un cycle de cinq points. Le théorème de la section 1 donne

    c(27n,5) <= 11n pour tout n>=1.

En particulier liminf_(K->inf) c(K,5)/K <= 11/27. Cela ne démontre ni l'optimalité de ce rapport ni une limite sur tous les modules.

### 3.2. Familles locales stables le long de multiples pairs

Le témoin local minimal d'A13 pour K=26, de longueur douze,

    V=(20,21,22,3,3,3,10,11,12,13,18,19),

a rang dix et ordre cinq. Le calcul exact à n=2 donne rang vingt et vingt points périodiques, avec dix points sur chacune des couches. Par le critère de section 2.2 et les formules de rang, toutes ses dilatations sont locales de rang 10n et d'ordre cinq. Donc

    g(26n,5) <= 12n pour tout n>=1.

Les témoins locaux pour K=28 (longueur 14) et K=30 (longueur 14, section 4) vérifient également le critère à n=2 et ont rang 10n après dilatation. Ils donnent g(28n,5)<=14n et g(30n,5)<=14n. Ces familles sont des majorations sur les minima, pas des affirmations d'optimalité. Le meilleur rapport de ces trois témoins est 12/26=6/13. On ne compare pas une majoration cyclique à une majoration locale pour conclure à une minoration de leur différence.

### 3.3. Défaut de périodicité non borné pour une famille de mots (D+V)

Le témoin local minimal de K=27, d'ordre cinq et de rang cinq, est

    U=(17,18,19,20,21,4,25,9,9,10,11,12,16).

Son image est {0,1,4,13,16}, entièrement périodique. Sur les représentants de la section 2, le rejeu exact donne :

| Couche | Entiers des sorties dans la couche | Entiers périodiques |
|---|---|---|
| grille | 0,1,4,13,16 | 0,1,4,13,16 |
| basse (n=3,r=1) | 0,1,4,13,16 | aucun |
| médiane (n=2,r=1) | 0,2,5,14,18 | aucun |
| haute (n=3,r=2) | 0,3,12,15,26 | 0,3,12,15,26 |

Les sorties des couches vers la grille n'ajoutent aucun point à son image (les unions de la section 2 sont contrôlées directement). Les multiplicités donnent pour tout n>=1

    rank(U[n]) = 5n,
    |Per(U[n])| = 5*ceil(n/2).

Ainsi le nombre de points transitoires **dans l'image** du mot est

    D(U[n]) = rank(U[n])-|Per(U[n])| = 5*floor(n/2).

Ce défaut est non borné avec n, bien que U soit initialement local et que l'ordre cyclique cinq soit conservé à chaque échelle. Le phénomène est une obstruction exacte à la conservation de la localité par dilatation naïve. Il est essentiel de distinguer D, qui dépend d'un mot et compte des points, de Delta(K,q)=g-c, qui dépend des minima et compte des lettres. Le résultat ne démontre pas que Delta est non borné. D'autres mots sur C_(27n) peuvent être locaux et plus courts.

## 4. Deux nouveaux minima locaux exacts (V)

Le parcours A13 est prolongé pour K=29,30. Le certificat utilise les mêmes hypothèses analytiques, la normalisation lexicographique des gaps, les relations rétrogrades et le budget de contractions. Les horizons inférieurs à ceil(K/3) sont exclus par A12 ; L=10 est exclu dans les deux cas par A13. Tous les autres horizons strictement inférieurs à c et l'horizon local c sont parcourus intégralement. Les témoins sont rejoués sur la transformation entière.

| K | c(K,5) | g(K,5) | Delta | Rang local |
|---:|---:|---:|---:|---:|
| 29 | 12 | 13 | 1 | 15 |
| 30 | 13 | 14 | 1 | 10 |

Mots de centres, dans l'ordre d'application :

    K=29, cycle : 18,19,20,21,26,0,0,0,5,10,11,12
          local : 15,20,21,22,24,1,2,3,4,10,11,12,13
    K=30, cycle : 18,19,20,21,22,0,1,2,3,9,10,11,12
          local : 24,25,26,1,4,4,12,5,13,14,14,21,22,23

Le témoin local de K=29 a trois cycles de cinq points. Il n'est pas restreint au rang minimal cinq. Sa dilatation n'est pas locale (le certificat fournit notamment son défaut à n=2), contrairement à celle du témoin pair de K=30.

Résultat exécuté : 2331 racines non canoniques rejetées, deux horizons exclus analytiquement, 11095 racines canoniques, 4140 exclusions par fenêtre de rang, 2334366 états marqués, 140 racines locales coaccessibles, 325 visites comprimées dont 301 exclusions, 185 extensions, quatre témoins rejoués en 52 lettres, zéro assertion échouée.

Rejeu : node verification/boolean/verify_order_five_metrics_29_30.js. Certificat : results/boolean/order_five_metrics_29_30.json.

## 5. Contrôle indépendant de la dilatation (V)

Le vérificateur de dilatation applique directement les générateurs entiers au cercle dilaté, et compare la transformation entière aux couches représentatives, non seulement aux statistiques de rang. Les points périodiques sont identifiés par élimination itérative des sommets d'indégré nul du graphe fonctionnel. Pour K=5..8, tous les mots de longueur 1..3 sont testés aux échelles 1..6. Six mots de l'ordre cinq sont testés aux échelles 1..10,16,32, y compris les familles stables et les familles non locales ci-dessus. La formule d'un bloc répété est contrôlée pour chaque entrée des modules K=5..15 et des échelles 1..12 (centre zéro par covariance).

Résultat exécuté : 1402 mots, 8448 dilatations, 60732 vérifications de conjugaison sur grille, 162017 comparaisons sur les couches non nulles, 8448 contrôles de rang et de l'union des images sur grille, 8448 contrôles des ensembles périodiques et de leur cardinalité, 8580 contrôles de blocs, zéro assertion échouée.

Rejeu : node verification/boolean/verify_modular_dilation.js. Certificat : results/boolean/modular_dilation.json.

Les théorèmes de décomposition et de localité sous dilatation sont D ; les tables des représentants et les minima 29,30 sont V. La croissance exacte du défaut D de la famille U résulte du théorème universel et des représentants finis contrôlés, non d'une régression sur les échelles testées. La décision méthodologique est de séparer la croissance des minima de la croissance des transitoires pour éviter une conclusion asymptotique invalide. L'ordre cinq n'est pas classifié universellement ; le maximum connu de Delta pour K<=30 reste deux, et sa croissance reste ouverte. Aucun entraînement IA ni transfert externe. Référentiel normatif inchangé ; relecture indépendante et antériorité bibliographique non établies.
