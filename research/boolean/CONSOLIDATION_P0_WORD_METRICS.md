# Annexe — Métriques des mots de M_K (P0.2)

Candidat non normatif, 6 décembre 2026. Auteur du référentiel : ZEKRITI TAREK. Consolidation des seuls acquis A1–A14, arrêtée au commit `f0f2c262694f33535250e120fca842029c782be1`. Relecture scientifique indépendante et acceptation de l'auteur requises.

## 1. Objet, unités et statut

Référentiel unique : [FEP 6.0 release 1.0](../../docs/FEP_6.0_manuel_de_reference.pdf), chapitre 7, §7.1, théorème 7.1 (fermeture). Le secteur saturé donne la loi f_K(a,b)=a+u_K(b-a) modulo K sous les hypothèses du théorème. Le pas est nul au centre et à l'antipode pair ; ailleurs il vaut +1 ou -1 suivant le plus court chemin.

Trois objets distincts : l'algèbre complète (assemblage, écho, effacement, oubli, conjugaison et couplage sur l'état complet) ; la loi binaire f_K dans le secteur fermé ; le monoïde M_K des transformations T_b:x↦f_K(x,b). Toute proposition ci-dessous concerne M_K, sauf le rappel explicite de la réduction de §7.1. Le produit de transformations est associatif, ce qui ne rend pas f_K associative. Aucune loi normative n'est modifiée.

Pour un mot W=(b_1,...,b_L), F=T_(b_L)∘...∘T_(b_1) ; le mot vide donne l'identité. Le coût L compte les lettres élémentaires, pas la profondeur d'un circuit ni un alphabet contenant toutes les transformations. On note c(K,q) le minimum pour avoir un cycle de longueur q≥2, g(K,q) le minimum pour représenter directement un élément d'un groupe local d'ordre q, et Δ=g-c lorsque ces minima sont finis. Un minimum impossible vaut +∞. La localité équivaut à Im(F)=Per(F) ; l'ordre de la permutation de cette image est q. Pour une transformation circulaire monotone, toutes les orbites périodiques ont la même longueur. Ainsi c≤g.

D : preuve analytique ; DA : preuve assistée par certificat exact ; V : vérification finie, sans extension hors du domaine certifié. Une preuve assistée ou un certificat fini ne constitue pas une relecture indépendante. Les tables V sont présentées comme constats certifiés, non comme des théorèmes universels.

## 2. Structure préalable et spectre (A1)

Propre au modèle : D. Les relèvements de T_b sont non décroissants et vérifient T_b(x+K)=T_b(x)+K. Cette propriété passe aux compositions. Un groupe local de neutre e agit fidèlement par permutations circulaires sur Im(e), puisque g=g∘e. Il est donc cyclique (propriété structurelle classique, appliquée ici aux lettres de §7.1).

K=2 : monoïde trivial ; K=3 : identité et constantes ; K=4 : identité, quatre projections sur paires antipodales et quatre constantes. À K=4, les lettres suivantes fixent une paire antipodale point par point ou la contractent. Ces monoïdes sont apériodiques. Pour K impair≥5, les ordres locaux sont exactement 1,...,K−2 (D, chapitre 18 §18.6 de la recherche de niveau 1). Pour K pair≥16, le résultat de rang K−4 fournit un groupe d'ordre (K−4)/2 (DA). Les petits modules pairs K=6,...,14 sont couverts par les certificats finis A1. La non-apériodicité pour chaque K≥5 combine ces statuts ; le spectre pair général n'est pas classifié.

Le codage MOD_p par substitution fixe de deux mots et lecture du produit est possible exactement lorsqu'il existe un groupe local d'ordre divisible par p. Dans un sens, utiliser son neutre et un élément d'ordre p ; dans l'autre, la suite des puissances du mot codant 1 doit avoir période éventuelle divisible par p. Pour K impair≥5, les premiers possibles sont exactement p≤K−2. V (modules pairs) : K=6 : 2,3 ; K=8 : 2,3,5 ; K=10,12,14 : 2,3,5,7 ; K=16 : 2,3,5,7,11. Cela ne classifie pas toutes les réductions calculatoires.

Hérité et application au modèle (A1) : à K fixé, le problème du mot de M_K est dans AC⁰ pour K≤4 et dans ACC⁰ pour tout K ; hors AC⁰ pour K≥5 par présence de MOD_p. Ce n'est ni l'évaluation d'un circuit arbitraire de produits ni un résultat sur l'algèbre complète. Le résultat distinct sur le noyau complet (#81) n'est pas importé dans cette annexe.

Source : [A1](FUSION_A1_CIRCUITS.md), #96 ; certificat et rejeu : phase_modular_spectrum.json, verify_phase_modular_spectrum.js (K=2..16, oracle direct K=2..9).

## 3. Enroulement et rang maximal impair (A2)

D. Pour un cycle de q points, q≤K−2 et, si h=floor((K−1)/2),

    |w| K ≤ L min(q,h,K−q−1),  gcd(q,|w|)=1.

En particulier c(K,q)≥ceil(K/min(q,h,K−q−1)). Les q trajectoires doivent rester distinctes à tous les préfixes. La fibre triple du centre empêche un rang supérieur à K−2. Pour les points relevés a_j, prolongés par a_(j+q)=a_j+K, le mot vérifie F(a_j)=a_(j+w). Les déplacements somment à wK. À chaque lettre, leur somme en valeur absolue est au plus q et h ; parmi les K−q points omis, la fibre triple fournit au moins deux points omis dont l'un a un pas non négatif et l'autre un pas non positif. La somme des pas de tous les points étant nulle, le troisième majorant est K−q−1.

D. Pour K impair≥5 et q=K−2, c=g=K. La borne donne L≥K ; écrire μ=(K−1)/2 et prendre b_i=iμ modulo K, i=0,...,K−1. La preuve A2 suit les deux trous consécutifs de l'image de rang maximal et montre que le mot revient sur l'image de départ en effectuant une rotation d'un cran ; l'image entière est périodique.

D. À rang r=K−2 en module impair, fixer le noyau donné par la première cible b_0 et le neutre local e dont la dernière cible est b_0−εμ (ε=±1). Pour une rotation de représentant signé minimal t modulo r, la longueur minimale à neutre fixé vaut 2 pour t=0 et K|t|+2[sign(t)≠ε] sinon. Les deux pas de cible ±μ sont les seules extensions conservant le rang ; la fermeture impose le dernier signe et l'enroulement impose le nombre minimal de pas. Pour q≥2 divisant r, le minimum parmi éléments locaux d'ordre q de rang maximal est Kr/q ; il ne s'agit pas du minimum tous rangs.

Sources : [A2](FUSION_A2_WORD_LENGTH.md), #97 ; modular_word_length.json et maximal_local_word_length.json ; replays verify_modular_word_length.js et verify_maximal_local_word_length.js. Contrôles complémentaires finis : monoïdes K=2..9, rang maximal K impair 5..41, familles explicites jusqu'à 101.

## 4. Graphe marqué et coût local (A3)

D. Former les q-parties I du cercle, garder une arête I→J=T_b(I) si |J|=q, et la munir de son décalage circulaire t modulo q dans l'ordre des représentants. Le graphe marqué a pour états (I,z) avec z modulo q ; une arête envoie (I,z) sur (J,z+t).

    c(K,q) = min_I min_(gcd(s,q)=1) dist((I,0),(I,s)).

Un cycle fournit un parcours sans collision et une rotation primitive ; réciproquement un tel parcours donne un cycle de q points. Les coûts unitaires autorisent BFS. La covariance permet de normaliser les parties initiales. Les composantes fortement connexes et les différences de potentiels détectent les décalages de circuits. Pour g, il faut vérifier l'image complète : une rotation sur une seule partie ne suffit pas. L'exploration exhaustive des chemins à un horizon donné, munie du test de bijectivité sur l'image, certifie les exclusions locales.

V. Sur K=2..16, 79 couples d'ordre réalisable : 70 égalités et neuf écarts Δ=1, aux couples (12,4), (13,5), (13,6), (14,2), (14,6), (15,7), (16,4), (16,6), (16,8). Le premier écart de ce tableau est c(12,4)=6, g(12,4)=7. Les neuf exclusions à c sont exhaustives ; des témoins à c+1 sont rejoués. Aucune généralisation du déficit n'est inférée de ce tableau.

Source : [A3](FUSION_A3_MARKED_SUBSET_METRICS.md), #97 ; marked_subset_word_metrics.json, verify_marked_subset_word_metrics.js.

## 5. Ordres deux et trois (A4–A5)

Ordre deux (DA pour la classification complète, D pour la borne cyclique). Ordre absent pour K≤4. Pour tout K≥5,

    c(K,2)=floor(K/2)+2 ;
    Δ(K,2)=1 si K≡2 mod 4 et K≥14, 0 sinon ;
    g(K,2)=c(K,2)+Δ(K,2).

La borne inférieure repose sur les déficits des deux trajectoires ; les constructions par blocs de centres consécutifs donnent les majorants. Dans la classe résiduelle difficile, la normalisation conjugaison/rotation ramène les mots cycliques minimaux à trois types de déficits et un bloc consécutif. Les positions des coutures compatibles avec le rang se réduisent à 26 familles. La propagation affine et l'élimination exacte de Fourier–Motzkin excluent leurs cellules sans plafond de module ; K=14,18 sont recoupés exhaustivement. Il ne s'agit pas d'une extrapolation du contrôle K≤58.

Ordre trois (DA). c(K,3)=g(K,3)=floor(K/2)+2 pour K≥7 ; c=g=5 en K=5, c=g=4 en K=6 ; pas d'ordre trois pour K≤4. La borne est obtenue par enroulement, écarts et déficits ; les quatre familles de témoins locaux de rang trois selon K modulo 4 sont certifiées par propagation affine pour tout paramètre admissible, les petits modules étant traités par BFS exhaustive. Ainsi Δ(K,3)=0 sur le domaine réalisable.

Sources : [A4](FUSION_A4_ORDER_TWO_LOCALITY.md), #97 ; [A5](FUSION_A5_ORDER_THREE_METRIC.md), #99. Certificats order_two_locality.json, order_two_symbolic_exclusion.json et order_three_metric.json ; replays verify_order_two_locality.js, verify_order_two_symbolic_exclusion.js, verify_order_three_metric.js.

## 6. Ordre quatre : classification complète (A6–A11)

DA. Ordre absent pour K≤6. Pour K≥7,

    c(K,4)=6 (K=7), 5 (K=8), 6 (K=10), 8 (K=14),
           ceil(K/2) sinon ;
    Δ(K,4)=1 si K=12 ou (K pair et K≥16), 0 sinon ;
    g(K,4)=c(K,4)+Δ(K,4).

A6 : borne cyclique par écarts et déplacements ; quatre familles paramétriques et petits cas exacts. A7 : constructions locales donnent c≤g≤c+1. A8 : famille de rang huit pour la classe 3 modulo 4, avec variantes des petits modules ; la classe 1 modulo 4 était couverte par A6. Ainsi g=c pour tout K impair réalisable. Les certificats affines établissent les familles sur tout leur domaine, non seulement sur les modules rejoués.

A9 (D+V) : à K=2m≥12 et L=m, une rotation cyclique d'ordre quatre, après réflexion si nécessaire, exige à chaque lettre trois pas +1 et un pas −1, sans immobilité. Les écarts initiaux ont la parité de m ; l'automate des déficits et le parcours de tables complètes permettent des exclusions locales tous rangs. A10 (D) remplace les tables complètes par un état (E,S,N,U|N) : déficits marqués, image courante, candidats périodiques initiaux et restriction du préfixe à ces candidats. Les relations rétrogrades R et, sous la rigidité A9, Z sans immobilité, éliminent les points qui ne peuvent appartenir à un chemin périodique de longueur quatre. À l'horizon terminal le test est exact. Un état peut être rejeté si un point de son image ne peut atteindre aucun candidat périodique. Les contrôles finis jusqu'à K=34 n'étaient pas, à eux seuls, une preuve universelle.

A11 (D) ferme la question pour tout K pair=2m≥12 : aucun mot de longueur m ne représente un élément local d'ordre quatre, à aucun rang. Si son image a 4h points, le budget de pertes d'un secteur à extrémités mobiles impose m−h≤d_j+d_(j+1)≤m+h. À la première lettre, les 3h points positifs sont dans un arc entier de largeur m−2, alors que les inégalités sectorielles imposent une étendue au moins (m−h)+(h−1)=m−1. Contradiction. La conclusion ne nie pas l'existence de cycles d'ordre quatre à longueur m.

Sources : [A6](FUSION_A6_ORDER_FOUR_CYCLIC_METRIC.md), [A7](FUSION_A7_ORDER_FOUR_LOCAL_UPPER.md), [A8](FUSION_A8_ORDER_FOUR_ODD_LOCAL.md), [A9](FUSION_A9_ORDER_FOUR_EVEN_EXCLUSION.md), [A10](FUSION_A10_PERIODIC_CANDIDATE_FILTER.md), #99 ; [A11](FUSION_A11_ORDER_FOUR_UNIVERSAL_LOCALITY.md), #100. Rejeux et certificats de même radical : order_four_cyclic_metric, order_four_local_upper, order_four_odd_local, order_four_even_exclusion, order_four_periodic_filter, order_four_sector_rank. L'obstruction D et les constructions DA sont distinguées de leurs contrôles V.

## 7. Budgets sectoriels et ordre cinq : résultats acquis (A12–A13)

D. Pour un secteur entier fermé [p,z] de largeur ≤floor(K/2), dont les extrémités restent distinctes après T_b, et une partie A contenant les extrémités,

    |A|−|T_b(A)| ≤ 1−v_b(z),  v_b(z)=T_b(z)−z.

Si v_b(z)=+1 le secteur ne rencontre aucune fibre triple susceptible de fusion ; si v_b(z)=0 il peut perdre au plus un point ; si v_b(z)=−1, au plus deux. La monotonie préserve l'ordre des extrémités. Ce lemme ne vaut ici que sous les hypothèses indiquées.

D. Pour un mot local d'ordre q, L≤floor(K/2), enroulement +1 (ou −1 après réflexion) et rang qh, choisir un cycle marqué d'écarts initiaux d_j. Les écarts courants sont d_j+E_j−E_(j+1) avec 0≤E_j≤L−d_j. La perte possible dans chaque secteur est donc bornée par L−d_(j+1). Comme l'image périodique finale comporte h−1 points strictement entre deux marques successives,

    d_j+d_(j+1)≤L+h ;
    max(1,max_j(d_j+d_(j+1)−L))≤h≤min(min_j d_j,floor((K−2)/q)).

Ce sont des conditions nécessaires. A12 étend le filtre de préfixe à des immobilités ; la relation Z d'A10 ne s'applique pas sans rigidité démontrée. Pour un cycle à L≤floor(K/2), |w|K≤(q−2)L. En particulier à q=5 dans cet horizon, |w|=1.

A13 (D). Pour q≥5, c(K,q)≥floor(K/(q−2))+1. Plus précisément, si w=+1, L<K/2 et (q−3)L<K, poser M=floor(K/2)+2, B=(q−2)L−K. Une lettre maximale possède un seul pas négatif ; les q−1 pas positifs sont dans un arc de largeur floor((K−1)/2)−1. Il existe une première lettre maximale au plus B lettres après le début. Les deux écarts qui encadrent son point négatif somment au moins M−2B, les autres valent au moins max(1,min(M−L,L−2B)). D'où

    K≥M−2B+(q−2) max(1,min(M−L,L−2B)).

Pour B=0, l'inégalité (ou l'impossibilité M>2L) exclut la saturation de K/(q−2), d'où la borne stricte. La condition n'est pas suffisante, et ne constitue pas une formule exacte de c(K,5).

Constats historiques V (aucune nouvelle recherche d'ordre cinq) :

| K | c(K,5) | g(K,5) | Δ |
|---:|---:|---:|---:|
|17|8|9|1|
|18|9|9|0|
|19|9|9|0|
|20|9|10|1|
|21|9|10|1|
|22|10|10|0|
|23|10|11|1|
|24|11|12|1|
|25|11|12|1|
|26|12|12|0|
|27|11|13|2|
|28|12|14|2|
|29|12|13|1|
|30|13|14|1|

Les exclusions exhaustives et témoins exacts A13 aux modules 27 et 28 réfutent Δ≤1 en général. Cette réfutation n'établit pas une croissance non bornée de Δ. Les deux dernières lignes proviennent de A14.

Sources : [A12](FUSION_A12_ORDER_FIVE_SECTOR_METRICS.md), [A13](FUSION_A13_ORDER_FIVE_LOCALITY_COUNTEREXAMPLES.md), [A14](FUSION_A14_MODULAR_DILATION.md), #100. Certificats order_five_sector_metrics.json, order_five_locality_counterexamples.json, order_five_metrics_29_30.json ; scripts verify_ suivis du même radical et de .js.

## 8. Dilatation entière d'un mot fixé (A14)

D. Sur C_(nK), remplacer chaque cible b du mot W par n répétitions du centre nb. Le mot W[n] a longueur nL. Sa transformation F_n vérifie F_n(nx)=nF_1(x) modulo nK, car la direction vers un centre dilaté ne change pas avant l'absorption, et la grille initiale est invariante. Donc c(nK,q)≤n c(K,q). Cela ne donne pas une inégalité analogue pour g sans contrôle des autres couches.

D. Écrire une entrée na+r, 0≤r<n. Une couche non nulle conserve son résidu ou rejoint la grille r=0. Si K est pair, toutes les couches non nulles ont le même type ; si K est impair, trois types selon r/n<1/2, =1/2, >1/2. Les seuils de la règle sont entiers, sauf l'antipode demi-entier en K impair. Les représentants sont F_2 pour le type pair ou médian, et les deux couches de F_3 pour les types latéraux.

Soient A_0=Im(F_1), P_0=Per(F_1). Pour un type t, G_t représente les sorties absorbées sur la grille, A_t les sorties dans la couche, P_t ses points périodiques, et m_t(n) sa multiplicité. Alors

    rang(F_n)=|A_0 ∪ ⋃_(t:m_t>0) G_t| + Σ_t m_t(n)|A_t| ;
    |Per(F_n)|=|P_0|+Σ_t m_t(n)|P_t|.

La grille est une union, non une somme avec multiplicité. Les fonctions sont affines pour K pair, n≥2 ; affines par parité pour K impair, n≥3. Si F_1 a un cycle d'ordre q≥2, toutes les orbites périodiques de F_n ont cet ordre. Pour K pair et n≥2, la localité équivaut à celle de F_2 ; pour K impair et n impair≥3, à celle de F_3 ; pour K impair et n pair≥4, à celle de F_2 et F_3. Tester 1,2,3 suffit donc pour toutes les dilatations d'un mot donné.

D+V. Les représentants finis certifiés des mots A14 donnent les majorations c(27n,5)≤11n et g(26n,5)≤12n (rang local 10n), ainsi que g(28n,5)≤14n et g(30n,5)≤14n. Il n'y a pas d'optimalité asymptotique affirmée. Pour le témoin local de K=27, longueur 13, la dilatation a rang 5n et 5 ceil(n/2) points périodiques. Son défaut de périodicité vaut donc 5 floor(n/2), non borné. Ce défaut d'un mot fixé est distinct de Δ, différence de deux minima sur des ensembles de mots différents. Soustraire deux majorations ne minore pas Δ.

Source : [A14](FUSION_A14_MODULAR_DILATION.md), #100 ; modular_dilation.json, verify_modular_dilation.js. Les formules D sont universelles sous leurs hypothèses ; les données des représentants et minima finis sont V.

## 9. Antériorité, provenance et limites

Hérité : les monoïdes finis, groupes locaux, actions sur les ensembles circulairement ordonnés et outils de graphe ne sont pas introduits par FEP. Les références primaires citées dans A1 sont :

- D. A. Mix Barrington et D. Thérien, Finite Monoids and the Fine Structure of NC¹, JACM 35 (1988), https://doi.org/10.1145/48014.63138 — classification algébrique des problèmes du mot.
- R. Smolensky, Algebraic Methods in the Theory of Lower Bounds for Boolean Circuit Complexity, STOC (1987), https://doi.org/10.1145/28395.28404 — bornes inférieures modulaires.
- I. Levi et J. D. Mitchell, On rank properties of endomorphisms of finite circular orders, Communications in Algebra 34(4), 1237–1250 (2006), https://doi.org/10.1080/00927870500454091 — contexte des transformations circulaires.

Les classifications de c et g, budgets de déplacement, obstructions et dilatations se rapportent aux générateurs précis de FEP §7.1. Leur antériorité spécifique n'est pas établie : cette synthèse n'est pas une nouvelle recherche bibliographique et ne revendique pas de priorité. Les preuves et certificats détaillés restent les notes A1–A14 et les résultats des PR [#96](https://github.com/Memorithm/FEP/pull/96), [#97](https://github.com/Memorithm/FEP/pull/97), [#99](https://github.com/Memorithm/FEP/pull/99), [#100](https://github.com/Memorithm/FEP/pull/100), tous lus au SHA de base indiqué en tête. Les scripts sont conservés dans verification/boolean/ et les résultats dans results/boolean/. Leur présence est vérifiée séparément ; aucune campagne scientifique nouvelle n'est lancée pour cette consolidation.

Ouvertures historiques au terme d'A14 : spectre pair général ; métriques aux rangs intermédiaires ; classification universelle de l'ordre cinq ; croissance éventuelle de Δ. Les résultats d'A15 et suivants, DYAD, les benchmarks, les nouvelles recherches et applications ne sont pas intégrés. L'annexe ne modifie ni le manuel de référence ni le PDF cumulatif, et ne vaut pas validation indépendante.
