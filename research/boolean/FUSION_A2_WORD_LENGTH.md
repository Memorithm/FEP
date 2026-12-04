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

Pour un mot cyclique quelconque, l'appartenance à un groupe local ne découle pas de la seule existence d'un cycle. Ici, le rang maximal du cycle impose cette appartenance ; le §5 établit la métrique exacte des éléments de ces groupes.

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

## 5. Métrique exacte des groupes locaux de rang maximal impair (D+V)

Le mot de la section 2 est en réalité déjà un élément d'un groupe local : son image contient les K-2 points de son cycle et son rang ne peut dépasser K-2. On précise ici la longueur minimale de **chaque** élément des groupes locaux de ce rang, en fixant leur neutre (et pas seulement l'ordre du cycle).

Soit K=2mu+1>=5, r=K-2. Pour une transformation f, I=Im(f). Elle appartient à un groupe local si et seulement si f|I est une permutation de I : la nécessité est immédiate, et la suffisance résulte des puissances périodiques de f, dont l'une est l'identité sur I et un idempotent sur C_K. Dans ce cas, le noyau et l'image déterminent un unique neutre e : chaque fibre est envoyée sur son unique représentant dans I. Les éléments du groupe sont déterminés par leur rotation s modulo r sur I.

### 5.1. Caractérisation des deux neutres par noyau

Au rang maximal r, aucun préfixe non vide ne peut perdre de rang. Par le chapitre 18, §18.2, un mot de cibles b_0,...,b_(L-1) doit donc satisfaire

    b_i-b_(i-1) = +/-mu mod K, 1<=i<L.

Son noyau est celui de T_(b_0) (une fibre triple et des fibres singletons), et son image est J_(b_(L-1))=C_K privé de {b_(L-1)+mu,b_(L-1)+mu+1}. Pour que cette image soit une transversale du noyau, ses deux trous doivent appartenir à la fibre triple {b_0-1,b_0,b_0+1}. Comme les trous sont consécutifs, il n'y a que deux possibilités, ce qui équivaut à

    b_(L-1)=b_0-epsilon*mu mod K, epsilon∈{-1,+1}.

Pour chaque premier centre b_0, ces deux choix fixent chacun un unique neutre e. Ils donnent donc 2K neutres possibles de rang maximal, chacun portant le groupe cyclique complet d'ordre r établi au chapitre 18, §18.6. Dans la suite, epsilon est le signe de l'arête fermant le chemin des cibles, de la dernière à la première.

### 5.2. Théorème de longueur exacte

Noter t l'unique représentant de s modulo r dans [-(r-1)/2,(r-1)/2] (r impair). Dans le groupe local de neutre fixé (b_0,epsilon), la longueur minimale en lettres T_b de l'élément de rotation s est

    ell_e(0)=2,
    ell_e(s)=K*|t| + 2*[sign(t) != epsilon], si s != 0.

Preuve. La première cible est imposée par la fibre triple du noyau, et la dernière par les deux trous de l'image. Le mot forme donc un circuit de L arêtes de cibles : l'arête de fermeture, de signe epsilon, puis les L-1 arêtes internes, toutes de pas +/-mu. Soient n_+,n_- leurs nombres de signes positifs et négatifs. Puisque gcd(mu,K)=1 et que le chemin est fermé, n_+-n_-=Kw avec w entier.

Sur l'image du neutre, les r points sont permutés par le mot. À chaque lettre, ils occupent l'image du rang maximal précédent ; pour la première lettre, c'est l'image du neutre. Lorsque le pas de cible vaut +mu, les deux points omis sont le centre de la nouvelle lettre et son voisin suivant, dont les incréments valent 0,-1 ; la somme des incréments sur les r points présents vaut donc +1. Pour le pas -mu, la somme vaut -1, par le même argument avec le voisin précédent. La somme totale des déplacements sur I vaut n_+-n_-=Kw. Par le relèvement monotone de degré un utilisé au §1, la rotation sur I est w mod r. Il faut donc w≡s mod r.

Si w=0, le circuit doit avoir autant de signes + que de signes -, et au moins deux arêtes ; le circuit (epsilon,-epsilon) réalise cette borne. Pour w non nul, L=n_++n_- >= K|w|. Si le signe de w diffère de epsilon, au moins une arête est de signe opposé au signe de w : L>=K|w|+2. Ces bornes sont atteintes : choisir toutes les arêtes du signe de w si celui-ci est epsilon ; sinon choisir d'abord l'arête de fermeture epsilon, puis K|w|+1 arêtes du signe de w. Après la première cible b_0, suivre les arêtes internes pour former le mot ; la somme des pas vaut un multiple de K et la dernière cible est bien b_0-epsilon*mu. Ce mot préserve le rang maximal, appartient au groupe local voulu et réalise la rotation w mod r.

Pour s non nul, t minimise strictement |w| parmi w≡s mod r, car r est impair. Tout autre représentant coûte au moins K(|t|+1), strictement plus que K|t|+2 puisque K>=5. Pour s=0, l'autre possibilité |w|>=r coûte strictement plus que deux. On obtient la formule. □

Conséquences :
- à rotation s fixée, mais en autorisant le choix du neutre de rang maximal, le minimum est K|t| pour s non nul ;
- pour tout diviseur q>=2 de r, le minimum parmi les éléments d'ordre q de rang maximal est K*r/q, atteint par une rotation de r/q crans dans le sens de fermeture ;
- le plus court générateur d'un groupe local complet d'ordre r coûte K lettres, sans stabilisation supplémentaire ;
- le maximum des longueurs minimales des éléments d'un groupe local de rang maximal (neutre fixé) vaut K(K-3)/2+2, atteint par la rotation de plus grande distance circulaire opposée au signe de fermeture.

Ces formules portent sur les éléments de rang maximal uniquement. Un élément du même ordre peut exister à un autre rang, avec une autre longueur. Pour K pair, le chapitre 17, §17.5, établit au contraire la trivialité des groupes locaux de rang maximal ; aucune transposition directe n'est revendiquée.

### 5.3. Cycles et appartenance à un groupe local : comparaison exhaustive (V)

Pour une transformation circulaire monotone, toutes les orbites périodiques ont la même longueur : la restriction à l'ensemble des points périodiques est une permutation circulaire, donc une rotation. L'ordre de cette permutation est la longueur de chacun de ses cycles. Cela n'impose pas que tous les points de l'image soient périodiques. Il faut distinguer le minimum d'un mot ayant un cycle d'ordre q et le minimum d'un mot représentant directement un élément de groupe local d'ordre q, qui impose la bijectivité sur l'image.

Un parcours en largeur du monoïde entier, à partir de l'identité et avec toutes les cibles, calcule la longueur minimale de chaque transformation. La clé est la table complète des images, donc la déduplication n'écarte aucune continuation. On compare les deux minima pour chaque ordre non trivial rencontré. Pour K=2..9, ils coïncident dans tous les cas.

| K | Ordres : longueur minimale commune |
|---:|---|
| 2,3,4 | aucun |
| 5 | 2:4 ; 3:5 |
| 6 | 2:5 ; 3:4 |
| 7 | 2:5 ; 3:5 ; 4:6 ; 5:7 |
| 8 | 2:6 ; 3:6 ; 4:5 ; 5:4 |
| 9 | 2:6 ; 3:6 ; 4:5 ; 5:5 ; 6:9 ; 7:9 |

Cette égalité des deux minima au-delà de K=9 reste une question ouverte dans ce travail. Elle ne résulte pas de la seule conservation de l'ordre.

### 5.4. Certificat de la métrique (V)

Le même vérificateur contrôle indépendamment la formule du §5.2 par parcours en largeur de toutes les transformations de rang maximal dont la première cible est zéro, pour K impair 5..41. Les deux extensions conservant le rang sont les pas de cible +/-mu. Chaque état conserve sa table complète et sa dernière cible. Le parcours atteint exactement K*r états et 2*r éléments de groupes locaux pour ce noyau fixé. La longueur minimale calculée est comparée à la formule pour chacun de ces éléments. Il rejoue aussi les constructions explicites pour K impair 5..101, les deux signes de fermeture et les rotations 0, +/-1 et de distance circulaire maximale.

Résultat exécuté : 215149 transformations de monoïdes entiers (K=2..9), 1883025 extensions ; 11457 transformations de rang maximal (K impair 5..41), 22914 extensions ; 798 longueurs minimales confrontées à la formule ; 486 mots explicites rejoués, 348566 extensions de témoins. Zéro assertion échouée.

Rejeu : node verification/boolean/verify_maximal_local_word_length.js. Certificat : results/boolean/maximal_local_word_length.json. Le théorème est analytique ; les deux parcours et le rejeu sont des contrôles finis complémentaires. L'extension aux rangs intermédiaires et aux modules pairs reste ouverte ; les tâches IA n'ont pas été entraînées. Référentiel normatif inchangé, relecture indépendante et antériorité bibliographique non établies.
