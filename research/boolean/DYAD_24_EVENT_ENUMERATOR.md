# FEP-DYAD 24 — Énumération événementielle des configurations cohérentes et dénombrement exact

Note de recherche non normative prolongeant DYAD-19, DYAD-21 et DYAD-23. Références, couplages, graine, couverture, candidats avec leurs multiplicités, comptage et départages inchangés. Le résultat concerne les configurations cohérentes avant filtrage, et non le nombre de candidats non triviaux compatibles avec tous les profils.

## 1. Théorèmes (D)

Pour q>=2, 2<=c<=q, n=2q+c, conserver les références contiguës et les quatre couplages de DYAD-19. Sur le bloc entier ou une face f=0, soit m le nombre de cibles supplémentaires survivantes (c ou c-1). Poser epsilon=1 si le coeur M1/M2 est un cycle intact, epsilon=0 si une cible du coeur est supprimée et transforme le cycle en chemin.

Pour un choix cohérent des deux premières arêtes actives, le vecteur des différences adjacentes entre niveaux de référence, après choix du signe +1, est nul ou de la forme e_A-e_B sur les q indices circulaires. En particulier, il a au plus deux entrées non nulles, chacune de magnitude 1, et au plus une entrée de chaque signe.

Les budgets d'arêtes forcées de M3 et M4 ne peuvent donc jamais être dépassés dans cette famille. Les rejets défensifs correspondants des lots précédents ne sont pas simplement rares : ils sont impossibles sous les hypothèses structurelles.

Le nombre exact de configurations cohérentes sur ce domaine, en comptant les deux valeurs de b=L(I), est

    C(q,m,epsilon)=2*[q^2+epsilon+m*(m+(q-m)^2+epsilon)].

On peut énumérer ces configurations avec O(1) opérations sur mots par paire de choix du coeur et O(1) opérations supplémentaires par configuration émise, après préparation des tables d'accès aux arêtes. Les mots d'indices et de coefficients ont O(log n) bits. En combinant avec l'encodage direct DYAD-23, ni le test de cohérence ni le prolongement ni l'encodage individuel d'une configuration cohérente ne requièrent un parcours de n coordonnées. Le vérificateur conserve ces parcours en tant qu'oracles et ne mesure pas un constructeur de production sans audits.

## 2. Différences circulaires clairsemées (D)

Sur la référence I=(i_0,...,i_(q-1)), noter d_k le niveau relatif de i_k. Fixer sigma=1-2b=+1 pour déterminer la cohérence ; sigma=-1 inverse les différences. Noter a l'indice de la source i_a de l'arête active M1 (ou -1 si aucune), et b' celui de la source i_b' de M2 (ou -1). On utilise b' distinct de la valeur de référence b.

Sur un cycle intact, la somme orientée des différences d'arête vaut 1_(b'>=0)-1_(a>=0). La cohérence équivaut donc à la présence simultanée ou à l'absence simultanée des deux arêtes actives. Elle est suffisante, car le coeur n'a qu'un cycle. Lorsque les deux arêtes sont actives, poser A=(a-1) mod q, B=b'. Sur l'arc i_k -> j_(k+1) -> i_(k+1), la variation est 1_(B=k)-1_(A=k). Donc

    Delta_k=d_k-d_(k+1 mod q)=1_(A=k)-1_(B=k).

Si aucune arête n'est active, Delta=0. Si A=B, les deux événements s'annulent dans Delta, sans nécessairement annuler les niveaux des cibles du coeur.

Si la face supprime j_h du coeur, le chemin restant contient toute la référence. Poser g=(h-1) mod q. Les arêtes de M1 issues de i_h et de M2 issues de i_g sont absentes. Le chemin étant un arbre, tout choix d'au plus une arête survivante de chacun des deux couplages est cohérent. Pour k!=g, la même formule des différences s'applique, en omettant les événements des arêtes absentes. La différence de la coupure g est imposée par sum_k Delta_k=0, d'où

    Delta_g=1_(b'>=0)-1_(a>=0).

On peut donc identifier le choix aucune arête de M1 à A=g, et aucune arête de M2 à B=g. Les choix actifs de M1 correspondent bijectivement aux autres A, les choix actifs de M2 aux autres B. Pour tout chemin, Delta=e_A-e_B, y compris si aucun événement ou un seul est présent.

Une mise à jour parcimonieuse ajoute au plus trois événements signés (les deux arêtes et la correction de la coupure), agrège les événements au même indice et supprime les zéros. Le résultat a au plus deux entrées non nulles. La preuve vaut aussi pour q=2, avec indices modulaires.

## 3. Prolongement sans parcours des cibles supplémentaires (D)

Chaque cible supplémentaire k survivante est reliée aux références i_k par M3 et i_(k+1 mod q) par M4. Pour sigma=+1, son niveau doit être égal au maximum des niveaux voisins, ou, si les voisins sont égaux, peut être relevé de 1 en activant simultanément les deux arêtes.

Si Delta_k=-1, seule l'arête M3 est forcée ; si Delta_k=+1, seule l'arête M4 est forcée. Si Delta_k=0, la cible n'a aucune arête forcée. Comme il y a au plus une différence de chaque signe, chaque budget est respecté. Il suffit de consulter les entrées non nulles de Delta dont l'indice appartient à l'ensemble E des m cibles supplémentaires survivantes. Aucun parcours des autres cibles n'est nécessaire.

Si au moins une arête est forcée, les autres cibles ne peuvent activer leurs deux arêtes simultanément, et le prolongement est unique. Si aucune arête n'est forcée, toutes les m cibles ont leurs voisins égaux, et les prolongements sont exactement : aucune activation supplémentaire, ou un choix d'une seule cible dont les deux arêtes sont actives. Il y a m+1 prolongements, chacun émis en temps constant. Il n'est pas nécessaire de vérifier les budgets par parcours. Le choix du signe opposé produit les mêmes configurations d'arêtes, avec les niveaux relatifs inversés.

## 4. Dénombrement exact (D)

Pour le cycle intact, il y a q^2 choix avec deux arêtes actives, identifiés aux couples (A,B) dans [q]^2, et un choix supplémentaire avec aucune arête. Pour le chemin, la convention de coupure du §2 donne exactement q^2 couples (A,B), sans choix supplémentaire. Dans les deux cas, le nombre de paires cohérentes est

    C_core=q^2+epsilon.

Une paire (A,B) ne force aucune arête supplémentaire lorsque A=B, ou lorsque A et B sont tous deux hors de E. Ces cas ont respectivement q et (q-m)^2 couples, et leur intersection contient q-m couples. Il y a donc m+(q-m)^2 couples sans arête forcée, auxquels s'ajoute le choix aucune arête du cycle intact. Ainsi

    C_free=m+(q-m)^2+epsilon.

Chaque paire cohérente a un prolongement de base, et chacune des C_free paires libres a exactement m prolongements supplémentaires. Pour les deux valeurs de b=L(I), le dénombrement total est 2*(C_core+m*C_free). La formule ne dépend pas de la position de la cible supplémentaire omise, seulement du cardinal m de E. Les configurations comptées sont distinctes comme choix d'arêtes et b. La connexité et la normalisation L(I)=b font correspondre bijectivement ces configurations aux formes linéaires compatibles avec les contraintes d'échange simple et complet survivant de la référence choisie ; les autres profils de la graine et de la couverture peuvent ensuite les éliminer. Le comptage ne fusionne pas les candidats provenant de domaines différents.

Pour un bloc entier et ses n faces nulles, la référence choisie par le constructeur est la première des deux références disjointes ne contenant pas f. Chacune des 2q faces dont la coordonnée est dans l'une des deux références supprime une cible du coeur de la référence choisie ; chacune des c autres faces supprime une cible supplémentaire. Le nombre total de configurations cohérentes d'un passage est donc exactement

    C(q,c,1)+2q*C(q,c,0)+c*C(q,c-1,1).

Cette dernière identité découle directement de la classification des faces. Le banc vérifie la formule par domaine, ce qui vérifie aussi la somme. Elle ne s'applique pas au nombre de candidats restant après filtrage, qui est beaucoup plus petit.

## 5. Complexité et intégration au noyau (D)

Préparer une table par domaine associant les indices des cibles supplémentaires à leurs deux identifiants d'arête, et les listes de choix d'arêtes survivantes. Cette préparation est O(n) par domaine. Pour chaque paire de choix des deux premières arêtes, tester la cohérence du cycle par deux booléens ; pour le chemin, elle est automatique. Former la carte Delta par au plus trois mises à jour, consulter au plus deux entrées pour les arêtes forcées. Si aucune arête n'est forcée, émettre les m prolongements supplémentaires sans filtrer une liste de candidats : chacun est une sortie valide. On conserve également le prolongement de base.

Les paires brutes du coeur sont O(n*q^2) pour l'ensemble des n+1 domaines. Comme chaque paire cohérente a au moins une sortie et que le rapport des paires brutes aux paires cohérentes est borné (q>=2), le coût du noyau de recherche et d'émission est O(n^2+K) opérations sur mots pour K configurations cohérentes, en incluant la préparation des tables. Le dénombrement du §4 donne K=O(n^4), et K=Omega(n*q^2) dans la plage considérée. L'encodage direct DYAD-23 ajoute O(K) opérations sur mots. Cette borne ne comprend ni la préparation des profils et préfixes, ni leur filtrage, ni la correction conditionnelle.

Après préparation partagée des préfixes, le filtre par intervalles DYAD-22 coûte O(K*S) scores à nombre constant de termes sur S profils. La phase corrective conserve le majorant O(n^5 log n) en opérations arithmétiques sur les comptes. Le lot ne démontre ni une nouvelle borne globale O(n^5), ni un gain de temps physique. La représentation des coefficients par intervalles et le comptage singleton demeurent inchangés. En particulier, les 11 intervalles maximum et les deux termes binomiaux maximum de DYAD-21/22 sont conservés.

Le code de qualification maintient volontairement les anciens parcours du graphe, la reconstruction dense, les quatre boucles d'énumération de l'oracle et les contrôles de score et de comptage. Le noyau eventCore/eventProlong ne parcourt pas le graphe ni les cibles supplémentaires. Les décisions d'émission sont prises depuis ce noyau ; les parcours anciens vérifient la cohérence, les différences et les prolongements. Aucun gain RAM ou CPU ne peut être déduit du temps du vérificateur audité.

## 6. Qualification reproductible (V)

Rejeu : node verification/boolean/verify_dyadic_event_enumerator.js.
Certificat : results/boolean/dyadic_event_enumerator.json.

Le vérificateur dérive de DYAD-23, SHA b691d0c2c6b9eb6fbbb85903974da902df1c84c7. Il reconstruit les onze blocs, y compris le contre-exemple q=8,c=6. Pour chaque paire brute du coeur, il compare la cohérence événementielle au parcours dense précédent. Pour chaque paire cohérente, il compare toutes les différences Delta_k et les deux arêtes forcées à l'ancien prolongement. Il vérifie que l'ancien budget forcé n'est jamais dépassé, et que toutes les cibles supplémentaires sont optionnelles lorsqu'aucune arête n'est forcée. Il contrôle le dénombrement fermé sur chaque domaine. Les oracles de configurations, d'intervalles, de score, de comptage et de petites bases sont conservés.

| Compteur | Valeur |
|---|---:|
| Paires brutes du coeur, construction et rejeu | 37470 |
| Rejets de cohérence du cycle | 1376 |
| Paires cohérentes | 36094 |
| Entrées non nulles Delta cumulées | 65472 |
| Maximum d'entrées non nulles Delta | 2 |
| Paires avec arête supplémentaire forcée | 18380 |
| Paires avec différence non nulle à la coupure | 4576 |
| Prolongements optionnels émis, avant les deux signes | 68094 |
| Configurations cohérentes émises | 208376 |
| Dénombrements fermés vérifiés | 382 |
| Slots du coeur parcourus par l'oracle de référence | 924292 |
| Cibles supplémentaires parcourues par l'oracle de référence | 142498 |
| Profils ordonnés identiques | 1380 |
| Champs de cas identiques | 275 |
| Compteurs communs identiques | 81 |

PASS_EXACT : zéro assertion échouée. Les 837896 requêtes de comptage et les 1233 décisions conditionnelles sont reproduites, ainsi que les 54 ajouts correctifs. Les 208376 configurations cohérentes correspondent aux deux passages et aux deux signes. Les 924292 et 142498 slots représentent des tailles de parcours de l'oracle ancien dont le noyau événementiel n'a pas besoin, et non des opérations effectivement supprimées dans ce banc audité. Les 65472 entrées Delta ne sont pas un nombre total d'instructions, car les calculs des clés, les mises à jour, les tests de cohérence et les sorties ont aussi un coût. Les rapports de ces compteurs ne sont donc pas des facteurs d'accélération.

## 7. Portée et limites

Le choix de la représentation par différences circulaires clairsemées, de la correction de coupure et des tables d'accès est méthodologique. Le dénombrement est exact pour les couplages et la règle de choix de référence considérés, pas pour un graphe arbitraire. On distingue la complexité du noyau événementiel, le filtre et la correction conditionnelle. Les cas de grand n n'ont pas fait l'objet d'un benchmark sans oracles. Aucun port Rust, gain CPU/RSS, gain IA ou transfert externe qualifié. Référentiel normatif FEP inchangé ; relecture indépendante requise.

#115 fusionnée après CI verte (run 47495299851), SHA f1dea12093449182e2d514ee311163a2683beeec. #116 reste en qualification après réconciliation au SHA e969137aa2d55a2517305574d00c17ca42d189ef (65 certificats JSON). DYAD-24 empilé sur le SHA b691d0c2c6b9eb6fbbb85903974da902df1c84c7 de #119. Les dépendances doivent être réconciliées et qualifiées avant fusion sur main.
