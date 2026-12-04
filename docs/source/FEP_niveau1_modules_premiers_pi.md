# FEP — Modules premiers multipliés par π

Référentiel ZEKRITI TAREK, FEP 6.0 niveau 1. Chapitre de recherche autonome destiné au manuel cumulatif ; numérotation définitive réservée à l'intégration éditoriale. Extension expérimentale à pas unitaire, sans modification du noyau normatif. D = démonstration ; V = vérification finie ; O = question ouverte.

## 1. Domaine et hypothèses (D)

Noter P l'ensemble des nombres premiers positifs. Le nouvel axe est K=pπ, p∈P, avec les modules signés -pπ et les copies réciproques sous l'unité comme prolongements. Pour distinguer un phénomène premier d'un simple effet d'échelle, comparer systématiquement avec K=mπ, m entier positif composé, et avec m=1.

Pour M=mπ, le paramètre de phase est α_m=1/(mπ)∈(0,1/2). Le registre minimal est Z, plongé dans R/MZ par les classes des entiers. Il est injectif et dense : M est irrationnel. La loi saturée de la phase, en indices, est F_m(x,y)=x+u_m(y-x), où u_m(d) vaut +1 si 0<frac(d/(mπ))<1/2, -1 si 1/2<frac(d/(mπ))<1, et 0 aux frontières. La seule frontière réalisée pour d entier est l'égalité d=0.

La transcendance de mπ découle de celle de π : le quotient d'un nombre algébrique par un entier non nul serait algébrique. Cette propriété ne distingue pas les premiers des composés.

## 2. Temps transitoire exact vers les cycles (D)

Pour une cible fixe b, soit r_m(x,b)=min_{k∈Z}|x-b-kmπ| la distance physique circulaire. Elle appartient à [0,mπ/2) sur le registre minimal. On note D_m(x,b) le plus petit nombre d'itérations de T_b(x)=F_m(x,b) avant d'atteindre une phase de période 1 ou 2.

    D_m(x,b)=floor(r_m(x,b)).
    H_m=max_x D_m(x,b)=floor(mπ/2).

Preuve : si la distance r est au moins une unité, le déplacement de longueur une unité vers la cible la réduit exactement de 1. Si r=0, le point est fixe ; si 0<r<1, l'opération traverse la cible et l'opération suivante revient à la phase précédente, donnant un cycle de période exactement 2. L'antipode n'est pas accessible sur le registre entier. Ainsi floor(r) est exactement le temps transitoire, y compris pour r entier. La densité du registre et l'irrationalité de mπ/2 permettent d'atteindre l'intervalle de distances [floor(mπ/2),mπ/2), ce qui démontre le maximum.

Pour les premiers, H_p=floor(pπ/2). Cette suite est une restriction aux indices premiers d'une suite de Beatty ; la formule est également valable pour tout m composé. Elle ne constitue pas un critère de primalité.

## 3. Distribution asymptotique des délais (D)

La densité naturelle est définie sur les indices x=0,...,N-1 lorsque N tend vers l'infini. La rotation irrationnelle x/(mπ) est équidistribuée : pour tout entier h non nul, la moyenne des exp(2πih x/(mπ)) tend vers 0 par somme géométrique bornée, puis le critère classique d'équidistribution s'applique. Le même résultat vaut pour toute cible b.

Pour tout entier t>=0, la densité des indices tels que D_m>=t est

    P(D_m>=t)=max(1-2t/(mπ),0).

En effet, l'ensemble des phases à distance au moins t de la cible a longueur max(mπ-2t,0) sur le cercle. Les frontières ont mesure nulle. En sommant les queues pour t=1,...,H_m, on obtient

    μ_m=H_m-H_m(H_m+1)/(mπ).

Si f_m=frac(mπ/2), cette expression est aussi

    μ_m=mπ/4-1/2+f_m(1-f_m)/(mπ).

En particulier 0<=μ_m-(mπ/4-1/2)<=1/(4mπ). La croissance du délai moyen et du maximum est donc linéaire en m à une erreur explicitement bornée. Cela ne suppose aucune statistique particulière de π sur les nombres premiers. La proportion asymptotique des indices déjà périodiques vaut 2/(mπ) (le point fixe unique a densité zéro).

Le maximum de délai, la loi asymptotique et la moyenne portent uniquement sur les translations à cible fixe, non sur la longueur minimale d'un mot à cibles variables ni sur le noyau complet.

## 4. Décimation exacte et primalité (D)

Pour m entier positif et d diviseur positif de m, écrire n=m/d. On a l'identité

    u_m(dk)=u_n(k), pour tout k∈Z.

Elle résulte immédiatement de dk/(mπ)=k/(nπ). En particulier u_p(pk)=u_1(k). Cette identité des suites de signes est une décimation exacte, sans approximation de π.

Sur le sous-registre dZ, définir explicitement une autre loi, à pas physique d, par

    F_m^[d](x,y)=x+d u_m(y-x), x,y∈dZ.

Alors l'application k↦dk est un isomorphisme de magmas de (Z,F_n) vers (dZ,F_m^[d]) : F_m^[d](dx,dy)=dF_n(x,y).

Attention : F_m^[d] n'est pas la restriction de F_m (pas unité) lorsque d>1 ; F_m ne conserve pas en général dZ. Cette construction n'établit ni un quotient ni un sous-magma de la loi originale à pas unité.

Dans la famille de décimations dont d divise m, les possibilités sont en bijection avec les diviseurs positifs de m. Si m=p est premier, les seuls pas sont d=1 et d=p, correspondant à pπ et π. Si m est composé, il existe au moins une échelle intermédiaire d, 1<d<m, donnant un module (m/d)π. Ainsi la propriété « aucune décimation entière intermédiaire dans la famille des multiples entiers de π » équivaut exactement à la primalité de m>=2. Cette distinction découle de la divisibilité et de la définition de la famille ; elle ne prouve pas une signature intrinsèque de la primalité dans le monoïde original.

## 4 bis. Obstruction de simulation de la décimation par mots à pas unité (D)

Soit m>=2, d|m et d>=2, alpha=1/(mπ). On fixe une cible c∈dZ. La translation à pas d recherchée est G_c(x)=x+d u_m(c-x). On souhaite la réaliser sur dZ par un mot fini W de translations ordinaires T_b à pas unité, avec des cibles b∈Z arbitraires, indépendantes de l'état initial. Noter E_W la densité naturelle, dans x=dk, k=0,...,N-1, des indices tels que W(x)!=G_c(x).

**Théorème.** Pour tout tel mot W, y compris le mot vide,

    E_W >= 2/(mπ) > 0.

Aucun mot fini ne réalise donc exactement G_c sur dZ, même si les cibles peuvent être choisies hors de dZ et si la longueur du mot n'est pas bornée a priori.

Preuve. Chaque déplacement W(x)-x est une fonction constante par morceaux de t=frac(x alpha), à frontières finies : après L lettres, l'indice est x+s avec |s|<=L et chaque décision dépend de frac((b-s)alpha-t). Le même fait vaut pour G_c(x)-x. La mesure de Lebesgue normalisée de leur ensemble de désaccords E sur le cercle est exactement E_W par équidistribution de kd alpha, qui est irrationnel. Les valeurs aux frontières, en nombre fini, ne changent pas la densité.

Si W est vide, E_W=1. Sinon noter b sa première cible. Sur l'arc ouvert A=(b alpha-2 alpha,b alpha) modulo 1, les points de phases t et t+2 alpha reçoivent respectivement les déplacements +1 et -1 de T_b. En termes d'indices relevés x et x+2, les deux sorties coïncident (x+1). Cette égalité persiste sous tout suffixe du mot. Par contraste, hors des frontières de G_c, ses deux déplacements sont dans {-d,+d}. La différence de ses deux sorties appartient à {2-2d,2,2+2d}, dont aucun élément n'est nul pour d>=2. Ces affirmations portent sur les déplacements relevés ; elles ne supposent pas que les deux phases initiales appartiennent simultanément à dZ. Pour chaque t de A hors frontières, il y a donc un désaccord à t ou à t+2 alpha. Comme m>=2, 4 alpha<1 ; les arcs A et A+2 alpha sont disjoints. En intégrant les deux indicatrices de désaccord sur A, on obtient

    measure(E)>=measure(E∩A)+measure(E∩(A+2 alpha))>=2 alpha.

L'équidistribution transforme cette mesure en densité sur le seul sous-registre dZ. Cela prouve l'obstruction, même pour d>2 lorsque les deux indices fusionnés par la première lettre ne sont pas tous deux multiples de d. □

**Défaut exact de la répétition naïve.** Pour W=T_c^d, on a

    E_(T_c^d)=2(d-1)/(mπ).

En effet, pour une phase générique à distance physique r de c, si r>=d la direction ne change pas avant le d-ième déplacement. Si d-1<r<d, elle ne change pas non plus avant le dernier déplacement, qui traverse la cible. Dans ces deux cas, W=G_c. Si 0<r<d-1, la direction s'inverse avant le dernier déplacement ; la trajectoire oscille alors à distance inférieure à une unité. Le déplacement total ne peut être +d ou -d dans la direction initiale. Les cas limites de distance entière et les points fixes sont de mesure nulle. Puisque d<=m et mπ/2>d-1, l'arc de distances r<d-1 a longueur 2(d-1). L'équidistribution donne la formule. □

Il s'ensuit, pour le meilleur défaut accessible e*(m,d,c)=inf_W E_W,

    2/(mπ) <= e*(m,d,c) <= 2(d-1)/(mπ).

Pour d=2 ces bornes coïncident : deux répétitions de T_c sont optimales parmi tous les mots finis, sans restriction de longueur. Pour un module premier m=p, la décimation propre vers π impose d=p, et

    2/(pπ) <= e*(p,p,c) <= (2/π)(1-1/p).

Le défaut de la répétition naïve tend donc vers 2/π lorsque p tend vers l'infini. La valeur de l'infimum optimal, et son comportement asymptotique lorsque d=p>2, restent ouverts. Le même théorème vaut pour les composés : ce n'est pas une signature intrinsèque propre aux nombres premiers. Il exclut uniquement les mots fixes de translations, non les politiques adaptatives qui choisissent la cible selon l'état initial ou intermédiaire.

### Contrôle exact indépendant (V)

Pour m=2..48 et chaque diviseur d>=2, construire la partition du cercle induite par toutes les frontières possibles du mot et de G_0. Calculer le déplacement exact dans chaque cellule et additionner la longueur des cellules de désaccord. L'encadrement Machin est certifié à nouveau ; les quotients de réduction et l'ordre des frontières sont identiques aux deux bornes. Les longueurs des cellules sont affines en alpha, ce qui permet de vérifier les inégalités à ces deux bornes, pas seulement au représentant médian. Les frontières individuelles ont mesure nulle et n'interviennent pas dans la densité.

Banc exécuté : 150 couples (m,d), 150 mots de répétition, 1950 autres mots (dont les mots vides et 12 mots pseudo-aléatoires déterministes par couple), 339734 cellules et contrôles d'ordre, 24 cas de doublement optimal, zéro échec. La borne universelle provient de la preuve et non de la seule recherche finie.

Rejeu : node verification/prime_pi/verify_prime_pi_decimation_obstruction.js. Résultat exact dans results/prime_pi/prime_pi_decimation_obstruction.json ; inscrit au manifeste CI.

## 4 ter. Obstruction de parité, décimation optimale et limite sur les premiers (D)

Conventions du §4 bis. Par covariance, on peut prendre c=0. Posons alpha=1/(mπ), d|m et d>=2. Pour un mot fixe W de longueur L, hors d'un ensemble fini de phases initiales, chaque déplacement élémentaire vaut +1 ou -1. Il en résulte W(x)-x≡L mod 2. Le déplacement recherché vaut +d ou -d hors des frontières. Si L et d ont des parités différentes, la densité d'erreur est exactement 1.

**Borne universelle renforcée.** Pour tout mot fini W,

    E_W >= B(m,d) = max_{1<=j<d} min(2j alpha,1-2j alpha).

Preuve : fixer j dans [1,d-1] et considérer deux trajectoires relevées initialement séparées de 2j indices, dont la première phase t est dans le demi-cercle de direction +1 vers la cible et la seconde t+2j alpha dans celui de direction -1. Les déplacements recherchés sont alors +d et -d, de sorte que leur différence finale serait 2j-2d<0. Or, hors des ensembles finis de frontières des deux trajectoires, leurs déplacements élémentaires sont ±1. Leur différence reste paire et ne varie que de -2,0,+2. Elle ne peut devenir négative sans passer par zéro, et une collision est irréversible : les deux trajectoires ont ensuite la même phase et les mêmes déplacements relevés. Elles ne peuvent donc toutes deux réaliser G_0. Le raisonnement sur les phases génériques est valide même si les deux indices initiaux ne sont pas simultanément dans dZ : on suit les déplacements relevés sur le cercle et la collision se produit lorsque la différence des indices relevés est zéro.

L'ensemble A_j des phases t de la première trajectoire avec directions opposées dans l'ordre requis est l'intersection du demi-cercle de direction +1 et du translaté de -2j alpha du demi-cercle de direction -1. Puisque 0<2j alpha<1, sa mesure vaut min(2j alpha,1-2j alpha). Les ensembles A_j et A_j+2j alpha appartiennent à deux demi-cercles disjoints. Pour presque tout t de A_j, au moins une des phases t et t+2j alpha est en erreur. L'intégration donne E_W>=measure(A_j), puis maximiser sur j donne la borne. La rotation irrationnelle de pas d alpha transforme de nouveau cette mesure en densité naturelle sur dZ. □

**Optimalité de la répétition dans un domaine exact.** Si d-1<=mπ/4, prendre j=d-1 dans la borne. On obtient

    e*(m,d,c)=2(d-1)/(mπ).

Cela inclut tout diviseur propre 2<=d<m, car d<=m/2 et m/2<mπ/4. Ainsi toutes les décimations intermédiaires propres des modules composés sont optimales par simple répétition. Cela inclut aussi les décimations totales m=d=2,3,4. En particulier, pour 3π le défaut optimal est 4/(3π). Il ne s'agit pas d'une qualification numérique mais d'une égalité entre une borne universelle et une construction explicite.

**Construction à cible mobile.** Appliquer successivement les d translations dont les cibles sont c,c+1,...,c+d-1, indépendamment de l'état initial. Alors

    E_mobile(m,d)=min(2(d-1)/(mπ),1/2).

Preuve. On prend c=0. Pour les phases initiales t dans le demi-cercle de direction positive (1/2,1), la trajectoire avance d'une unité à chaque lettre : après j lettres, la différence entre la prochaine cible j et l'indice x+j est toujours -x. Elle atteint donc exactement x+d. Pour les phases t dans (0,1/2), le déplacement requis est -d ; comme le mot a exactement d lettres, cela exige d déplacements -1. Après j déplacements négatifs, l'indice vaut x-j et la prochaine cible est j. Le signe reste négatif exactement si frac(t-2j alpha) appartient à (0,1/2). Par induction, pour satisfaire les j+1 premières lettres, il faut et il suffit que t>2j alpha (et t<1/2). En effet, si les j premières lettres sont négatives, t>2(j-1)alpha ; lorsque t<=2j alpha, t-2j alpha appartient à (-2alpha,0], ce qui ne peut donner une phase dans (0,1/2) puisque 2alpha<1/2. Les points frontières sont de mesure nulle. L'ensemble des phases négatives correctes a donc longueur max(1/2-2(d-1)alpha,0). La moitié positive étant entièrement correcte, la mesure d'erreur est la formule annoncée. □

**Conséquence asymptotique sur les premiers.** Pour p premier>=5, l'entier le plus proche de pπ/4 appartient à [1,p-1]. En choisissant cet entier j dans la borne, on obtient

    1/2 - 1/(pπ) <= B(p,p) <= e*(p,p,c) <= 1/2.

Par encadrement,

    lim_(p premier, p→∞) e*(p,p,c) = 1/2.

La même limite vaut pour la décimation totale des multiples composés mπ lorsque m tend vers l'infini. La répétition à cible fixe a une limite 2/π, tandis que la construction à cible mobile est asymptotiquement optimale. Il n'est pas affirmé que le défaut optimal soit exactement 1/2 pour chaque p>=5 ; les bornes finies laissent un intervalle ouvert.

### Contrôle exact (V)

Un nouveau vérificateur de phase BigInt certifie les bornes et les défauts affines aux deux extrémités de l'encadrement Machin de 1/π. Il énumère 150 couples (m,d), m=2..48, d|m, d>=2, et évalue 2253 mots sur 351650 cellules. Il confirme les 103 décimations propres optimales, 106 cas de répétition optimale au total, 967 mots de parité incorrecte (défaut 1), les 150 constructions mobiles et leurs 44 cas de défaut 1/2. Zéro assertion échouée.

Une exploration heuristique C++ séparée (MT19937 graine 173181, 384 phases échantillonnées, longueurs p à p+16 de même parité, 16 redémarrages et 500 mutations) a fourni à 7π le mot (-88,45,46,3,26,-39,50), certifié ensuite à E=132/(7π)-11/2, strictement meilleur que la répétition fixe mais dominé par la construction mobile à erreur 1/2. À 5π, le candidat exploré n'améliore pas la répétition fixe après certification. Ces témoins ne constituent pas une recherche exhaustive ; le certificat est indépendant de l'heuristique.

Rejeu : node verification/prime_pi/verify_prime_pi_parity_obstruction.js. Résultat exact : results/prime_pi/prime_pi_parity_obstruction.json. Le manifeste CI contient le nouveau certificat. Les politiques adaptatives, les valeurs optimales exactes pour les décimations totales m>=5, et un invariant propre à la primalité restent ouverts.

## 4 quater. Longueur minimale : optimum exact et séparation des réussites directionnelles (D)

Conventions des §4 bis et 4 ter : alpha=1/(mπ), d|m, d>=2, cible c=0. L'erreur E_W est une densité naturelle, égale à la mesure normalisée de désaccord des déplacements sur le cercle.

**Théorème.** Pour les mots de longueur au plus d, le minimum est atteint par un mot de longueur d et vaut exactement

    e*_{<=d}(m,d) = min(2(d-1)/(mπ),1/2).

En outre, tout mot de longueur d ayant une mesure de réussite strictement positive dans chacun des deux demi-cercles a nécessairement

    E_W >= 2(d-1)/(mπ).

Preuve. Hors des frontières, une translation déplace d'une unité dans l'un des deux sens. Aucun mot de longueur L<d ne peut donc réaliser le déplacement requis ±d ; son erreur est 1. Pour L=d, la réussite dans le demi-cercle positif exige que toutes les lettres déplacent de +1, et la réussite dans le demi-cercle négatif exige que toutes déplacent de -1. Noter P l'ensemble des phases correctes dans le premier demi-cercle et N celui des phases correctes dans le second, en négligeant les frontières de mesure nulle.

Pour chaque lettre j (0<=j<d), la condition de déplacement positif pour une phase initiale t se calcule à la phase t+j alpha ; la condition négative pour une phase initiale s se calcule à s-j alpha. Chacune est un demi-cercle ouvert translaté. L'intersection de ce demi-cercle avec le demi-cercle initial correspondant est un intervalle (éventuellement vide) dans ses coordonnées relevées. En intersectant toutes les conditions, P et N sont donc chacun un intervalle dans les relèvements respectifs (-1/2,0) et (0,1/2).

Si l'un est de mesure nulle, la mesure totale de réussite est au plus 1/2. Si les deux ont une mesure positive, l'ensemble N-P={s-t : s∈N,t∈P} est un intervalle ouvert inclus dans (0,1), de longueur measure(P)+measure(N). Il ne peut contenir aucun des points 2j alpha, j=0,...,d-1 : si s-t=2j alpha, les phases au moment de la lettre j seraient identiques alors que les deux trajectoires exigeraient des directions opposées vers la même cible. Contradiction. Ce raisonnement sur les phases génériques ne suppose pas que les deux phases initiales appartiennent simultanément au registre dZ ; la mesure est transférée à sa densité par équidistribution.

L'intervalle N-P est donc contenu dans un des intervalles ouverts entre les points successifs

    0, 2 alpha, 4 alpha, ..., 2(d-1) alpha, 1.

Leur plus grande longueur est 1-2(d-1)alpha, car 2d alpha<=2/π<1. Il vient measure(P)+measure(N)<=1-2(d-1)alpha. D'où la seconde assertion. En combinant les cas unilatéral et bilatéral, le succès total est au plus max(1/2,1-2(d-1)alpha), soit l'erreur au moins min(1/2,2(d-1)alpha). La construction à cible mobile du §4 ter atteint exactement cette valeur avec d lettres. □

Pour p premier>=5 et m=d=p, la borne optimale à longueur p vaut 1/2, et une réussite bilatérale de mesure positive est même strictement moins bonne. En effet 2(p-1)/(pπ)>1/2 pour p>=5. Tout éventuel mot meilleur que 50% doit avoir au moins p+2 lettres : L<p est impossible, L=p est résolu, et L=p+1 a une parité incorrecte (erreur 1 par §4 ter). Une amélioration n'est pas exclue pour L>=p+2 de même parité. Il n'est pas affirmé que ce seuil de longueur suffise.

### Contrôle exact (V)

Le vérificateur de longueur minimale reconstruit les partitions de phase et mesure séparément les réussites dans les deux demi-cercles. Les mesures sont certifiées aux deux extrémités de l'encadrement Machin. Il vérifie la connexité des cellules de réussite directionnelle, la borne bilatérale et l'optimalité de la construction mobile. Domaine m=2..48, d|m, d>=2 : 150 couples, 2700 mots (répétition, cible mobile et 16 mots déterministes pseudo-aléatoires par couple), 425212 cellules, 252 mots unilatéraux, 929 bilatéraux, 1519 de réussite nulle, 256 témoins optimaux parmi les 300 constructions fixe et mobile, 44 couples pour lesquels une amélioration exige au moins d+2 lettres. Toutes assertions réussies.

Rejeu : node verification/prime_pi/verify_prime_pi_minimal_length.js. Résultat exact dans results/prime_pi/prime_pi_minimal_length.json, inscrit dans ci/fep-replays.json.

### Exploration des mots plus longs (O)

Une recherche heuristique C++ effectivement exécutée sur p=5,7,11, longueurs p+2,p+4,...,p+14, 384 phases médianes uniformément espacées, MT19937 graine 481223, 16 redémarrages et 500 mutations par longueur (168000 mutations au total), n'a trouvé aucun score supérieur à 192/384. Les cibles étaient choisies dans une fenêtre bornée ; le calcul utilisait des flottants pour le filtrage. Ce résultat négatif ne démontre ni l'optimalité globale à 1/2 ni l'absence de mots améliorants dans ces longueurs. Le témoin mobile exact reste la meilleure construction certifiée dans ce travail. La recherche d'ordres locaux et d'un invariant propre à la primalité demeure ouverte.

## 4 quinquies. Optimum exact de la relaxation ordre-parité (D)

Conventions des §4 bis à 4 quater. Écrire alpha=1/(mπ), s=2alpha, H=1/2, d|m et d>=2. Une transformation de déplacement est décrite par f(t), entier borné, constant par morceaux sur le cercle des phases, t=frac(x alpha). On considère la classe relaxée R_d des fonctions f telles que, presque partout,

    f(t) ≡ d (mod 2),   2+f(t+s)-f(t)>=0,

où les arguments sont réduits modulo 1. La seconde condition exprime la conservation de l'ordre des indices de même parité. Les mots FEP de longueur congrue à d modulo 2 satisfont ces contraintes presque partout, par le raisonnement du §4 ter. Les mots de parité opposée ont déjà une erreur de densité 1. La classe R_d ne suppose pas la réalisabilité par une composition FEP. Le déplacement à approcher est g(t)=+d sur le demi-cercle P=(-H,0), -d sur N=(0,H), en coordonnées relevées, avec frontières négligées pour la mesure.

**Théorème.** Le minimum de la densité d'erreur sur R_d est exactement

    B(m,d)=max_{1<=j<d} min(js,1-js).

Il est atteint par une fonction à déplacement de magnitude au plus d. En particulier, pour m=d=p premier>=5,

    min_R E = 1/2 - (2/(pπ)) ||pπ/4||,

où ||z|| est la distance à l'entier le plus proche. Cette valeur est strictement inférieure à 1/2, car π est irrationnel. Ce n'est pas une nouvelle borne supérieure pour les mots FEP.

Preuve de la borne. Par itération de l'inégalité de R_d sur un ensemble de mesure pleine, 2j+f(t+js)-f(t)>=0 pour chaque j=1,...,d-1. Si les deux phases ont respectivement les déplacements requis +d,-d, la quantité vaut 2j-2d<0, contradiction. Comme dans le §4 ter, l'intersection des demi-cercles correspondants a mesure min(js,1-js) et les deux ensembles de phases sont disjoints. D'où E>=B.

Construction atteignant la borne. Si (d-1)s<=H, la répétition de d translations vers la cible fixe atteint B par le §4 ter et a déplacement borné par d. Il reste (d-1)s>H. Poser k=floor(H/s), r=H-ks, avec 0<r<s ; les égalités rationnelles sont exclues par l'irrationalité de π. Dans chaque demi-cercle relevé, grouper les phases selon leur résidu rho modulo s, 0<rho<s, en excluant les frontières rho=0,r,s-r. Le nombre de représentants de rho dans N est k+[rho<r], et dans P il est k+[rho>s-r]. Conserver, pour chaque rho, tous les points du demi-cercle ayant le plus de représentants ; en cas d'égalité, conserver N. Appeler C cet ensemble de phases correctes prescrites. Il s'agit d'une union finie d'intervalles, et jamais deux phases de C dans des demi-cercles opposés n'ont une différence positive js avec 1<=j<d : elles auraient le même résidu rho. Le choix de coordonnées relevées est essentiel ici, puisque 0<js<1.

Par intégration du maximum des deux effectifs sur rho∈(0,s), on obtient

    measure(C)=ks+min(2r,s)=H+min(r,s-r).

La seconde égalité suit de H=ks+r. Dans le régime considéré, les deux indices k,k+1 sont admissibles dans le maximum définissant B (k>=1 puisque s<H, et k+1<=d-1). Ainsi B=H-min(r,s-r) et measure(C)=1-B.

Construire maintenant l'enveloppe monotone à déplacement borné

    f(t)=max( {-d} ∪ { g(t-js)-2j : 0<=j<d, t-js mod 1∈C } ).

Tous les termes sont congrus à d modulo 2, entre -d et d après prise du maximum avec -d ; la fonction est constante par morceaux. Pour vérifier l'inégalité d'ordre, chaque terme de l'enveloppe à t d'indice j<=d-2 réapparaît à t+s avec indice j+1 et une diminution de 2. Le terme éventuel d'indice d-1 est <=-d+2 et sa diminution de 2 est couverte par le terme constant -d. Le terme constant lui-même satisfait également l'inégalité. Par conséquent f appartient à R_d.

Pour t∈C, le terme j=0 impose f(t)>=g(t). Si g(t)=+d, l'égalité suit de la borne supérieure d. Si g(t)=-d, aucun terme positif provenant d'une phase antérieure de C dans P ne peut dépasser -d : pour 0<=j<d, cela nécessiterait deux phases conservées de demi-cercles opposés de différence js modulo 1. Pour P=(-H,0) et N=(0,H), leur différence relevée appartient à (0,1), donc serait exactement js, ce que le choix par résidus interdit. Ainsi f=g sur C, donnant E<=B. La borne universelle donne E=B. □

Pour p>=5, (p-1)s>H et k=floor(pπ/4). On obtient la formule en distance à l'entier en écrivant min(r,s-r)=s||H/s||. La même formule vaut pour les décimations totales composées m>=5. Elle isole exactement la fluctuation arithmétique que laisse l'obstruction ordre-parité, sans établir de propriété spécifique aux nombres premiers.

**Conséquence méthodologique.** Pour démontrer E_W>=1/2 dans le monoïde FEP, une preuve reposant seulement sur la parité, la conservation de l'ordre de chaque classe de parité et l'existence d'un déplacement borné ne peut suffire : la relaxation possède des témoins strictement meilleurs. Il reste à étudier les contraintes supplémentaires dues à la factorisation en translations, ou à produire une telle factorisation. L'infimum effectif des mots FEP demeure encadré par B et 1/2.

### Contrôle indépendant (V)

Le nouveau vérificateur reconstruit les partitions de phase de l'enveloppe, mesure les erreurs et vérifie l'ordre, la parité, la borne de déplacement et les valeurs prescrites sur C. Il teste les deux bornes rationnelles certifiées par Machin et leur milieu (les trois représentants ne sont pas assimilés au registre irrationnel). Les vérifications finies complètent la preuve analytique ; elles ne certifient pas à elles seules la stabilité de toute la combinatoire sur l'intervalle. Domaine m=2..64 et d|m, d>=2 : 216 couples, 156 dans le régime de répétition et 60 dans le régime d'enveloppe ; 61 560 cellules et vérifications d'ordre, 19 080 vérifications sur les ensembles prescrits, 60 optima relaxés strictement inférieurs à 1/2 dans le régime d'enveloppe. Zéro assertion échouée.

Rejeu : node verification/prime_pi/verify_prime_pi_order_relaxation.js. Résultat exact : results/prime_pi/prime_pi_order_relaxation.json ; les exemples sont codés sous forme E=coefficient/(mπ)+halfConstant/2. Le manifeste CI contient le nouveau certificat. La réalisation par mots FEP, l'optimalité globale dans le monoïde et une signature intrinsèque de la primalité restent ouvertes. Aucun changement du référentiel normatif.

## 4 sexies. Obstruction de factorisation du témoin relaxé (D)

Conventions du §4 quinquies : alpha=1/(mπ), s=2alpha, H=1/2, d|m et d>=2. On se place dans le régime (d-1)s>H. Poser k=floor(H/s), r=H-ks, w=min(r,s-r). L'irrationalité de π donne 0<w<s/2. Soit f_* l'enveloppe monotone explicite du §4 quinquies, avec choix de N en cas d'égalité des effectifs. Son erreur vis-à-vis du déplacement recherché est B=H-w.

**Invariant du premier générateur.** Tout mot non vide W de translations ordinaires à pas unité possède un arc A de longueur s tel que son déplacement f_W vérifie

    2+f_W(t+s)-f_W(t)=0

pour presque tout t∈A. En effet, si b est la première cible, prendre A=(b alpha-s,b alpha) modulo 1. Pour t dans A, les trajectoires initiales relevées séparées de deux indices reçoivent respectivement les déplacements +1,-1. Elles fusionnent dès la première lettre et restent fusionnées sous tout suffixe. Les frontières individuelles sont négligeables. L'arc A et A+s sont disjoints puisque 2s<1. Cette condition est plus forte que la simple inégalité d'ordre de R_d.

**Théorème.** Le témoin f_* n'est réalisable ni par un mot fini de translations FEP, ni comme limite en mesure de tels déplacements. Plus précisément, pour tout mot fini W,

    dist(f_W,f_*) = measure{t : f_W(t)!=f_*(t)} >= s-2w > 0.

La même distance est la densité naturelle de désaccord des déplacements sur dZ.

Preuve. Dans la construction de f_*, le demi-cercle P=(-H,0) est conservé seulement quand son nombre de représentants du résidu rho modulo s excède strictement celui de N=(0,H). D'après le comptage du §4 quinquies, cela équivaut, hors frontières, à rho>max(r,s-r)=s-w. Les graines positives C_P sont donc contenues dans l'intervalle de résidus J=(s-w,s), de largeur w, à l'intérieur de (-H,0).

L'enveloppe du §4 quinquies vaut -d sauf aux phases issues d'une graine positive déplacée de js, 0<=j<d. En effet, les graines négatives de déplacement -d ne peuvent augmenter le maximum avec le terme constant -d. Sur la droite des phases relevées, le support de f_*>-d est donc contenu dans les translatés entiers de

    U = union_{0<=j<d}(C_P+js).

L'ensemble U est contenu dans (-H,(d-1)s) et tous ses éléments ont leur résidu modulo s dans J. Un intervalle réel I de longueur s ne peut rencontrer plus de deux translatés U+n : trois translatés exigeraient de rencontrer deux enveloppes séparées d'au moins deux unités dans leurs indices de translation, ce qui imposerait H+ds>=2. Or H+ds<=1/2+2/π<2. Dans I, la mesure de chacun des deux ensembles de résidus possibles est au plus w, puisque I a exactement une période s. On obtient, pour tout arc A de longueur s,

    measure{t∈A : f_*(t)=-d} >= s-2w.

Pour t de cet ensemble, 2+f_*(t+s)-f_*(t)>=2 car f_*>=-d. La condition de collision du premier générateur impose alors que f_W diffère de f_* en t ou en t+s. En intégrant sur A et en utilisant la disjonction de A et A+s, on obtient dist(f_W,f_*)>=s-2w. Le mot vide est également séparé puisque son déplacement est zéro et f_* vaut -d sur un ensemble de mesure au moins s-2w. Enfin, la rotation irrationnelle d alpha et les partitions finies des deux fonctions donnent la même densité sur le sous-registre dZ. □

Pour une décimation totale de pπ avec p>=5, la séparation certifiée s'écrit

    dist(f_W,f_*) >= (2/(pπ)) [1-2||pπ/4||] > 0.

Elle porte sur la différence entre les déplacements du mot et ceux du témoin relaxé, non sur leur différence d'erreurs vis-à-vis de G_0. En particulier, cette preuve n'interdit pas à un autre optimum relaxé d'être réalisable par un mot FEP. Elle ne démontre ni E_W>=1/2, ni une borne strictement supérieure à B pour l'erreur FEP. L'égalité de l'optimum relaxé et de l'infimum FEP reste donc ouverte. Le résultat exclut une stratégie particulière de factorisation directe ou d'approximation en mesure du témoin explicite.

### Contrôle indépendant (V)

Un nouveau vérificateur BigInt reconstruit uniquement les graines positives du témoin, puis sa fonction de déplacement par maximum de contributions. Il partitionne le cercle par les frontières des graines décalées, y compris les décalages nécessaires à f_*(t+s). Il vérifie l'inégalité d'ordre et calcule les intervalles sur lesquels la collision est réalisée. La masse de l'ensemble f_*=-d dans une fenêtre glissante de longueur s est affine par morceaux en son origine ; ses minima sont atteints à une frontière ou à une frontière décalée de -s. Le banc examine exhaustivement ces origines pour les représentants considérés.

Domaine m=2..64, d|m et (d-1)s>1/2 : 60 couples, trois représentants rationnels par couple (bornes Machin et milieu), 180 profils, 22 344 cellules, 21 759 origines critiques de fenêtres et 12 420 segments maximaux de collision comptés sur deux tours. Pour chaque représentant, le minimum de la masse f_*=-d dans une fenêtre de longueur s est au moins s-2w ; aucun arc de collision n'atteint s. Toutes assertions réussies. Les trois représentants sont des contrôles finis exacts ; la propriété universelle repose sur la démonstration.

Rejeu : node verification/prime_pi/verify_prime_pi_factorization_obstruction.js. Résultat exact : results/prime_pi/prime_pi_factorization_obstruction.json ; inscrit au manifeste CI. Suite : classifier les autres optima relaxés satisfaisant l'invariant du premier générateur, puis étudier les collisions imposées par les préfixes successifs. Le référentiel normatif est inchangé.

## 4 septies. Hiérarchie des préfixes : première lettre compatible, répétition initiale pénalisée (D)

Conventions des §4 quinquies et 4 sexies. Dans cette section, m=d>=5, alpha=1/(mπ), s=2alpha, H=1/2, k=floor(H/s), r=H-ks, w=min(r,s-r). Ainsi 0<w<alpha, k<=d-2, (d-1)s>H et 3alpha<H. Par covariance, la cible finale c est ramenée à zéro. L'optimum relaxé vaut B=H-w.

**Théorème 1 : la relaxation qui impose le premier générateur T_0 conserve exactement l'optimum B.** Il existe une fonction de déplacement h du type R_(d-1), de magnitude au plus d-1, telle que la transformation obtenue en appliquant T_0 puis h atteigne l'erreur B. Ici h n'est pas revendiquée comme mot FEP. La composition est donc une factorisation dans une classe élargie, et non une factorisation dans le monoïde.

Preuve. Reprendre l'ensemble C de réussite prescrite du §4 quinquies, avec choix de N en cas d'égalité : pour chaque résidu rho modulo s dans les demi-cercles relevés P=(-H,0) et N=(0,H), conserver le côté ayant le plus de représentants. La mesure de C est H+w. Il ne contient pas de couple de phases positives et négatives dont la différence orientée t_N-t_P, réduite modulo 1, égale js pour 1<=j<d. Les représentants relevés ont une différence dans (0,1), donc une telle égalité serait aussi une égalité réelle et contredirait le choix d'un seul côté par résidu.

Poser Q_+=C∩P+alpha et Q_-=C∩N-alpha, avec les additions prises modulo 1. Ce sont les phases après la première translation des points prescrits de C. Le déplacement restant à réaliser vaut respectivement d-1 et -(d-1). Les deux ensembles sont disjoints et, plus généralement, ne contiennent pas de couple q_+∈Q_+, q_-∈Q_- tel que q_--q_+=js modulo 1 pour 0<=j<d-1 : cela donnerait t_N-t_P=(j+1)s modulo 1, ce qui est interdit.

Construire alors

    h(q)=max({-(d-1)} ∪ {(d-1)-2j : 0<=j<d-1, q-js mod 1∈Q_+}).

Comme au §4 quinquies, h est constante par morceaux, de parité d-1, de magnitude au plus d-1 et 2+h(q+s)-h(q)>=0. La disjonction ci-dessus garantit h=d-1 sur Q_+ et h=-(d-1) sur Q_-. La transformation T_0 suivie de h réalise donc le déplacement souhaité sur C. La composition conserve l'ordre des indices de même parité presque partout : pour deux trajectoires de différence initiale 2, T_0 produit une différence non négative paire, puis h conserve cet ordre par itération de son inégalité, hors frontières. Elle est de parité d et de magnitude au plus d. Elle appartient à R_d. Sa réussite est au moins measure(C)=1-B ; la borne du §4 quinquies force l'erreur exactement B. □

Ce résultat complète, sans contredire, la non-factorisation du témoin particulier du §4 sexies. Il existe un autre témoin optimal qui satisfait exactement l'invariant du premier générateur. L'invariant de collision d'un seul préfixe ne suffit donc pas à établir une borne universelle strictement supérieure à B pour le monoïde.

**Théorème 2 : toute répétition initiale de la cible finale est pénalisée.** Si un mot W commence par deux translations successives T_0,T_0, alors, quelle que soit sa longueur et quelles que soient ses cibles suivantes,

    E_W >= H+w = 1/2 + (2/(mπ)) ||mπ/4|| > 1/2.

Cette borne vaut également si le suffixe est une transformation générique conservant l'ordre sur chaque classe de parité ; la preuve exploite l'irréversibilité des collisions du préfixe.

Preuve. Pour rho∈(0,s), hors des frontières finies ou nulles des trajectoires, les représentants relevés de ce résidu sont les phases js+rho dans (-H,H). Ils forment deux groupes : a représentants dans P, n dans N, avec

    a=k+[rho>s-r],  n=k+[rho<r].

Les indices j de P sont -a,...,-1 et ceux de N sont 0,...,n-1. Deux réussites de signes opposés, aux indices -i et j, exigent i+j>=d : sinon les déplacements finaux +d,-d inverseraient l'ordre des trajectoires relevées initialement séparées de 2(i+j). Cette inversion est impossible pour une composition FEP, sauf sur des frontières négligeables. Si les deux signes réussissent, prendre les réussites les plus proches du centre, d'indices -i et j ; le total de réussites est au plus (a-i+1)+(n-j)<=a+n+1-d. Comme min(a,n)<=k+1<=d-1, le total ne dépasse jamais max(a,n). Lorsque a!=n, min(a,n)=k<=d-2 ; toute réussite mixte est alors strictement inférieure à max(a,n). En particulier, atteindre max(a,n) sur un résidu à majorité stricte impose de réussir sur tous les représentants du côté majoritaire.

Sur rho∈(0,w), N est strictement majoritaire. Les deux phases rho et rho+s sont dans N puisque 3alpha<H. Comme rho<alpha, T_0^2 a un déplacement nul sur rho (aller-retour autour de zéro) et -2 sur rho+s ; leurs trajectoires, séparées initialement de deux indices, fusionnent. Les deux déplacements recherchés étant -d, la réussite simultanée est impossible. Le nombre de réussites sur ce résidu est donc au plus max(a,n)-1.

Symétriquement, sur rho∈(s-w,s), P est strictement majoritaire. Les phases rho-s et rho-2s sont dans P et fusionnent sous T_0^2 (déplacements respectifs 0,+2). Là encore, une réussite est perdue par rapport à max(a,n). La mesure totale des deux bandes majoritaires est 2w. En intégrant la cardinalité des réussites sur rho∈(0,s), on obtient une mesure de réussite au plus (H+w)-2w=H-w, soit une erreur au moins H+w. Le passage à la densité sur dZ est celui des sections précédentes. □

Pour p premier>=5, la première lettre vers la cible finale est donc compatible avec l'optimum dans une relaxation, mais la répétition de cette même lettre interdit toute amélioration sous 50 %, même avec un suffixe arbitrairement long. Cette borne est strictement au-dessus de l'optimum relaxé B, d'une quantité 2w. Elle ne s'applique pas aux préfixes arbitraires T_b,T_c' ni aux mots commençant par une cible différente de la cible finale. L'optimum FEP global demeure encadré par B et 1/2.

### Contrôle indépendant (V)

Un nouveau vérificateur BigInt construit h à partir des graines positives décalées, puis mesure la réussite de la composition avec T_0 sur les cellules du cercle. Il vérifie également l'ordre, la parité et le déplacement borné du suffixe relaxé. Un second calcul partitionne l'intervalle de résidus (0,s) aux frontières des deux premières translations, des demi-cercles et des effectifs. Pour chaque cellule, une programmation dynamique détermine le nombre maximal de représentants compatibles avec les sorties ordonnées du préfixe T_0^2 : lorsque deux sorties de préfixe sont identiques, les sorties finales prescrites doivent être identiques ; lorsqu'elles sont strictement ordonnées, les sorties finales ne doivent pas inverser cet ordre. Ce calcul ne suppose pas l'atteignabilité de ses choix par un suffixe FEP. Les bornes de Machin et leur milieu sont trois contrôles rationnels exacts distincts ; les preuves analytiques établissent les résultats sur le registre irrationnel.

Domaine m=d=5..64 : 60 modules, 180 représentants, 53 976 cellules de phase, 1 080 cellules de résidus, 1 954 914 comparaisons de paires dans les chaînes, 546 cellules de majorité stricte, 180 compositions relaxées avec premier préfixe atteignant B et 180 contrôles de la borne H+w pour le double préfixe. Zéro assertion échouée.

Rejeu : node verification/prime_pi/verify_prime_pi_prefix_hierarchy.js. Résultat exact : results/prime_pi/prime_pi_prefix_hierarchy.json ; septième certificat inscrit au manifeste CI. Suite : classifier les préfixes de longueur deux à cibles distinctes et examiner les contraintes sur les suffixes factorisables. Aucun changement du référentiel normatif ; antériorité bibliographique et relecture indépendante non établies.

## 4 octies. Classification des deuxièmes cibles après T_0 (D)

Conventions des §4 quinquies à 4 septies : m=d>=5 entier (premier ou composé), alpha=1/(mπ), s=2alpha, H=1/2, k=floor(H/s), r=H-ks, w=min(r,s-r). Cible finale ramenée à zéro. Poser C=(2k-1)alpha=H-r-alpha. On a k>=3, k+1<=m-1, 0<w<alpha, et alpha<C<C+w<H.

Soit W un mot commençant par T_0 puis T_b, avec suffixe arbitraire. Noter beta=||b alpha||∈[0,H], distance circulaire normalisée de la deuxième cible à la première. Par conjugaison x↦-x, on peut supposer que la phase de b est beta, et non -beta. Les déplacements et l'erreur se réfléchissent simultanément, ce qui ne modifie pas la mesure.

**Théorème.** Pour tout tel W,

    E_W >= L_m(beta) = H-w + clip_w(alpha-beta) + clip_w(C+w-beta),

où clip_w(x)=max(0,min(w,x)). Cette valeur est exactement la borne obtenue en maximisant, indépendamment dans chaque chaîne de résidus, le nombre de représentants dont les sorties finales prescrites respectent l'ordre et les collisions du préfixe. Elle n'est pas revendiquée comme l'optimum sur les suffixes FEP, ni même comme l'optimum d'un suffixe global relaxé.

En particulier, les cinq régimes sont :

| Distance beta | Borne L_m(beta) |
|---|---|
| 0<=beta<=alpha-w | H+w |
| alpha-w<=beta<=alpha | H+alpha-beta |
| alpha<=beta<=C | H |
| C<=beta<=C+w | H+C-beta |
| C+w<=beta<=H | H-w |

Aux extrémités communes, les expressions coïncident. Tout mot commençant par T_0 qui améliore strictement l'erreur 1/2 doit donc avoir une deuxième cible de distance circulaire physique strictement supérieure à 2k-1 unités. La fraction des phases de deuxième cible qui restent admissibles à cette amélioration est exactement 2(H-C)=2(r+alpha), strictement comprise entre 2alpha et 6alpha. Par équidistribution de b alpha pour b entier, cette fraction est aussi la densité naturelle des indices de cibles non exclus par cette seule borne. Il ne s'agit pas de la densité des mots qui réussissent effectivement à améliorer 1/2.

### Preuve

Sur une chaîne de résidu rho∈(0,s), les phases initiales sont t_j=js+rho dans (-H,H). Écarter les frontières, négligeables pour la mesure. Poser a=k+[rho>s-r] pour le nombre de représentants dans P=(-H,0), et n=k+[rho<r] pour ceux de N=(0,H). Les indices de P sont -a,...,-1 ; ceux de N sont 0,...,n-1. Après T_0, les phases relevées sont q_j=t_j+alpha dans P et q_j=t_j-alpha dans N, toutes dans (-H+alpha,H-alpha). Sur chaque côté, elles sont espacées de s ; les deux chaînes de sorties se rejoignent en q_{-1}=q_0=rho-alpha. Leurs indices de sortie sont donc ordonnés et de même parité.

Lors de la deuxième translation, deux sorties adjacentes q et q+s fusionnent précisément si q appartient à (beta-s,beta) modulo 1. Ceci résulte des déplacements +1,-1 vers beta. Comme beta∈[0,H] et q∈(-H+alpha,H-alpha), seul l'arc relevé (beta-s,beta) peut intervenir : ses translatés de ±1 sont hors de la plage de q. Toutes les valeurs q_j partagent un même résidu modulo s, et l'arc a exactement longueur s. Il peut donc contenir au plus une valeur distincte q_j. En particulier, il ne peut y avoir simultanément une collision interne à P et une collision interne à N : les intervalles de paires adjacentes de ces deux chaînes se rejoignent au plus au point q_0. Une collision interne supprime exactement une possibilité de réussite dans le côté correspondant, puisqu'une lettre de déplacement ±1 ne peut fusionner deux sorties séparées de plus de deux indices. Les collisions entre côtés sont traitées par la contrainte d'ordre suivante.

Comme au §4 septies, toute sélection mixte de réussites dans P et N doit avoir ses indices les plus proches du centre -i et j vérifiant i+j>=m. Sa cardinalité est au plus a+n+1-m, au plus max(a,n), et strictement inférieure à max(a,n) lorsque a!=n, puisque min(a,n)=k<=m-2. Une sélection pure peut conserver tous les représentants de son côté sauf un par collision interne : elle est compatible avec l'ordre des sorties du préfixe et les sorties finales requises, qui sont strictement croissantes sur ce côté. Il s'ensuit que le maximum de réussites dans la chaîne, au sens des seules contraintes du préfixe et d'ordre final, est max(a,n), sauf lorsque le côté strictement majoritaire subit une collision interne ; il vaut alors max(a,n)-1. En cas d'égalité des effectifs, au moins un côté est intact, ce qui atteint max(a,n). Dans le cas de majorité stricte avec collision, l'autre côté est intact et compte exactement max(a,n)-1 représentants. Ainsi cette majoration de cardinalité est exacte pour la relaxation chaîne par chaîne.

Il reste à mesurer les résidus de majorité stricte ayant une collision interne. N est majoritaire sur rho∈(0,w). Les intervalles entre sorties adjacentes de N couvrent (rho-alpha,rho-alpha+ks) hors des points de jonction, qui sont négligeables en rho pour beta fixé. Comme rho<alpha et beta>=0, la condition de collision interne est beta<C+rho. Sa mesure dans (0,w) vaut clip_w(C+w-beta). P est majoritaire sur rho∈(s-w,s). Les intervalles entre sorties adjacentes de P ont pour extrémité supérieure rho-alpha, et pour extrémité inférieure rho+alpha-(k+1)s<0. La condition de collision interne est donc beta<rho-alpha, de mesure clip_w(alpha-beta). Les autres résidus n'imposent aucune pénalité supplémentaire.

En intégrant la cardinalité maximale sur rho∈(0,s), la réussite est au plus H+w moins la somme de ces deux mesures. La densité naturelle sur dZ est égale à la mesure normalisée sur le cercle par équidistribution. Cela donne la formule. □

**Exemples.** Pour 5π, k=3 : une amélioration sous 50% exige une deuxième cible de distance physique supérieure à 5. Pour 7π, k=5 : elle exige une distance supérieure à 9, dans un cercle de demi-circonférence 7π/2. Pour 11π, k=8 : distance supérieure à 15. Ces résultats ne prouvent pas qu'une cible admissible permette effectivement une amélioration.

### Certificat indépendant (V)

Le vérificateur construit les cellules de résidus pour chaque phase beta. Les frontières fixes sont 0,s,r,s-r ; les frontières mobiles ont la forme beta+nH±alpha modulo s, avec -2<=n<=2 suffisant pour couvrir les deux décisions sur la plage de phases relevées. Pour chaque représentant rationnel, l'intégrale du coût minimal par chaînes est affine en beta entre les coïncidences des frontières mobiles avec les frontières fixes, y compris les passages par 0 modulo s. Les frontières mobiles ont toutes la même pente ; leurs coïncidences mutuelles ne changent donc pas à l'intérieur d'une cellule. L'évaluation aux extrémités et au milieu de chaque cellule vérifie exhaustivement la formule pour ce représentant.

Le calcul indépendant ne suppose pas la classification analytique des collisions. Il forme pour chaque chaîne les sorties de préfixe z_j et les sorties finales prescrites y_j. Un algorithme de plus longue sous-suite non décroissante pondérée, implémenté par arbre de Fenwick de maxima, regroupe les z_j égaux et n'autorise dans un même groupe que les y_j égaux. Les groupes de z_j strictement croissants peuvent se succéder si leurs y_j sont non décroissants. Les mises à jour sont différées jusqu'à la fin de chaque groupe. Cela calcule exactement le maximum compatible avec l'ordre et les collisions, sans supposer la réalisabilité d'un suffixe.

Banc BigInt exécuté pour m=5..64, aux deux bornes de Machin et à leur milieu : 60 modules, 180 représentants, 34 326 cellules de phase de deuxième cible, 68 832 évaluations de cible (frontières et milieux), 477 489 cellules de résidus, 32 326 437 états et requêtes de maxima. Aucune assertion échouée. Les représentants sont des contrôles rationnels exacts ; la preuve analytique établit le résultat pour le registre irrationnel et pour toutes les cibles.

Rejeu : node verification/prime_pi/verify_prime_pi_two_target_prefix.js. Résultat exact : results/prime_pi/prime_pi_two_target_prefix.json. Certificat inscrit au manifeste CI. Suite : étendre aux premières cibles arbitraires, puis classifier les préfixes de longueur trois et rechercher un suffixe global compatible. La conjecture des 50% reste ouverte. Aucune propriété exclusive des nombres premiers ni priorité bibliographique n'est revendiquée ; relecture indépendante requise. Noyau normatif inchangé.

## 4 nonies. Classification de la première cible arbitraire (D)

Conventions précédentes : m=d>=5, alpha=1/(mπ), s=2alpha, H=1/2, k=floor(H/s), r=H-ks, w=min(r,s-r). Cible finale ramenée à zéro. Pour un mot commençant par T_b, noter beta=||b alpha||∈[0,H]. Par réflexion, la phase de la première cible peut être ramenée à beta. On conserve clip_w(x)=max(0,min(w,x)).

**Théorème.** Quel que soit le suffixe,

    E_W >= L1_m(beta) = H-w+clip_w(beta)-clip_w(beta-ks).

Cette borne est exactement l'optimum de la relaxation indépendante des chaînes de résidus, avec contraintes d'ordre et de collisions de la première lettre. Elle ne prétend pas être atteinte par un suffixe FEP. Les quatre régimes sont :

| beta | L1_m(beta) |
|---|---|
| 0<=beta<=w | H-w+beta |
| w<=beta<=ks | H |
| ks<=beta<=ks+w | H+ks-beta |
| ks+w<=beta<=H | H-w |

Il y a quatre régimes pour la première cible, contre cinq pour la deuxième cible après T_0. Les expressions coïncident aux frontières.

Preuve. Sur la chaîne t_j=js+rho∈(-H,H), 0<rho<s, les effectifs a,n des côtés P,N sont ceux des §4 septies et octies. Une réussite mixte est bornée en cardinalité par a+n+1-m, au plus max(a,n), strictement inférieure lorsque a!=n. Une collision interne au côté strictement majoritaire fait donc perdre au moins un représentant par rapport à max(a,n). Dans la première translation, les seules collisions entre deux indices distincts de cette chaîne sont celles entre voisins d'écart 2 dont les phases relevées encadrent beta. En effet, deux déplacements ±1 ne peuvent fusionner des indices plus éloignés ; pour une paire adjacente, la condition est t_j∈(beta-s,beta) modulo 1. Puisque beta∈[0,H], s<H et t_j∈(-H,H), les translatés de cet arc par des entiers non nuls ne rencontrent pas la plage utile des paires. L'arc de longueur s contient au plus un représentant de la chaîne. En particulier, il ne peut y avoir simultanément collision interne aux deux côtés. Une sélection pure peut conserver tous les représentants de son côté sauf un s'il y a collision interne ; elle est compatible avec les seules contraintes d'ordre et de collision. Si les effectifs sont égaux, un côté intact atteint max(a,n). Si la majorité stricte perd un représentant, l'autre côté intact atteint max(a,n)-1. Sinon le côté majoritaire intact atteint max(a,n).

Le côté P ne peut subir de collision interne lorsque beta>=0, car ses deux phases sont négatives et ne peuvent encadrer beta. N est strictement majoritaire pour rho∈(0,w). Les n=k+1 représentants de ce côté couvrent, par leurs intervalles adjacents, (rho,rho+ks), hors jonctions négligeables. La collision interne est donc équivalente à rho<beta<rho+ks. La mesure des résidus concernés est clip_w(beta)-clip_w(beta-ks). L'intégration de la cardinalité maximale donne une réussite au plus H+w moins cette mesure, et l'équidistribution convertit la mesure en densité sur dZ. □

**Conséquence : exclusion universelle de la plupart des premières cibles.** Une amélioration sous 50% exige beta<w ou beta>ks. En distance physique circulaire (phase divisée par alpha), ces régions sont :

    distance < 2||mπ/4||, ou distance > 2 floor(mπ/4).

La densité des indices b non exclus par cette seule borne est

    rho1(m)=2(w+r)=min(4r,4alpha)
           = (4/(mπ)) min(2 frac(mπ/4),1).

Elle est au plus 4/(mπ) et tend vers zéro. Le complément est exclu pour tout suffixe de longueur arbitraire. Il s'agit d'une condition nécessaire, non d'une probabilité de réussite. La formule vaut pour les composés comme les premiers.

### Certificat (V)

Le vérificateur indépendant utilise les frontières fixes 0,s,r,s-r et les frontières mobiles beta+nH modulo s, n=-1,0,1. Les coïncidences donnent une partition finie de beta∈[0,H] ; l'erreur optimale par chaînes est affine entre les coïncidences. Un arbre de Fenwick de maxima détermine le maximum de réussites compatible avec les sorties ordonnées et les collisions de la première translation, sans utiliser la formule analytique. Le banc couvre chaque cellule et ses extrémités, pour trois représentants rationnels (bornes Machin et milieu). Il a vérifié 60 modules m=5..64, 180 représentants, 24 375 cellules de cible, 48 930 évaluations, 249 267 cellules de résidus, 16 898 718 états, zéro assertion échouée. La preuve analytique porte sur l'irrationnel exact.

Rejeu : node verification/prime_pi/verify_prime_pi_first_target.js. Résultat : results/prime_pi/prime_pi_first_target.json.

## 4 decies. Filtre exact pour les préfixes arbitraires (D)

On généralise les relaxations indépendantes des chaînes à tout mot fini P=(b_0,...,b_(L-1)), sans hypothèse sur sa première cible. Conventions m=d>=5. Pour chaque résidu rho∈(0,s), on considère tous les indices j tels que t_j=js+rho∈(-H,H). Soit z_j=2j+displacement_P(t_j) la sortie relevée du préfixe et y_j=2j+m g(t_j) la sortie prescrite, où g=+1 dans P négatif et -1 dans N positif (dans cette section le symbole P de préfixe ne doit pas être confondu avec le demi-cercle positif des sections précédentes).

Définir A_P(rho) comme le nombre maximal de représentants sélectionnables tels que pour chaque paire sélectionnée j<j' :

    z_j < z_j'  implique y_j <= y_j',
    z_j = z_j'  implique y_j = y_j'.

On a z_j<=z_j' hors des frontières par conservation de l'ordre des indices de même parité. La première condition est nécessaire pour un suffixe ordonné et la seconde pour l'irréversibilité des collisions. On définit

    L(P)=integral_(0,s) (nombre de représentants - A_P(rho)) d rho.

**Théorème de filtrage.** Pour tout suffixe fixe V, E_(PV)>=L(P). En outre L(Pb)>=L(P) pour toute lettre b. Toute branche de recherche avec L(P)>=H peut donc être élaguée définitivement si l'objectif est une amélioration stricte sous 50%.

Preuve. La première assertion découle des deux conditions nécessaires précédentes et de l'intégration sur les résidus, puis de l'équidistribution. Pour la seconde, la lettre b conserve l'ordre des z_j et toutes leurs égalités. Une paire compatible après la lettre ne peut avoir été incompatible avant elle : une égalité antérieure demeure, et une inégalité stricte antérieure devient soit stricte, soit une égalité, ce qui ne relâche jamais la condition sur y. Toute sélection compatible après la lettre est donc compatible avant. Ceci implique A_(Pb)(rho)<=A_P(rho) presque partout et la monotonie de L. □

### Partition exacte réduite à la parité

Après i lettres, le déplacement entier accumulé v vérifie |v|<=i et v≡i mod2 hors des frontières finies. Pour une phase initiale t_j=js+rho, la prochaine décision vers b_i change de signe seulement quand

    t_j+v alpha = b_i alpha+nH, n entier.

Modulo s=2alpha, ces frontières deviennent

    rho ≡ (b_i-(i mod2)) alpha+nH (mod s).

Ainsi la liste des frontières ne dépend pas des trajectoires individuelles : la parité de i suffit. Il suffit de normaliser la phase de b_i dans [-H,H), ce qui change n d'un entier pair, et de retenir |n|<=3+floor(i alpha/H), car |t_j|<H et |v|<=i. On ajoute les frontières fixes 0,s,r,s-r qui délimitent le nombre et le signe des représentants. Sur chaque cellule ouverte de résidu, toutes les décisions du préfixe pour tous les représentants sont constantes par induction. L'intégrale L(P) est donc une somme finie de largeurs de cellules multipliées par des coûts entiers. Ce calcul est exact et indépendant d'un échantillonnage uniforme.

Pour calculer A_P, grouper les sorties z égales et associer à chaque sortie y possible du groupe son effectif. Choisir au plus un y par groupe, puis une sous-suite non décroissante des y parmi les groupes croissants. Un arbre de Fenwick de maxima calcule cette sous-suite pondérée en O(N log N), N étant le nombre de représentants de la chaîne. Les mises à jour sont différées jusqu'à la fin du groupe, afin d'empêcher la sélection simultanée de deux y distincts pour le même z. Un oracle quadratique indépendant est également utilisé dans le banc.

### Banc exact d'élagage (V)

Le vérificateur certifie l'ordre des frontières et les quotients de réduction aux deux extrémités de l'encadrement Machin. Les coefficients sont affines en alpha ; les décisions évaluées au milieu sont valides sur tout l'encadrement tant que ces tests réussissent. Les coûts sont calculés aux deux extrémités afin de certifier la comparaison à H pour l'irrationnel. La preuve de partition et de filtrage est générale ; le banc ci-dessous est fini.

Pour p=5,7,11,13,17,19,23,29,31, on examine les 33 premières cibles b=0..32 (la réflexion couvre les cibles négatives si l'on réfléchit aussi le suffixe), et les 65 deuxièmes cibles c=-32..32, soit 2145 couples par module. On examine aussi 64 mots déterministes pseudo-aléatoires par module et leurs huit préfixes successifs. Le banc vérifie L(P)<=erreur du préfixe lui-même, la monotonie, la formule de première cible, et la concordance avec l'oracle quadratique sur un sous-ensemble.

| p | couples | exclus dès la 1re cible | exclus à la 2e cible | non exclus après 2 |
|---:|---:|---:|---:|---:|
| 5 | 2145 | 1625 | 365 | 155 |
| 7 | 2145 | 1820 | 279 | 46 |
| 11 | 2145 | 1950 | 180 | 15 |
| 13 | 2145 | 2080 | 61 | 4 |
| 17 | 2145 | 2015 | 121 | 9 |
| 19 | 2145 | 1885 | 240 | 20 |
| 23 | 2145 | 2080 | 65 | 0 |
| 29 | 2145 | 2080 | 65 | 0 |
| 31 | 2145 | 2080 | 65 | 0 |

Au total : 19 305 couples, 24 219 préfixes évalués, 295 300 cellules de résidus, 7 762 605 états, 24 210 contrôles de monotonie, 24 219 comparaisons à l'erreur réelle, 8 199 confrontations à l'oracle quadratique. Zéro assertion échouée, zéro classement indéterminé sur le banc. Les 249 couples non exclus ne sont pas des témoins d'amélioration effective. Les trois modules sans couple non exclu le sont uniquement dans la fenêtre de cibles testée ; cela ne démontre pas la conjecture pour ces modules. Le filtre est valable pour tout mot fini et toute cible entière, mais ce banc ne constitue pas une classification fermée de tous les couples arbitraires. La réalisation d'un suffixe FEP et la conjecture globale des 50% restent ouvertes.

Rejeu : node verification/prime_pi/verify_prime_pi_general_prefix.js. Résultat : results/prime_pi/prime_pi_general_prefix.json. Les deux certificats sont enregistrés dans ci/fep-replays.json. Le référentiel normatif est inchangé ; relecture indépendante, antériorité bibliographique et qualification CI distante restent à confirmer.

## 4 undecies. Persistance du filtre et idempotents quasi-antipodaux (D)

Conventions précédentes, m=d>=5 entier, alpha=1/(mπ), s=2alpha, H=1/2, k=floor(H/s), r=H-ks, w=min(r,s-r). Cible finale ramenée à zéro. Poser b=floor(mπ/2) et beta=b alpha=H-epsilon, avec 0<epsilon<alpha (irrationalité de π). Les mots sont appliqués dans l'ordre des lettres ; U désigne T_0 suivi de T_b.

**Théorème.** Plus généralement, pour toute cible entière b dont la phase beta appartient à (H-alpha,H), la transformation U est idempotente et non triviale sur le registre minimal entier. Elle a L(U)=H-w, et tous les préfixes finis non vides du mot infini (0,b,0,b,...) ont cette même borne. La réflexion donne le résultat pour les cibles de phase opposée.

Preuve. Relever la phase initiale t dans (-H,H). Hors des frontières, T_0 donne un déplacement +1 si t<0 et -1 si t>0. La deuxième translation donne +1 exactement lorsque la phase intermédiaire q=t+alpha (t<0) ou t-alpha (t>0) se trouve dans (beta-H,beta), et -1 sinon. Puisque beta=H-epsilon et 0<epsilon<alpha, le déplacement entier total est

    f_U(t) = +2 si -alpha-epsilon<t<0,
             -2 si 0<t<alpha-epsilon,
              0 ailleurs hors frontières.

Pour t dans la première bande, t+s appartient à (alpha-epsilon,2alpha) ; pour t dans la seconde, t-s appartient à (-2alpha,-alpha-epsilon). Ces deux intervalles sont hors des bandes mobiles, et contenus dans (-H,H) puisque 2alpha<H. Une seconde application de U ne change donc plus l'indice. Les frontières -alpha-epsilon=(b-1)alpha-H et alpha-epsilon=(b+1)alpha-H ne peuvent être atteintes par une phase du registre entier, car H n'est pas un multiple entier de alpha modulo 1. La phase t=0 est réalisée uniquement par l'indice 0 ; T_0 y est fixe et T_b envoie 0 vers 1. La phase alpha de l'indice 1 est hors des bandes mobiles, donc U(1)=1. La loi est ainsi idempotente sur tout Z, y compris les points de décision admissibles, et U(0)=1 prouve qu'elle n'est pas l'identité.

La phase de la deuxième cible vérifie beta>H-alpha>=C+w, avec C=H-r-alpha du §4 octies et w<=r. Ce théorème donne L(U)=H-w. Comme U^n=U pour n>=1, L(U^n)=L(U). La monotonie du §4 decies encadre chaque préfixe impair entre deux préfixes pairs, et L(T_0)=H-w ; d'où la persistance à toute profondeur. □

**Limite de ce résultat.** Pour m>=5, le déplacement de U^n est borné par 2 et celui de U^n suivi de T_0 par 3. La cible décimée exige ±m hors frontières. Tous ces préfixes ont donc une densité d'erreur réelle égale à 1 malgré leur borne relaxée strictement inférieure à 1/2. Ils ne constituent pas des candidats effectifs sous 50%. En revanche, tout suffixe V donne exactement la même transformation après U^n qu'après U : on peut supprimer les répétitions de cet idempotent avant toute recherche de suffixe. L'existence de branches admissibles infinies démontre que la monotonie seule ne peut garantir la terminaison d'une exploration en profondeur ; il faut détecter les égalités de transformations (sur tout le registre et non seulement sur un échantillon) ou utiliser des invariants supplémentaires. Ce résultat ne démontre pas qu'un quotient fini de toutes les branches admissibles existe.

### Prolongements du banc borné (V)

Reprise des 249 couples non exclus du §4 decies. Pour chacun, tester exhaustivement les 65 troisièmes cibles entières -32..32. Puis tester les répétitions du couple jusqu'à huit répétitions (longueur 16), arrêt au premier préfixe exclu. Les compteurs de persistance finie ne constituent pas des preuves d'idempotence de ces couples.

| p | couples non exclus | triplets évalués | triplets non exclus | couples survivant jusqu'à longueur 16 |
|---:|---:|---:|---:|---:|
| 5 | 155 | 10075 | 2763 | 134 |
| 7 | 46 | 2990 | 636 | 41 |
| 11 | 15 | 975 | 135 | 12 |
| 13 | 4 | 260 | 20 | 4 |
| 17 | 9 | 585 | 63 | 9 |
| 19 | 20 | 1300 | 170 | 14 |
| 23 | 0 | 0 | 0 | 0 |
| 29 | 0 | 0 | 0 | 0 |
| 31 | 0 | 0 | 0 | 0 |

Total : 16 185 triplets, 3 787 non exclus, 214 couples dont les répétitions restent non exclues jusqu'à longueur 16. Les trois modules sans survivants n'ont aucun couple dans la fenêtre étudiée ; l'idempotent explicite a une deuxième cible b=36,45,48 respectivement, hors de la fenêtre. La densité d'erreur réelle des mots de longueur trois est 1 pour m>=5 par la borne de déplacement.

En complément, certifier U^2=U sur le registre entier pour les 60 modules m=5..64, avec b=floor(mπ/2). On vérifie les quotients et l'ordre des frontières j alpha+h/2 aux deux extrémités de l'encadrement Machin, pour j=-4..b+4 et h=0,1. Ces frontières couvrent toutes les décisions d'un mot de quatre lettres et les deux lettres de U ; le déplacement relevé est constant sur les cellules ouvertes. On évalue les milieux et les points réalisés h=0 (les points h=1 sont inaccessibles sur Z). Le calcul vérifie l'identité globale, la formule explicite des déplacements et l'exception exacte en 0. Le filtre certifie également L(U)=L(vide) aux deux extrémités. Aucun quotient rationnel fini n'est assimilé au registre irrationnel.

Banc exécuté : 19 825 préfixes évalués au total (reconstruction de la cohorte, prolongements, répétitions et témoins explicites), 294 703 cellules de résidus, 3 530 557 états de chaînes, 1 533 tests de répétitions, 7 516 cellules globales et 3 758 points-frontières réalisés pour les idempotents. 60 modules certifiés et zéro assertion échouée.

Rejeu : node verification/prime_pi/verify_prime_pi_prefix_persistence.js. Résultat : results/prime_pi/prime_pi_prefix_persistence.json. Le certificat est enregistré au manifeste. Suite : construire une normalisation exacte des transformations par leurs partitions de déplacement, réduire les préfixes équivalents, puis étudier les suffixes des représentants distincts. La conjecture des 50% et les invariants propres à la primalité restent ouverts. Référentiel normatif inchangé ; relecture indépendante et antériorité bibliographique non établies.

## 4 duodecies. Forme canonique exacte et infinitude des transformations non exclues (D)

Fixer alpha=1/(mπ), m>=5, et le registre minimal Z. La phase d'un indice x est t=frac(x alpha). Un mot W de L lettres définit W(x)=x+f_W(t), où f_W est un déplacement entier borné par L. Les seules frontières possibles de ses cellules de déplacement sont c(j,h)=frac(j alpha+h/2), j entier, h∈{0,1}. En effet, la décision de la i-ième lettre b_i dépend du signe de frac((b_i-v)alpha-t), où v est le déplacement accumulé, |v|<=i. On peut donc construire une partition finie en prenant les deux frontières j=b_i-v pour chaque -i<=v<=i, et en ajoutant l'origine.

**Théorème de forme canonique.** Pour alpha irrationnel, les étiquettes (j,h) des frontières sont injectives. Une frontière est réalisée sur le registre entier si et seulement si h=0, auquel cas elle correspond à x=j. Sur chaque cellule ouverte, le déplacement est constant. Conserver l'origine et, parmi les autres frontières, uniquement celles dont les deux déplacements latéraux diffèrent ou dont la valeur au point réalisé diffère du déplacement latéral commun. Pour chaque frontière conservée, enregistrer (j,h, déplacement de la cellule à droite, déplacement au point si h=0, sinon null). Les enregistrements sont rangés dans l'ordre des phases, à partir de zéro. Cette liste est une forme canonique complète : deux mots ont même liste si et seulement s'ils induisent exactement la même transformation de Z.

Preuve. Une égalité entre deux frontières implique (j-j')alpha+(h-h')/2 entier ; par irrationalité elle impose j=j', h=h'. Une frontière h=1 ne peut être congrue à x alpha pour x entier. La densité du registre impose l'égalité des valeurs sur chaque cellule ouverte commune à deux mots égaux sur Z. Les valeurs aux points h=0 doivent également coïncider. Les frontières conservées sont intrinsèques à ces valeurs latérales et ponctuelles ; une frontière non réalisée sans saut est inutile, comme une frontière réalisée dont les trois valeurs coïncident. L'ancrage en zéro rend la liste unique. Réciproquement, la liste reconstruit toutes les valeurs sur le registre, et donc l'égalité des listes entraîne celle des transformations. □

Il ne suffit pas de normaliser presque partout : par exemple, les valeurs isolées des générateurs à leurs cibles doivent être conservées. La liste est un invariant exact, non une empreinte probabiliste. Elle est définie pour un alpha fixé ; on ne compare pas des clés de modules différents.

**Composition incrémentale.** Soit F une transformation normalisée et b la prochaine cible. Dans une cellule ouverte de déplacement v de F, ajouter seulement les deux frontières c(b-v,0), c(b-v,1) qui appartiennent à cette cellule. Conserver provisoirement les frontières de F. Sur la partition raffinée, le nouveau déplacement vaut

    f_(T_b∘F)(t)=f_F(t)+u(b alpha-t-f_F(t)alpha),

où u vaut +1 sur (0,1/2), -1 sur (1/2,1) et 0 aux frontières, avec argument réduit modulo 1. Évaluer les cellules ouvertes et les points réalisés, puis normaliser à nouveau. Les anciennes frontières suffisent à traiter les valeurs isolées ; leur déplacement exact est utilisé indépendamment des valeurs latérales. La règle est exacte par construction. Si F a q cellules ancrées, le raffinement comporte au plus 3q frontières avant réduction. Un calcul direct sur les frontières b_i-v et une construction incrémentale indépendante donnent donc la même forme canonique. L'égalité est une congruence à droite pour la concaténation des mots (même suffixe), et aussi à gauche. Le filtre L et l'erreur par rapport à la cible dépendent de la transformation, non de la syntaxe du mot. On peut supprimer une branche dont la transformation a déjà été visitée, dans une recherche à alphabet fixé sans contrainte dépendant de l'historique ; sous contrainte de longueur, conserver la profondeur minimale.

**Théorème d'infinitude dès la profondeur deux.** L'ensemble des transformations FEP satisfaisant L(W)<1/2 est infini, même en ne considérant que les mots de longueur deux, pour tout m entier>=5. Il contient une infinité d'idempotents non triviaux, deux à deux différents même presque partout. En effet, les phases b alpha, b entier, sont injectives et denses. L'intervalle (H-alpha,H) contient donc une infinité de telles phases. Pour chacune, U_b=T_b∘T_0 est idempotent et L(U_b)=H-w par le §4 undecies. Si epsilon_b=H-frac(b alpha), le déplacement +2 occupe la bande (-alpha-epsilon_b,0), et -2 la bande (0,alpha-epsilon_b). Deux cibles distinctes de cet intervalle ont des epsilon distincts ; les bandes de déplacement diffèrent sur un intervalle ouvert. Les transformations sont donc distinctes sur Z. Aucune n'est réalisable en longueur zéro (non-identité) ni en longueur un (une lettre déplace au plus d'une unité, tandis que U_b a des déplacements de magnitude deux). □

En conséquence, la normalisation ne fournit pas un quotient fini par égalité exacte lorsque toutes les cibles entières sont autorisées. Le résultat ne préjuge pas de l'existence d'un quotient plus grossier préservant les décisions d'amélioration, ni de la finitude d'une exploration à alphabet fixé. En outre, les transformations non exclues ne forment pas nécessairement un sous-monoïde : la propriété L<1/2 n'est pas affirmée stable par composition. L'infinitude concerne le sous-ensemble admissible du monoïde. Cette distinction évite de confondre une famille de témoins du filtre avec des témoins d'amélioration réelle.

### Banc exact de normalisation (V)

Un vérificateur JavaScript BigInt implémente la liste canonique, la composition incrémentale et le calcul direct. Il certifie les quotients et l'ordre des frontières aux deux extrémités de l'encadrement Machin de 1/π ; le milieu exact n'est utilisé que pour les décisions stables. Il recalcule L à partir des frontières de la transformation, au moyen de l'oracle quadratique de chaînes de résidus, indépendamment de la partition dépendant de la syntaxe du §4 decies.

Reconstruction de la cohorte bornée : 249 couples non exclus (tous distincts par module) ; 16 185 prolongements évalués, 3 787 triplets non exclus. Tous ces triplets ont été confrontés à la normalisation directe. Les 3 787 triplets donnent 3 142 transformations distinctes, soit 645 répétitions supprimables à cette profondeur (environ 17,03%). Les comptes sont séparés par module ; on n'identifie jamais des transformations de modules différents.

| p | Triplets non exclus | Transformations distinctes |
|---:|---:|---:|
| 5 | 2763 | 2275 |
| 7 | 636 | 511 |
| 11 | 135 | 126 |
| 13 | 20 | 15 |
| 17 | 63 | 56 |
| 19 | 170 | 159 |

Pour chacune des 645 répétitions, trois prolongements (-3,0,3) sont comparés : 1 935 vérifications d'égalité après suffixe. En complément, parmi les cibles b=1..4096 pour chacun des neuf modules premiers 5,7,11,13,17,19,23,29,31, sélectionner celles dont la phase appartient à (H-alpha,H), certifier U_b^2=U_b, L(U_b)<H, et l'unicité des clés. On obtient 956 idempotents distincts (comptés séparément par module) : 261,186,119,100,77,69,57,45,42 respectivement. Ce contrôle fini complète la preuve d'infinitude ; il ne la remplace pas.

Banc total : 30 618 normalisations, 207 888 cellules ouvertes, 105 806 évaluations de points-frontières réalisés, 3 787 comparaisons direct/incrémental et 1 935 comparaisons après suffixe. Zéro assertion échouée.

Rejeu : node verification/prime_pi/verify_prime_pi_canonical_transformations.js. Résultat : results/prime_pi/prime_pi_canonical_transformations.json. Certificat enregistré au manifeste. La méthode de représentation et de composition s'étend à tout alpha irrationnel à pas unité ; le vérificateur concret utilise les bornes Machin pour les modules mπ. Pour d'autres paramètres, il faut un oracle exact ou des bornes certifiées adaptées. Les résultats d'infinitude et d'élagage ne résolvent pas la conjecture des 50%. Suite : recherche avec normalisation et alphabet borné, puis quotient préservant le coût et les suffixes ou nouvelles contraintes intrinsèques. Référentiel normatif inchangé ; relecture indépendante et antériorité bibliographique non établies.

## 4 terdecies. Congruence presque partout et recherche à horizon fini (D)

Conventions précédentes : m=d>=5, alpha=1/(mπ), s=2alpha, H=1/2, cible finale zéro. Les formes canoniques exactes du §4 duodecies conservent les valeurs isolées des points réalisés. Pour l'objectif de densité d'erreur, une congruence plus grossière est suffisante.

**Théorème 1 : congruence asymptotique.** Pour deux mots F et G, les conditions suivantes sont équivalentes :

1. leurs déplacements coïncident presque partout sur le cercle des phases ;
2. leurs actions sur Z diffèrent sur au plus un ensemble fini d'indices ;
3. leurs listes de frontières significatives et déplacements latéraux, avec ancrage en zéro mais sans valeurs ponctuelles, sont identiques.

En effet, les déplacements sont constants par morceaux sur des partitions finies. Une différence sur une cellule ouverte a une mesure positive et, par densité du registre, une infinité d'indices. En l'absence de telles différences, seules les frontières réalisées peuvent différer ; chaque frontière réalisée correspond à un unique indice. La suppression des frontières sans saut latéral, sauf l'ancrage en zéro, donne une liste unique. L'équivalence ainsi définie est stable par composition des deux côtés. Un suffixe commun ne peut introduire de différence à un indice où F et G coïncidaient. Pour un préfixe commun P, le désaccord éventuel est contenu dans la préimage de l'ensemble fini de désaccords ; celle-ci est finie puisque |P(x)-x| est borné. Ceci démontre la congruence. □

La densité d'erreur E et le filtre L du §4 decies sont invariants par cette congruence : les différences sur un nombre fini de phases ne changent aucune intégrale. Une recherche de mots de longueur au plus M à alphabet fixé peut donc utiliser la clé générique, conserver pour chaque clé le représentant de longueur minimale rencontré par parcours en largeur, et supprimer les représentants suivants. Tout suffixe admissible du représentant plus long peut être appliqué au plus court sans augmenter la longueur totale, avec une densité d'erreur identique. Ce procédé ne préserve pas nécessairement les valeurs ponctuelles exactes ; la forme canonique complète reste nécessaire pour un objectif d'égalité sur Z. Le quotient générique demeure infini pour un alphabet entier non borné : les idempotents quasi-antipodaux du §4 duodecies diffèrent déjà sur des intervalles ouverts.

**Théorème 2 : filtre à horizon fini.** Pour un préfixe P et un nombre maximal r>=0 de lettres restantes, reprendre les chaînes de résidus et leurs sorties relevées z_j et y_j du §4 decies. Dans chaque chaîne, interdire d'emblée les représentants qui ne satisfont pas

    |y_j-z_j|<=r.

Parmi les représentants restants, calculer le maximum A_(P,r)(rho) de représentants compatibles avec l'ordre et les collisions de P, selon les mêmes conditions par paires. Définir

    L_r(P)=integral_(0,s) (nombre de représentants - A_(P,r)(rho)) d rho.

Pour tout suffixe V de longueur au plus r, on a

    E(PV)>=L_r(P)>=L(P).

En effet, chaque lettre déplace d'au plus une unité, donc un succès final impose la condition de faisabilité individuelle. Les autres contraintes sont les conditions nécessaires d'ordre et de collision déjà démontrées. L'intégration et l'équidistribution donnent les deux inégalités. Pour r>=1, on a de plus

    L_(r-1)(P T_b)>=L_r(P).

Une sélection compatible après la lettre T_b est compatible avant elle (monotonie des collisions et de l'ordre) et chacun de ses représentants satisfait |y_j-z'_j|<=r-1, donc |y_j-z_j|<=r par |z'_j-z_j|<=1. L'ensemble des sélections admissibles ne peut donc que rétrécir. Enfin, L_0(P)=E(P), car les seuls représentants faisables vérifient y_j=z_j, et ils sont tous compatibles simultanément. □

Pour une recherche visant E<1/2 et une longueur totale au plus M, tout préfixe de longueur L tel que L_(M-L)(P)>=1/2 est définitivement exclu dans cet horizon. Cette exclusion est plus forte que L(P)>=1/2 ; elle n'est pas revendiquée au-delà de M. Le filtre ignore volontairement la contrainte de parité du suffixe, qui pourrait encore le renforcer.

### Recherche exhaustive bornée (V)

Deux parcours en largeur ont été comparés sur chacun des alphabets de sept cibles ci-dessous : un parcours utilisant seulement L et la congruence asymptotique, puis un parcours utilisant en plus L_(M-L). Le calcul de L_r emploie la programmation dynamique quadratique des chaînes, en retirant les représentants non faisables. Les cellules sont calculées à partir de la partition canonique exacte, avec ordre et quotients de réduction certifiés aux deux extrémités de l'encadrement Machin. La comparaison à H est effectuée aux deux extrémités. Le parcours en largeur ne retient que la première occurrence de chaque clé générique admissible ; celle-ci dispose d'au moins autant de lettres restantes que toute occurrence ultérieure. Le fait de conserver la représentation ponctuelle complète d'un représentant permet de vérifier explicitement les équivalences génériques entre transformations qui diffèrent aux frontières. La congruence garantit que cela ne change pas l'objectif asymptotique.

| Module | Alphabet de cibles | Longueur maximale M | Prolongements avec L | Prolongements avec L_r | États visités avec L | États visités avec L_r |
|---|---|---:|---:|---:|---:|---:|
| 5π | -8,-7,-1,0,1,7,8 | 7 | 12950 | 84 | 3858 | 12 |
| 7π | -11,-10,-1,0,1,10,11 | 9 | 12145 | 56 | 2274 | 8 |

Aucun des deux parcours ne trouve de mot d'erreur strictement inférieure à H. La recherche à horizon fini épuise sa frontière dès la profondeur quatre pour 5π et trois pour 7π : il n'existe aucun mot améliorant les 50% dans les alphabets et longueurs spécifiés. Le résultat est une exclusion exhaustive de ces domaines bornés, pas une preuve globale. Le champ bestError du certificat décrit seulement la meilleure erreur parmi les mots effectivement évalués (avec le mot vide comme référence) ; il ne prétend pas donner l'optimum sur toutes les branches élaguées pour l'objectif strict E<H.

Les deux parcours ordinaires ont évalué 25 095 prolongements ; les deux parcours à horizon fini en évaluent 140, soit une réduction de 99,44% du nombre de prolongements évalués. Ce chiffre mesure les évaluations, non le temps CPU. Le banc compte 26 133 normalisations, 242 761 cellules ouvertes, 115 028 points-frontières, 90 contrôles de la borne à horizon fini, 3 056 occurrences d'une clé générique commune mais d'une forme exacte différente, et 448 contrôles de congruence après suffixe (64 paires, sept cibles). Zéro assertion échouée.

Rejeu : node verification/prime_pi/verify_prime_pi_bounded_search.js. Résultat : results/prime_pi/prime_pi_bounded_search.json. Certificat enregistré au manifeste. La congruence asymptotique est valable pour tout module de phase irrationnel à pas unité ; les partitions de résidus et le filtre concret de cette section concernent les décimations totales mπ étudiées ici. Suite : ajouter la faisabilité par parité, élargir les alphabets, et rechercher un argument qui couvre les cibles arbitraires sans horizon fixé. La conjecture des 50% reste ouverte hors des domaines bornés certifiés. Référentiel normatif inchangé ; relecture indépendante et antériorité bibliographique non établies.

## 4 quaterdecies. Réduction finie des cibles arbitraires et optimum global à longueur bornée (D)

Conventions précédentes : m=d>=5 entier, alpha=1/(mπ), H=1/2, s=2alpha. La densité d'erreur est la mesure de désaccord des déplacements, les frontières ponctuelles étant de mesure nulle.

**Théorème de réduction symbolique.** Fixer la longueur L>=1. Autoriser provisoirement chaque lettre i=0,...,L-1 à viser une phase beta_i quelconque du cercle, indépendamment de l'état. Poser B=L(L-1)/2. Le minimum de la densité d'erreur sur ces phases continues est atteint parmi les phases symboliques

    beta_i = frac((i+2n_i)alpha+h_i H),
    -B<=n_i<=B entier, h_i∈{0,1}.

Ce minimum est exactement l'infimum sur les mots de longueur L à cibles entières arbitraires. Il n'est pas affirmé que chaque phase symbolique soit réalisée par un entier, ni que l'infimum sur les cibles entières soit atteint.

Preuve. Hors des frontières, après i lettres le déplacement v satisfait |v|<=i, v≡i mod2. Introduire theta_i=beta_i-i alpha modulo 1 et choisir ses coordonnées dans [0,1]. Les frontières possibles de la décision i sont

    frac(theta_i+2q alpha+hH), q=0,...,i, h∈{0,1},

car i-v=2q. Ajouter les deux frontières fixes 0,H de la cible finale. Sur le cube des theta_i, construire l'arrangement fini des hyperplans de coïncidence modulo 1 entre ces frontières, entre une frontière mobile et une frontière fixe, et les faces du cube. Sur chaque cellule ouverte de dimension maximale de cet arrangement, l'ordre cyclique des frontières, leurs réductions modulo 1 et les déplacements entiers sur les intervalles ouverts sont constants au sens combinatoire. Les déplacements le sont par induction sur les lettres : chaque frontière possible de la prochaine décision figure dans la partition. La longueur de chaque intervalle est affine dans les theta_i ; l'erreur est donc affine dans cette cellule.

La fonction d'erreur est continue sur le cube, avec identification des phases 0 et 1. Pour toute suite de paramètres convergeant vers un paramètre fixé, à l'exception des frontières finies du mot limite, toutes les décisions du mot sont stables à partir d'un certain rang, par induction. Le déplacement converge ponctuellement hors de cet ensemble ; la convergence dominée des indicatrices de désaccord donne la continuité de leur intégrale. Ainsi l'affinité s'étend à la fermeture de chaque cellule de dimension maximale. Un minimum sur le cube compact existe et l'un des sommets de l'arrangement l'atteint.

À un sommet, les contraintes actives entre variables sont des égalités

    theta_i-theta_j = 2(q_j-q_i)alpha + hH, h entier,

avec 0<=q_i<=i, 0<=q_j<=j. Les contraintes actives d'ancrage (frontières fixes et faces du cube) sont de la forme theta_i=-2q_i alpha+hH, avec 0<=q_i<=i (q_i=0 pour les faces du cube). Construire le graphe des contraintes, en ajoutant un sommet racine pour la constante zéro. Chaque composante doit être reliée à la racine : sinon une translation infinitésimale commune des variables de cette composante préserve toutes les contraintes actives, et les contraintes inactives restent strictes pour un déplacement suffisamment petit, ce qui contredit l'extrémalité du sommet. Pour chaque variable i, choisir un chemin simple de la racine à i. En additionnant les contraintes du chemin, la contribution d'un sommet interne j au coefficient de 2alpha est la différence de deux entiers de [0,j], donc de magnitude au plus j. Le sommet final contribue au plus i, et la racine zéro. La somme a donc une magnitude au plus 0+1+...+(L-1)=B. Il en résulte theta_i=2n_i alpha+h_i H modulo 1, |n_i|<=B. En revenant à beta_i, on obtient la famille annoncée.

Enfin, alpha irrationnel entraîne la densité des phases b alpha, b entier. Leur produit cartésien est dense dans le tore des L cibles. La continuité de l'erreur donne l'égalité entre le minimum continu et l'infimum sur les cibles entières. En particulier, une amélioration stricte sous 1/2 dans le problème symbolique impliquerait l'existence d'un mot entier améliorant 1/2 ; inversement une exclusion sur toute la famille symbolique exclut toutes les cibles entières. □

**Corollaire algorithmique.** À chaque profondeur i, il suffit d'explorer 2(2B+1) phases symboliques, avec le même B associé à la longueur totale L. L'alphabet dépend de i ; la déduplication par clé générique est donc effectuée séparément à chaque profondeur, et non globalement entre profondeurs. Le filtre L_(L-i) du §4 terdecies s'applique également aux cibles de phase continue : hors frontières toutes les lettres déplacent de ±1, conservent l'ordre sur une classe de parité et préservent les collisions. Ses preuves de monotonie et d'exclusion à horizon fini ne demandent pas que les phases soient réalisées par des indices entiers. La congruence générique du §4 terdecies s'applique aussi, puisque les frontières sont finies et les déplacements bornés. On peut ainsi élaguer un préfixe lorsque sa borne atteint H, sans exclure une amélioration stricte. La réduction rend le problème à longueur donnée décidable par une exploration finie et un oracle exact de comparaison des phases. Elle ne rend pas fini le problème sans borne de longueur.

### Résultat global pour 5π et 7π (D+V)

Appliquer le théorème à L=m+2 pour m=5,7. Le certificat ci-dessous exclut tous les mots symboliques d'erreur strictement inférieure à 1/2 à cette longueur. Pour les mots de longueur inférieure à m, la magnitude du déplacement empêche toute réussite générique. À longueur m, le §4 quater donne l'optimum 1/2, atteint par les cibles entières successives 0,1,...,m-1. À longueur m+1, la parité est incorrecte et l'erreur vaut 1. On obtient donc

    min_(|W|<=7) E_(5π)(W) = 1/2,
    min_(|W|<=9) E_(7π)(W) = 1/2.

Ces minima portent sur toutes les cibles entières, sans borne sur leurs indices. Toute amélioration stricte éventuelle exige au moins 9 lettres pour 5π et 11 pour 7π, par parité. Il n'est pas affirmé qu'une telle amélioration existe à ces longueurs.

### Certificat exact de recherche symbolique (V)

Le nouveau vérificateur BigInt étend la composition canonique générique aux cibles (j,h), correspondant à frac(j alpha+hH). Pour L fixé et B=L(L-1)/2, les seules frontières possibles des déplacements génériques ont un indice pair j compris entre -2B et 2B+2(L-1), avec h=0,1. Le vérificateur certifie au préalable les quotients de réduction et l'ordre strict de **toutes** ces frontières aux deux extrémités de l'encadrement Machin. Cela garantit également la stabilité des décisions d'inclusion ou non dans les raffinements incrémentaux. Les partitions de résidus, calculées sur les frontières canoniques, sont certifiées par leurs quotients et leur ordre aux mêmes deux extrémités. Les coûts d'élagage sont des sommes affines ; chaque comparaison à 1/2 est certifiée aux deux bornes. Aucun échantillonnage uniforme ni quotient rationnel du registre n'est utilisé.

Le parcours par profondeur évalue tous les prolongements symboliques des clés génériques non exclues à la profondeur précédente. Il calcule la borne à horizon fini et vérifie sa monotonie pour chaque prolongement. Il ne supprime que les branches dont la borne atteint 1/2 et les clés égales à profondeur égale. La frontière devient vide à la profondeur quatre pour les deux modules. Le certificat vérifie également, avec les cibles entières 0,...,m-1, l'erreur exacte 1/2 et son égalité à la borne d'horizon zéro.

| m | L | B | Phases par lettre | Prolongements évalués | Clés non exclues aux profondeurs 1,2,3,4 |
|---:|---:|---:|---:|---:|---|
| 5 | 7 | 21 | 86 | 19 952 | 20,30,181,0 |
| 7 | 9 | 36 | 146 | 110 376 | 22,214,519,0 |

Total : 130 328 prolongements, 130 342 normalisations (y compris les racines et les constructions témoins), 863 403 cellules ouvertes, 260 frontières dans les univers globaux certifiés, 130 328 contrôles de monotonie et deux contrôles terminaux sur les constructions entières. Zéro assertion échouée.

Rejeu : node verification/prime_pi/verify_prime_pi_global_horizon.js. Résultat : results/prime_pi/prime_pi_global_horizon.json. Certificat enregistré au manifeste. La réduction symbolique est générale pour les modules irrationnels à pas unité et une cible décimée à frontières fixes 0,H ; le banc concret couvre seulement m=5,7 et les longueurs indiquées. La conjecture sans horizon de longueur demeure ouverte, ainsi que l'extension du résultat exhaustif aux autres premiers. Référentiel normatif inchangé ; relecture indépendante et antériorité bibliographique non établies.

## 4 quindecies. Théorème universel de l'horizon m+2 par obstruction à quatre extrémités (D+V)

Le résultat exhaustif du §4 quaterdecies pour 5π et 7π se généralise sans explorer les mots symboliques de chaque module. On démontre d'abord un énoncé plus large.

**Théorème.** Soit alpha irrationnel, 0<alpha<1/12, et soit k=floor(1/(4alpha)). Pour tout entier d>=k+2, considérer la cible de déplacement +d sur P=(-1/2,0), -d sur N=(0,1/2), avec les phases relevées modulo 1. Alors l'optimum sur toutes les compositions de translations FEP à pas unité de longueur au plus d+2, à cibles entières arbitraires, est exactement 1/2. Le même résultat vaut en autorisant des phases de cibles continues. En particulier, pour tout entier m>=5, alpha=1/(mπ) et d=m satisfont les hypothèses, puisque floor(mπ/4)<=m-2. Ainsi

    min_(|W|<=m+2) E_(mπ)(W) = 1/2.

Toute amélioration stricte éventuelle doit utiliser au moins m+4 lettres, par parité. Il n'est pas affirmé qu'une telle amélioration existe.

### 1. Réduction à deux chaînes majoritaires réfléchies

Poser H=1/2, s=2alpha, r=H-ks, w=min(r,s-r). Irrationalité : 0<r<s et 0<w<alpha. Sur un résidu rho∈(0,s), les effectifs a,n des représentants dans P,N valent

    a=k+[rho>s-r], n=k+[rho<r].

Comme dans les §4 quinquies à 4 nonies, les trajectoires initialement séparées d'un nombre pair d'indices conservent leur ordre générique, et une collision reste irréversible. Toute sélection de réussites mixtes, dont les représentants les plus proches du centre sont -i et j, doit vérifier i+j>=d. Son effectif est au plus a+n+1-d, donc au plus max(a,n), puisque min(a,n)<=k+1<=d-1. Si a!=n, min(a,n)=k<=d-2 et cette borne est strictement inférieure à max(a,n). Par conséquent, une réussite maximale sur une chaîne à majorité stricte impose la réussite de tous les représentants de son côté majoritaire.

La mesure intégrée des majorités vaut

    integral_(0,s) max(a,n) d rho = H+w.

Pour rho∈(0,w), la chaîne de résidu rho a pour majorité N les k+1 phases rho+js, j=0,...,k. La chaîne réfléchie, de résidu s-rho, a pour majorité P les k+1 phases -rho-js, j=0,...,k. Si ces deux chaînes atteignaient simultanément leur maximum, tous les points des deux majorités réussiraient. On démontre ci-après que ceci est impossible pour un mot de longueur d ou d+2.

### 2. Automate nécessaire à quatre extrémités

Utiliser des coordonnées physiques de phase en divisant par alpha. Écrire

    u=rho/alpha, v=r/alpha-u, Q=H/alpha=2k+u+v.

Le cercle physique a longueur 2Q. Pour un module fixé, u+v=r/alpha est constant ; les conditions sur rho placent (u,v) dans le domaine ouvert

    u>0, v>0, 2u+v<2.

Les deux chaînes majoritaires ont pour extrémités respectives

    -u, -Q+v ; u, Q-v.

Le déplacement final recherché est +d pour les deux premières, -d pour les deux dernières. Un mot de longueur d+2 ne peut réussir génériquement qu'avec exactement une erreur directionnelle (une lettre allant dans le sens opposé) ; à longueur d, il ne peut en tolérer aucune. Dans les deux cas, chaque trajectoire réussie a donc au plus une erreur à chaque préfixe.

Si tous les points d'une chaîne majoritaire réussissent, ils ne peuvent fusionner, leurs sorties prescrites étant distinctes. Pour chaque paire de voisins d'une même chaîne, le compteur d'erreurs du point le plus éloigné du centre doit être supérieur ou égal à celui du point le plus proche. En effet, après i lettres, les déplacements sont i-2e sur la chaîne gauche et -i+2e sur la chaîne droite. La différence ordonnée entre deux voisins est 2+2(e_lointain-e_proche), qui serait nulle si e_lointain=0 et e_proche=1. Par transitivité, la contrainte vaut pour les extrémités.

Noter l'état (c_L,f_L,c_R,f_R)∈{0,1}^4, compteurs des erreurs des extrémités proche et lointaine à gauche et à droite. Les états admissibles vérifient c_L<=f_L et c_R<=f_R. L'état initial est 0000. Après i lettres, les positions relevées des quatre extrémités sont

    q1 = -u+i-2c_L,
    q2 = -Q+v+i-2f_L,
    q3 = u-i+2c_R,
    q4 = Q-v-i+2f_R.

Pour une phase physique de cible b modulo 2Q, la direction est +1 exactement lorsque (b-q_j) mod 2Q∈(0,Q), et -1 dans (Q,2Q). Le compteur augmente de 1 si cette direction diffère de la direction prescrite (+,+,-,-). On conserve uniquement les états admissibles. Les transitions se calculent en partitionnant le cercle des cibles aux huit frontières q_j et q_j+Q modulo 2Q. Sur chaque arc ouvert de cette partition, les quatre décisions sont constantes. Une cible à une frontière peut être écartée pour le problème de densité : pour chaque mot fixé, seules un nombre fini de valeurs de rho rendent l'une des décisions dégénérée.

### 3. Classification exacte des régions de paramètres

Pour i=0,1,2,3 et tout état admissible, écrire les positions sous la forme

    (a1, a2-Q, a3, a4+Q),
    (a1,a2,a3,a4)=(-u+i-2c_L, v+i-2f_L, u-i+2c_R, -v-i+2f_R).

Les quatre a_j appartiennent à (-5,5) dans le domaine ouvert, et Q>6. Leurs frontières de demi-tour modulo 2Q ne peuvent changer d'ordre que si a_j=0 ou a_j-a_l∈{-Q,0,Q}. Il suffit donc d'étudier les signes de ces formes affines. Pour k=3,4,5, le certificat BigInt énumère toutes les formes pour les états admissibles et les quatre valeurs de i. Les seuls hyperplans non identiquement nuls qui coupent l'intérieur du triangle u>0, v>0, 2u+v<2 sont u=v et v=1. Pour k>=5, Q>10 ; les comparaisons a_j-a_l±Q ont un signe fixe (|a_j-a_l|<10), et l'ordre des frontières ne dépend plus de k. La vérification à k=5 couvre donc tous les k>=5. Les droites u=v et v=1 ne concernent chacune qu'au plus une valeur de rho pour un module fixé ; on peut les négliger dans l'intégrale.

Les trois régions ouvertes sont u>v, u<v<1 et v>1 (dans la troisième, nécessairement u<v). Sur chacune, le graphe des transitions est constant. La table exacte des états atteignables est la suivante ; les chaînes de quatre bits désignent les compteurs dans l'ordre (c_L,f_L,c_R,f_R).

| Région | i=0 | i=1 | i=2 | i=3 | i=4 |
|---|---|---|---|---|---|
| u>v | 0000 | 0000,0100,0001,1111 | 1100,0101,1101,0011,0111 | 1111 | aucun |
| u<v<1 | 0000 | 0000,1101,0111,1111 | 0101,1101,0111 | 1111 | aucun |
| v>1 | 0000 | 0000,1101,0111,1111 | 0101,1101,0111,1111 | 1111 | aucun |

Cette table est obtenue par énumération exacte des arcs de cible, en mettant à jour simultanément les quatre compteurs. Elle est vérifiée indépendamment en intersectant les quatre demi-cercles ouverts des directions requises pour chaque état successeur possible. Les représentants rationnels (u,v)=(1/2,1/4),(1/4,1/2),(1/8,5/4) se trouvent dans les trois régions et suffisent, car l'arrangement des frontières est constant sur chacune. À la quatrième lettre, il ne reste aucun état admissible.

### 4. Intégration de l'obstruction

Pour presque tout rho∈(0,w), les deux chaînes majoritaires réfléchies ne peuvent donc pas être toutes deux entièrement réussies : une telle réussite exigerait un état admissible après les quatre premières lettres. Au moins une des deux chaînes perd au moins un représentant par rapport à son maximum k+1. En intégrant cette perte sur (0,w) et son reflet (s-w,s), la réussite totale est au plus (H+w)-w=H. L'erreur est donc au moins 1/2 pour les longueurs d et d+2. À longueur inférieure à d, le déplacement de magnitude d est impossible ; à longueur d+1, la parité est incorrecte hors des frontières. Ceci exclut toute erreur strictement inférieure à 1/2 jusqu'à longueur d+2.

L'égalité est atteinte par le mot entier de longueur d à cibles successives 0,1,...,d-1. Dans P, toutes les lettres donnent +1, puisque la cible et la trajectoire avancent d'une unité à chaque étape. Dans N, la réussite exigerait d déplacements -1 et donc que frac(-t+2i alpha) appartienne à (H,1) pour tous les i=0,...,d-1. Comme s=2alpha<H et (d-1)s>= (k+1)s>H, il est impossible de rester dans ce demi-cercle pendant toutes ces étapes : un premier franchissement de 1 aboutit dans (0,s) hors de ce demi-cercle. Ainsi la réussite est exactement H, et l'erreur exactement 1/2. L'équidistribution transfère les mesures à la densité naturelle sur tout sous-registre dZ pour les cibles entières ; les phases continues sont traitées directement en mesure. □

Pour les modules mπ, m>=5, ce théorème s'applique puisque alpha=1/(mπ)<1/12 et d=m>=floor(mπ/4)+2. Il complète les résultats globaux des petites décimations du §4 ter et généralise les exclusions du §4 quaterdecies. Il ne démontre ni la conjecture sans horizon de longueur ni un phénomène propre aux nombres premiers.

### Certificat symbolique indépendant (V)

Le vérificateur de l'obstruction à quatre extrémités utilise uniquement des formes affines entières et des calculs BigInt exacts ; aucune approximation de π ni aucun échantillonnage du registre n'intervient. Pour déterminer les hyperplans qui coupent l'intérieur du triangle, une forme linéaire non constante doit prendre des signes strictement opposés aux trois sommets (0,0),(1,0),(0,2). Les formes sont normalisées par leur PGCD. Le certificat vérifie en outre les bornes des a_j et la stabilité des comparaisons pour k>=5. Il compare le calcul par partition des cibles à un oracle indépendant d'intersection des demi-cercles.

Résultat exécuté : 1 848 contrôles de formes affines, 9 cellules (trois régions pour k=3,4,5), 810 arcs de cible examinés, 174 transitions admissibles comptées avec multiplicité, 333 confrontations à l'oracle d'intersection, 90 états atteignables examinés et 448 contrôles de stabilité pour k>=5. Zéro assertion échouée. Les régions et la table complète des états sont enregistrées dans la sortie JSON. La preuve couvre les paramètres irrationnels indiqués, et non seulement des modules entiers ou des valeurs testées.

Rejeu : node verification/prime_pi/verify_prime_pi_four_endpoint_obstruction.js. Résultat : results/prime_pi/prime_pi_four_endpoint_obstruction.json. Certificat enregistré au manifeste. Suite : étudier l'horizon d+4 (deux erreurs directionnelles permises), où l'automate doit être étendu et l'obstruction à quatre extrémités réévaluée. La propriété de congruence et la construction du graphe sont réutilisables pour les autres modules de phase irrationnels. Référentiel normatif inchangé ; relecture indépendante et antériorité bibliographique non établies.

## 4 sexdecies. Extension de l'obstruction à plusieurs erreurs directionnelles (D+V)

Le §4 quindecies traite une erreur directionnelle autorisée par trajectoire. On conserve ici les mêmes hypothèses : alpha irrationnel, 0<alpha<1/12, k=floor(1/(4alpha)), d entier>=k+2. On étend le nombre maximal R d'erreurs directionnelles à 2,3,4.

**Théorème.** Les minima suivants sont exactement égaux à 1/2, sans restriction des indices des cibles :

    min_(|W|<=d+6) E(W) = 1/2, pour tout k>=3 et d>=k+2 ;
    min_(|W|<=d+8) E(W) = 1/2, pour tout k>=5 et d>=k+2.

Ces assertions valent aussi dans la relaxation aux phases de cibles continues. En particulier, pour alpha=1/(mπ), d=m :

    min_(|W|<=m+6) E_(mπ)(W) = 1/2, pour tout entier m>=5 ;
    min_(|W|<=m+8) E_(mπ)(W) = 1/2, pour tout entier m>=7.

Une amélioration stricte éventuelle exige donc au moins 13 lettres pour 5π, et au moins p+10 lettres pour tout premier p>=7. Il ne s'agit pas d'une preuve de l'existence d'une amélioration à ces longueurs.

### 1. Automate des compteurs bornés

Reprendre l'appariement des deux chaînes majoritaires réfléchies du §4 quindecies. Si les deux chaînes atteignent simultanément leur effectif maximal de réussites, tous leurs points majoritaires réussissent. Pour un mot de longueur d+2R, chacun de ces points doit subir exactement R erreurs directionnelles, hors frontières. À tout préfixe, ses compteurs sont donc dans [0,R]. Deux points adjacents d'une même chaîne ne peuvent fusionner, leurs sorties prescrites étant distinctes. Leur distance ordonnée après i lettres vaut 2+2(e_lointain-e_proche) ; elle doit être strictement positive puisque l'ordre est conservé. Pour des compteurs entiers, cela impose e_proche<=e_lointain, quel que soit R. Par transitivité, la contrainte vaut pour les extrémités.

L'état nécessaire est f=(c_L,f_L,c_R,f_R) dans {0,...,R}^4, avec c_L<=f_L, c_R<=f_R et chaque compteur <=i après i lettres. L'état initial est (0,0,0,0). Les positions et les règles de transition restent exactement celles du §4 quindecies. Le graphe peut autoriser des transitions impossibles pour les points intérieurs des chaînes : il s'agit d'une relaxation nécessaire, et seule son extinction est utilisée.

Pour R=2,3,4, le certificat établit respectivement les extinctions suivantes :

| R | Nombre maximal d'états (avant contraintes) | Profondeur T d'extinction | Domaine |
|---:|---:|---:|---|
| 2 | 81 | 7 | k>=3 |
| 3 | 256 | 11 | k>=3 |
| 4 | 625 | 15 | k>=5 |

Le nombre d'états satisfaisant les deux inégalités est [ (R+1)(R+2)/2 ]². Les valeurs 22,65,149 sont les maxima observés de cardinalité atteignable dans les chambres certifiées, et non le nombre total d'états admissibles.

### 2. Couverture exacte des paramètres

Le domaine géométrique est le même triangle ouvert u>0, v>0, 2u+v<2, avec demi-circonférence Q=2k+u+v. Les positions des extrémités sont (a1,a2-Q,a3,a4+Q), les a_j étant les quatre formes affines du §4 quindecies.

Pour une profondeur d'extinction fixée T, on énumère tous les états admissibles, toutes les profondeurs 0<=i<T, et les formes a_j+nQ, a_j-a_l+nQ pour |n|<=T. Cette famille contient les comparaisons nécessaires à l'ordre des frontières des demi-cercles modulo 2Q, ainsi qu'à leur ordre par rapport à zéro. En effet, |i-2e|<=i pour 0<=e<=i ; donc |a_j|<T+1, |a_j-a_l|<2(T+1). Avec Q>6 et T>=7, aucune comparaison de signe supplémentaire n'apparaît pour |n|>T.

Pour chaque k entre le seuil k_min indiqué et k_max=T+2 inclus, la famille finie de droites non nulles qui traversent l'intérieur du triangle est construite exactement. Une forme affine traverse l'intérieur si et seulement si elle prend des signes strictement opposés sur les trois sommets. Les formes sont normalisées par leur PGCD. Le triangle est ensuite subdivisé par ces droites en polygones convexes rationnels ; chaque découpe conserve les deux demi-polygones lorsque la droite traverse leur intérieur. Les intersections sont calculées en coordonnées homogènes entières. Dans chaque polygone de dimension deux, la somme normalisée des coordonnées homogènes de ses sommets donne un point intérieur rationnel. Le certificat vérifie strictement son appartenance au triangle et son absence sur les droites de l'arrangement.

Pour k>=k_max, toutes les comparaisons avec n non nul ont le signe de n : Q>2(T+2)>2(T+1). Le certificat vérifie également ce signe aux sommets du triangle pour k=k_max. Les comparaisons n=0 sont indépendantes de k. Ainsi, l'ordre des frontières et la relation de transition de l'automate dans chaque chambre sont identiques pour tous les k>=k_max ; une vérification à cette valeur suffit pour la queue infinie des k.

Les frontières des chambres peuvent être écartées dans l'intégrale sur rho. Pour un module irrationnel fixé, u+v=r/alpha=1/(2alpha)-2k est irrationnel. Toute droite de l'arrangement a des coefficients entiers. Si elle contenait toute la droite u+v=r/alpha, elle imposerait une valeur rationnelle à u+v, contradiction. Toute droite non nulle coupe donc cette tranche en au plus un point. Pour un mot de phases fixé, les égalités de décision aux extrémités concernent également seulement un ensemble fini de rho : les positions sont affines de pente non nulle en rho sur chaque préfixe de directions. Ces exclusions ne modifient aucune mesure.

### 3. Certificat d'extinction et conclusion

Dans chaque chambre, le certificat calcule les états atteignables en énumérant les arcs ouverts du cercle de cibles délimités par les positions et leurs antipodes. Pour chaque état atteignable, un oracle indépendant construit également tous ses successeurs admissibles en intersectant les quatre demi-cercles ouverts des directions nécessaires. Les deux ensembles de successeurs doivent coïncider.

Pour R=2,3,4 dans les domaines annoncés, toutes les chambres ont un ensemble vide d'états atteignables à profondeur T=7,11,15 respectivement. Or d+2R>=T : pour R=2 et 3, d>=k+2>=5, et pour R=4, d>=7. Il est donc impossible que les deux chaînes majoritaires réfléchies réussissent intégralement pour un mot de longueur d+2R, hors d'un ensemble nul de rho.

La même intégration qu'au §4 quindecies impose la perte d'au moins une réussite pour chaque paire de chaînes majoritaires : la mesure de réussite est au plus (1/2+w)-w=1/2. Les horizons inférieurs sont couverts par le théorème précédent pour R=0,1, puis successivement par les extinctions R=2,3,4 ; les autres longueurs ont une magnitude insuffisante ou une parité incorrecte presque partout. Le mot mobile entier de longueur d atteint toujours exactement 1/2 dans ce domaine, comme démontré au §4 quindecies. Les minima annoncés sont donc atteints. □

### 4. Vérification reproductible (V)

| Budget R | k explicitement vérifiés | Chambres | Plus grand effectif atteignable |
|---:|---|---:|---:|
| 2 | 3..9, puis stabilité | 30 | 22 |
| 3 | 3..13, puis stabilité | 57 | 65 |
| 4 | 5..17, puis stabilité | 73 | 149 |

Total exécuté : 160 chambres, 12 902 510 contrôles de formes affines, 999 020 contrôles de stabilité pour les grands k, 581 562 arcs de cible, 243 490 transitions admissibles comptées avec multiplicité et 486 256 comparaisons à l'oracle des intersections. Zéro assertion échouée. Tous les calculs géométriques utilisent des entiers BigInt exacts ; aucune approximation de π n'est nécessaire. Les traces d'effectifs par profondeur et par chambre sont enregistrées dans la sortie JSON.

Rejeu : node verification/prime_pi/verify_prime_pi_multi_error_obstruction.js. Résultat : results/prime_pi/prime_pi_multi_error_obstruction.json. Certificat enregistré au manifeste. Cette extension est uniforme en k dans les domaines précisés, et n'est pas une simple extrapolation de valeurs numériques de p.

Limites : le cas R=4 pour k=3,4 n'est pas couvert par le théorème ; les explorations préliminaires de l'automate montrent que cette relaxation ne s'éteint pas uniformément assez tôt dans ces cas. Cela ne constitue pas un contre-exemple à l'optimum 1/2 pour les transformations FEP. Les budgets supérieurs, les petites valeurs de k et l'horizon non borné demandent de nouvelles contraintes, éventuellement sur les points intérieurs des chaînes. La relecture scientifique indépendante et l'antériorité bibliographique restent non établies. Référentiel normatif inchangé.

## 4 septdecies. Capacité de croisement des trajectoires et horizon superlinéaire (D+V)

L'automate des quatre extrémités ne suffit pas à lui seul pour couvrir des budgets d'erreurs arbitraires. On utilise maintenant tous les représentants des deux chaînes majoritaires réfléchies, par un invariant combinatoire indépendant de l'automate.

Conserver alpha irrationnel dans (0,1/12), k=floor(1/(4alpha)), d entier>=k+2, H=1/2, s=2alpha, r=H-ks et w=min(r,s-r). Pour une longueur L=d+2R, R entier>=0, définir, aux profondeurs i=0,...,L-1 :

    e_min(i)=max(0,i-d-R),
    e_max(i)=min(i,R),
    Delta(i)=e_max(i)-e_min(i),
    h(i)=min(i-2e_min(i)+2, 2k+1-i+2e_max(i)),
    c_i=max(0,min(k+1, ceil((k+Delta(i)+1)/(2k)), ceil(h(i)/(2k)))).

Définir le nombre de croisements nécessaires C et la capacité totale S_R :

    C(d,k)=sum_(j=0)^k max(0,min(k,d-1-j)+1),
    S_R(d,k)=sum_(i=0)^(L-1) c_i.

**Théorème de capacité.** Si un mot de longueur L=d+2R réalise une densité d'erreur strictement inférieure à 1/2, alors nécessairement C(d,k)<=S_R(d,k). Lorsque S_R<C, tous les mots de longueur L sont exclus, y compris avec des phases de cibles continues. La capacité S_R est non décroissante en R. Par conséquent, une seule exclusion à R exclut aussi toutes les longueurs jusqu'à d+2R (les longueurs inférieures à d ou de parité opposée sont automatiquement exclues). Le mot mobile entier de longueur d atteint 1/2 : dans l'horizon ainsi exclu, le minimum est donc exactement 1/2.

### Preuve

Comme au §4 quindecies, une réussite totale de mesure strictement supérieure à H nécessite que, pour un ensemble de mesure positive de rho∈(0,w), les deux chaînes majoritaires réfléchies réussissent intégralement. En effet, chaque chaîne a au plus son effectif majoritaire de réussites ; les chaînes à majorité stricte ne peuvent atteindre cet effectif sans réussir sur tous leurs représentants majoritaires. Si chaque paire réfléchie perdait au moins un représentant, la mesure totale de réussite serait au plus H+w-w=H.

Fixer un tel rho, en évitant les frontières de décision du mot. Dans les coordonnées physiques divisées par alpha, poser u=rho/alpha∈(0,1), v=r/alpha-u>0 et Q=2k+u+v=H/alpha. Le cercle de phases physiques a période 2Q>4k. Les positions initiales relevées des deux chaînes sont

    x_j=-u-2j, y_l=u+2l, 0<=j,l<=k.

Leurs positions finales prescrites sont x_j+d et y_l-d. On a initialement x_j<y_l. À la fin, l'ordre est inversé exactement lorsque j+l<=d-1, car 0<u<1. Chaque telle paire doit donc subir au moins un croisement dirigé, défini par x<y avant une lettre, x'>y' après. Il n'y a pas d'égalité entre les deux chaînes : après i lettres, leurs déplacements entiers ont la même parité i, et leur différence de position a la forme 2u+2n, n entier. Le nombre de paires à inverser est précisément C(d,k). Si d<=2k et d>=k+2, le comptage donne

    C(d,k)=(k+1)^2-(2k-d+1)(2k-d+2)/2.

Si d>=2k+1, C(d,k)=(k+1)^2.

Chaque trajectoire réussie a exactement R erreurs directionnelles à la fin. Après i lettres, son compteur e vérifie e_min(i)<=e<=e_max(i), puisqu'il lui reste L-i lettres pour compléter R. Les positions sont alors de la forme x_j(i)=-u-2j+i-2e_j et y_l(i)=u+2l-i+2e'_l. Les membres d'une même chaîne restent ordonnés et espacés d'au moins deux unités ; sinon ils auraient fusionné, alors que leurs sorties prescrites sont distinctes.

Un croisement dirigé sous une lettre de cible physique b nécessite 0<y-x<2 et les déplacements +1 pour x, -1 pour y. La fonction de direction passe de +1 à -1 au centre attractif b modulo 2Q, tandis que son antipode est une transition de -1 à +1. Comme y-x<2<Q, le croisement nécessite un unique centre attractif b+2nQ strictement compris entre x et y. Un centre attractif ne peut servir à deux croisements dirigés lors de la même lettre : les partenaires de gauche sont dans l'intervalle ouvert de longueur 2 précédant le centre et ceux de droite dans celui qui le suit, chacun ne contenant au plus qu'un membre de sa chaîne par l'espacement. Cela donne déjà une capacité de k+1 par lettre.

La chaîne gauche a une étendue au plus 2k+2Delta(i). Tous les centres servant à des croisements dirigés sont dans l'intervalle allant de sa position minimale à sa position maximale plus 2. Sa longueur est au plus 2(k+Delta(i)+1). Les centres étant espacés de 2Q>4k, leur nombre est au plus ceil((k+Delta(i)+1)/(2k)). En effet, q+1 centres distincts occuperaient une étendue d'au moins q fois 2Q ; cette étendue est strictement supérieure à la longueur maximale de l'intervalle pour q=ceil((k+Delta(i)+1)/(2k)).

On obtient une seconde borne en croisant les enveloppes des deux chaînes. Les positions gauches sont comprises entre A=-2k-u+i-2e_max(i) et B=-u+i-2e_min(i), celles de droite entre -B et -A. Un centre servant à un croisement doit être dans (A,B+2) et (-B-2,-A), donc dans (-h*,h*) avec h*=min(-A,B+2). Si h*<=0 il n'y a aucun centre. Sinon h*<=h(i), car 0<u<1. La longueur de l'intervalle est au plus 2h(i), d'où au plus ceil(h(i)/(2k)) centres. En combinant les trois majorations, on obtient c_i.

Le nombre total de croisements dirigés ne peut dépasser S_R. Les C paires à inverser exigent chacune au moins un tel événement, même si d'autres croisements ou des retours en arrière interviennent. On a donc C<=S_R si les deux chaînes réussissent. Si S_R<C, aucune paire majoritaire ne peut réussir intégralement hors frontières ; l'intégration donne E>=H comme précédemment. Pour R croissant à i fixé, e_min(i)=max(0,i-d-R) décroît et e_max(i)=min(i,R) croît : Delta et h ne peuvent décroître. Donc c_i ne décroît pas ; les termes supplémentaires de la somme sont non négatifs. Ceci prouve la monotonie en R et le résultat d'horizon. □

### Borne fermée et croissance asymptotique

L'inégalité de capacité implique aussi une borne indépendante de la somme détaillée. Pour tout i,

    c_i <= (3k+Delta(i))/(2k),

par majoration de l'arrondi supérieur de (k+Delta+1)/(2k), dont le numérateur est entier. Or Delta(i)=min(i,R,L-i) et

    sum_(i=0)^(L-1) Delta(i)=R(R+d)=(L^2-d^2)/4.

Toute amélioration stricte impose donc

    C(d,k) <= 3L/2+(L^2-d^2)/(8k),

soit

    L >= sqrt(36k^2+d^2+8k C(d,k))-6k.

Pour les modules mπ avec d=m>=5, on a k=floor(mπ/4), m>=k+2 et m<=2k. Poser

    gamma = π²/16 - (π/2-1)²/2 > 0.

Alors k/m tend vers π/4 et C(m,k)/m² tend vers gamma. En notant ell_m la longueur minimale d'une éventuelle amélioration stricte, avec ell_m=+∞ si elle n'existe pas, la borne fermée donne

    liminf_(m→∞) ell_m/m^(3/2) >= sqrt(2π gamma).

Le même énoncé vaut le long des nombres premiers. Cette minoration asymptotique est superlinéaire ; elle n'est pas une équivalence asymptotique et ne prouve pas l'existence de mots améliorants. Aucun résultat de distribution des parties fractionnaires de pπ n'est nécessaire.

### Certificat et horizons numériques (V)

Le certificat calcule C, c_i et S_R en arithmétique entière exacte sur le domaine borné du banc, avec k certifié par les bornes Machin de 1/π. Les seuils de R sont déterminés par doublement puis dichotomie, grâce à la monotonie démontrée. La colonne « première longueur non exclue » ci-dessous concerne uniquement le nouveau critère de capacité ; elle n'est pas une longueur réalisable connue et, pour 5π, elle est améliorée par le §4 sexdecies.

| m | k | C | Dernière longueur exclue par la capacité | S à cette longueur | Première longueur non exclue par la capacité |
|---:|---:|---:|---:|---:|---:|
| 5 | 3 | 13 | 9 | 9 | 11 |
| 7 | 5 | 26 | 19 | 23 | 21 |
| 11 | 8 | 60 | 41 | 57 | 43 |
| 13 | 10 | 85 | 57 | 83 | 59 |
| 17 | 13 | 141 | 89 | 137 | 91 |
| 19 | 14 | 170 | 105 | 169 | 107 |
| 23 | 18 | 256 | 147 | 255 | 149 |
| 29 | 22 | 393 | 207 | 391 | 209 |
| 31 | 24 | 454 | 233 | 449 | 235 |
| 53 | 41 | 1299 | 547 | 1297 | 549 |
| 61 | 47 | 1709 | 681 | 1701 | 683 |
| 101 | 79 | 4689 | 1521 | 4681 | 1523 |
| 251 | 197 | 28764 | 6219 | 28763 | 6221 |
| 1009 | 792 | 462673 | 52015 | 462639 | 52017 |

Pour contrôler indépendamment la majoration locale, le banc construit 1 872 configurations rationnelles déterministes de deux chaînes ordonnées, avec compteurs non décroissants vers l'extérieur dans [e_min,e_max], k=3..8 et R=0..12. Pour chacune, il examine tous les arcs ouverts de cible découpés par les positions et leurs antipodes. Il compte directement chaque paire dont l'ordre s'inverse, retrouve son centre attractif et vérifie l'unicité de ce centre ainsi que la capacité c_i. Ce test local fini ne se substitue pas à la preuve universelle.

Résultat exécuté : 214 évaluations de capacité et contrôles de la borne fermée, 61 890 comparaisons locales de monotonie aux seuils, 1 872 configurations, 49 881 arcs, 8 223 croisements dirigés observés, maximum local 2, zéro assertion échouée. Les calculs de seuils utilisent des entiers JavaScript dans leur domaine exact (bien inférieur à 2^53) ; les bornes de π sont calculées en BigInt. Rejeu : node verification/prime_pi/verify_prime_pi_crossing_capacity.js. Résultat : results/prime_pi/prime_pi_crossing_capacity.json. Certificat enregistré au manifeste.

La nouvelle borne ne dépend d'aucune fenêtre d'indices de cibles. Elle s'étend aux modules irrationnels à pas unité satisfaisant les hypothèses initiales. L'optimum sans horizon reste ouvert ; les capacités utilisées sont des majorants, non des capacités simultanément réalisables. Le cas 5π reste mieux couvert par l'automate multi-erreurs. Suite : exploiter les croisements inverses, les contraintes temporelles sur les centres et les pertes dans les chaînes non majoritaires pour renforcer la borne. Référentiel normatif inchangé ; relecture scientifique indépendante et antériorité bibliographique non établies.

## 4 octodecies. Espacement arithmétique des croisements et résonances irrationnelles (D+V)

Le §4 septdecies borne le nombre de croisements dirigés en utilisant seulement l'espacement des copies du centre attractif sur la droite. On renforce cet invariant : les milieux des paires susceptibles de se croiser appartiennent eux-mêmes à un réseau entier de pas deux. La compatibilité de ces deux réseaux introduit un facteur arithmétique dépendant de la proximité du module avec une résonance.

Conserver alpha irrationnel dans (0,1/12), k=floor(1/(4alpha)), d entier>=k+2, et les notations H,s,r,w du §4 septdecies. Définir la demi-circonférence physique Q, son résidu theta, la largeur physique eta et l'indice de séparation q :

    Q=1/(2alpha)=2k+theta,
    theta=r/alpha dans (0,2),
    eta=w/alpha=min(theta,2-theta) dans (0,1),
    q=floor(1/eta).

Comme Q est irrationnel, theta et eta sont irrationnels. Poser l'entier M :

    M=floor(q Q-eta)+1
     = 2kq+1 si theta<1,
       2(k+1)q-1 si theta>1.

En particulier M>=2k+1. Pour mπ, avec alpha=1/(mπ), d=m, on a eta=2||mπ/4||, où ||.|| est la distance à l'entier le plus proche. L'indice q est donc grand lorsque mπ/4 est proche d'un entier.

### 1. Théorème de séparation

Fixer un mot de longueur L=d+2R et une paire de chaînes majoritaires réfléchies dont tous les représentants réussissent. Les coordonnées physiques initiales sont x_j=-u-2j et y_l=u+2l, 0<=j,l<=k, pour 0<u<eta. Écarter les frontières de décision, comme dans la preuve précédente.

Après i lettres, écrire J_j=j+e_j et K_l=l+e'_l, où les compteurs d'erreurs directionnelles appartiennent à [e_min(i),e_max(i)]. Les positions des trajectoires sont

    x_j(i)=i-2J_j-u,
    y_l(i)=-i+2K_l+u.

Un croisement dirigé requiert 0<y_l(i)-x_j(i)<2 et les directions +1,-1. La différence vaut 2(J_j+K_l-i+u), avec J_j+K_l-i entier et 0<u<1. Il en résulte nécessairement

    J_j+K_l=i,
    x_j(i)=i-2J_j-u,
    y_l(i)=i-2J_j+u.

Ainsi le milieu de chaque paire qui se croise est un entier de parité i. Le centre attractif servant à ce croisement est strictement compris entre ces deux positions. Deux croisements dirigés simultanés distincts utilisent deux copies distinctes du même centre attractif (preuve du §4 septdecies), séparées de 2nQ avec n entier positif. Leur différence de milieux appartient à 2Z. On a donc

    |nQ-|J_j-J_j'|| < u < eta,
    ||nQ|| < eta.

Or Q est congru à theta, donc à eta ou -eta modulo 1. Pour 1<=n<q, on a eta<=n eta<=1-eta, car q eta<1. Ainsi ||nQ||>=eta, ce qui contredit la condition précédente. Par conséquent n>=q. De plus,

    |J_j-J_j'| > nQ-eta >= qQ-eta,

d'où la séparation entière |J_j-J_j'|>=M. La formule fermée de M résulte de 0<eta<1, q eta<1<(q+1)eta : si theta=eta, qQ-eta=2kq+(q-1)eta ; si theta=2-eta, qQ-eta=2(k+1)q-(q+1)eta. □

Le facteur q est optimal pour la seule condition arithmétique ||nQ||<eta : pour n=q, la distance ||qQ||=1-q eta<eta (pour q=1, eta>1/2, la même formule vaut). On peut choisir u entre cette distance et eta. Cela n'affirme pas que deux croisements ainsi espacés soient globalement réalisables par un mot préservant toutes les réussites. Des configurations locales admissibles témoignant de la séparation minimale sont vérifiées ci-dessous.

### 2. Nouvelle capacité entière et monotonie

Noter l=e_min(i), h=e_max(i), Delta=h-l. Tout croisement dirigé satisfait J,K dans [l,k+h] et J+K=i. Par intersection des deux intervalles, J appartient à

    [max(l,i-k-h), min(k+h,i-l)].

La largeur entière de cet intervalle est

    D_i=min(k+Delta, i-2l, 2(k+h)-i).

Pour D_i<0 il est vide. Sinon, le théorème de séparation impose que les valeurs de J associées à des croisements distincts soient espacées d'au moins M. Le nombre de croisements dirigés est donc au plus

    c_i^arith = 0                              si D_i<0,
                min(k+1, 1+floor(D_i/M))       sinon.

La capacité arithmétique totale est S_R^arith=sum_(i=0)^(L-1) c_i^arith. On conserve le nombre C(d,k) de paires à inverser défini au §4 septdecies. Toute amélioration stricte sous 1/2 impose nécessairement

    C(d,k) <= S_R^arith.

En effet, une réussite totale de mesure supérieure à H exige une paire de chaînes majoritaires entièrement réussies hors frontières. Chaque paire à inverser nécessite au moins un croisement dirigé, et la nouvelle capacité majore leur nombre total. Si S_R^arith<C, l'intégration des pertes sur les bandes majoritaires réfléchies donne E>=1/2, exactement comme dans le théorème précédent.

À i fixé, lorsque R croît, l décroît et h croît. Les trois termes dont D_i est le minimum ne décroissent pas. La capacité locale, puis la somme (avec ajout de termes non négatifs), sont donc non décroissantes en R. Une exclusion à R couvre toutes les longueurs jusqu'à d+2R par magnitude et parité ; le mot mobile de longueur d atteint toujours 1/2.

Cette nouvelle capacité domine la précédente au sens de l'élagage : c_i^arith<=c_i. En effet, M>=2k+1, D_i<=k+Delta, D_i<=i-2l et D_i<=2(k+h)-i. Pour D_i>=0, 1+floor(D_i/M)<=ceil((k+Delta+1)/(2k)), et aussi <=ceil(min(i-2l+2,2k+1-i+2h)/(2k)). Pour D_i<0, la capacité nouvelle vaut zéro. On améliore donc la borne même lorsque q=1. □

### 3. Borne fermée et régime à un seul croisement

Par c_i^arith<=1+(k+Delta)/M et sum Delta=R(R+d), toute amélioration stricte impose

    C <= L(1+k/M)+(L²-d²)/(4M),

donc

    L >= sqrt(4(M+k)^2+d²+4MC)-2(M+k).

Une autre conséquence, plus forte dans les résonances étroites : si R<M-k, alors D_i<=k+R<M et chaque lettre permet au plus un croisement dirigé. Si de plus L<C, l'amélioration est impossible. En particulier, lorsque

    2(M-k) >= C-d,

tout L<C est exclu. Une éventuelle longueur minimale est alors au moins C, arrondi vers le haut à la parité de d. L'exclusion est quadratique en m pour mπ dans ce régime, puisque C(m,k)~gamma m², avec gamma=π²/16-(π/2-1)²/2 défini au §4 septdecies.

Il existe une infinité d'entiers m satisfaisant asymptotiquement ce régime. En effet, par le principe des tiroirs appliqué aux N+1 parties fractionnaires de jπ/4, j=0,...,N, il existe 1<=m<=N avec ||mπ/4||<=1/N<=1/m. Ces m sont non bornés par irrationalité. Sur une suite croissante de tels m, eta<=2/m, q>=floor(m/2), M>=2kq+1. Comme k~πm/4, M/m² a une limite inférieure au moins π/4, strictement supérieure à gamma/2. Pour tous les m assez grands de cette suite, 2(M-k)>=C-d. En notant ell_m la première longueur d'amélioration stricte (ou +infini si elle n'existe pas), on a donc une suite infinie de modules entiers sur laquelle

    ell_m >= C(m,k) = (gamma+o(1)) m².

Ceci ne démontre pas l'existence d'une suite infinie de nombres premiers satisfaisant eta<=2/p : le principe des tiroirs ne préserve pas la primalité. Les exemples premiers ci-dessous sont individuellement certifiés, sans hypothèse sur leur distribution. Aucune existence de mot améliorant ni borne supérieure de ell_m n'est revendiquée.

### 4. Certificat arithmétique exact (V)

Les seuils sont déterminés par doublement puis dichotomie, avec les paramètres k,q,M certifiés par encadrement rationnel de π via les bornes Machin de 1/π. La comparaison des deux extrémités certifie le plancher k, la branche theta<1 ou theta>1, le plancher q et la formule de M. Les capacités et seuils sont calculés dans le domaine des entiers JavaScript exacts (contrôle explicite de la plage de calcul), sans échantillonnage des phases du registre. La nouvelle somme est confrontée à la précédente et à sa borne fermée.

| m | q | M | C | Horizon exclu précédent (capacité seule) | Nouvel horizon exclu | Première longueur non exclue par ce critère |
|---:|---:|---:|---:|---:|---:|---:|
| 5 | 6 | 47 | 13 | 9 | 11 | 13 |
| 7 | 1 | 11 | 26 | 19 | 21 | 23 |
| 11 | 1 | 17 | 60 | 41 | 43 | 45 |
| 13 | 2 | 41 | 85 | 57 | 79 | 81 |
| 17 | 1 | 27 | 141 | 89 | 91 | 93 |
| 19 | 6 | 179 | 170 | 105 | 169 | 171 |
| 23 | 7 | 253 | 256 | 147 | 255 | 257 |
| 29 | 2 | 91 | 393 | 207 | 279 | 281 |
| 31 | 1 | 49 | 454 | 233 | 237 | 239 |
| 53 | 1 | 83 | 1299 | 547 | 551 | 553 |
| 61 | 5 | 479 | 1709 | 681 | 1315 | 1317 |
| 101 | 1 | 159 | 4689 | 1521 | 1527 | 1529 |
| 223 | 3 | 1051 | 22720 | 5177 | 8645 | 8647 |
| 233 | 224 | 81983 | 24711 | 5519 | 24709 | 24711 |
| 251 | 3 | 1183 | 28764 | 6219 | 10369 | 10371 |
| 997 | 11 | 17227 | 451921 | 51101 | 158835 | 158837 |
| 1009 | 1 | 1585 | 462673 | 52015 | 52033 | 52035 |

Le cas 5π atteint désormais, par la seule capacité, l'horizon 11 déjà obtenu avec l'automate. Pour 19π,23π,233π, le régime à un seul croisement exclut tous les mots de longueur strictement inférieure à C. Les valeurs de la dernière colonne ne constituent pas des longueurs réalisables connues.

En complément, un oracle local construit des chaînes rationnelles ordonnées avec compteurs admissibles et examine les arcs ouverts de cible. Il compte directement les croisements de paires, vérifie l'équation J+K=i, retrouve les centres et vérifie l'espacement n>=q et |J-J'|>=M. Pour contrôler le caractère localement atteignable de l'espacement arithmétique, on construit également des configurations pour k=3..8, q=1..16 et les deux branches de theta. On prend eta=2/(2q+1), u=3/[2(2q+1)], theta=eta ou 2-eta, v=theta-u. Alors |qQ-M|=1/(2q+1)<u. À i=M, avec budget R=M-k et compteurs e_j=e'_j=floor(Rj/k), les deux paires extrêmes ont pour milieux ±M. Les centres ±qQ sont copies d'un même centre attractif et provoquent simultanément les deux croisements. Le certificat vérifie directement leur présence, la séparation exacte q,M et la capacité. Ces configurations ne sont pas revendiquées comme accessibles depuis les chaînes initiales par un mot réussi : elles montrent seulement que la séparation arithmétique ne suffit pas à les exclure localement.

Résultat exécuté : 17 modules, 317 évaluations de capacité pour recherche de seuil, 351 contrôles de la borne fermée, 259 169 contrôles de monotonie et autant de dominance, 2 486 configurations locales (dont 192 témoins explicites), 61 838 arcs ou cibles témoins, 8 670 croisements observés, 213 comparaisons de centres simultanés, zéro assertion échouée.

Rejeu : node verification/prime_pi/verify_prime_pi_arithmetic_crossing_spacing.js. Résultat : results/prime_pi/prime_pi_arithmetic_crossing_spacing.json. Certificat enregistré au manifeste. Le théorème de séparation repose sur les deux réseaux de centres et de milieux ; il s'étend à tout module irrationnel à pas unité dans les hypothèses initiales. Le banc de seuils porte seulement sur les modules indiqués. Suite : remplacer le seul espacement minimal par la contrainte d'occupation de l'orbite de rotation dans un arc étroit, et intégrer la dynamique des compteurs pour limiter les configurations localement possibles mais globalement inaccessibles. L'optimum sans horizon, la répartition des résonances étroites parmi les premiers et l'antériorité bibliographique restent non établis. Référentiel normatif inchangé ; relecture scientifique indépendante requise.

## 4 novendecies. Occupation exacte de l'orbite et pertes partielles (D+V)

L'espacement minimal M du §4 octodecies ne caractérise pas l'occupation simultanée d'un arc : plusieurs écarts admissibles pris séparément peuvent être incompatibles avec un même centre de cible. On conserve les hypothèses, les notations Q, eta, k, d, R et L=d+2R de cette section. Dans les deux chaînes majoritaires réfléchies, les croisements dirigés d'une même lettre ont des milieux i-2J, J entier dans un intervalle de largeur D_i. Le centre attractif de chaque croisement appartient à l'intervalle ouvert de rayon u autour de son milieu, avec 0<u<eta.

### 1. Théorème d'occupation de rotation

Pour un entier D>=0 et 0<a<=eta, définir

    A_Q(D,a)=max_(I) #{j∈{0,...,D} : j mod Q ∈ I},

où I parcourt les arcs ouverts de longueur a sur le cercle de circonférence Q. Pour D<0, poser A_Q(D,a)=0. L'arc de longueur a est exprimé en coordonnées physiques sur ce cercle, non en phase normalisée de période 1.

Si les deux chaînes majoritaires réussissent intégralement, le nombre de croisements dirigés à profondeur i est au plus

    c_i^rot(u)=min(k+1,A_Q(D_i,u)).

En effet, les milieux i-2J et les centres attractifs b+2nQ vérifient |i-2J-b-2nQ|<u. Après division par deux et réduction modulo Q, cela impose que les J mod Q appartiennent tous au même arc ouvert de longueur u, centré en (i-b)/2 modulo Q. Une translation entière de l'intervalle de valeurs possibles de J déplace simplement cet arc ; sa position ne change pas le maximum d'occupation. Le nombre de croisements ne peut pas dépasser k+1 par l'espacement des membres de chaque chaîne. □

Définir S_R^rot(a)=sum_(i=0)^(L-1) min(k+1,A_Q(D_i,a)). Une réussite simultanée des deux chaînes exige C(d,k)<=S_R^rot(u). L'occupation est non décroissante en D et a, et la largeur D_i est non décroissante en R à profondeur fixée. Ainsi S_R^rot(a) est non décroissante en R et en a. En particulier, S_R^rot(eta)<C exclut toute amélioration stricte sous 1/2 jusqu'à longueur L. L'égalité 1/2 est toujours atteinte à longueur d par le mot mobile déjà démontré.

La nouvelle capacité domine la capacité arithmétique précédente : A_Q(D,eta)<=1+floor(D/M) pour D>=0. En effet, pour deux indices distincts dans un même arc, leurs différences modulo Q peuvent être relevées avec un écart strictement inférieur à eta ; la démonstration de séparation du §4 octodecies s'applique à ces indices et impose un écart d'au moins M. L'occupation peut toutefois être strictement inférieure à cette borne de séparation.

### 2. Calcul fini exact sans grille de phases

Pour D>=0 et 0<a<=eta<1, considérer l'ensemble des résidus signés

    E_D(a)={j-nQ : 0<=j<=D, j entier, n entier, |j-nQ|<a}.

Chaque j possède au plus un tel n puisque Q>6. Le zéro figure dans l'ensemble. Alors A_Q(D,a) est exactement le cardinal maximal d'une sous-collection de E_D(a) de diamètre strictement inférieur à a.

Preuve du sens direct : choisir un ensemble d'indices réalisant l'occupation maximale, et soustraire son plus petit indice j_min à tous les indices. Ils restent dans [0,D], et le premier devient zéro. L'arc contenant leurs résidus peut être relevé en un intervalle ouvert de longueur a contenant zéro. Les résidus relevés appartiennent à (-a,a) et leur diamètre est strictement inférieur à a. Pour le sens réciproque, toute sous-collection de résidus signés de diamètre strictement inférieur à a est contenue dans un intervalle ouvert de longueur a, puis dans un arc modulo Q. Ses indices distincts appartiennent à [0,D] et réalisent cette occupation. □

Pour construire E_D(eta), il suffit de parcourir les entiers n=1,...,floor((D+1)/Q) et de tester j=floor(nQ) et j+1, en ajoutant le zéro. En effet, tout résidu non nul avec j>0 et |j-nQ|<eta<1 provient d'un n positif, et nQ<D+1. Une fois les résidus triés, un balayage à deux pointeurs calcule le plus grand cardinal dans une fenêtre de diamètre strictement inférieur à eta. On peut ainsi construire une table de seuils T_h : plus petite largeur D permettant A_Q(D,eta)>=h. À chaque ajout d'un candidat j, le cardinal maximal ne peut augmenter que d'une unité. Pour un D donné, une recherche dichotomique parmi les seuils donne l'occupation exacte. Par convention T_1=0 ; les seuils absents dans la plage calculée ne sont pas déclarés impossibles au-delà de cette plage.

Exemple : pour 101π, les premiers seuils sont 0,159,476,635,952,1111,1428. L'ancien espacement M=159 aurait autorisé trois croisements à D=318 ; l'occupation exacte ne les autorise qu'à D=476. Pour 31π, le quatrième seuil est 195, alors que le seul espacement minimal donnerait 147. Le renforcement local n'implique pas systématiquement un renforcement du dernier horizon exclu.

### 3. Borne quantitative au-delà de l'exclusion totale

Noter lambda la mesure de Lebesgue en coordonnées physiques sur (0,eta). Pour tout mot W de longueur d+2R, on obtient

    E(W) >= H-w + alpha * lambda{u∈(0,eta): S_R^rot(u)<C(d,k)}.

Preuve : la borne par chaînes indépendantes donne une mesure maximale de réussite H+w. Pour chaque u tel que S_R^rot(u)<C, les deux chaînes de résidus réfléchies ne peuvent réussir intégralement ensemble. Elles perdent au moins un représentant par rapport à la somme de leurs deux majorités strictes. Comme rho=alpha*u, intégrer cette perte sur l'ensemble indiqué retranche alpha fois sa mesure à la réussite maximale. L'équation suit, avec les mêmes exclusions de frontières de mesure nulle que précédemment. □

L'ensemble des u exclus est un intervalle initial, à un éventuel point-frontière près, par monotonie de S_R^rot en u. Une borne inférieure explicite de sa longueur s'obtient sans recalculer tous les seuils pour chaque u. Poser Dmax=k+R et

    delta_R=min({eta} ∪ {|j-nQ| : 1<=j<=Dmax, n entier, |j-nQ|<eta}).

Cet entier de largeur Dmax est une majoration de toutes les largeurs D_i ; delta_R est une quantité physique strictement positive (minimum fini, irrationalité). Pour 0<u<=delta_R, aucun arc de longueur u ne peut contenir deux des résidus d'indices séparés d'au plus Dmax. Ainsi S_R^rot(u)<=L. Lorsque L<C(d,k),

    E(W) >= H-w+alpha*delta_R > H-w.

Cette minoration est valable même lorsque S_R^rot(eta)>=C et que l'exclusion totale sous 1/2 n'est plus obtenue. Elle ne prétend pas atteindre 1/2 dans ce cas. Le calcul du véritable seuil d'exclusion partielle peut encore améliorer delta_R.

### 4. Certificat exact et nouveaux horizons (V)

Pour chacun des 17 modules premiers étudiés au §4 octodecies, le nouveau vérificateur utilise la borne Machin de 1/π et représente toutes les expressions physiques affines en Q par leurs valeurs rationnelles aux deux extrémités de l'encadrement. Il vérifie la stabilité des planchers et le signe des comparaisons des résidus, de leur tri et des diamètres d'intervalles. Une égalité aux deux extrémités représente une identité affine ; le test de diamètre strict exclut ces égalités. Une égalité à une seule extrémité est traitée par le signe strict sur l'intérieur de l'encadrement. Les seuils de largeur sont construits jusqu'à k+ceil((C-d)/2). Cela suffit pour rechercher la première longueur non exclue : dans le domaine d=m<=2k, D_i>=0 à toute profondeur 0<=i<L, et S_R^rot(eta)>=L. À L>=C, le critère ne peut plus exclure. Les valeurs d'occupation calculées sont donc exactes dans la plage nécessaire aux dichotomies.

Un oracle indépendant énumère directement les résidus j mod Q pour chaque largeur testée, les trie sur le cercle, double la liste pour gérer le passage par zéro et calcule le cardinal maximal dans un arc ouvert de longueur eta. Il est comparé à la table de seuils pour toutes les largeurs jusqu'à min(128,Dmax), et aux seuils et largeurs immédiatement précédentes jusqu'à 512. Ce contrôle fini complète la preuve générale de la réduction aux résidus signés.

| m | Ancien horizon arithmétique | Horizon par occupation | Capacité au nouvel horizon | C |
|---:|---:|---:|---:|---:|
| 5 | 11 | 11 | 11 | 13 |
| 7 | 21 | 21 | 24 | 26 |
| 11 | 43 | 43 | 58 | 60 |
| 13 | 79 | 79 | 84 | 85 |
| 17 | 91 | 91 | 138 | 141 |
| 19 | 169 | 169 | 169 | 170 |
| 23 | 255 | 255 | 255 | 256 |
| 29 | 279 | 279 | 392 | 393 |
| 31 | 237 | 237 | 453 | 454 |
| 53 | 551 | 577 | 1293 | 1299 |
| 61 | 1315 | 1315 | 1706 | 1709 |
| 101 | 1527 | 1763 | 4686 | 4689 |
| 223 | 8645 | 8911 | 22716 | 22720 |
| 233 | 24709 | 24709 | 24709 | 24711 |
| 251 | 10369 | 11157 | 28761 | 28764 |
| 997 | 158835 | 162593 | 451913 | 451921 |
| 1009 | 52033 | 52349 | 462656 | 462673 |

Six horizons sont strictement renforcés. Pour 13 modules, la première longueur non exclue est encore strictement inférieure à C, et le certificat calcule un encadrement rationnel de delta_R strictement positif à cette longueur. Les deux valeurs sont enregistrées dans la sortie JSON en fonction des extrémités de Q, sans les confondre avec des bornes ordonnées si l'expression est décroissante en Q.

Résultat exécuté : 1 616 811 contrôles de signes affines (tri déterministe, voir §4 vicies), 883 candidats examinés, 377 mises à jour d'occupation, 1 709 comparaisons à l'oracle circulaire indépendant, 264 559 contrôles de dominance et autant de monotonie, 453 évaluations de sommes de capacité, 13 minorations partielles, zéro assertion échouée.

Rejeu : node verification/prime_pi/verify_prime_pi_rotation_occupation.js. Résultat : results/prime_pi/prime_pi_rotation_occupation.json. Certificat enregistré au manifeste. La preuve vaut aussi pour les modules irrationnels généraux du §4 octodecies ; les seuils numériques ne concernent que les 17 modules vérifiés. La capacité est encore une relaxation : elle ne couple pas les états de compteurs à des profondeurs successives, et ne garantit aucune réalisabilité globale. L'optimum sans horizon reste ouvert. Suite : calculer le véritable seuil d'exclusion partielle en fonction de u, puis intégrer la dynamique des compteurs et les contraintes de précédence entre croisements. Référentiel normatif inchangé ; relecture scientifique indépendante et antériorité bibliographique non établies.

## 4 vicies. Seuil exact de perte partielle par diamètres critiques (D+V)

Le §4 novendecies donne une minoration de l'erreur dépendant de la mesure de la bande des résidus exclue par la capacité de rotation. On calcule maintenant **exactement cette mesure pour cette relaxation**, au lieu de la minorer seulement par le premier espacement non nul. Il ne s'agit pas de l'erreur optimale réelle du monoïde.

Conserver Q, eta, alpha, k, d, R et L=d+2R, ainsi que D_i et C(d,k) des sections précédentes. Fixer un majorant entier Dmax>=max_i D_i. Soit E_D(eta) l'ensemble des résidus signés défini au §4 novendecies. Former la liste finie des diamètres critiques

    B = {0, eta} ∪ {|x-y| : x,y∈E_Dmax(eta), 0<|x-y|<eta}.

Les valeurs répétées sont identifiées et les valeurs rangées dans l'ordre croissant. Pour a∈(0,eta], l'occupation A_Q(D,a) est exactement le cardinal maximal d'une sous-collection de E_D(eta) de diamètre strictement inférieur à a. En effet, la preuve par soustraction du plus petit indice du §4 novendecies produit une sous-collection de E_D(a), donc de E_D(eta). Réciproquement, une sous-collection de E_D(eta) de diamètre <a est contenue dans un arc ouvert de longueur a modulo Q. Il n'est donc pas nécessaire de reconstruire les candidats lorsque a varie.

À chaque b∈B avec b<eta, définir A_Q^+(D,b) par le même calcul avec diamètre <=b. Cette quantité est la limite à droite de A_Q(D,a) en b : il existe une marge positive jusqu'au diamètre critique suivant. Pour b=0, elle vaut un si D>=0, zéro sinon, par irrationalité. La version stricte à b=0 est définie comme zéro, par convention de calcul. Noter S_R^+(b) la somme des capacités calculées avec cette comparaison fermée. Cette convention de limite à droite n'autorise pas de croisement exactement sur une frontière de décision.

**Théorème.** Le seuil exact de la relaxation est

    b_R = eta                               si S_R^rot(eta)<C,
          min{b∈B, b<eta : S_R^+(b)>=C}     sinon.

Alors

    lambda{u∈(0,eta): S_R^rot(u)<C}=b_R,
    E(W) >= H - alpha*(eta-b_R).

Preuve. Chaque occupation est une fonction en escalier, constante sur les intervalles ouverts entre deux diamètres consécutifs ; son augmentation éventuelle à un diamètre critique n'est effective que strictement à droite de celui-ci. La somme de capacités a les mêmes propriétés. Elle est non décroissante et prend à eta la valeur de son dernier intervalle ouvert avant eta, car l'occupation est définie par diamètre strict. Si cette valeur est <C, tout (0,eta) est exclu. Sinon le premier diamètre dont la limite à droite atteint C existe et est <eta. Pour tout u inférieur à ce diamètre la somme est <C ; pour tout u strictement supérieur, elle est >=C. La longueur de l'ensemble exclu vaut donc b_R. L'intégration du §4 novendecies donne l'inégalité annoncée. □

Comme les capacités sont monotones en R, b_R ne peut croître lorsque R augmente. La formule est valable à longueur exacte et fournit aussi une minoration uniforme pour les longueurs de même parité inférieures, ainsi que pour les longueurs incompatibles de parité ou de magnitude (erreur 1 presque partout). Elle n'est pas une preuve d'existence de mot atteignant la borne.

### Calcul du seuil

On précalcule les candidats de E_Dmax(eta) avec leurs indices j. Pour chaque largeur critique b testée, on ajoute les candidats dans l'ordre croissant de j, en maintenant leurs résidus triés et en calculant le cardinal maximal de fenêtre, avec comparaison stricte ou fermée. Les augmentations unitaires de ce cardinal donnent la table T_h(b) des plus petites largeurs D pour obtenir h résidus. On regroupe ensuite les D_i identiques dans un histogramme : la somme de capacité est la somme pondérée des occupations aux largeurs distinctes. Une dichotomie sur B trouve le premier b dont la somme à droite atteint C. Le certificat vérifie que la somme stricte à b reste <C, que la somme fermée atteint C, et, si elle existe, que la limite droite au diamètre précédent est <C. Dans le cas b_R=eta, il vérifie S_R^rot(eta)<C.

Le calcul utilise les mêmes encadrements rationnels de Q que précédemment. Pour mπ, chaque diamètre est affine en Q sur l'encadrement certifié, et les comparaisons vérifient le signe aux deux extrémités. L'expression d'erreur H-alpha*(eta-b_R), avec alpha=1/(2Q), est enregistrée exactement aux deux extrémités rationnelles. Les valeurs décimales suivantes sont des arrondis indicatifs de ces bornes, non des mesures de performance d'un mot.

| m | Première longueur non exclue par occupation | Borne d'erreur au seuil (en %) |
|---:|---:|---:|
| 7 | 23 | 45,492966 |
| 11 | 45 | 48,719582 |
| 13 | 81 | 49,360793 |
| 17 | 93 | 49,237788 |
| 29 | 281 | 49,626019 |
| 31 | 239 | 49,913688 |
| 53 | 579 | 49,853827 |
| 61 | 1317 | 49,953796 |
| 101 | 1765 | 49,920534 |
| 223 | 8913 | 49,998135 |
| 251 | 11159 | 49,993891 |
| 997 | 162595 | 49,999768 |
| 1009 | 52351 | 49,999924 |

Pour les 13 modules ci-dessus, le seuil est strictement positif à cette première longueur non exclue. Dans huit cas (31,53,61,101,223,251,997,1009), il est strictement supérieur au premier espacement non nul fourni par delta_R du §4 novendecies. Pour les quatre autres modules du banc (5,19,23,233), la première longueur non exclue est déjà >=C, et le seuil vaut zéro. Une valeur proche de 50% ne constitue pas un nouveau théorème d'exclusion à 50% : elle limite uniquement l'amplitude de l'éventuel gain. À 52351 lettres pour 1009π, le gain maximal éventuel est inférieur à 0,000076 point de pourcentage.

### Rejeu exact et correction de reproductibilité (V)

Le banc couvre 17 modules et quatre horizons par module : dernier horizon exclu totalement, premier horizon non exclu, horizon intermédiaire et horizon terminal de parité correcte L>=C. Il vérifie la capacité aux deux extrémités de l'intervalle de diamètres (la limite droite à zéro vaut L dans ces domaines), et certifie les deux côtés du diamètre critique. Résultat exécuté : 5 096 561 comparaisons affines, 402 évaluations de capacité partielle, 1 709 comparaisons à l'oracle circulaire hérité, 521 évaluations de sommes d'occupation de référence, zéro assertion échouée.

Une anomalie de reproductibilité de la CI du §4 novendecies a été détectée : le compteur de comparaisons de Array.sort dépend du moteur JavaScript. Le tri est désormais explicitement déterministe dans ce vérificateur, et le seul champ modifié de son JSON est le compteur affineChecks (1 616 811 au lieu de 705 480). Les seuils, capacités et minorations ont été comparés champ par champ et restent identiques. Le nouveau vérificateur utilise un tri fusion itératif déterministe afin de maîtriser le nombre de comparaisons pour les diamètres critiques. Aucune tolérance ni modification du comparateur strict de la CI n'est introduite.

Rejeu : node verification/prime_pi/verify_prime_pi_partial_threshold.js. Résultat : results/prime_pi/prime_pi_partial_threshold.json. Certificat enregistré au manifeste. Les résultats restent des bornes de la relaxation d'occupation ; les contraintes de précédence et de continuité temporelle ne sont pas encore intégrées. L'optimum global sans horizon reste ouvert, ainsi que l'antériorité bibliographique. Référentiel normatif inchangé, relecture indépendante requise.

## 4 unvicies. Dynamique exacte des chaînes complètes : module 5π (D+V)

Les capacités de croisement précédentes maximisent séparément les événements de chaque profondeur. On impose maintenant une continuité temporelle exacte à l'ensemble des représentants des deux chaînes majoritaires réfléchies. La méthode est générale pour un budget fini ; le certificat de cette section traite le module 5π.

**Théorème.** Pour alpha=1/(5π), d=5, et toutes cibles entières arbitraires (ou phases continues), on a

    min_(|W|<=17) E_(5π)(W) = 1/2.

De plus,

    min_(|W|<=19) E_(5π)(W) >= 1/2 - w/2
                              = 3/4 - 4/(5π)
                              = 0,495352091052967...,

où w=alpha*(8-5π/2). Toute amélioration stricte sous 50% exige donc au moins 19 translations, mais aucune réalisation améliorante à cette longueur n'est démontrée.

### 1. Automate temporel des chaînes

Dans les coordonnées physiques, poser Q=5π/2, k=3, eta=8-Q, et 0<u<eta. Les deux chaînes majoritaires réfléchies comportent chacune k+1=4 points. Si elles réussissent intégralement, leurs positions initiales sont x_j=-u-2j et y_j=u+2j, j=0,...,k, et leurs déplacements finaux prescrits sont respectivement +d et -d.

Pour une longueur L=d+2R, un état à profondeur i est constitué des deux vecteurs de compteurs d'erreurs directionnelles e^L, e^R dans {0,...,R}^(k+1). Les deux vecteurs commencent à zéro et doivent finir à la constante R. L'ordre sans collision dans chaque chaîne impose e_j<=e_(j+1) : la différence ordonnée entre deux voisins vaut 2+2(e_(j+1)-e_j), strictement positive, donc au moins 2. À profondeur i, chaque compteur doit en outre appartenir à

    [max(0,i-d-R), min(i,R)].

Les positions sont x_j(i)=i-2(j+e^L_j)-u et y_j(i)=-i+2(j+e^R_j)+u. Une lettre de phase physique b est commune aux huit points, et donne +1 sur (b-Q,b) modulo 2Q, -1 sur (b,b+Q). Pour chaque état, on calcule simultanément les huit nouvelles directions, puis on ajoute 1 aux compteurs correspondant aux erreurs. On ne garde que les états dont les deux vecteurs restent non décroissants et dans les bornes temporelles de la profondeur suivante.

L'ensemble des états atteignables est calculé exactement, par induction depuis le couple de vecteurs nuls. À chaque couche, il suffit d'explorer les arcs ouverts de cible découpés par toutes les positions possibles et leurs antipodes. Les directions sont constantes sur chacun de ces arcs. Les compteurs déterminent complètement les positions ; dédupliquer les états égaux à la même profondeur ne perd donc aucune continuation possible. Pour tout mot fixé, les égalités de décision ne concernent qu'un ensemble fini de u et peuvent être écartées dans l'intégrale. L'extinction du graphe interdit une réussite simultanée des deux chaînes. Réciproquement, l'atteignabilité de l'état terminal dans cet automate fournit seulement une réussite des huit points pour une valeur fixée de u, en autorisant des phases de cibles choisies pour cette valeur ; elle ne certifie pas une densité d'erreur globale inférieure à 1/2.

### 2. Partition exacte du paramètre de résidu

Les positions possibles à profondeur i sont de la forme +/-u+a, a entier de parité i et |a|<=2k+i. Les frontières des décisions sont ces positions et leurs antipodes modulo 2Q. Une modification de leur ordre cyclique exige une coïncidence de deux frontières, ou un passage à l'origine. Une comparaison entre frontières de même pente est indépendante de u. Les comparaisons entre pentes opposées donnent 2u+2z+nQ=0, avec z,n entiers, et les passages à l'origine donnent +/-u+a+nQ=0. Tous les points de coupure sont donc de la forme u=z+nQ/2. Pour i<L, |n|<=2+ceil((4k+2L+2)/6) suffit, car Q>6, |a|<=2k+i, u<1 et les comparaisons entre frontières modulo 2Q sont équivalentes à des égalités entre positions modulo Q. Pour les z des coïncidences, |z|<=2k+L+4*nMax+2 est un majorant, puisque Q<8 ; il contient aussi les passages à l'origine. On énumère ces formes et conserve les valeurs strictement dans (0,eta), puis ajoute 0 et eta. Sur chaque chambre ouverte, l'ordre des frontières et l'ensemble des transitions de chaque état sont constants. Le milieu exact de la chambre suffit donc pour le calcul de l'automate. Aucun échantillonnage uniforme du registre n'intervient.

Les quotients de réduction, l'ordre des coupures et les comparaisons de directions sont certifiés aux deux extrémités de l'encadrement Machin de 1/π. Tous les numérateurs affines sont représentés en BigInt sur une échelle commune à chaque extrémité. Les signes sont stables sur l'intérieur de l'encadrement. Les opérations sur les identifiants d'état sont entières, dans le domaine exact vérifié de JavaScript. Le tri est déterministe.

### 3. Résultats d'extinction et d'atteignabilité

| R | L | Chambres | Chambres avec état terminal atteignable | Maximum d'états simultanés |
|---:|---:|---:|---:|---:|
| 4 | 13 | 2 | 0 | 574 |
| 5 | 15 | 2 | 0 | 1763 |
| 6 | 17 | 2 | 0 | 5219 |
| 7 | 19 | 2 | 1 | 13176 |
| 8 | 21 | 3 | 3 | 29451 |

Pour L=13,15,17, les deux chambres sont (0,eta/2) et (eta/2,eta), et l'état terminal est inaccessible dans chacune. Pour L=19, seule la seconde chambre permet d'atteindre l'état terminal. Pour L=21, les trois chambres sont toutes atteignables : ce test dynamique ne produit plus de perte supplémentaire pour ce seul budget et ce module. Le troisième résultat ne constitue ni une preuve de réussite globale ni un témoin d'une amélioration des 50%.

L'intégration utilise la borne indépendante par chaînes du §4 quindecies : sur chaque u où les deux chaînes majoritaires ne peuvent réussir simultanément, une perte d'au moins un représentant est imposée. L'extinction sur tout (0,eta) donne E>=1/2 à L=13,15,17. Les horizons <=11 sont couverts par les théorèmes précédents et les autres longueurs jusqu'à 17 par magnitude ou parité. Le mot mobile de longueur cinq atteint 1/2. À L=19, l'extinction sur (0,eta/2) donne E>=1/2-w+alpha*eta/2=1/2-w/2. Cette borne vaut également pour les longueurs inférieures. □

### 4. Certificat reproductible (V)

Pour améliorer les performances, le vérificateur énumère les vecteurs non décroissants de chaque chaîne séparément. Il précompile, pour chaque arc de cible à profondeur i, les tables de transition gauche et droite ; le produit des deux transitions utilise le même arc. Cette factorisation ne permet donc pas de choisir des cibles différentes pour les deux chaînes. Il vérifie également, sur le premier état de chaque couche non vide, l'égalité de l'ensemble des successeurs avec une énumération directe des arcs définis par les huit positions réellement occupées. Ce contrôle indépendant est local, non une seconde exploration complète.

Résultat exécuté : 11 chambres, 361 760 comparaisons affines, 6 341 arcs de couches, 695 444 états traités (comptés avec multiplicité entre couches et chambres), 13 354 336 transitions admissibles comptées avec multiplicité, 189 comparaisons à l'oracle local, zéro assertion échouée lors du rejeu final. La trace contient les effectifs de chaque couche, les bornes exactes de chaque chambre et l'accessibilité de l'état terminal.

Rejeu : node verification/prime_pi/verify_prime_pi_full_chain_dynamics.js. Résultat : results/prime_pi/prime_pi_full_chain_dynamics.json. Certificat enregistré au manifeste. Les résultats d'extinction sont spécifiques au module 5π et aux budgets 4..6 ; le budget 7 donne une perte partielle. L'exploration préliminaire d'un automate de précédence des premiers croisements, sans les compteurs individuels, n'a pas suffi à renforcer ces horizons. La nouvelle méthode impose les contraintes temporelles des chaînes complètes, mais ne couple pas les cibles entre différentes chambres de résidus et n'établit pas l'optimum global sans horizon. Suite : extraire des mots témoins locaux, coupler les chambres, et étendre les automates par projections aux modules plus grands. Référentiel normatif inchangé ; relecture indépendante et antériorité bibliographique non établies.

## 4 duovicies. Couplage avec une chaîne à égalité et fusion nécessaire (D+V)

Au §4 unvicies, pour 5π et L=19, la réussite simultanée des deux chaînes majoritaires réfléchies n'est possible que pour u∈(eta/2,eta), hors frontières, où Q=5π/2, eta=8-Q, alpha=1/(2Q). Le couplage de plusieurs résidus doit imposer une cible commune à toutes les trajectoires. Cette section établit une nouvelle condition nécessaire de fusion pour toute éventuelle amélioration stricte à cette longueur.

### 1. Chaîne supplémentaire

Pour chaque u∈(eta/2,eta), poser

    c=1-3eta/4, rho=u+c.

Alors rho∈(1-eta/4,1+eta/4), une bande de chaînes à égalité, disjointe des bandes majoritaires. Chaque chaîne de résidu physique rho contient huit représentants, aux positions rho+2j, j=-4,...,3. La cible impose le déplacement +5 pour j<0 et -5 pour j>=0. La borne d'ordre autorise au plus quatre réussites.

Les seules sélections de quatre réussites compatibles avec l'ordre sont

    P = {-4,-3,-2,-1},
    N = {0,1,2,3},
    M1 = {-4,-3,-2,3},
    M2 = {-4,-3,2,3},
    M3 = {-4,1,2,3}.

En effet, une sélection mixte dont les indices les plus proches du centre sont -i et j exige i+j>=5. Elle contient au plus (5-i)+(4-j)=9-i-j points, donc quatre réussites imposent i+j=5 et tous les indices extérieurs correspondants. Les trois possibilités sont (i,j)=(2,3),(3,2),(4,1). Dans chaque sélection mixte, les sorties prescrites des deux points les plus proches du centre coïncident :

    rho-2i+5 = rho+2j-5.

Il faut autoriser cette fusion dans l'automate. La contrainte pour la chaîne mixte est l'ordre non décroissant des positions, et non l'ordre strict. Les deux chaînes majoritaires, en revanche, ont des sorties prescrites distinctes et ne doivent jamais fusionner en leur sein.

### 2. Théorème de couplage

Pour presque tout u∈(eta/2,eta), aucun mot de 19 lettres, à cibles entières arbitraires ou phases continues, ne peut réaliser simultanément les huit réussites des deux chaînes majoritaires réfléchies et l'une des sélections P,N de la chaîne supplémentaire rho=u+c.

Les trois sélections M1,M2,M3 sont chacune accessibles à l'automate couplé pour chaque chambre ouverte du paramètre u. Cette dernière affirmation est locale : une séquence de cibles peut dépendre de u et de la sélection. Elle ne signifie ni qu'un seul mot réussit sur toute la bande, ni qu'un mot améliore les 50%.

Preuve assistée par certificat exact. Pour chaque sélection de quatre représentants de la chaîne supplémentaire, on forme un automate à douze trajectoires avec trois groupes de quatre compteurs directionnels, à budget R=7 et horizon L=19. La position d'un point initial p, de direction prescrite sigma∈{+1,-1}, est p+sigma*(i-2e) à profondeur i. La prochaine lettre détermine simultanément toutes les directions, et les compteurs évoluent comme au §4 unvicies. Chaque compteur reste dans [max(0,i-12), min(i,7)] et vaut 7 au terme. Les deux groupes majoritaires conservent leurs compteurs non décroissants vers l'extérieur. Pour le groupe supplémentaire, les positions relevées restent non décroissantes en j, y compris les égalités ; aucune fusion nécessaire à une sélection mixte n'est écartée. Une fusion de sorties finales différentes ne peut conduire à l'état terminal, car les transitions utilisent toujours la même cible.

À chaque couche, la partition des phases de cible contient toutes les positions possibles des trois groupes et leurs antipodes. Le vérificateur utilise simultanément les cinq sélections candidates dans la construction de cette partition commune ; cette surpartition ne modifie aucun ensemble de successeurs. Pour un u fixé, tous les arcs ouverts sont examinés. Une cible commune est imposée à chaque transition produit. Les points-frontières sont négligeables pour la conclusion en mesure : pour tout mot fixé, les égalités de décision des douze trajectoires concernent seulement un ensemble fini de u, puisque leurs positions ont pente +1 ou -1 sur chaque préfixe de directions.

La partition paramétrique exacte en u se construit comme au §4 unvicies. Les positions possibles ont la forme +/-u+a ou u+c+a, avec a entier de parité i. L'ordre des frontières ne peut changer que par coïncidence modulo Q ou passage à l'origine. Les pentes identiques donnent des comparaisons indépendantes de u ; les autres donnent des coupures de la forme

    u=z+nQ/2+t*c/2, z,n entiers, t∈{-2,-1,0,1,2}.

Les passages à l'origine sont également inclus. À profondeur i<19, les positions initiales ont magnitude <8 et le déplacement a magnitude <=i ; donc les différences de positions ont magnitude <52 et Q>7. Les indices |n|<=12, |z|<=80 couvrent toutes ces comparaisons (y compris les passages à l'origine). On conserve les coupures strictement dans (eta/2,eta) et les deux extrémités. Les huit chambres obtenues sont certifiées par arithmétique affine exacte aux deux bornes Machin de 1/π. La relation de transition est constante sur chaque chambre ouverte, et le milieu suffit pour le calcul.

### 3. Élagage temporel sans perte

Pour limiter le produit d'états, on calcule d'abord les ensembles atteignables par chaque groupe indépendamment, puis les états coaccessibles à sa sortie prescrite par parcours arrière. Tout état d'une composition réussie appartient nécessairement à ces ensembles, puisque la projection de sa trajectoire est un chemin réussi du groupe. On calcule ensuite le produit des deux groupes majoritaires, avec cible commune et le même filtrage individuel, puis sa coaccessibilité à la sortie prescrite des huit points. Enfin on calcule, pour chaque sélection de la chaîne supplémentaire, le produit des deux groupes majoritaires et de cette sélection, en ne gardant que les états dont la projection majoritaire est coaccessible et dont la projection supplémentaire l'est aussi. L'égalité des compteurs à profondeur égale implique l'égalité des positions ; la déduplication et ces filtrages sont exacts pour la question d'atteignabilité. En particulier, les contraintes individuelles ne permettent pas de choisir des cibles indépendantes dans le produit final.

Le certificat donne, dans chacune des huit chambres, la même classification terminale :

| Sélection de la chaîne à égalité | État terminal accessible avec les deux majorités | Maximum d'états simultanés du produit filtré |
|---|---|---:|
| P | non | 116 |
| N | non | 116 |
| M1 | oui | 189 |
| M2 | oui | 140 |
| M3 | oui | 189 |

Cela établit le théorème. □

### 4. Conséquence globale : une amélioration exige des fusions

Pour un mot W de longueur 19, noter A l'ensemble des u∈(eta/2,eta) où les deux chaînes majoritaires réfléchies réussissent intégralement, et B le sous-ensemble de A où la chaîne supplémentaire rho=u+c atteint quatre réussites. Les ensembles sont mesurables, puisqu'un mot fini donne des déplacements constants par morceaux. On a

    1/2 - E(W) <= alpha * lambda(B).

En effet, la borne par chaînes indépendantes donne une mesure maximale de réussite H+w. Pour u∈(0,eta) hors A, les deux chaînes majoritaires réfléchies perdent au moins une réussite par rapport à la somme de leurs maximums ; l'extinction du §4 unvicies couvre la moitié inférieure. Cette perte intégrée est au moins alpha*(eta-lambda(A)). Pour u∈A hors B, la chaîne à égalité rho=u+c perd au moins une réussite par rapport à son maximum quatre. La bande centrale est disjointe des deux bandes majoritaires, et le changement de variable est une translation de pente un. Cette perte supplémentaire est au moins alpha*(lambda(A)-lambda(B)). La réussite totale est donc au plus H+w-alpha*(eta-lambda(B))=H+alpha*lambda(B). □

En particulier, si E(W)<1/2, alors lambda(B)>0. Pour presque tout u∈B, la sélection de quatre réussites est nécessairement mixte par le théorème de couplage. Les deux représentants les plus proches du centre ont des indices -i,j avec i+j=5 ; ils sont initialement séparés de dix unités physiques, et doivent fusionner au plus tard à la fin du mot. La mesure physique de ces résidus de fusion nécessaire est au moins (1/2-E(W))/alpha. C'est une contrainte nouvelle sur une éventuelle amélioration : elle doit combiner des chaînes majoritaires sans collision interne et une famille de chaînes centrales avec fusion prescrite. Elle ne relève pas la borne numérique du §4 unvicies, car les trois sélections mixtes restent accessibles localement. Elle ne résout pas la question de leur compatibilité globale.

### 5. Certificat reproductible (V)

Résultat exécuté : huit chambres, 8 487 088 comparaisons affines, 8 552 arcs de cible de couches, 350 952 états individuels traités, 478 784 états du produit majoritaire, 45 296 états des produits à douze trajectoires, 18 590 792 transitions individuelles, 13 092 792 transitions majoritaires et 179 936 transitions des produits finaux, comptés avec multiplicité. Zéro assertion échouée. Les traces d'atteignabilité et les bornes exactes de chaque chambre sont enregistrées.

Rejeu : node verification/prime_pi/verify_prime_pi_coupled_tie_chain.js. Résultat : results/prime_pi/prime_pi_coupled_tie_chain.json. Certificat enregistré au manifeste. La bande centrale choisie est une décision de recherche, non une exigence normative ; le résultat est spécifique à 5π, L=19 et ce couplage. La preuve de fusion nécessaire est nouvelle, mais l'optimum global et l'existence d'un mot améliorant restent ouverts. Suite : imposer plusieurs sélections mixtes sur différentes chaînes avec les mêmes cibles, ou exploiter l'irréversibilité des fusions pour obtenir une perte quantitative. Référentiel normatif inchangé ; relecture indépendante et antériorité bibliographique non établies.

## 5. Premiers exemples (V)

| p | Module | H_p |
|---:|---|---:|
| 2 | 2π | 3 |
| 3 | 3π | 4 |
| 5 | 5π | 7 |
| 7 | 7π | 10 |
| 11 | 11π | 17 |
| 13 | 13π | 20 |
| 17 | 17π | 26 |
| 19 | 19π | 29 |
| 23 | 23π | 36 |
| 29 | 29π | 45 |
| 31 | 31π | 48 |

Le vérificateur utilise un encadrement strict de 1/π obtenu par la formule de Machin et une série alternée avec bornes entières dirigées. Les décisions de signe sont certifiées par concordance des planchers aux deux bornes ; les trajectoires sont exécutées jusqu'à un point fixe ou un cycle de deux. Le représentant rationnel médian sert à calculer la formule de délai ; les indices ne sont jamais réduits modulo le dénominateur du représentant. Les contrôles de décimation comparent les signes calculés sur les indices dilatés aux signes sur le module réduit.

Banc exécuté : m=1..64 (18 premiers, 45 composés, une référence), 16 448 délais, 915 044 évaluations de transition, 36 120 contrôles de décimation et 63 contrôles de la propriété de divisibilité. Zéro assertion échouée. Ce banc ne couvre pas tous les modules ni tous les indices ; les résultats universels reposent sur les preuves analytiques.

Reproduction : node verification/prime_pi/verify_prime_pi_modules.js

Résultat enregistré : results/prime_pi/prime_pi_modules.json. Certificat enregistré dans ci/fep-replays.json.

## 6. Programme de recherche propre aux premiers (O)

- Comparer les spectres de rang et groupes locaux à pπ à ceux des multiples composites de taille comparable ; distinguer longueur de cycle, ordre global et groupe local.
- Étudier la suite frac(pπ/2) et les fluctuations des délais normalisés sur les premiers, sans déduire une loi empirique de quelques exemples.
- Déterminer si la primalité possède une signature dans la loi F_m à pas unité elle-même, au-delà de la reconstruction du paramètre et de la famille de décimations définie au §4.
- Étudier les relations entre pπ, qπ et pqπ, et la compatibilité des décimations avec les compositions de translations.
- Examiner les copies exactes pπ/(1+jpπ), j>=1, leurs opposés et leurs accumulations sous l'unité ; celles-ci ont le même paramètre intrinsèque α_p, par la rigidité des modules réels.

L'existence de groupes locaux de tailles arbitraires à pπ, les effets propres aux premiers et l'antériorité bibliographique spécifique ne sont pas établis. Ce chapitre constitue une première base de recherche, non une qualification complète.

Sources internes : [modules non entiers à pas unité](FEP_niveau1_modules_non_entiers_pas_unite.md), [rigidité des modules réels](FEP_niveau1_rigidite_modules_reels.md), [modules premiers entiers](FEP_niveau1_modules_premiers.md). Le résultat d'équidistribution utilisé est le critère classique de Weyl ; les démonstrations de la densité, de la dynamique et de la décimation ci-dessus sont indépendantes des bancs finis. Relecture indépendante et rejeu CI distant à confirmer.