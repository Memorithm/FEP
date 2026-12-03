# Piste 3 — Basculement par transitoire et minima globaux à deux voies

4 décembre 2026. Suite de RECONFIGURATION_ATTRACTEURS.md. Référentiel FEP 6.0 Release 1.0, niveau 1, §§2–4, blob normatif ea0f39f7e582f126d4e7230a8c987fccc951596e. Manuscrit et axiomes gelés. D = démonstration ; V = contrôle fini. Le problème est une perturbation unique de l'état initial, suivie de l'itération de la carte locale inchangée. Le coût est la distance L1 entre les forces avant/après perturbation, pas l'énergie ou le coût cumulé des itérations.

## 1. Théorème de basculement minimal par un seul écho (D)

Sur deux voies reliées, poser g=S−floor(S/(2L)), c=ceil(g/4), H=S−d, v=c−d. Supposer
    0<d<c, d<θ≤H,
    g≥θ−1+c+d, g−d≥θ.
Les deux points fixes sont (H,0) et (0,H). La carte de forces est celle de l'inhibition locale : chaque voie est renforcée si l'autre est sous θ ; une voie existante renforcée atteint min(H,h+v), une voie absente renforcée atteint g−d, une voie non renforcée atteint max(0,h−d). Les impulsions dépendent de la même copie de l'état initial.

**Minimum global de la perturbation unique sur le secteur entier à deux forces : H−θ+1.**

Preuve de la borne inférieure. Noter (a,b) le point d'entrée après perturbation, D=|a−H|+b. Si D<H−θ+1, alors D≤H−θ, donc a−b≥H−D≥θ>d et a≥θ. Si b<θ, le point d'entrée est déjà dans le rectangle du point fixe source : retour à (H,0). Si b≥θ, les deux voies sont hautes, donc non renforcées ; elles perdent d simultanément jusqu'au premier passage de b sous θ. À cet instant b≥θ−d et a≥b+θ>θ, de sorte que le point appartient au même rectangle source. Aucun point de coût strictement inférieur à H−θ+1 ne peut donc atteindre la cible. La preuve ne suppose pas que l'intervention soit un écho, ni que sa sortie appartienne au rectangle cible.

Construction atteignant la borne. Appliquer à (H,0) un seul écho avec le masque de force θ−1 sur la première voie, résilience nulle, phase zéro et polarité positive. Le point obtenu est (θ−1,0), de coût H−θ+1, avec aucune activation directe de la deuxième voie. Les deux voies sont basses et reçoivent une impulsion au premier pas. Comme θ>d≥1 et g≥θ−1+c+d, la première voie existe, ne sature pas, et les forces deviennent
    a_1=θ−1+c−d=θ−1+v,
    b_1=g−d.
Les deux sont hautes, avec b_1−a_1≥d. Les deux décroissent alors de d par pas jusqu'à ce que a passe sous θ, tandis que b reste haute. Le nombre de ces pas est k=ceil(v/d). Au terme de cette phase,
    a_2=max(0,θ−1+v−kd),
    b_2=g−d−kd.
En particulier a_2<θ≤b_2. La trajectoire entre dans le rectangle cible et converge vers (0,H), sans intervention supplémentaire. Le nombre EXACT d'itérations après l'écho est
    T*=1+k+max(ceil(a_2/d),ceil((H−b_2)/v)).
Il s'agit du temps de cette construction ; il n'est pas affirmé analytiquement que tout point réalisant le minimum global ait le même délai. L'énumération vérifie le premier délai auquel le minimum est obtenu pour les paramètres testés. Aucun changement de signe ou de phase du code externe, et les voies restent canoniquement ordonnées.

Ce basculement exploite l'asymétrie native entre la création d'une occurrence (g) et le renforcement d'une occurrence existante (c), ainsi que le passage simultané sous le seuil. Il ne faut pas l'interpréter comme un changement d'axiome, ni comme une oscillation physique spontanée. Les hypothèses ci-dessus sont suffisantes, pas déclarées nécessaires.

## 2. Généralisation à un graphe biparti (D)

Soit un graphe biparti sans sommet isolé, de parties U et V de même taille m. Le secteur où toutes les voies de U ont force a et toutes les voies de V force b est invariant : chaque commande dépend uniquement de la catégorie de l'autre partie, car chaque sommet a au moins un voisin de cette partie. Les récurrences sont exactement celles du §1. Les états source et cible sont respectivement H sur U, 0 sur V, et l'inverse.

Sur CE SECTEUR SYMÉTRIQUE, la distance L1 est m(|a−H|+b). Le minimum est donc m(H−θ+1), réalisé par un écho sur U avec forces θ−1, et T* ne dépend pas de m. Ce résultat s'applique à l'anneau C6 avec trois voies par partie. La borne inférieure n'est PAS démontrée pour des perturbations asymétriques sur les six voies ; la construction fournit une borne supérieure sur le coût minimal du secteur complet. Le point fixe cible est atteint sur le noyau complet. Pour les deux voies seules, aucune restriction de symétrie supplémentaire n'existe.

## 3. Frontière globale coût–délai par graphe inverse (D/V)

Sur une carte finie de forces, chaque état possède un successeur unique. Construire la liste de prédécesseurs de chaque état et parcourir en largeur depuis le point fixe cible. On obtient exactement son bassin et le temps minimal d'arrivée sous la carte fixe de chacun des états du bassin. Pour une source donnée, minimiser la distance L1 sur les états visités jusqu'à chaque profondeur. Les points où ce minimum décroît constituent la frontière de Pareto d'une perturbation unique (au plus T itérations). On garde un seul témoin de coût minimal par profondeur. Les états n'appartenant pas au bassin sont exclus. Cette méthode calcule le minimum sur tout le secteur canonique énuméré, pas sur tout l'espace décoré E, ni sur des politiques de perturbations successives. Elle ne postule pas qu'une entrée quelconque du bassin soit réalisable par un seul écho. Le minimum global du §1 est effectivement réalisé par un seul écho ; les autres témoins testés qui ajoutent des voies sont obtenus par assemblage puis écho.

Pour le profil officiel B=36,L=6,K=8,S=1000, d=7, θ=500, g=917,c=230,H=993 :
- deux voies : 1002001 conditions initiales énumérées ; bassin cible 500500 ; minimum global 494 atteint pour (499,0), premier délai 105 ;
- anneau C6 symétrique : minimum dans ce secteur 1482 (trois fois 494) ; état d'entrée (499,0,499,0,499,0) atteint avec un écho, arrivée après 105 itérations ;
- comparaison : transition directe coût 5958 ; minimum dans le rectangle cible 2982 (72 itérations) ; le basculement par transitoire diminue ce dernier coût de 1500/2982 ≈50,30 %. Par rapport au remplacement immédiat, la réduction est 4476/5958 ≈75,13 %.

Pour d=7, le témoin global à deux voies avec délai T=72 est (274,0), coût 719 ; multiplié par trois, le coût dans l'anneau symétrique est 2157. Les résultats pour la même durée se comparent donc déjà favorablement à l'intervention rectangulaire de coût 2982 (−825/2982 ≈27,67 %). Ces minima sont globaux pour deux voies et pour le sous-secteur symétrique de C6 ; aucune certification d'un optimum asymétrique à six voies.

| d | θ | coût minimal global deux voies | premier délai au minimum | coût rectangle sans contrainte de délai |
|---:|---:|---:|---:|---:|
| 7 | 500 | 494 | 105 | 994 |
| 1 | 250 | 750 | 479 | 1000 |
| 10 | 500 | 491 | 73 | 991 |

Le graphe inverse a été énuméré pour chacune des trois cartes officielles à deux voies, et pour plusieurs chaînes, triangles et anneaux à petite échelle. Les minima et leurs témoins sont stockés dans le JSON. Les grands secteurs non symétriques (notamment six voies) n'ont pas été énumérés.

## 4. Qualification V

verify_global_switch.js : 90 cartes scalaires exhaustives, 4461519 états initiaux, 4314228 états des bassins de points fixes visités par parcours inverse, 3351 points de frontière contrôlés, 68 couples de transitions satisfaisant les hypothèses du théorème, 1079142 contrôles d'exclusion à coût strictement inférieur. Les énumérations officielles concernent deux voies ; les graphes de largeur supérieure sont petits. Une première représentation du front stockait plusieurs améliorations à même profondeur ; elle a été remplacée par un seul minimum par profondeur, sans changer les minima ni les trajectoires. Les délais analytiques du §1 sont comparés exactement aux temps du parcours inverse.

countercheck_global_switch.js : oracle complet du noyau FEP repris de countercheck_graph_inhibition.js. Sept profils, 17 témoins de transition, dont 13 réalisés par un écho seul ; 1197 applications complètes de la carte locale, comparaison exacte de chaque état décoré et premier instant d'arrivée. Vérification du profil officiel à six voies symétriques, notamment des témoins à délais 40,60,72,105 pour d=7. Les constructions évaluent les gardes avec les opérations natives, sans lecture conditionnelle externe des forces. La sélection des témoins et les assertions ne font pas partie du circuit. Aucune assertion échouée aux replays finaux. Les deux scripts ont été exécutés dans le moteur JS disponible. Résultats results/boolean/global_switch.json et global_switch_countercheck.json. Le manifeste comprend 35 certificats JS, outre Python et Rust.

PR84 inchangée ; ce lot est isolé sur research/collective-inhibition, descendant de sa révision. Aucun nouveau run GitHub Actions ni qualification Rust/RemoteOps de ce lot. Les propriétés abstraites de contrôle, graphes inverses et attracteurs sont classiques ; l'apport examiné est leur réalisation dans FEP et la preuve du coût minimal dans le secteur spécifié. L'antériorité des constructions FEP n'est pas établie. Les nombres de pas ne sont pas des durées physiques.

## 5. Suite scientifique

Étudier les perturbations asymétriques sur les anneaux, les changements par une seule voie, les cascades locales et l'optimalité pour des interventions successives. Comparer les résultats à la borne symétrique et aux rectangles garantis ; conserver les distinctions entre bornes démontrées, minima exhaustifs et témoins seulement. Aucun changement de loi ou de manuscrit.
