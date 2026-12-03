# Piste 3 — Inhibition locale sur graphes et cycles de réactivation

4 décembre 2026. Suite de INHIBITION_COLLECTIVE.md et MEMOIRE_RETROACTION.md. Référentiel FEP 6.0 Release 1.0, niveau 1, §§2–4, blob normatif ea0f39f7e582f126d4e7230a8c987fccc951596e. D = démonstration ; V = contrôle fini. Les lois et le manuscrit restent gelés.

## 1. Carte locale (D)

Choisir w≤min(B,L) voies distinctes et un graphe simple non orienté G sur ces voies. Le registre est le secteur canonique de forces de MEMOIRE_RETROACTION.md : support des h_i>0, ordre fixé, phase zéro, signe positif, résilience nulle. Poser g=S−floor(S/(2L)), c=ceil(g/4), 0<d<c et 1≤θ≤S−d. La commande d'une voie est la conjonction des gardes basses de ses voisins :
    b_i = AND_(j voisin de i) [h_j<θ].
La conjonction vide vaut vrai. Les seuils, conjonctions et impulsions sont compilés avec les opérations natives démontrées dans MEMOIRE_RETROACTION.md ; les contrôles sont tous calculés sur la même copie du résident initial, puis assemblés, suivis de F_d et d'un écho de normalisation. Il n'y a pas de test externe de composantes pendant l'évaluation. La récurrence exacte est
    h'_i=max(0,R(h_i,b_i)−d),
    R(h,0)=h,
    R(h,1)=min(S,h+c) si h>0,
    R(0,1)=g.
La topologie choisit une formule de contrôle, pas une nouvelle loi. Pour deux voies reliées, on retrouve l'inhibition mutuelle ; pour trois et plus, cette règle est DIFFERENTE de la règle collective précédente. Les assemblages ne peuvent évincer de voie puisque chaque destination est un symbole distinct du registre et w≤L. L'écho terminal restaure le code canonique et r=0.

## 2. Théorème des points fixes (D)

Au point fixe, une voie non renforcée doit avoir h=0, car d>0. Une voie renforcée ne peut avoir h=0 (g−d>0, car d<c≤g), ni une force positive strictement inférieure à S−d (l'incrément net c−d est positif jusqu'à saturation). Sa seule force fixe possible est S−d. Cette valeur est haute par hypothèse ; zéro est bas.

Par conséquent, l'ensemble J des voies de force S−d vérifie
    i∈J ⇔ aucun voisin de i n'appartient à J.
Cette équivalence signifie exactement que J est indépendant (aucune arête interne) et dominant (tout sommet extérieur a un voisin dans J), autrement dit un ensemble indépendant MAXIMAL par inclusion. Réciproquement chaque tel ensemble donne un point fixe, avec h_i=S−d sur J, zéro ailleurs. C'est une bijection exacte. Ne pas confondre maximal par inclusion et maximum en cardinalité.

Ainsi, le nombre de points fixes est le nombre d'ensembles indépendants maximaux du graphe. Pour une clique à w sommets, il vaut w ; pour un graphe sans arête, 1 ; pour un produit disjoint de graphes, les nombres se multiplient. Pour un graphe déconnecté, les récurrences de chaque composante sont indépendantes sur le secteur canonique (malgré l'utilisation d'une résilience globale intermédiaire, annulée à chaque pas). Toute combinaison de cycles de composantes a pour période le PPCM des périodes individuelles. Cela ne classifie pas tous les cycles d'un graphe connexe.

Les 32768 graphes simples non orientés étiquetés sur six sommets ont été parcourus pour compter les ensembles indépendants maximaux, en testant chacun des 64 masques. Le maximum observé est 9, atteint par 10 graphes étiquetés ; l'un d'eux est l'union disjointe de deux triangles, où il faut choisir exactement un sommet de chaque triangle. Ce maximum est exhaustif pour six sommets, pas une preuve d'une borne générale à toute largeur. Les 10 graphes maximisants sont comptés, sans prétendre ici démontrer leur unicité à isomorphisme près. Ces comptes concernent les points fixes, et non le nombre total d'attracteurs. Aucun résultat de performance matérielle.

## 3. Anneau C4 : réactivation alternée de période longue (D)

Pour le cycle de quatre sommets d'arêtes 01,12,23,30, le sous-secteur (a,a,b,b) est invariant : chaque sommet a un voisin de force a et un de force b. Toutes les commandes valent donc [a<θ] AND [b<θ], les deux groupes recevant la même commande. Pour d=1, c>1, θ>1, θ≤S−1 et
    g≥2θ+c−2,
considérer l'état (0,0,θ−1,θ−1).
Les deux groupes sont bas ; une impulsion active donne la paire (g−1,θ+c−2), car le premier groupe est absent, le second présent, et θ−1+c≤S (impliqué par l'hypothèse). Le groupe haut bloque les deux commandes. Chaque pas suivant soustrait 1 aux forces positives, jusqu'à la première fois où le maximum vaut θ−1. Le nombre de pas de décroissance est (g−1)−(θ−1)=g−θ. L'autre force est alors max(0,θ+c−2−(g−θ))=0 par l'hypothèse. L'état est exactement (θ−1,θ−1,0,0). Le même raisonnement, en échangeant les groupes, restaure l'état initial. Chaque demi-période a donc g−θ+1 applications, et
    P=2(g−θ+1)
est la période minimale. En effet, dans chaque demi-période, après l'impulsion, le maximum décroît strictement et le groupe réinitialisé est strictement supérieur à l'autre ; le maximum reste supérieur à zéro. Les deux demi-périodes sont distinguées par le groupe dominant, et le premier retour de l'état initial se produit après les deux demi-périodes.

Les quatre voies peuvent disparaître individuellement par paires puis être réinitialisées, mais le registre entier ne devient jamais vide. Le cycle tire sa durée du contraste entre gain de création g et gain de confirmation c, pas d'une rotation de phase ; phase, polarité et résilience externes sont constantes. Ceci est un cycle de la même composition fixe, non une oscillation physique sans application des opérations. Ce mécanisme de réactivation est différent des cycles sans extinction étudiés dans CAPTURE_PHASE_ATTRACTEURS.md. Le cycle est exhibé et sa période minimale prouvée, pas déclaré unique attracteur ni caractérisé par un bassin global.

Profil officiel B=36,L=6,K=8,S=1000 : g=917,c=230. Pour θ=250,d=1, P=1336, demi-période 668 ; le cycle part de (0,0,249,249), passe par (916,916,478,478), puis (249,249,0,0), puis (478,478,916,916) et revient exactement. Pour θ=50,d=1, P=1736. Les deux cycles complets ont été rejoués par opérations FEP. Les périodes sont des nombres d'applications, pas des secondes.

## 4. Influence de la topologie : énumérations finies (V)

À L=6,S=17,d=1,θ=5, g=16,c=4, les graphes à quatre sommets ont les résultats exhaustifs suivants dans le secteur des forces :

| Graphe | Points fixes | Cycles de période 4 | Cycles de période 24 |
|---|---:|---:|---:|
| Chaîne P4 | 3 | 18 | 0 |
| Anneau C4 | 2 | 49 | 2 |
| Clique K4 | 4 | 67 | 3 |
| Étoile K1,3 | 2 | 37 | 0 |
| Deux arêtes disjointes | 4 | 8 | 0 |

Chaque ligne porte sur 18^4=104976 conditions initiales. Aucun autre cycle dans ces cinq cartes finies. Il n'est pas affirmé que ces périodes restent les seules à toute échelle ou tout délai. La classification générale des cycles locaux reste ouverte. Le changement de topologie seul suffit à modifier le nombre de mémoires fixes et de cycles accessibles dans ces exemples.

## 5. Qualification et limites

verify_graph_inhibition.js : 21 graphes fonctionnels exhaustifs, 1107351 conditions initiales, 60 points fixes, 865 cycles non triviaux ; comptes de bassins conservés. Comparaison de tous les points fixes au critère indépendant dominant. 2097440 masques testés au total (dont 32768×64 pour les graphes à six sommets ; les autres correspondent aux petits graphes). 3096 pas des témoins analytiques. Les graphes officiels à six sommets sont énumérés pour les masques de points fixes seulement, pas leurs dynamiques complètes. Résultat results/boolean/graph_inhibition.json.

countercheck_graph_inhibition.js : oracle complet réutilisé de verify_feedback_memory.js ; circuit des gardes, conjonctions et impulsions réellement évalué ; quatre profils, 384 tests de masques fixes, 31104 mises à jour comparées intégralement, 3118 pas des quatre cycles complets avec minimalité et non-vacuité globale contrôlées. Les 1578 pas avec deux voies présentes et deux absentes ne sont pas un nombre distinct d'événements d'extinction. Résultat results/boolean/graph_inhibition_countercheck.json. Les deux bancs JS ont effectivement été exécutés, zéro assertion échouée. CI de cette branche : 31 certificats JS, plus Python et Rust. Le lot reste sur research/collective-inhibition, descendant du commit de PR84, pour ne pas modifier la révision de CI en cours. Aucun run GitHub Actions ni RemoteOps de ce lot n'est déclaré qualifié. Aucun changement de manuscrit ou de loi. Les objets de théorie des graphes et les dynamiques inhibitrices sont classiques ; l'originalité des réalisations FEP n'est pas établie par ces seules démonstrations.

## 6. Suite

Étudier les cycles sans extinction et avec réactivation dans les graphes locaux, les partitions synchronisées, les effets de l'orientation des arêtes et les sous-graphes qui garantissent un ensemble de mémoires stables. Ne pas extrapoler les comptes de points fixes en classification générale des attracteurs. Rechercher ensuite des transformations contrôlées entre ensembles indépendants maximaux.
