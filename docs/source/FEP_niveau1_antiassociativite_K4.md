# FEP — Niveau 1, résultat suivant le chapitre 16
## Antiassociativité complète pour K = 4

Base de travail : FEP 6.0, release 1.0, auteur ZEKRITI TAREK. Aucune loi n'est modifiée. Ce résultat répond au premier cas de petits modules laissé ouvert au §16.8. Statut D : démonstration mathématique. La nouveauté bibliographique n'est pas établie.

### Théorème

Pour tout entier n >= 2, s_n(f_4) = C_(n-1). Ainsi f_4 est antiassociative, bien que sigma_n(4) = 2 pour n >= 3.

### Démonstration

Écrivons chaque phase a = 2h_a + l_a, avec h_a et l_a dans {0,1}. La loi f_4(a,b) = a + u_4(b-a) mod 4 vérifie exactement :

- l(f_4(a,b)) = l_b ;
- h(f_4(a,b)) = h_a si l_a = l_b, et h_b sinon.

En effet, si les bits faibles sont égaux, l'écart vaut 0 ou 2, donc le pas est nul. S'ils diffèrent, l'écart est 1 ou 3, donc f_4(a,b) = b.

Pour un arbre binaire ordonné T et un vecteur de bits faibles l, la sortie a donc le bit faible de la dernière feuille du bloc et le bit fort d'une feuille déterminée S_T(l) : à chaque nœud, on sélectionne le fils gauche si les bits faibles des dernières feuilles des deux fils coïncident, le fils droit sinon. On peut ainsi lire S_T en utilisant les bits forts comme étiquettes binaires. Il suffit de prouver que T -> S_T est injectif.

Décomposons T le long de sa branche gauche, de bas en haut :

    T = (...((a_i, T_1), T_2), ..., T_m).

Les sous-arbres droits T_j couvrent des intervalles consécutifs disjoints. Notons b_0=i et b_j la dernière feuille de T_j, de sorte que b_0 < b_1 < ... < b_m. À chaque jonction j, le bit faible du préfixe est l_(b_(j-1)), celui de T_j est l_(b_j).

**Lemme.** S_T(l)=i si et seulement si l_(b_0)=...=l_(b_m).

Si tous ces bits sont égaux, toutes les jonctions sélectionnent à gauche et la feuille i est conservée. Si une jonction sélectionne à droite, i est perdue ; les jonctions suivantes ne peuvent que conserver une feuille déjà sélectionnée ou la remplacer par une feuille d'un bloc disjoint situé à droite. Cela prouve le lemme.

**Induction sur le nombre de feuilles.** Le cas d'une feuille est immédiat. Soient T et U deux arbres distincts sur le même intervalle.

1. Si leurs ensembles de frontières {b_1,...,b_m} diffèrent, choisir un indice j dans leur différence symétrique et poser l_j=1, tous les autres bits faibles à 0. Le lemme assure que l'un des sélecteurs vaut i et l'autre non.

2. Si leurs frontières coïncident, la décomposition en intervalles coïncide également. Puisque les arbres diffèrent, au moins une paire de sous-arbres droits T_j, U_j diffère. L'hypothèse d'induction fournit des bits faibles dans ce bloc qui donnent deux feuilles sélectionnées distinctes. Conserver intégralement ces bits. Poser l_(b_(j-1))=1-l_(b_j) et, pour tout k>j, l_(b_k)=l_(b_j). Ces indices sont hors du bloc considéré. La jonction j sélectionne alors à droite dans les deux arbres et toutes les jonctions suivantes sélectionnent à gauche. Les deux feuilles distinctes obtenues dans le bloc sont donc les deux sélections finales.

Dans les deux cas, on a construit un vecteur l avec S_T(l) != S_U(l). Poser le bit fort à 1 sur la feuille S_T(l) et à 0 sur toutes les autres. Les résultats des deux arbres ont des bits forts différents, tandis que leurs bits faibles sont identiques (celui de la dernière feuille).

Tout couple de parenthésages distincts est donc séparé par une entrée. Comme le nombre de parenthésages est C_(n-1), le théorème est démontré.

### Conséquence pour le nombre de séparation

Pour n >= 3, toute entrée au module 4 produit au plus deux valeurs, car son bit faible de sortie est fixé par la dernière feuille. Puisque toutes les fonctions-arbres sont distinctes,

    nu_n(4) >= ceil(log_2 C_(n-1)).

C'est une borne inconditionnelle pour tout n. En particulier, nu_n(4) >= 2n - (3/2) log_2(n) - O(1). La croissance exacte reste ouverte.

### Contrôle reproductible

Le programme verification/FEP_6.0_antiassociativite_K4.py construit explicitement une entrée séparatrice pour chaque paire d'arbres de n=2 à 8 et vérifie les sorties avec la loi modulaire originale, indépendamment de la formule binaire. Les sorties historiques sont dans results/FEP_6.0_antiassociativite_K4.txt. Le contrôle fini n'est pas la preuve du théorème universel.

### Points de relecture du chapitre 16

- Au §16.1, pour K>8n, floor(K/4) >= 2n, et non strictement >2n. Pour l'étape 2 lorsque K est impair, choisir l'orientation de la paire de sorties de telle sorte que y soit placée en mu et y' strictement au-delà de mu dans le relevé relatif à x. Si l'écart a le signe opposé, échanger les deux arbres. Sans ce choix, les deux pas peuvent avoir le même signe.
- Au §16.6, prob.py calcule la moyenne des entropies de sortie pour une entrée fixée. C'est l'information mutuelle conditionnelle I(T;Y|A) si l'arbre uniforme T est indépendant de l'entrée A et que Y est la sortie déterministe. Pour une entrée entièrement uniforme (y compris a_1) non observée, la covariance rotationnelle implique que Y est uniforme conditionnellement à chaque T, donc I(T;Y)=0. Le plafonnement asymptotique à 2 bits n'est pas démontré par les mesures jusqu'à n=8.

Le PDF cumulatif du chapitre 16 reste inchangé pour l'instant. Ce fichier est la source du prochain complément scientifique, pas un deuxième manuel.
