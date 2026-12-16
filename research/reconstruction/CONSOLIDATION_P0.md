# Reconstruction d'un parenthésage par interrogations de phase

## 22.1 — Objet et antériorité du spectre

Consolidation P0, sans résultat nouveau. Auteur : ZEKRITI TAREK. Référentiel exclusif : FEP 6.0, release 1.0, §§1.3, 2.2, 7.1, 7.3, 10.1 et 10.2. Les statuts ci-dessous ne valent pas revendication de priorité bibliographique.

Trois objets sont distincts : l'algèbre complète (assemblage, écho, effacement, oubli, conjugaison et couplage sur l'état complet), la loi de phase f_K, et le monoïde M_K des translations à droite de cette loi. Ce chapitre traite seulement de f_K ; il ne décrit ni la mémoire d'une sortie complète ni les métriques de M_K.

Le théorème 7.1 du référentiel fixe un motif de longueur L et une polarité, avec forces et résilience à S, sous les conditions tau <= floor(S/2) et phi_0 <= 1/2. Le secteur est fermé pour l'assemblage et sa phase suit f_K(a,b)=a+u_K(b-a) modulo K, où u_K est le pas de §1.3, nul à l'antipode pair.

Un arbre binaire inconnu, fixe, possède n feuilles ordonnées. Une interrogation choisit leurs phases et observe uniquement la phase à la racine. Le nombre de candidats est C_(n-1), nombre de Catalan. nu_n désigne le minimum d'une famille séparatrice fixe ; q_ad le minimum du nombre maximal d'interrogations d'une stratégie adaptative. Le domaine des entrées doit être précisé.

Hérité — preuve analytique. Pour K entier >=5, les trois phases contiguës 0,1,2 sont closes et portent la loi L(a,b)=a+sgn(b-a). En échangeant 0 et 1 par pi, pi(L(a,b))=33(pi(b),pi(a)). La table 33 est catalane (Csákány et Waldhauser, 2000, §§2.4-2.5 et 5.2). L'anti-isomorphisme préserve le spectre et le sous-groupoïde donne s_n(f_K)=C_(n-1). La conjecture 10.3 est ainsi résolue pour K>=5 par un résultat hérité. Cela ne détermine pas les coûts de lecture.

## 22.2 — Quatre phases : séparation exacte

Propre au modèle FEP — preuve analytique, antériorité spécifique ouverte. Pour K=4 sur les quatre phases, nu_n(4)=(n-1)(n-2)/2 pour n>=2. Pour n>=3, ceil(log2 C_(n-1)) <= q_ad(n,4) <= 2n-5 ; q_ad(2,4)=0. En particulier q_ad(n,4) ~ 2n et s_n(f_4)=C_(n-1). Source : FEP_niveau1_separation_exacte_K4.md, §§1-5.

Écrire une phase 2h+l avec deux bits. D'après la forme de §7.3 du référentiel, le bit faible de f_4(a,b) est l_b ; le bit fort est h_a si l_a=l_b et h_b sinon. Tout arbre conserve donc le bit faible de sa dernière feuille et sélectionne un bit fort d'une feuille.

La décomposition par branche droite associe au parenthésage un arbre ordonné à n sommets en postordre, de racine n. À chaque sommet, le sélecteur descend dans le premier enfant de même bit faible, ou s'arrête. Les sous-arbres occupent des intervalles consécutifs.

Pour i<j<n, fixer h_i=1, les autres bits forts à 0, et l_k=1 exactement pour k>=i, k différent de j. Sans l'exception j, le sélecteur atteint i. L'exception bloque le chemin exactement lorsque j est ancêtre de i ; la réponse forte vaut alors 0, sinon 1. Ces tests donnent tous les parents et reconstruisent l'arbre.

La borne inférieure utilise, pour chaque (i,j), deux arbres différant par la rotation ((x_i B) x_(j+1)) vers (x_i (B x_(j+1))), avec B sur les feuilles i+1 à j. Accoler le suffixe par pli gauche, puis le préfixe par pli droit. Les sélecteurs ne diffèrent que si i est le premier indice de même bit faible que l_n et j le dernier indice de bit opposé. Ces classes sont disjointes : une entrée sépare au plus une paire critique. Il faut donc autant de tests que de paires (i,j).

La stratégie adaptative garde une pile de racines de sous-arbres achevés ; pour chaque nouveau sommet, les tests d'ascendance dépilent exactement ses enfants. La racine n reçoit la pile restante sans test. Avant la racine, il y a au plus n-2 dépilements et n-2 arrêts négatifs. Si tous les n-2 dépilements ont lieu, le dernier sommet traité vide la pile et ne reçoit pas de test négatif. Le total est donc au plus 2n-5 ; deux sorties par interrogation donnent la minoration de Catalan. Le maximum de cette stratégie n'est pas l'optimum général.

Vérification finie : 6917 arbres (n=2..10), 226582 tests d'ascendance ; verify_nu4_exact.js. La méthode de pile est héritée des arbres cartésiens ; le test de phase est spécifique au modèle. Aucune priorité bibliographique n'est affirmée pour nu_n(4).

## 22.3 — Trois phases : complexité adaptative

Propre au modèle FEP — preuve assistée pour les optima finis. Sur l'alphabet {0,1,2}, K>=5, la table implique L(a,b) dans {1,b}. Par induction, une interrogation fixée n'a que les sorties possibles 1 et x_n. La minoration par dénombrement est ceil(log2 C_(n-1)), soit 2n-(3/2)log2(n)+O(1). Elle ne vaut pas automatiquement sur l'alphabet complet Z/K.

PR #98 et #126 : égalité avec cette minoration pour 1<=n<=12. Les coûts exacts, dans l'ordre des n, sont : 0, 0, 1, 3, 4, 6, 8, 9, 11, 13, 15, 16.

À n=12, le certificat ternary_policy_12.txt décrit 58785 nœuds de décision pour 58786 arbres. Le rejeu partitionne les candidats suivant les réponses 1 et 2, jusqu'aux singletons. Les profondeurs 15 et 16 concernent respectivement 6750 et 52036 arbres. Une profondeur 15 ne suffit pas car 2^15 < 58786. La preuve supérieure dépend du certificat, non du succès d'une heuristique.

Propre au modèle FEP — preuve analytique du test et du relèvement. Si la coupure de la racine est j, le mot formé de t zéros suivis de 2 renvoie 1 si j<=t, et 2 sinon. Une question dans un fils se relève en une question globale par des frères constants choisis pour distinguer les deux réponses. Le coût inclut toutes les interrogations globales.

Propre au modèle FEP — preuve assistée. Les coupures sont identifiées par un code alphabétique minimax, pondéré par les coûts des deux fils. Les certificats terminaux à 5 et 8 feuilles améliorent la récurrence. Les preuves successives donnent 23n/10, 43n/20 (#98), puis floor(859n/400) (#129) pour n>=2. Pour n>=2048, la dernière borne est floor(859n/400-2 log2(n)-4). L'induction forte repose sur des inégalités entières contrôlées jusqu'à 4096 et une masse de Kraft totale strictement inférieure à 1. Le coefficient optimal reste inconnu.

Rejeu : verify_ternary_hybrid.py, verify_tamari.rs et verify_bound_859_400.py. Le coût alphabétique minimax est hérité ; l'oracle de coupure et son relèvement appartiennent au modèle étudié. Ces résultats ne prouvent pas la cible 2n+o(n).

## 22.4 — Rotations et frontière à treize feuilles

Propre au modèle FEP — preuve analytique (#126). Pour un arbre T, m(T)=3^|T| et e(T) compte les entrées ternaires donnant 0 (également 2 par réflexion). e(x)=1 ; e((A B))=(m(A)-e(A))e(B). Le poids de Hamming d'une rotation ((A B) C) vers (A (B C)) est 2e(A)m(B)e(C) au site de rotation. Chaque frère droit S sur le chemin à la racine multiplie le poids par e(S) ; chaque frère gauche S le multiplie par m(S)-e(S).

Le calcul local énumère les six triplets de désaccord : 012, 020, 022, 200, 202, 210. Les deux sorties distinctes sont toujours 0 et 1 ou 1 et 2 ; la table de L donne les deux multiplicateurs. Sur les rotations à n>=3 feuilles, le poids minimum vaut 6, le maximum 2*3^(n-2), et tous les poids sont divisibles par 6. Ces extrêmes sont atteints par les contextes décrits dans la note #126.

Vérification finie : 1728 arêtes de rotation de 3 à 8 feuilles. La distance de Hamming n'est pas déterminée par la seule distance de rotation. À cinq feuilles, le mot 02022 donne 1,2,1 sur une chaîne croissante de rangs 8,7,2 : une classe de réponse n'est donc pas nécessairement un intervalle de Tamari. Les greffes et rotations sont des objets combinatoires hérités ; les poids dépendent de la loi ternaire.

Propre au modèle FEP — vérification finie (#131). À treize feuilles, 531441 mots terminant par 2 sont examinés. Les filtres nécessaires après la première question retiennent 164304 mots au comptage initial, 2198 à la réserve de puissances de deux par coupure, et 1282 au placement dyadique ordonné. Les deux derniers filtres supposent une stratégie identifiant ensuite la coupure, et ne prouvent pas une impossibilité pour toute stratégie. Aucun certificat de profondeur 18 n'a été produit. Il n'y a pas de nouvel optimum exact à treize feuilles.

Les résultats de #131 restent des vérifications finies ; le chapitre ne transforme pas ces filtres en théorème d'optimalité. Les sources et commandes historiques sont conservées dans research/reconstruction/coupure13/README.md. Aucun portage ou calcul supplémentaire n'est requis pour cette consolidation.

## 22.5 — Antériorité, provenance et questions ouvertes

Antériorité (sources primaires). B. Csákány et T. Waldhauser, Associative spectra of binary operations, Multiple-Valued Logic 5 (2000), 175-200, §§2.4-2.5, 5.2, table 33, PDF p. 8-9.
https://www.math.u-szeged.hu/~twaldha/cikkek/2000_2.pdf

J. Vuillemin, A unifying look at data structures, Communications of the ACM 23 (1980), 229-239. Arbres cartésiens ; le test d'ascendance par phase n'est pas attribué à cette source.
https://doi.org/10.1145/358841.358852

T. Gagie, A New Algorithm for Building Alphabetic Minimax Trees, Fundamenta Informaticae 97 (2009), 321-329. Codage minimax alphabétique.
https://doi.org/10.3233/FI-2009-204

J.-L. Loday, Arithmetree, Journal of Algebra 258 (2002), 275-309, §§1.4-1.5. Rotations et greffes.
https://arxiv.org/abs/math/0112034

Provenance interne : PR #98, #126, #129 et #131 fusionnées ; notes BORNE_ADAPTATIVE_23_10.md, QUESTIONS_TERNAIRES_43_20.md, TAMARI_LECTURE_DOUZE.md, BORNE_859_400.md, ANTERIORITE_ET_LECTURE.md et coupure13/README.md. Le résultat K=4 est repris de docs/source/FEP_niveau1_separation_exacte_K4.md. Les sources sont épinglées au commit de consolidation par le vérificateur documentaire ; le registre de CI conserve les replays historiques.

Questions ouvertes (P1, aucune nouvelle conjecture présentée comme résultat) : minimum non adaptatif ternaire nu_n ; coûts adaptatifs sur Z/K ; cible ternaire 2n+o(n) ; optimum adaptatif exact et antériorité de nu_n(4). La connaissance d'une sortie après une seule évaluation de l'algèbre complète est une question distincte (P4).

L'antériorité spécifique des coûts de lecture et des poids de rotation n'est pas établie par les sources consultées. La relecture de cette synthèse est réservée à Claude et à l'auteur. Les lois du référentiel FEP 6.0 restent inchangées.
