# FEP — Compensation de l'oubli par confirmation : régimes stationnaires et périodiques

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0, niveau 1, 2026-12-01. Manuel §§1, 2.1–2.2, 4.2 (blob ea0f39f7e582f126d4e7230a8c987fccc951596e). Coefficients du profil de référence, paramètres entiers. Suite ciblée de PR55 : étude de la protection de l'évidence contre l'oubli. Aucun changement de loi. D = démonstration analytique, V = vérification finie ; relecture indépendante requise.

## 1. Secteur étudié et récurrence exacte (D)

Fixer un motif non vide w de longueur n<=L. Le résident et chaque entrée ont exactement w, une phase identique et une polarité identique. Les occurrences d'une entrée ont des évidences e_j=min(r_b,h_bj)>=tau, tau=ceil(S/4). Dans ce secteur z=K>0, toutes les occurrences sont confirmées dans l'ordre, y compris les répétitions. Aucune candidate, aucune éviction ; la phase et la polarité restent constantes. On étudie les suites d'événements « une confirmation complète, puis F_d », où 0<=d<=S.

Poser c_j=ceil(e_j/4), g=floor(sum e_j/n), phi=floor(S n/(2L)), a=g−phi. Tant que les occurrences demeurent présentes, les forces et la résilience évoluent séparément selon

h_j' = max(0,min(S−d,h_j+c_j−d)),
r' = max(0,min(S−d,r+a−d)).

Ces formules proviennent directement de la saturation de la confirmation et de la consolidation, puis de la soustraction d. Une force nulle entraîne la disparition de son occurrence : on ne prolonge donc pas abusivement le modèle à motif fixe après une telle disparition. On exige ici plus fortement que chaque coordonnée reste >=tau au terme de chaque intervalle. Cela garantit que le résident conserve toutes ses occurrences et reste lui-même une entrée admissible face à un résident vide ou aligné. Pendant l'oubli sans autre événement, la diminution est monotone ; la condition terminale protège donc également les étapes intermédiaires. Le résident n'a pas besoin de cette condition pour recevoir une confirmation ; il s'agit d'une exigence supplémentaire de protection opérationnelle.

## 2. Intervalle constant (D)

Une coordonnée de bilan delta=c_j−d ou a−d évolue sur [0,S] par x↦max(0,min(S−d,x+delta)). La quantité x représente la force ou la résilience ; les conclusions portent sur la trajectoire dans le secteur à motif fixe.

Pour une trajectoire initialement >=tau, la protection de toutes les coordonnées indéfiniment, sous les mêmes confirmations et le même d, équivaut exactement à

S−d>=tau, min_j c_j>=d, a>=d.

Si l'un des bilans est strictement négatif, la coordonnée concernée finit sous tau tant que le secteur est maintenu. Si S−d<tau, aucune sortie du cycle n'est protégée. Réciproquement, des bilans non négatifs et un plafond S−d>=tau garantissent l'invariance de [tau,S] par chaque coordonnée. Un bilan strictement positif atteint le plafond S−d ; le stade de consolidation atteint alors S. Un bilan nul conserve toutes les valeurs <=S−d. Un point fixe strictement hors saturation à toutes les coordonnées existe si et seulement si

c_j=d pour tout j, a=d, S−d>tau.

La nécessité vient de l'absence de tout écrêtage dans un point fixe protégé ; la suffisance consiste à choisir chaque coordonnée dans [tau,S−d−1]. Les évidences sont alors dans [4d−3,4d], avec moyenne entière g=phi+d. L'existence est équivalente à g=phi+d appartenant à [max(tau,4d−3),min(S,4d)] et d<S−tau ; une entrée uniforme e_j=g suffit. Cela donne une classification de l'existence des équilibres à intervalle constant, même pour des évidences hétérogènes.

Profil officiel B=36,L=6,K=8,S=1000,tau=250 :
| n | d admissible | évidence uniforme e |
|---:|---:|---:|
| 1 | aucun | — |
| 2 | aucun | — |
| 3 | 84 | 334 |
| 4 | 111,112 | 444,445 respectivement |
| 5 | 139 | 555 |
| 6 | 167 | 667 |

La liste est exhaustive par la condition précédente (balayage d entier de 0 à 750, avec vérification analytique de l'intervalle). Aucun d n'est un multiple du pas usuel 10. Cela exclut un équilibre stationnaire strictement hors saturation avec confirmations identiques espacées d'un nombre CONSTANT de pas usuels, dans ce secteur, et non toute persistance. Ne pas généraliser à des motifs variables, à des phases différentes ou aux autres lois.

## 3. Suite périodique d'événements (D)

Considérer une période de m événements, de durées d_i et de gains a_i, pour une coordonnée. Pour une force, a_i=c_(i,j) ; pour la résilience, a_i=g_i−phi. La durée et les évidences peuvent varier. Poser delta_i=a_i−d_i, P_0=0, P_i=sum_{k<=i} delta_k et C_0=+infini, C_i=min(S−d_i,C_(i−1)+delta_i). Tant que la trajectoire est protégée, le résultat après i événements vaut

x_i=min(C_i,x_0+P_i).

Preuve par induction sur i, en composant les deux minima ; l'écrêtage inférieur n'intervient pas sur une trajectoire >=tau. La protection sur une période équivaut à C_i>=tau pour tout i et x_0>=R=max(tau,max_i(tau−P_i)), avec x_0<=S. Si ces conditions sont satisfaites, l'expression elle-même garantit la protection et l'induction devient applicable sans hypothèse circulaire.

Le retour de période est x↦min(C_m,x+P_m). La protection sur une infinité de périodes équivaut à :
- tous C_i>=tau ;
- P_m>=0 ;
- R<=S et C_m>=R ;
- x_0>=R.

Si P_m<0, la trajectoire perd au moins −P_m à chaque retour jusqu'à violer la condition. Si C_m<R, le retour ne peut commencer une nouvelle période protégée. Si les conditions sont réunies, [R,S] est invariant par le retour. Les points fixes de retour protégés sont exactement [R,C_m] quand P_m=0, et le singleton C_m quand P_m>0. Pour les deux cas, C_m<=S. Toutes les coordonnées doivent satisfaire leurs propres conditions.

Un cycle protégé sans saturation supérieure, y compris immédiatement après chaque confirmation, existe exactement lorsque, pour CHAQUE coordonnée, P_m=0 et l'intervalle entier

[R,U], U=min(S−1,min_i(S−1−d_i−P_i))

est non vide. En effet, sans saturation le trajet est x_i=x_0+P_i ; avant oubli la valeur est x_i+d_i, qui doit être <=S−1. Les inégalités sont nécessaires et suffisantes. Le critère fournit une région exacte de départ pour les cycles sans saturation, et non une simple condition de bilan moyen. Il s'applique aux événements prescrits avec motifs identiques et alignés.

## 4. Témoin avec le pas officiel d_0=10 (D/V)

Prendre w="012", n=3, t=0, sigma=+1, entrée constante b=(w,334,0,+1,(334,334,334)). Toutes les évidences valent 334, c_j=84, phi=250, a=84. Répéter cinq événements avec d_i=(80,80,80,90,90), soit 8,8,8,9,9 pas usuels après chacune des cinq confirmations. Le total est 420 et chacun des quatre gains cumulés vaut également 420.

Avec x_0=500 pour la résilience et chaque force, les valeurs après les événements sont 500,504,508,512,506,500. La valeur maximale à l'étape intermédiaire de confirmation est 596 : aucune saturation et aucune perte d'occurrence, maintien de l'admissibilité. La période prescrite de cinq confirmations donne exactement l'état initial. Pour chacune des quatre coordonnées, l'intervalle de protection sans saturation est [250,903]. Les quatre valeurs initiales peuvent être choisies indépendamment dans cet intervalle. Ce n'est pas une nouvelle loi ni une prescription d'oubli adaptatif : c'est un témoin d'existence sous la loi officielle, pour un calendrier explicitement imposé. Sans observation supplémentaire de la pertinence des informations, on ne peut pas déclarer ce calendrier optimal.

## 5. Implémentation et vérification

Le module research/full_state/consolidation_core.cjs expose parameters, scalar, classify, coordinate, unsaturated et periodic. Il calcule la viabilité et les intervalles stationnaires en O(m) par coordonnée, sans simuler tous les états. La précision Number est exacte pour les paramètres bornés du laboratoire et les calendriers courts vérifiés ; le module n'est pas une interface de validation d'entrées arbitraires. La preuve reste valable sur les entiers sans borne machine.

Le vérificateur a effectivement effectué :
- 3 764 recoupements de la récurrence scalaire avec les deux écrêtages de la loi ;
- 320 030 comparaisons de viabilité et points fixes de calendriers à deux événements avec simulation exhaustive des départs et retours, S=1..8, gains de −S à S ;
- 320 030 comparaisons du critère de cycle sans saturation avec simulation directe ;
- 29 994 comparaisons à l'assemblage complet et à l'oubli sur le laboratoire, avec motifs répétés et tailles 1..3 ;
- le témoin exact du profil officiel, et la classification des intervalles constants.

Toutes les assertions réussissent. Les calendriers scalaires abstraits couvrent volontairement des gains non réalisables par FEP : cela contrôle le lemme scalaire, et non une énumération de tous les calendriers FEP. La relecture par un tiers, la qualification distante et la recherche bibliographique restent nécessaires. Le PDF cumulatif et les checkpoints précédents sont inchangés. Le choix du secteur de confirmation complète et alignée est une restriction méthodologique ; il répond à la question de l'équilibre sans modifier les lois, sans traiter la compétition des candidats, les changements de motif ni l'utilité sémantique. Aucun résultat de performance ou d'optimalité n'est revendiqué.

Reproduction : `node research/full_state/verify_consolidation.cjs`. Résultats : results/full_state/consolidation.json.

Prochaine priorité : mesurer les conséquences des confirmations partielles et de la friction sur la protection d'une occurrence, en séparant pertes par oubli, perte d'admissibilité et éviction. Conserver cette étude comme axe ciblé de l'oubli ; reprendre aussi les fibres des opérations individuelles afin de ne pas reproduire la concentration excessive sur une seule branche.
