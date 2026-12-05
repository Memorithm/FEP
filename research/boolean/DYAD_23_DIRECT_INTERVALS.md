# FEP-DYAD 23 — Encodage direct des intervalles depuis les arêtes actives

Note non normative prolongeant DYAD-22. Les références contiguës, couplages, profils, couverture, fonction objectif et départage sont inchangés. Le lot remplace la reconstruction dense suivie d'une compression par un encodage direct. Le vérificateur garde la reconstruction dense et les oracles comme contrôles indépendants ; il ne constitue pas un benchmark d'une implémentation débarrassée de ces audits.

## 1. Résultat (D)

Pour q>=2, 2<=c<=q, n=2q+c, toute configuration cohérente de l'énumérateur de DYAD-19 peut être encodée directement sous la forme d'intervalles de DYAD-22 à partir de la référence choisie, de l'indice de face f, des quatre choix d'arêtes actives et de b=L(I). L'encodage utilise O(1) opérations sur des mots d'indices et de coefficients de O(log n) bits, et O(1) mots auxiliaires. Il ne nécessite aucun tableau de n coefficients ni parcours du graphe pour cette étape. L'accès aux quatre arêtes choisies dans les tables de couplage est supposé disponible. La recherche d'une configuration cohérente et la préparation de ces tables ne sont pas incluses dans cette borne.

L'encodage retourne les mêmes intervalles maximaux constants, dans le même ordre, avec la même valeur de remplissage de la coordonnée de face et le même beta que DYAD-22. Le majorant analytique de 11 intervalles est conservé. Le nombre de points de coupure intermédiaires est borné par 32, indépendamment de n ; le maximum observé est 17.

## 2. Coordonnées cycliques et événements (D)

Pour une référence contiguë I, poser i_k=baseI+k et j_k=baseJ+k pour les cibles du coeur, avec baseI dans {0,q} et baseJ=q-baseI. Le coeur est parcouru dans l'ordre cyclique i_0,j_1,i_1,j_2,...,i_(q-1),j_0. Associer les positions modulo p=2q

    pos(i_k)=2k,
    pos(j_k)=2k-1 mod p.

Pour sigma=1-2b, l'arête active de M1 reliant i_k à j_k donne une variation -sigma au passage de j_k à i_k, donc un événement à la position 2k. L'arête active de M2 reliant i_k à j_(k+1) donne une variation +sigma au passage de i_k à j_(k+1), donc un événement à la position 2k+1. Une arête inactive ne crée aucun événement.

Si la face supprime j_h du coeur, commencer le parcours à pos(j_h)+1 mod p, juste après la coordonnée absente ; le coeur restant est un chemin. Sinon commencer à zéro, position de i_0. Soit t0 ce début et d(t)=(t-t0) mod p dans [0,p-1]. Affecter arbitrairement le niveau zéro au début. Le niveau relatif d'un sommet libre à position t vaut

    D(t) = sum_(evenements (u,delta) : 0<d(u)<=d(t)) delta.

Cette formule parcourt au plus deux événements. Sur un cycle cohérent la somme totale des variations est zéro ; un éventuel événement au début appartient à l'arête de fermeture et est exclu de la somme. Sur un chemin, aucune arête traversant la coordonnée supprimée n'est présente. Ainsi D(t) satisfait exactement les différences de toutes les arêtes du coeur. Par connexité, il diffère de la solution de parcours dense de DYAD-22 au plus d'une constante globale, qui sera éliminée à la normalisation.

## 3. Projection des coupures (D)

Les niveaux du coeur sont constants entre les frontières linéaires

    T={0,p,t0} union {positions des événements actifs}.

Cet ensemble comporte au plus cinq éléments. Pour la suite I, échantillonnée aux positions 2k, projeter chaque frontière t sur ceil(t/2), ajouter 0 et q et conserver les indices dans [0,q]. Appelons C_I le résultat. Puisque les frontières 0 et p donnent déjà les extrémités, |C_I|<=5.

Pour les cibles du coeur, la coordonnée j_0 est au dernier sommet cyclique, position p-1 ; isoler son intervalle d'indice [0,1). Les autres j_k, k>=1, sont aux positions 2k-1. Projeter les frontières sur ceil((t+1)/2) dans [1,q], et ajouter 0,1,q. Les frontières 0 et p n'ajoutent pas de coupure intérieure, donc |C_J|<=6. Cette projection contient chaque changement possible de niveau entre deux cibles successives. La coordonnée de face sera traitée séparément ; aucune valeur n'est requise pour le sommet manquant.

Pour les cibles supplémentaires j_(q+k), avec 0<=k<c, le niveau est max(D(i_k),D(i_(k+1 mod q))) pour sigma=+1, ou min pour sigma=-1. D'après DYAD-21, un unique sommet au plus peut être relevé de sigma par activation simultanée de ses deux arêtes M3 et M4. Ce sommet exceptionnel est identifié en comparant les cibles des deux arêtes actives. Les changements de la suite supplémentaire ne peuvent donc intervenir qu'aux coupures de C_I ou de C_I translatées de -1 (incluant q-1 pour le retour cyclique), et aux deux frontières de l'éventuel sommet exceptionnel. Avec les extrémités 0 et c, on obtient un ensemble C_E de cardinal <=2+2*5+2=14.

Translater C_I et C_J vers les indices originaux par leurs bases respectives, et C_E par 2q. Ajouter 0,n et, si nécessaire, f,f+1. La réunion possède au plus 5+6+14+4=29 éléments, donc satisfait la borne conservatrice 32 utilisée par le programme. Trier cet ensemble de taille bornée donne une partition de toutes les coordonnées. Sur chaque intervalle, hors coordonnée de face, le niveau relatif est constant par construction. L'intervalle [f,f+1) s'il existe reçoit le niveau de la coordonnée précédente, ou de la suivante lorsque f=0, exactement comme dans DYAD-22.

## 4. Normalisation sans vecteur (D)

Sur chaque intervalle de référence [l,r) dans les indices locaux de I, calculer une seule valeur D(i_l) et sa contribution (r-l)*D(i_l). La somme S_I des contributions est la somme des niveaux relatifs sur I. Puisque L(I)=b, les numérateurs sont

    z_i=b-S_I+q*D(i).

Cette expression est invariante lorsqu'une constante est ajoutée à tous les D, car |I|=q. Elle coïncide donc avec la normalisation du parcours dense. Appliquer l'expression à la valeur de chaque intervalle, fusionner les intervalles adjacents égaux, et déterminer beta par minimum. Le remplissage de f est une copie d'une coordonnée libre et ne modifie pas ce minimum.

La partition est exacte, et la fusion maximale des intervalles constants est unique. On retrouve donc bit pour bit les triplets (l,r,z) de DYAD-22, dans le même ordre. En particulier, leur nombre est <=11 par le théorème de DYAD-22. Pour reconnaître zéro ou une projection, compter les coordonnées libres de chaque intervalle et vérifier que chaque valeur est 0 ou q et qu'au plus une coordonnée libre porte q. Cette reconnaissance se fait aussi en O(1) opérations sur les mots, sans reconstruction dense.

Les sommes préfixes des profils, le comptage à extrémité singleton, les histogrammes et les décisions restent identiques. Les candidats et leurs multiplicités ne sont ni supprimés ni fusionnés. Par induction sur les décisions, le constructeur conserve la sélection exacte de profils.

## 5. Complexité et portée (D)

L'encodage direct et le test de trivialité coûtent O(1) opérations sur mots au lieu de O(n) pour reconstruire puis compresser un vecteur dense. Pour K configurations cohérentes connues, le coût de cette étape passe de O(K*n) à O(K). La cohérence des choix du coeur et les prolongements supplémentaires sont encore obtenus par les parcours de DYAD-19 ; ce lot ne réduit donc pas automatiquement la borne du constructeur entier. Le filtrage sur les profils préfixés reste O(K*S) après préparation des préfixes, et la correction reste O(n^5 log n) en opérations arithmétiques sur les comptes. Les théorèmes de dimensions et de cardinal restent inchangés.

Le code de qualification calcule encore le vecteur dense pour l'oracle des quatre couplages, le contrôle des niveaux, la comparaison d'encodage et la comparaison de scores. Ces calculs ne sont pas nécessaires au noyau direct. La fonction directEncode ne parcourt ni les n coordonnées ni le graphe ; elle ne lit que les arêtes actives et l'origine de la référence. Le code utilise des entiers machine exacts pour la plage testée ; une implantation générale doit garantir les bornes d'indices et de coefficients et éviter les débordements. Le nombre d'opérations sur mots n'est ni une mesure de temps CPU ni une complexité en opérations binaires.

## 6. Qualification reproductible (V)

Rejeu : node verification/boolean/verify_dyadic_direct_intervals.js.
Certificat : results/boolean/dyadic_direct_intervals.json.

Le vérificateur reconstruit les onze blocs de DYAD-22, y compris le contre-exemple q=8,c=6. Pour chaque configuration cohérente émise (construction et rejeu final), il compare l'encodage direct au résultat de la compression dense par égalité structurelle exacte du champ f, de beta, des triplets ordonnés et de n. Le test de trivialité par intervalles est comparé au test dense. Le score primaire, les histogrammes et les décisions sont issus de la représentation directe ; les anciens oracles sont conservés. Le certificat DYAD-22 est relu et comparé pour tous ses champs de cas et compteurs communs.

| Compteur | Valeur |
|---|---:|
| Encodages directs comparés | 208376 |
| Tests de trivialité comparés | 208376 |
| Evaluations de niveaux aux débuts des intervalles intermédiaires | 2249696 |
| Maximum de frontières intermédiaires | 17 |
| Maximum de runs finaux | 8 |
| Slots de coefficients denses qui seraient nécessaires à l'ancien encodage | 6481140 |
| Scores préfixes comparés | 9940047 |
| Requêtes de comptage comparées | 837896 |
| Décisions conditionnelles identiques | 1233 |
| Profils ordonnés identiques | 1380 |
| Champs de cas identiques | 264 |
| Compteurs communs identiques | 75 |

PASS_EXACT, zéro assertion échouée.

Le compteur directDenseWordsAvoided représente la somme des longueurs n des vecteurs denses correspondant aux configurations encodées directement. Il s'agit de slots de coefficients que le noyau direct n'a pas besoin de construire, et non de slots effectivement désalloués dans ce vérificateur, qui conserve l'oracle dense. Les 2249696 évaluations de débuts d'intervalles ne sont pas un nombre total d'instructions : elles excluent la construction et le tri des coupures, les sommes de référence et les contrôles. Leur comparaison aux 6481140 slots denses n'est donc pas un rapport de vitesse.

| n | Encodages | Evaluations aux frontières | Slots denses de référence |
|---:|---:|---:|---:|
| 6 | 236 | 1336 | 1416 |
| 8 | 560 | 3828 | 4480 |
| 9 | 736 | 5680 | 6624 |
| 10 | 1244 | 9488 | 12440 |
| 12 | 1684 | 15528 | 20208 |
| 14 | 2800 | 26476 | 39200 |
| 15 | 4660 | 42784 | 69900 |
| 20 | 12244 | 123728 | 244880 |
| 22 | 11820 | 128224 | 260040 |
| 28 | 48020 | 515104 | 1344560 |
| 36 | 124372 | 1377520 | 4477392 |

## 7. Intégration et limites

Le choix des positions cycliques et des coupures projetées est méthodologique. Le lot ne démontre ni une borne universelle de huit intervalles, ni une réduction de la complexité corrective globale, ni une accélération CPU ou une réduction de RSS. Il reste à éliminer les parcours de cohérence du coeur pour obtenir un énumérateur événementiel intégral et à mesurer une implémentation native sans oracle. Aucun port Rust ni transfert externe ni gain IA qualifié. Référentiel normatif FEP inchangé ; relecture indépendante requise.

#115 fusionnée après CI verte (run 47495299851), SHA f1dea12093449182e2d514ee311163a2683beeec. #116 redirigée vers main puis réconciliée au SHA e969137aa2d55a2517305574d00c17ca42d189ef avec 65 entrées JSON. DYAD-23 est empilé sur le SHA f77b43340772f7eb0d319ee729b357d4cbd6a211 de #118. Les dépendances restent soumises à leurs contrôles obligatoires avant fusion.
