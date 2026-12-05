# FEP — Nombre de séparation exact au module 4 et reconstruction adaptative linéaire

Référentiel ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1. Résolution de la conjecture N4 formulée par Claude dans la PR #18, en utilisant les résultats binaires de la PR #6 et la reconstruction de la PR #16. Aucune loi modifiée. D : preuve analytique ; V : contrôle fini.

## 1. Énoncés (D)

Pour n≥2, le nombre minimal nu_n(4) d'entrées fixées à l'avance séparant tous les parenthésages vaut exactement binom(n−1,2). Pour n≥3, le nombre optimal d'interrogations adaptatives sur les quatre phases satisfait

ceil(log_2 C_(n−1)) ≤ q_ad(n,4) ≤ 2n−5.

Pour n=2 il vaut zéro. En particulier q_ad(n,4) ~ 2n. Les entrées exploitent les quatre phases, et non seulement le sous-magma ternaire de la PR #16.

## 2. Arbre ordonné et sélecteur binaire

Écrire a_i=2h_i+l_i, avec h_i,l_i dans {0,1}. La loi f_4 donne l_b en bit faible et h_a si l_a=l_b, h_b sinon, comme démontré dans la PR #6. Toute expression sur un intervalle [a,b] a donc le bit faible l_b et un bit fort h_S où S est une feuille sélectionnée.

La décomposition par branche droite de la PR #16 associe bijectivement à tout parenthésage un arbre enraciné ordonné à n sommets, numérotés 1,...,n en postordre. La racine est n. Récursivement, un intervalle [a,b] se décompose en L_1⋆(L_2⋆(...(L_m⋆x_b)...)), et les enfants du sommet b sont les dernières feuilles des L_j, ordonnées de gauche à droite. Les sous-arbres occupent des intervalles consécutifs ; cette construction est inversible par le pli à droite sur les enfants ordonnés. Équivalemment, chaque nœud binaire (L,R) crée une arête de la dernière feuille de R vers celle de L.

Le sélecteur S suit, à partir de la racine, le premier enfant dont le bit faible égale celui de la racine courante, ou s'arrête au sommet courant si aucun enfant ne convient. En effet, en évaluant le pli de droite à gauche, tout bloc dont le dernier bit faible est différent de l_b conserve le résultat de droite, tandis qu'un bloc dont ce bit est l_b remplace ce résultat par son propre sélecteur. Le premier bloc compatible est donc le dernier remplacement. Répéter récursivement dans ce bloc.

## 3. Borne supérieure : tests d'ascendance (D)

Pour chaque 1≤i<j<n, fixer une entrée Q_(i,j) par :
- h_i=1, tous les autres bits forts nuls ;
- l_k=1 exactement lorsque k≥i et k≠j.

Le bit faible final est 1. Si l'on n'avait pas inversé l_j, le sélecteur aboutirait à i : sur le chemin de n à i, les enfants précédant l'enfant qui contient i ont leurs dernières feuilles strictement avant i et donc le bit faible 0 ; l'enfant qui contient i a une dernière feuille ≥i et le bit faible 1. Les enfants de i sont tous avant i et le parcours s'arrête en i.

L'inversion du bit l_j empêche exactement le passage par le sommet j. Si j n'est pas un ancêtre de i, l'enfant correct reste disponible à chaque étape et aucun enfant antérieur ne devient compatible (un bit a seulement changé de 1 à 0). Le sélecteur reste i. Si j est un ancêtre de i, le sélecteur ne peut plus atteindre i, puisque l'unique chemin vers i passe par j, qui est incompatible. Ainsi la réponse forte vaut 1 si et seulement si j n'est pas un ancêtre de i.

La famille de toutes ces interrogations détermine toutes les relations d'ascendance (n est ancêtre de tous les autres sommets ; les ancêtres ont toujours un indice plus grand). Le parent de i est son ancêtre de plus petit indice. Les enfants sont ordonnés par leurs indices. L'arbre ordonné, donc le parenthésage, est entièrement déterminé. La famille a exactement binom(n−1,2) entrées.

## 4. Borne inférieure : paires critiques (D)

Pour chaque 1≤i<j<n, prendre un parenthésage B quelconque du bloc x_(i+1),...,x_j (par exemple le peigne droit). Considérer les deux arbres locaux

T=((x_i⋆B)⋆x_(j+1)), U=(x_i⋆(B⋆x_(j+1))).

Leurs sélecteurs diffèrent si et seulement si l_i=l_(j+1)≠l_j. Dans ce cas T sélectionne j+1 et U sélectionne i. Pour le vérifier : si l_j=l_(j+1), la racine de T choisit à gauche et le choix intérieur entre i et B est exactement celui de U ; si l_j≠l_(j+1), T choisit j+1, B⋆x_(j+1) choisit également j+1, et U ne remplace ce choix que lorsque l_i=l_(j+1). Les bits intérieurs de B ne changent pas ce critère.

Compléter les deux arbres en accolant successivement à droite, par un pli gauche, x_(j+2),...,x_n ; puis en préfixant x_1,...,x_(i−1) par un pli droit. Les deux sélecteurs locaux sont différents après la première extension si et seulement si chaque bit faible du suffixe est égal à l_(j+1) : au premier bit différent, les deux expressions sélectionnent la même nouvelle feuille, et toute distinction est perdue. L'extension par le préfixe préserve ensuite la différence si et seulement si tous ses bits faibles sont opposés à l_n ; sinon le premier remplacement sélectionne la même feuille dans les deux arbres. Par conséquent les sélecteurs des deux arbres complets diffèrent exactement sur les configurations de bits faibles pour lesquelles

i = min{k : l_k=l_n}, j = max{k : l_k≠l_n}.

Ces classes sont disjointes pour les différentes paires (i,j). Elles sont non vides : choisir les bits faibles du test de la section 3. Sur une entrée de phases, les sorties des deux arbres ne peuvent différer que si leurs sélecteurs diffèrent (et les bits forts sélectionnés diffèrent). Chaque entrée sépare donc au plus une des paires critiques. Comme toute famille séparatrice doit séparer chacune d'elles, elle contient au moins binom(n−1,2) entrées. Avec la section 3, ceci démontre N4. □

## 5. Reconstruction adaptative par pile (D)

Le principe de conserver une branche et d’en dépiler un suffixe reprend un schéma classique de la construction des arbres cartésiens. L’instrument spécifique ici est le test d’ascendance du §3, réalisé par une interrogation de phase. [J. Vuillemin, 1980](https://doi.org/10.1145/358841.358852) · [H. N. Gabow, J. L. Bentley et R. E. Tarjan, 1984](https://doi.org/10.1145/800057.808675)

Traiter les sommets en postordre j=1,...,n. Après avoir traité les sommets 1,...,j−1, conserver une pile des racines des sous-arbres complets dont le parent est encore inconnu, dans l'ordre croissant. Les enfants du nouveau sommet j sont exactement un suffixe de cette pile : leurs sous-arbres couvrent des intervalles consécutifs immédiatement avant j. Tester le sommet i en haut de pile avec Q_(i,j). Si j est ancêtre de i, le dépiler et l'ajouter aux enfants de j ; sinon arrêter. En effet aucun sommet intermédiaire ne peut être le parent de i : tous les sommets <j ont déjà été traités et i est encore une racine de la forêt. Un sommet de pile qui n'est pas descendant de j précède tous les descendants de j, donc le reste de la pile ne contient pas d'autre enfant de j. Former le nouveau sous-arbre puis empiler j. Pour j=n il est inutile de tester : toute la pile restante contient ses enfants.

Chaque interrogation positive (réponse forte 0) dépile un sommet, et il y a au plus n−2 dépilements avant le dernier sommet, car la racine n a au moins un enfant. Chaque interrogation négative (réponse forte 1) termine le traitement d'un sommet j<n ; il y en a au plus n−2, une par j=2,...,n−1. Si les n−2 dépilements possibles ont tous eu lieu, la pile est vide juste avant d'empiler n−1 ; le traitement de n−1 n'a donc pas d'interrogation négative. Dans tous les cas, au plus 2n−5 interrogations pour n≥3.

La minoration ceil(log_2 C_(n−1)) découle de la dissociativité complète et du bit faible de sortie fixé par l'entrée : chaque interrogation ne peut avoir que deux résultats. La borne supérieure et la minoration, qui est 2n−(3/2)log_2 n+O(1) par Stirling, donnent q_ad(n,4)~2n. L'optimum exact à arité générale reste ouvert. Le pire cas de l'algorithme atteint la borne 2n−5 : choisir l'arbre où n a deux enfants, le singleton 1 et le sommet n−1, lequel a pour enfants les singletons 2,...,n−2 ; pour j=2,...,n−2 on obtient une réponse négative, puis n−1 dépile n−3 enfants et obtient encore une réponse négative. Ce témoin concerne notre algorithme, non l'optimalité exacte parmi tous les algorithmes.

## 6. Vérifications et portée (V)

Le vérificateur utilise directement la loi modulaire de f_4, indépendamment de la formule binaire pour l'évaluation. Il reconstruit les 6917 arbres des arités 2 à 10, vérifie 226582 tests d'ascendance, l'injectivité des signatures fixes, 120 paires critiques et 29692 configurations de bits faibles (bit final fixé à 0, l'autre cas s'obtient par inversion globale). Les maxima d'interrogations adaptatives observés pour n=2..10 sont 0,1,3,5,7,9,11,13,15. Une première exécution a détecté une inversion de la réponse du test d'ascendance dans le code adaptatif ; elle a été corrigée. Toutes les assertions finales ont réussi.

Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_nu4_exact.js`. Résultats : `results/FEP_6.0_niveau1_voies/verify_nu4_exact.txt`.

Source de la conjecture : [PR #18 de Claude](https://github.com/Memorithm/FEP/pull/18). La borne quadratique et les valeurs MaxSAT de cette PR sont désormais étayées par une preuve indépendante. Ce résultat porte sur des interrogations répétées d'une histoire fixe, pas sur sa conservation complète dans un état isolé. Aucune preuve d'avantage en IA n'en découle. La nouveauté bibliographique du résultat spécifique reste à établir. PDF cumulatif inchangé.
