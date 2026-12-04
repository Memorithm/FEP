# Piste 3 — Verrouillage local, cascades et optimalité globale asymétrique

4 décembre 2026. Suite de INHIBITION_GRAPHE.md, RECONFIGURATION_ATTRACTEURS.md et BASCULEMENT_TRANSITOIRES.md. Référentiel FEP 6.0 Release 1.0, niveau 1, §§2–4, blob normatif ea0f39f7e582f126d4e7230a8c987fccc951596e. Manuscrit et axiomes gelés. D = démonstration ; V = contrôle fini.

## 1. Rappel du secteur (D)

Sur un graphe simple non orienté G, les w≤min(B,L) voies sont codées par des symboles distincts, de forces positives, les forces nulles étant des absences ; signe positif, phase 0, résilience 0. La carte native d'inhibition locale a pour récurrence exacte
    h'_i=F(h_i,AND_(j voisin de i)[h_j<θ]),
    F(h,0)=max(0,h−d),
    F(h,1)=min(H,h+v) pour h>0,
    F(0,1)=g−d,
avec g=S−floor(S/(2L)), c=ceil(g/4), 0<d<c, v=c−d, H=S−d, 1≤θ≤H. Voir INHIBITION_GRAPHE.md pour la construction par opérations FEP. Les ensembles indépendants maximaux I donnent exactement les points fixes X_I, de forces H sur I et 0 ailleurs.

## 2. Théorème du verrouillage par rang (D)

Définir le rang de franchissement du seuil sous oubli seul
    k(h)=0 si h<θ,
    k(h)=1+floor((h−θ)/d) sinon.
Une voie i telle que k(h_i)>max(0,max_(j voisin de i) k(h_j)) reste haute pour toute la trajectoire ; ses voisins deviennent tous bas puis restent bas. Elle converge vers H, ses voisins vers 0.

Preuve : soit m le maximum des rangs voisins. La voie i demeure haute au moins jusqu'au pas m inclus, car chaque transition réduit sa force d'au plus d tant qu'elle est haute, même en cas de consolidation saturée. Puisque i est haute, chacun de ses voisins ne reçoit aucune consolidation pendant ces m pas et subit uniquement l'oubli. Au pas m, chaque voisin est donc bas, et i est encore haute. Cette région locale est invariante : i reçoit la consolidation et reste haute, tous les voisins restent bas et décroissent. La conclusion ne dépend pas du comportement du reste du graphe. Ce critère est suffisant pour un verrouillage, non nécessaire. L'égalité des rangs ne permet pas de déduire un basculement.

## 3. Perturbations par affaiblissement seul : réduction exacte (D)

Partir d'un point fixe X_I et modifier uniquement les forces des symboles de I vers des valeurs inférieures ou égales à H ; aucune nouvelle voie n'est directement activée. Soit U⊆I l'ensemble des voies qui restent hautes juste après intervention. Toutes leurs voisines sont initialement absentes. Le théorème les verrouille immédiatement : U reste haut et ses voisines restent à zéro. Les voies de U inchangées à H conservent exactement cette force ; les autres de U convergent vers H.

Poser W=V(G)\(U∪N(U)). La dynamique sur W est exactement celle du graphe induit G[W] : aucune arête ne relie W à U, et les voisins extérieurs de W sont tous bloqués à zéro. Les contrôles sont donc identiques à ceux calculés dans le graphe induit. Cette réduction conserve les paramètres L,S,K du noyau ; il ne faut pas recalculer la friction en remplaçant L par |W|. C'est une factorisation de la dynamique canonique, pas une modification du noyau.

Pour affaiblir une seule voie u∈I sous θ, W={u}∪P, où P est l'ensemble des voisins privés de u, c'est-à-dire des sommets extérieurs à I dont u est l'unique voisin dans I. La domination par I justifie cette identité. Si P est vide, seul u évolue, reçoit constamment la consolidation et rejoint H, même depuis zéro. Si P est non vide et indépendant, G[W] est une étoile. Les feuilles, initialement toutes absentes, évoluent en synchronie et réduisent la carte à deux forces (centre, feuilles).

Sous les hypothèses du théorème de BASCULEMENT_TRANSITOIRES.md §1,
    θ>d, g≥θ−1+c+d, g−d≥θ,
l'écho abaissant u à θ−1 fait basculer le centre vers 0 et toutes les feuilles vers H après le délai T* démontré dans ce théorème. Il remplace u par P dans le support indépendant maximal ; toutes les autres voies initiales de I sont inchangées à H. Le coût D=H−θ+1 est minimal dans la classe des affaiblissements d'une seule voie, car une diminution laissant u haute le verrouille. Ce coût n'est pas affirmé minimal parmi les activations d'autres voies ou toutes les interventions possibles sur un graphe quelconque.

Pour le profil officiel, d=7,θ=500, une étoile à six sommets bascule de (993,0,0,0,0,0) à (0,993,993,993,993,993) après 105 itérations, pour une seule modification de force de 494. Sur C6, au contraire, chaque voie absente a deux voisins dans I ; P est vide. Affaiblir une seule voie source ne peut donc pas inverser le réseau. Plus généralement toute voie de I qui doit disparaître doit être affaiblie sous θ lors d'une intervention par affaiblissement seul.

## 4. Borne globale pour perturbations asymétriques (D)

Soient I,J deux ensembles indépendants maximaux distincts, A=I\J les voies à faire disparaître, D=H−θ+1 et Q=ceil(D/d)=k(H). Considérer une perturbation unique ARBITRAIRE dans le secteur canonique, suivie de la carte locale inchangée. Elle peut aussi créer des voies absentes ou augmenter certaines forces. Pour chaque j extérieur à I, poser K_j=min(Q,k(h_j)) après intervention. Le coût de sa force est au moins
    s(K_j)=0 si K_j=0, θ+d(K_j−1) sinon.
Pour chaque i∈A, il est nécessaire de ne pas être verrouillé par rang, donc k(h_i)≤max_(j voisin de i) k(h_j). Tous les voisins de i sont extérieurs à I. Si m_i=max(0,max_(j voisin de i) K_j), alors
    |h_i−H| ≥ max(0,D−d m_i).
En effet, pour m_i<Q, la force admissible est au plus θ+d m_i−1 ; pour m_i=Q, le membre droit est nul. Les voies qui ne changent pas de catégorie cible peuvent contribuer un coût supplémentaire non compté. Le coût total est donc minoré par
    LB(K)=Σ_(j∉I) s(K_j) + Σ_(i∈A) max(0,D−d m_i).
Minimiser sur les rangs K_j∈{0,...,Q} donne une borne inférieure calculable. Il n'est pas nécessaire de parcourir (S+1)^w vecteurs de forces. La condition de rang est nécessaire, pas suffisante, et l'optimisation de LB n'est pas automatiquement une optimisation du bassin.

Corollaire analytique. Soit Δ_j le nombre de voisins de j dans A. Si pour tout j extérieur à I et tout k∈{1,...,Q},
    s(k)≥Δ_j min(D,dk),
alors LB(K)≥|A|D. En effet, la réduction D−max(0,D−d m_i)=min(D,d m_i) est majorée par la somme des min(D,d K_j) sur ses voisins. En sommant, elle est au plus Σ Δ_j min(D,d K_j), compensée par le coût d'activation. Si Δ=max Δ_j, il suffit de vérifier
    θ≥max_(1≤k≤Q)[Δ min(D,dk)−d(k−1)].
Pour Δ≥1, le maximum est atteint en k=Q ou k=Q−1 (ce dernier seulement si Q≥2), car en dessous de Q la fonction est croissante au sens large. Si Δ=0, la condition est automatiquement satisfaite.

Sur un graphe biparti sans sommet isolé, I et J les deux parties, les conditions de BASCULEMENT_TRANSITOIRES.md donnent un témoin de coût |I|D par un seul écho (abaisser toutes les voies de I à θ−1). Les deux parties, pas nécessairement de même cardinalité, suivent exactement la récurrence à deux forces. Si la condition de degré précédente est satisfaite, le témoin atteint la borne et fournit un minimum GLOBAL sur le secteur canonique entier, y compris les perturbations asymétriques. Ce n'est pas une borne sur les interventions séquentielles, ni sur des états de phase/polarité/résilience arbitraires hors de ce secteur.

## 5. Anneau officiel C6 (D/V)

Profil B=36,L=6,K=8,S=1000, g=917,c=230. Les points fixes considérés sont les deux alternances, et Δ=2.
- d=7,θ=500 : H=993,D=494,Q=71. Pour 1≤k≤70, s(k)−2dk=493−7k≥3 ; pour k=71, s(k)−2D=990−988=2. La condition est satisfaite strictement. Le minimum GLOBAL vaut 1482, avec le seul point d'entrée de coût minimal (499,0,499,0,499,0). Un écho puis 105 itérations suffisent. L'unicité découle de la stricte pénalité de tout rang extérieur positif, puis des contraintes de coût exact sur les voies abaissées.
- d=10,θ=500 : H=990,D=491,Q=50. Pour 1≤k≤49, s(k)−2dk=490−10k≥0 ; pour k=50, s(k)−2D=990−982=8. Le minimum GLOBAL vaut 1473, atteint par (499,0,499,0,499,0) puis 73 itérations. Aucune unicité affirmée.
- d=1,θ=250 : H=999,D=750,Q=750. La condition de degré échoue. La borne optimisée par rang est 1749 ; le témoin symétrique coûte 2250. Un état réalisant le minimum de la relaxation de rang, (999,999,999,0,249,0), entre après 521 itérations dans un cycle de période 230 et non dans la cible. La condition de rang n'est donc pas suffisante. On conserve ici les bornes 1749≤C_min≤2250, sans revendiquer l'optimum exact.

Pour optimiser LB sur C6, les trois rangs des voies initialement absentes peuvent être triés a≥b≥z≥0 : les maxima voisins sont a,a,b. Toute valeur z>0 coûte strictement davantage sans améliorer ces maxima. Il suffit donc de tester z=0 et 0≤b≤a≤Q, avec multiplicité des permutations des rangs pour compter les configurations étiquetées. Le premier banc a réellement parcouru les triplets (424080566 configurations au total). La version finale réduit la recherche à 296246 configurations au total, avec égalité exacte des minima et nombres de rangs minimisants, sans modifier la carte FEP. Les minima sont démontrés par l'inégalité analytique lorsque celle-ci s'applique, et la recherche réduite vérifie les autres bornes.

## 6. Activation d'une seule voie absente (D/V)

Pour C4 au profil officiel d=7,θ=500, une voie absente est voisine des deux voies hautes initiales. L'activation de cette seule voie à une force b doit avoir k(b)≥k(H), sinon les deux voies source sont verrouillées par rang. La force minimale admissible est θ+d(Q−1)=990. Un balayage des 1001 forces initiales possibles de la voie absente donne 990 retours à la source, 11 convergences à la cible (forces 990 à 1000), aucun autre régime. Le témoin à 990 atteint la cible en 175 itérations ; l'assemblage puis l'écho construisent ce témoin sur le noyau. Le minimum 990 est exact D/V dans la classe d'une activation d'une seule voie, et non le minimum global C4 (988 par deux affaiblissements, démontré par la borne de degré).

Pour C6, une seule voie absente activée ne touche que deux des trois voies hautes. La troisième reste verrouillée quels que soient la force injectée et les transitoires. Affaiblir une seule voie source ne change pas non plus le point fixe (aucun voisin privé). Ainsi le renversement complet est impossible par une perturbation d'une seule coordonnée de force. Le balayage de 1001 forces d'une voie absente donne 993 retours à la source, 8 autres régimes, aucune cible opposée. Les 8 autres régimes ne sont pas classifiés ici. La conclusion d'impossibilité vaut analytiquement sur toutes les forces admissibles et par symétrie sur chaque voie.

## 7. Qualification (V)

verify_cascade_lock.js : cinq profils, 34 graphes, 78 masques source ; 217425 états satisfaisant au moins un verrouillage par rang, 12599 cas de réduction par affaiblissement (73967 pas), 296246 configurations de rang dans la version optimisée, 38675 exclusions sous la borne, 122 transitions de points fixes pour les bornes, 2002 tests de force de voie absente sur C4/C6, 751 pas du contre-exemple de suffisance des rangs. Les graphes petits sont exhaustifs ou sélectionnés selon la largeur ; les trajectoires scalaires sont calculées exactement. Le premier balayage cubique et la version quadratique ont donné les mêmes résultats officiels ; le premier n'est pas imposé à chaque CI. Aucun parcours cartésien de 1001^6 forces revendiqué.

countercheck_cascade_lock.js : cinq profils, neuf témoins d'intervention, 753 itérations du circuit natif FEP, 184 pas de verrouillage vérifiés, 12 contrôles de forces communes. Retour exact sur C4, C6 pour d=7 et d=10, et étoiles de quatre et six voies ; absence de basculement complet lors de l'intervention à une voie sur C6. Chaque étape compare les cinq composantes au code canonique attendu. Réutilise l'oracle complet des lois du banc précédent ; distinct de l'énumération scalaire de rangs. Les deux scripts ont été exécutés, zéro assertion échouée. Résultats results/boolean/cascade_lock.json et cascade_lock_countercheck.json. Le manifeste de research/collective-inhibition comprend 37 certificats JavaScript, plus Python et Rust. La PR84 n'a pas été modifiée. La CI et la qualification RemoteOps de ce lot restent à faire ; le noyau et le manuscrit sont inchangés.

## 8. Suite

Déterminer les coûts globaux lorsque la condition de degré échoue, notamment d=1 sur C6, et caractériser les ensembles de voies perturbées de cardinal minimal permettant la reconfiguration. Étudier les interventions successives et le maintien de sous-mémoires protégées. Ne pas confondre une borne nécessaire, un témoin et un optimum. Les notions classiques de graphes, verrouillage et contrôle ne sont pas revendiquées comme nouvelles ; l'antériorité des réalisations FEP reste à établir.
