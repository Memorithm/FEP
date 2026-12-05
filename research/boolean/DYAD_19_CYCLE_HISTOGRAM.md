# FEP-DYAD 19 — Énumération contrainte par le cycle et comptage direct à trois niveaux

Note non normative prolongeant DYAD-17 et DYAD-18. On conserve les domaines tronqués aux couches de poids 0,q,2q, avec q>=2, 2<=c<=q, n=2q+c, les deux références disjointes, leurs quatre couplages, la graine et la couverture de paires. Le constructeur produit les mêmes profils, dans le même ordre, avec la même règle de décision. Les théorèmes de rigidité héréditaire, de cardinal et de localisation ne sont pas modifiés.

## 1. Résultats (D)

Le nombre total de configurations complètes de couplages à émettre sur le bloc et les n faces, avant filtrage des lignes de la graine et de la couverture, est au plus

    K19=2(n+1)(q+1)^2(c+1),

contre la borne K17=2(n+1)(q+1)^2(c+1)^2 de DYAD-17. On passe d'un majorant O(n^5) à O(n^4) pour les configurations complètes. L'énumérateur ne parcourt plus le produit cartésien des quatre choix d'arêtes actives. Les deux premiers couplages déterminent les possibilités des deux suivants.

Tout candidat cohérent de cette énumération, sur le bloc entier ou une face, possède des numérateurs z_i=q*w_i congrus modulo q et d'amplitude au plus 2q, sur les coordonnées libres. Il existe donc une écriture

    z_i=beta+q*e_i, beta=min_i z_i, e_i dans {0,1,2}.

Cette amélioration des cinq niveaux de DYAD-18 permet de remplacer toute table de comptage par candidat par trois multiplicités d'indices encore disponibles. Une table binomiale commune reste utilisée.

Pour K candidats au plus, la phase corrective peut être réalisée en O(K*n*q*log n) opérations arithmétiques sur les comptes, soit O(n^6 log n) avec le nouveau majorant et q=Theta(n). Cette borne concerne la correction, pas le coût total du constructeur ni un temps CPU mesuré. Les trois multiplicités par candidat et la table binomiale commune utilisent O(K+n^2) cellules de comptage ; il faut aussi conserver les candidats, leurs vecteurs de coefficients, les profils et les autres états du constructeur.

## 2. Décomposition du graphe des couplages (D)

Reprendre une référence I=(i_0,...,i_(q-1)) et son complément ordonné J=(j_0,...,j_(q+c-1)). Les quatre couplages de DYAD-17 sont

    M1={(i_k,j_k):0<=k<q}
    M2={(i_k,j_((k+1) mod q)):0<=k<q}
    M3={(i_k,j_(q+k)):0<=k<c}
    M4={(i_((k+1) mod q),j_(q+k)):0<=k<c}.

Sur une face f=0, prendre une référence ne contenant pas f ; supprimer toutes les arêtes incidentes à f. La preuve vaut aussi sans suppression. Les deux premiers couplages forment un cycle biparti sur I et les q premières coordonnées de J. Si la coordonnée supprimée appartient à ce cœur, c'est nécessairement une coordonnée de J ; le cœur restant est un chemin connexe contenant tout I. Si elle est supplémentaire, le cycle entier reste présent. Les sommets supplémentaires restants de J sont chacun reliés à deux voisins dans I, l'un par M3, l'autre par M4.

Pour une forme booléenne sur la graine, poser b=L(I) dans {0,1}. Sur une arête de i dans I vers j dans J, la différence de coefficients vaut 0 ou sigma=1-2b. Comme l'échange complet survivant de chaque couplage est présent dans la graine, au plus une arête de chacun des quatre couplages est active (différence non nulle), comme dans DYAD-17.

## 3. Énumération exacte en deux étages (D)

Il suffit d'étudier le signe sigma=+1 pour déterminer la cohérence des différences : pour sigma=-1, changer leur signe. Choisir aucune arête active ou une arête active dans chacun de M1 et M2. Il y a au plus (q+1)^2 choix. Propager les différences sur un arbre couvrant du cœur, à partir de la valeur relative zéro d'une coordonnée racine de I. Vérifier les arêtes restantes ; rejeter une incompatibilité. La connexité du cœur assure que ses valeurs relatives sont alors entièrement déterminées.

Pour un sommet supplémentaire j, soient x et y les niveaux des deux voisins (respectivement par M3 et M4) et z celui de j. Avec sigma=+1, on exige

    z-x dans {0,1}, z-y dans {0,1}.

Si x=y, les seules possibilités sont z=x (aucune arête active) ou z=x+1 (les deux arêtes actives). Si x=y+1, z=x est forcé et seule l'arête M4 est active. Si y=x+1, z=y est forcé et seule l'arête M3 est active. Une différence de magnitude supérieure à 1 est incompatible. Comptabiliser les arêtes forcées de M3 et M4 : plus d'une dans l'un des couplages interdit la configuration. Les choix égaux ne peuvent consommer deux arêtes actives que si aucune arête n'est forcée dans les deux couplages. Dans ce dernier cas, choisir soit aucun sommet supplémentaire actif, soit un unique sommet à voisins égaux. S'il y a une arête forcée, tous les sommets à voisins égaux doivent rester inactifs.

Ainsi, pour chaque choix des deux premières arêtes, il existe au plus c+1 prolongements des deux autres couplages, tous cohérents par construction. Aucun autre prolongement n'est admissible. Réintroduire les deux valeurs de b, donc les deux signes, et reconstruire les coefficients à partir des différences comme dans DYAD-17. On a au plus 2(q+1)^2(c+1) configurations complètes par domaine. La propagation sur un cœur puis l'examen des sommets supplémentaires demandent O(n) opérations par choix initial ; émettre, reconstruire et filtrer chaque configuration complète demande également un temps polynomial. Le filtrage par la graine et la couverture reste inchangé.

Cette preuve est une bijection entre les configurations cohérentes de l'ancien produit cartésien et celles émises ici : les deux premières arêtes sont les mêmes, et la classification des sommets supplémentaires est nécessaire et suffisante. Elle ne modifie pas les candidats compatibles. En particulier, les répétitions éventuelles d'une forme provenant de domaines différents ne sont ni fusionnées ni repondérées ; la fonction objectif de DYAD-17 est conservée.

## 4. Théorème des trois niveaux (D)

Orienter le parcours du cycle du cœur de telle sorte que les arêtes M2 soient parcourues de I vers J et M1 de J vers I. Pour sigma=+1, les arêtes actives de M2 contribuent +1 et celles de M1 -1. Sur un arc simple du cycle, ou un segment du chemin après suppression d'une coordonnée du cœur, au plus une arête de chaque type est active. La différence entre les niveaux de deux sommets du cœur est donc dans {-1,0,1}. Le cœur possède des niveaux entiers relatifs d'amplitude au plus 1.

Par la classification de la section 3, chaque sommet supplémentaire se situe entre le minimum des niveaux du cœur et son maximum augmenté de 1. L'amplitude des niveaux de toutes les coordonnées libres est donc au plus 2. Le changement de signe pour b=1 ne change pas cette amplitude. La normalisation précédente z_i=q*w_i, z_i entiers congrus modulo q (DYAD-18), donne les trois niveaux annoncés, même si la forme est ultérieurement rejetée par le filtrage.

Pour un profil a de poids q sur les indices libres, on conserve l'identité

    L(a)=beta+sum_i e_i*a_i.

La booléanité équivaut exactement à ce que la somme des niveaux sélectionnés soit -beta ou 1-beta.

## 5. Comptage direct par trois multiplicités (D)

Dans un suffixe des indices encore disponibles pour un candidat, soient m0,m1,m2 les nombres d'indices des niveaux 0,1,2, respectivement, sans compter la coordonnée de face. Noter H_m(k,s) le nombre de sélections de cardinal k dont la somme des niveaux vaut s.

Si j indices de niveau 2 sont sélectionnés, il faut sélectionner s-2j indices de niveau 1 et k-s+j indices de niveau 0. Tous ces choix sont indépendants à l'intérieur de leurs classes d'indices distincts. Par partition selon j,

    H_m(k,s)=sum_j C(m2,j)*C(m1,s-2j)*C(m0,k-s+j),

avec C(m,k)=0 pour k hors de [0,m]. Les limites exactes de sommation sont

    max(0,ceil((s-m1)/2),s-k) <= j
       <= min(m2,floor(s/2),m0+s-k).

Si k<0, k>m0+m1+m2, s<0 ou s>2k, la valeur est zéro. Une somme vide vaut également zéro. Cette formule est exacte pour les indices étiquetés, y compris si certains niveaux sont absents. Elle ne suppose aucune indépendance statistique entre les candidats.

Les coefficients binomiaux C(i,j), 0<=j<=i<=n, sont calculés une seule fois par Pascal avec des entiers exacts. La somme a O(q) termes quand k<=q. Les trois multiplicités sont initialisées en un parcours des coordonnées ; retirer une coordonnée d'un suffixe consiste uniquement à décrémenter la multiplicité de son niveau (sauf pour la coordonnée de face, déjà absente).

Pour un préfixe sélectionné de somme p et de cardinal k, les deux comptages booléens du choix suivant b sont

    H_m(q-k-b,-beta-p-b*e_i)
    + H_m(q-k-b,1-beta-p-b*e_i),

où m est l'histogramme du suffixe après retrait de la coordonnée i. Comme dans DYAD-18, une face dont la coordonnée interdite est déjà sélectionnée ne contribue plus aux rejets. Soustraire les comptages booléens du nombre total de complétions autorisées, sommer sur tous les candidats et comparer exactement les fractions d'espérance conditionnelle. Les deux numérateurs et dénominateurs sont identiques à ceux calculés à l'aide des tables roulantes. La règle de départage déterministe est conservée.

Par induction sur les bits de chaque profil et sur les étapes correctives, le nouveau constructeur produit exactement les mêmes profils que DYAD-17 et DYAD-18, dans le même ordre. Le rejet d'au moins 1/120 des candidats à chaque étape et le nombre O(log n) d'étapes restent valables. La preuve couvre toute la plage q>=2, 2<=c<=q, indépendamment du banc fini.

## 6. Complexité et portée du gain (D)

La correction utilise au plus K19 candidats, O(n) décisions par profil et O(q) termes par comptage, avec un nombre constant de comptages par candidat et décision. Les initialisations et retraits d'indices coûtent O(K19*n) opérations par profil. Avec O(log n) profils correctifs au plus, la borne de la phase corrective est O(K19*n*q*log n)=O(n^6 log n) opérations arithmétiques. La construction de Pascal demande O(n^2) additions, et les coefficients de comptage ont O(n) bits. Les numérateurs agrégés et produits croisés ont une longueur binaire polynomiale. Le filtre des candidats sur les profils de la graine et de la couverture doit toujours être effectué ; on ne revendique pas cette borne pour l'intégralité du constructeur.

Le stockage des comptes par candidat est désormais trois multiplicités, contre O(q^2) cellules de distribution pour le comptage roulant. Une table commune de (n+1)(n+2)/2 coefficients binomiaux reste présente. Le stockage des vecteurs de coefficients, masques, graphes, sommes de préfixes, drapeaux et listes de candidats est distinct. En particulier, O(K19+n^2) est la borne du stockage des comptes, et non de la mémoire totale du constructeur. Les numérateurs de coefficient et indices sont des entiers machine exacts dans les cas exécutés ; les grands masques et les comptes sont des BigInt. Une implémentation à largeur non bornée doit assurer l'absence de débordements des indices.

La réduction du nombre de configurations complètes et du stockage logique ne donne pas un facteur de vitesse ou de RAM mesuré. Le nouveau comptage effectue des produits de coefficients binomiaux au lieu des additions et soustractions de tables roulantes ; le coût réel de ces opérations doit être mesuré séparément. Le changement d'ordre d'énumération ne change pas les sommes exactes des candidats.

## 7. Qualification (V)

Rejeu : node verification/boolean/verify_dyadic_cycle_histogram.js.
Certificat : results/boolean/dyadic_cycle_histogram.json.

Le vérificateur conserve les dix couples (q,c) de DYAD-18, jusqu'à n=36. Pour chacun des 336 domaines examinés (bloc et faces, construction et rejeu final), il vérifie la connexité du cœur, sa cohérence, sa largeur de niveaux, puis les prolongements des sommets supplémentaires. Il rejoue aussi l'ancien produit cartésien des quatre couplages en oracle de qualification, compare exactement le nombre de configurations cohérentes et les multiensembles des candidats compatibles (clés de numérateurs triées, sans fusion de doublons). Cette énumération ancienne n'est pas nécessaire au constructeur optimisé. L'oracle exhaustif de base pour n<=12 est également conservé.

Le compteur de rejets pour incompatibilité du cœur est positif (1152). Aucun rejet par l'étape de budgets forcés supplémentaires n'a été observé sur les cas testés ; la branche de rejet défensive n'est donc pas qualifiée par un cas négatif de ces dix blocs. La preuve générale de la section 3 ne repose pas sur son exécution.

Pour le comptage direct, un oracle indépendant énumère tous les sous-ensembles d'indices étiquetés pour les 216 triplets (m0,m1,m2) dans [0,5]^3, soit 250047 sous-ensembles au total. Il compare toutes les sommes et cardinaux, avec des cibles hors domaine, et les masses binomiales. Sur les blocs, chaque décision conserve l'espérance par produits croisés et chaque rejet est rejoué sur les candidats réels.

Le certificat relit le JSON de référence de DYAD-18 sans modification. Les 1240 profils ordonnés, les cardinaux, graines, couvertures, candidats initiaux, ajouts et suppressions sont identiques. Les 45 corrections et 1035 décisions sont reproduites. Les champs relatifs aux anciennes tables et aux anciens compteurs de choix ne sont pas présentés comme identiques : on compare la formule du nombre brut ancien, et on rapporte les nouveaux compteurs séparément.

| n | Anciens choix initiaux | Configurations cohérentes émises | Pic roulant DYAD-18 | Nouveau pic de multiplicités |
|---:|---:|---:|---:|---:|
| 6 | 594 | 118 | 0 | 0 |
| 8 | 1516 | 280 | 36 | 12 |
| 9 | 3104 | 368 | 0 | 0 |
| 10 | 3154 | 622 | 192 | 48 |
| 12 | 10850 | 842 | 0 | 0 |
| 14 | 18908 | 1400 | 180 | 36 |
| 15 | 18038 | 2330 | 1188 | 198 |
| 20 | 65618 | 6122 | 4320 | 540 |
| 28 | 202882 | 24010 | 22608 | 1884 |
| 36 | 461042 | 62186 | 63936 | 3996 |

Les pics sont des nombres de cellules ou de multiplicités par candidat, hors table commune, et non des octets. À n=36, 3996=3*1332, soit 16 fois moins d'entrées par candidat que les 63936 cellules roulantes observées dans DYAD-18. La table commune de Pascal possède 703 coefficients dans ce cas. L'ancien pic de DYAD-17, reconstruit par DYAD-18, était de 1535332 cellules. Il ne faut pas assimiler les compteurs d'une histogramme à des BigInt de même taille, ni en déduire une diminution de mémoire physique.

PASS_EXACT : 34288 paires de choix du cœur (les deux passages cumulés, avant réintroduction des deux signes), 33136 paires cohérentes, 196556 configurations cohérentes émises sur les deux passages, dont 98278 au premier, contre 785706 choix bruts initiaux et autant au rejeu ancien. Les contrôles de largeur des niveaux se répartissent en 672 de largeur 0, 141488 de largeur 1, 54396 de largeur 2. 336 multiensembles comparés, 2238 candidats compatibles non triviaux au total dans ces comparaisons, 7695 histogrammes, 215601 retraits contrôlés, 810944 requêtes de comptage, 668872 termes binomiaux, 36828 requêtes de l'oracle des histogrammes, 1836 masses binomiales vérifiées, 100 champs de cas et 13 compteurs communs identiques au certificat DYAD-18, 1240 profils identiques, zéro assertion échouée.

## 8. Intégration et limites

Le choix de séparer le cœur cyclique des sommets supplémentaires et d'employer la formule binomiale à trois niveaux est méthodologique. Le lot conserve la construction et le profil exact de dimension sur les anneaux de coefficients. Les minima exacts de cardinal, une borne plus fine du nombre de configurations cohérentes, et les coûts logiques et physiques restent à étudier. Aucun benchmark chronométré ou mesuré en RSS, aucun port Rust qualifié, aucun transfert externe vers un autre dépôt Memorithm, aucune revendication de gain IA. Le référentiel normatif FEP reste inchangé. Relecture indépendante requise.

#113 fusionnée après CI verte au SHA 48778f1be94e8d979b6a029c291bb4c7ef915b13. #114 retargetée vers main puis réconciliée au SHA 5588b68100005bb1bb2dacdebd71433d810f2224, avec 63 entrées JSON conservées. Ce lot est empilé sur ce SHA de #114 afin de préserver les certificats antérieurs et la qualification en cours. Les dépendances doivent être intégrées avec leurs contrôles obligatoires avant fusion.

