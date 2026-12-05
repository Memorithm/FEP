# FEP-DYAD 22 — Représentation par intervalles et évaluation préfixe des candidats

Note de recherche non normative prolongeant DYAD-19 à DYAD-21. Les références, couplages, profils, couverture, candidats avec leurs multiplicités, comptage et départages restent inchangés. Le lot compresse les coefficients et accélère asymptotiquement leur évaluation, sans prétendre réduire le nombre de candidats admissibles.

## 1. Théorème (D)

Pour q>=2, 2<=c<=q, n=2q+c, conserver les références contiguës I1={0,...,q-1}, I2={q,...,2q-1}, et les compléments ordonnés par indices croissants, comme dans le constructeur de référence. Sur le bloc entier ou une face f=0, toute configuration cohérente de l'énumérateur cyclique possède un vecteur de numérateurs z_i=q*w_i, sur les coordonnées libres, représentable par au plus 11 intervalles constants dans l'ordre des indices originaux. La coordonnée de face peut être remplie par la valeur de son voisin de gauche, ou de droite si elle est en première position, et signalée séparément comme interdite : ce remplissage ne crée aucune rupture supplémentaire.

Ainsi un candidat peut être stocké sous forme de O(1) mots entiers d'indices et de coefficients, au lieu de O(n) mots. Les valeurs des mots ont une longueur binaire O(log n) sous les bornes de DYAD-17. On ne prétend donc pas à un stockage constant en nombre de bits.

L'initialisation de l'histogramme, l'accès à un coefficient et le score sur un profil muni de ses sommes préfixes s'effectuent en O(1) opérations sur ces mots. Le nombre 11 est un majorant analytique, pas une affirmation de minimalité.

## 2. Intervalles du coeur (D)

Dans la référence choisie I=(i_0,...,i_(q-1)), noter J^0=(j_0,...,j_(q-1)) les cibles du coeur, et J^+=(j_q,...,j_(q+c-1)) les cibles supplémentaires. Les deux premiers couplages forment le cycle biparti, ou un chemin si une cible du coeur est supprimée pour la face. On choisit une référence qui ne contient pas f ; tous les sommets de I demeurent libres.

Avec b=L(I) et sigma=1-2b, chaque arête active porte une différence sigma orientée de I vers J, les autres une différence nulle. Il y a au plus deux arêtes actives dans le coeur, une par couplage. L'amplitude des niveaux du coeur est au plus un par DYAD-19. Leur parcours suivant le cycle contient au plus deux changements. Si une cible est supprimée, le parcours du chemin a au plus deux changements. Lorsqu'on referme la liste des niveaux du chemin pour la considérer comme un mot circulaire, on conserve au plus deux changements : s'il y en a zéro ou deux, les extrémités ont la même valeur (les niveaux sont binaires) ; s'il y en a un, la fermeture en ajoute un. Le même argument vaut pour un coeur constant.

L'ordre circulaire des sommets de I et celui des sommets survivants de J^0 sont les ordres d'indices de ces listes, à rotation et orientation près. Extraire une sous-suite circulaire n'augmente pas son nombre de changements, puisque chaque changement observé exige au moins un changement sur l'arc correspondant, et que ces arcs sont disjoints en arêtes. Chacune des deux listes I,J^0 possède donc au plus deux changements circulaires, et au plus trois intervalles constants en ordre linéaire croissant. Le résultat est indépendant de l'origine des niveaux et du choix du signe.

## 3. Intervalles des sommets supplémentaires (D)

Pour sigma=+1, le niveau de la cible supplémentaire j_(q+k) est le maximum des niveaux de i_k et i_((k+1) mod q), sauf éventuellement un relèvement d'une unité à voisins égaux. Le théorème singleton de DYAD-21 démontre qu'au plus une cible peut être ainsi relevée, car cela consomme simultanément les deux budgets d'arêtes actives de M3,M4. Pour sigma=-1, remplacer maximum par minimum et relèvement par abaissement, ou inverser tous les niveaux.

Dans le cas où le coeur possède deux niveaux, l'ensemble des indices hauts de I est un intervalle circulaire (ou vide ou entier dans le cas constant). Pour sigma=+1, les indices hauts de la suite des maxima adjacents sont l'union de cet intervalle et de sa translation d'un cran. Cette union est encore un intervalle circulaire, éventuellement le cercle entier. Donc la suite de maxima possède au plus deux changements circulaires. Restreindre la suite aux c premières cibles supplémentaires et supprimer éventuellement une cible de face ne peut augmenter le nombre de changements linéaires. Il reste au plus trois intervalles constants. Modifier un seul terme ajoute au plus deux ruptures (un avant, un après), soit au plus cinq intervalles. Dans le cas constant, la même borne vaut directement. L'inversion des niveaux pour sigma=-1 ne change pas le nombre de ruptures.

Les références I1 et I2 étant contiguës et disjointes, l'ordre original des n coordonnées est une concaténation des trois listes I, J^0, J^+, ou J^0, I, J^+, chacune dans son ordre croissant. Le nombre de runs sur les coordonnées libres est donc au plus 3+3+5=11. Ajouter la coordonnée de face avec la valeur du run voisin n'augmente pas le nombre de runs. Le retour des niveaux relatifs aux numérateurs z_i par une transformation affine commune ne crée pas de rupture. Cela démontre le §1. Cette preuve ne s'applique pas à un ordre arbitraire des coordonnées sans réindexation.

## 4. Noyau exact par préfixes (D)

Stocker une liste d'intervalles [l,r) de valeur z, partitionnant les indices 0..n-1, la face f (ou -1), la largeur n et beta=min z_i sur les indices libres. Le remplissage de f est ignoré dans tous les calculs des coefficients libres ; pour reconstituer le vecteur historique, on renvoie zéro à f.

Pour un profil booléen a, pré-calculer P(0)=0, P(i+1)=P(i)+a_i. Son score entier q*L(a) vaut, sur un profil de la face,

    score = sum_([l,r,z]) z*(P(r)-P(l)).

Pour le vecteur historique étendu par zéro à f, cette formule vaut sur un profil arbitraire après soustraction de z_f_rempli*a_f si f existe. Le constructeur n'évalue comme candidats de face que les profils omettant f. Le test de booléanité est score dans {0,q}, indépendamment de la couche du profil. Au plus 11 termes de somme sont nécessaires. Le stockage des préfixes peut être partagé par tous les candidats et domaines sur un même profil, plutôt que recalculé par candidat.

L'histogramme initial des niveaux (z_i-beta)/q est la somme des longueurs des intervalles classées par leur niveau, en retranchant une unité au niveau de f si nécessaire. L'accès au niveau d'une coordonnée s'obtient par recherche parmi au plus 11 intervalles ; les retraits et mises à jour de la somme de préfixe de DYAD-21 utilisent exactement ce niveau. L'invariant d'extrémité singleton reste valable. On conserve les comptes exacts, la multiplicité de chaque candidat, le cache et le départage de DYAD-21. Les scores et les espérances sont identiques, donc par induction les profils sélectionnés sont identiques dans leur ordre.

## 5. Conséquences de complexité (D)

Avec K=O(n^4) configurations cohérentes au plus, la liste des candidats conservés peut être représentée avec O(K) mots au lieu de O(K*n) mots pour leurs seuls coefficients. Les histogrammes et états de correction restent O(K) mots et les grands comptes binomiaux restent distincts. Un mot n'est pas assimilé à un octet ni à un BigInt de taille fixe. Le code de qualification construit encore un vecteur dense temporaire par configuration (O(n) mots) et utilise des oracles anciens ; ceux-ci ne sont pas nécessaires pour la liste de candidats compressée en production.

Soit S le nombre de profils à tester pendant un passage d'énumération (graine, couverture et éventuelles corrections). Si leurs préfixes sont partagés, leur préparation coûte O(n*S) mots/opérations élémentaires. Le filtrage de K configurations coûte O(K*S) scores à nombre constant de termes, au lieu de O(K*S*n) opérations de sommation dense dans le pire cas. La reconstruction dense temporaire et sa compression coûtent O(K*n) opérations. Le coût total de ces étapes est O(K*(n+S)+n*S), hors énumération des choix du coeur et vérifications d'audit. Même si les préfixes sont préparés séparément par domaine comme dans le banc, le terme de préparation est O(n^2*S), qui ne dépasse pas O(n^4) avec le majorant S=O(n^2) de DYAD-17. Dans le cas de partage global, O(n*S) préfixes de profil peuvent être stockés ou préparés à la demande. Les bornes de cardinal restent inchangées.

La borne de correction O(n^5 log n) de DYAD-21 n'est pas améliorée : les parcours des candidats à chaque décision restent nécessaires dans cette version. Le lot réduit la taille de leur représentation et le coût de leurs scores, pas le nombre de configurations cohérentes ni le nombre d'étapes. Les coûts des manipulations de masques BigInt, des allocations et des accès aux structures de données ne sont pas déduits d'un comptage de termes.

## 6. Qualification reproductible (V)

Rejeu : node verification/boolean/verify_dyadic_interval_candidates.js.
Certificat : results/boolean/dyadic_interval_candidates.json.

Les onze blocs de DYAD-21 sont reconstruits. Chaque configuration cohérente émise (construction et rejeu) est encodée par intervalles, décodée sur toutes ses coordonnées et comparée à son vecteur dense. Le programme contrôle la borne 11, les niveaux et la restitution exacte de f. Le filtre optimisé utilise les préfixes comme score primaire, et vérifie chaque score contre le score dense. L'ancien oracle des quatre couplages compare les multiensembles des candidats ; l'oracle exhaustif de petites bases reste présent. Les candidats retenus sont représentés par {f,beta,runs,n}, sans vecteur de coefficients ni vecteur des niveaux. Les histogrammes et les scores finaux sont calculés par intervalles puis vérifiés contre les sommes explicites. Les comptages conditionnels et les oracles DYAD-21 restent inchangés.

Tous les 1380 profils ordonnés, 253 champs de cas et 62 compteurs communs du certificat DYAD-21 sont identiques. Le contre-exemple à trois niveaux q=8,c=6 reste présent initialement puis éliminé. 837896 requêtes de comptage sont comparées ; 54 corrections et 1233 décisions conditionnelles sont identiques. Le code reste un vérificateur de qualification, avec contrôles denses et oracles ; les compteurs d'opérations optimisées n'incluent pas le coût de ces vérifications.

| Compteur | Valeur |
|---|---:|
| Configurations compressées | 208376 |
| Coordonnées décodées et vérifiées | 6481140 |
| Maximum d'intervalles observé | 8 |
| Scores préfixes comparés | 9940047 |
| Termes de somme denses correspondants | 138911473 |
| Termes de somme par intervalles | 56920285 |
| Histogrammes contrôlés | 8026 |
| Scores finaux comparés | 5323 |
| Candidats non triviaux stockés, tous passages cumulés | 2342 |
| Mots de coefficients denses correspondants | 72774 |
| Mots d'intervalles (l,r,z) correspondants | 32925 |

La réduction des termes de score est de 59,02 % sur ce banc ; elle ne représente pas une réduction équivalente du nombre d'instructions ou du temps. Le nombre de mots d'intervalles cumulés diminue de 54,76 % par rapport aux coefficients denses. Ce calcul exclut les métadonnées (f,beta,n), les tableaux et objets JS, les profils et préfixes, les grands comptes, les oracles. Ce n'est pas un pic de mémoire ni une mesure RSS. Pour les petits n, le format à trois mots par run peut être plus volumineux que le vecteur dense ; on ne revendique pas un gain universel de stockage concret.

| n | Candidats | Mots denses | Mots d'intervalles | Termes denses | Termes par intervalles |
|---:|---:|---:|---:|---:|---:|
| 8 | 4 | 32 | 45 | 26034 | 29434 |
| 10 | 16 | 160 | 201 | 90000 | 89409 |
| 14 | 12 | 168 | 171 | 400915 | 372468 |
| 15 | 66 | 990 | 897 | 807660 | 639647 |
| 20 | 180 | 3600 | 2511 | 3525856 | 2320345 |
| 22 | 104 | 2288 | 1494 | 3999640 | 2604880 |
| 28 | 628 | 17584 | 8823 | 25559724 | 12142072 |
| 36 | 1332 | 47952 | 18783 | 104280256 | 38472306 |

Les cas n=6,9,12 sans candidat non trivial conservé ont aussi des scores de filtrage vérifiés et sont inclus dans les totaux. Les dimensions n=20 et n=22 sont deux cas distincts. PASS_EXACT, zéro assertion échouée.

## 7. Portée et intégration

Le choix de l'ordre contigu et de la représentation par intervalles à trois mots, ainsi que l'emploi des préfixes, est méthodologique. Le maximum empirique 8 ne prouve pas une borne universelle 8 ; la borne démontrée est 11. Le nombre de candidats et la complexité corrective globale restent inchangés. Pas de benchmark CPU/RSS, port Rust, gain IA ou transfert externe qualifié. Aucun changement du référentiel normatif FEP. Relecture indépendante requise.

Le lot est empilé sur le SHA a6a73884c793d26ee04ae9767b1fa2b974f3e13a de #117, afin de préserver les dépendances. Les PR antérieures doivent être qualifiées sur main avant fusion.
