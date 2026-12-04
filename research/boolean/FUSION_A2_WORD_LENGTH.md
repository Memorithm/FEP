# FEP × Boole A2 — Longueur minimale des mots modulaires

Note de recherche non normative, prolongeant [A1](FUSION_A1_CIRCUITS.md), PR #96. La longueur considérée est le nombre de générateurs élémentaires T_b du monoïde de phase, et non le nombre de lettres d'un alphabet contenant déjà tous les éléments du monoïde, ni la profondeur d'un circuit.

## 1. Borne générale par enroulement (D)

Soit K entier >=3, h=floor((K-1)/2). Pour un mot non vide W de longueur L dont la transformation possède un cycle de longueur r>=2, on a nécessairement 2<=r<=K-2 et

    L >= ceil(K/min(r,h,K-r-1)).

Plus précisément, si w est l'enroulement signé du cycle, alors gcd(r,|w|)=1 et

    |w| K <= L min(r,h,K-r-1).

Preuve. Chaque lettre T_b est relevée sur Z par x -> x+u_K(b-x), avec incrément -1,0,+1. Le relèvement est non décroissant et de degré circulaire un : F(x+K)=F(x)+K. Cela se conserve par composition. Sur les r points d'un cycle, ordonnés par a_0<...<a_(r-1) dans un intervalle de longueur K et prolongés par a_(j+r)=a_j+K, le relèvement du mot est strictement croissant (les sorties modulo K sont distinctes) et permute la suite indexée par Z. Il est donc de la forme F(a_j)=a_(j+w), w entier. La permutation est un seul cycle, donc gcd(r,|w|)=1, w non nul pour r>=2. En sommant sur j=0,...,r-1, sum_j(F(a_j)-a_j)=wK.

À chaque lettre, les r points de l'orbite sont distincts modulo K : une collision serait irréversible et contredirait la permutation finale. Pour K>=3, la fibre triple {b-1,b,b+1} de T_b contient au plus un de ces points ; r<=K-2. Les incréments +1 et -1 ont chacun h occurrences sur le cercle, la somme de tous les incréments vaut zéro. La somme S des incréments sur les r points est donc bornée en valeur absolue par r et h. Parmi les K-r points omis, au moins deux appartiennent à la fibre triple, dont les incréments sont +1,0,-1 ; au moins un incrément omis est non négatif et au moins un est non positif. La somme sur les points omis est donc de valeur absolue au plus K-r-1. Comme S est l'opposé de cette somme, |S|<=min(r,h,K-r-1). Sommer sur les L lettres et utiliser |w|>=1 donne le résultat. □

Pour une période éventuelle divisible par un premier p, au moins un cycle a une longueur r multiple de p (la période éventuelle d'une transformation est le PPCM des longueurs de ses cycles). La borne s'applique en minimisant sur les multiples de p entre 2 et K-2. Ce critère est seulement nécessaire ; il ne rend pas accessibles les ordres absents du spectre.

## 2. Optimalité exacte au rang maximal impair (D)

Pour K=2mu+1>=5, le plus court mot possédant un cycle de longueur K-2 a exactement K lettres.

La borne précédente donne L>=K puisque K-r-1=1. Pour atteindre cette borne, prendre les cibles b_i=i*mu modulo K, i=0,...,K-1, et commencer sur I=C privé de {0,1}, qui est J_(-mu) dans la notation du chapitre 18. Si J_b=C privé de {b+mu,b+mu+1}, alors T_(b+mu) agit injectivement sur J_b et l'envoie sur J_(b+mu), comme au §18.2. Les deux trous omis à chaque étape ont les incréments 0,-1, donc la somme sur les K-2 points vaut +1. Après K lettres, la dernière cible est -mu modulo K ; l'image est de nouveau I, et la somme des déplacements vaut K. Par l'argument de relèvement du §1 (valable sur toute partie permutée), le mot agit sur I par rotation d'un cran. Il a donc un cycle de longueur K-2. □

Lorsque K-2 est premier, ceci est aussi la longueur minimale d'un mot dont la période éventuelle est divisible par ce premier : aucun multiple supérieur de K-2 ne peut être une longueur de cycle. Par exemple K=5,7,9,13,15 donnent des minima respectifs 5,7,9,13,15 pour les ordres 3,5,7,11,13.

Attention : le témoin est un mot dont la transformation possède un cycle, non nécessairement un élément déjà dans un groupe local de neutre idempotent. Pour l'utiliser comme générateur local, passer à ses puissances périodiques ; la longueur du code local ainsi obtenu n'est pas revendiquée minimale.

## 3. Recherche exhaustive des témoins courts (V)

Pour K=2..16, on énumère tous les mots de longueur 1..5 avec première cible zéro. La covariance par translation conjugue tout mot non vide à un tel mot et conserve les longueurs de cycles ; cette réduction ne perd aucun témoin. Pour chaque transformation on calcule tous ses cycles, puis on rejoue indépendamment les déplacements élémentaires de chacun de ses points pour vérifier le nombre d'enroulements, la coprimalité et la borne. Pour chaque longueur de cycle observée, le premier témoin est minimal dans le monoïde des générateurs, car les longueurs sont parcourues dans l'ordre croissant. Une absence dans ce banc signifie seulement absence jusqu'à cinq lettres ; le spectre A1 donne séparément les absences globales.

| K | Ordres de cycles non triviaux observés et longueur minimale |
|---:|---|
| 2,3,4 | aucun |
| 5 | 2:4 ; 3:5 |
| 6 | 2:5 ; 3:4 |
| 7 | 2:5 ; 3:5 |
| 8 | 4:5 ; 5:4 |
| 9 | 4:5 ; 5:5 |
| 10 | 6:5 |
| 11 | 6:5 ; 7:5 |
| 12 | aucun |
| 13 | 9:5 |
| 14 | aucun |
| 15 | 11:5 |
| 16 | aucun |

Exemples : K=8, le mot (0,2,4,6) possède un cycle d'ordre cinq et réalise la borne générale 4. K=13, le mot (0,2,5,7,10) possède un cycle d'ordre neuf et réalise la borne 5. K=15, le mot (0,3,6,9,12) possède un cycle d'ordre onze et réalise la borne 5. Le JSON contient les témoins, leurs cycles, enroulements et minima par premier. Les entrées minimum=null signifient uniquement qu'aucun mot correspondant n'a été trouvé à longueur <=5 ; elles ne certifient pas une absence du spectre. Les bornes par premier incluent les longueurs de cycles théoriquement possibles d'après le rang, même si certaines sont inaccessibles.

## 4. Contrôles et portée

Banc exécuté : 131053 sous-ensembles non vides (une cible par covariance), dont 65521 injectifs ; 263987 mots normalisés ; 270 cycles non triviaux observés ; 65655 contrôles de la borne ; 15 témoins minimaux rejoués ; 49 modules impairs 5..101 pour la famille analytique, 2597 étapes de famille. Zéro assertion échouée.

Rejeu : node verification/boolean/verify_modular_word_length.js. Certificat : results/boolean/modular_word_length.json. Le théorème de longueur au rang maximal impair est analytique ; le banc est un contrôle fini. Le calcul du spectre A1 n'est pas modifié. Utilité potentielle pour le banc IA : distinguer la période de l'état de la longueur effective des codes en générateurs élémentaires ; le banc d'entraînement n'est pas exécuté. La longueur minimale des autres ordres au-delà de cinq lettres reste ouverte dans ce travail. Relecture indépendante et antériorité bibliographique de ces bornes non établies. Aucun changement du référentiel normatif.
