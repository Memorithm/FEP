# FEP × Boole A4 — Déficit de localité à l'ordre deux

Note de recherche non normative. Suite d'[A3](FUSION_A3_MARKED_SUBSET_METRICS.md). On conserve les minima c(K,q), g(K,q) et leur différence Delta(K,q)=g-c, en nombre de générateurs élémentaires.

## 1. Théorèmes (D)

Pour tout entier K>=5, en posant m=floor(K/2),

    c(K,2)=m+2,
    c(K,2)<=g(K,2)<=c(K,2)+1.

De plus g(K,2)=c(K,2) pour K impair, pour K divisible par quatre, ainsi que pour K=6,10. Pour les autres K=2 mod 4, K>=14, la borne supérieure est réalisée par un élément local de rang quatre et d'ordre deux. Le certificat fini établit g=c+1 pour K=14,18,...,58 ; l'exclusion symbolique du §5 étend ensuite cette égalité à tous les modules de cette classe (DA). Pour K<=4, l'ordre deux est absent (chapitre 17).

### 1.1. Borne inférieure cyclique

Supposons un mot de longueur L<=m+1 possédant un cycle de deux points. Utiliser le relèvement monotone entier du §1 d'A2. La permutation échange les deux points, donc son enroulement signé est impair et non nul. La somme des déplacements des deux points est un multiple impair de K, de valeur absolue <=2L<3K. Elle est donc K ou -K. Par réflexion et conjugaison par translation, on peut prendre les positions initiales 0,a avec 0<a<K, les sorties relevées a,K. En effet, sur la suite ordonnée périodique des deux points, l'enroulement +1 impose exactement cette permutation relevée.

Le déplacement de chaque point est au plus L, donc a et K-a sont <=L. À profondeur i, poser E_x=i-x_i et E_y=i-(y_i-a). Les incréments élémentaires étant <=1, ces déficits sont non décroissants, avec valeurs finales L-a et L-K+a. Par conséquent

    K-L <= y_i-x_i = a+E_x-E_y <= L.

Si K=2m+1, cet intervalle est inclus dans [m,m+1] ; si K=2m, il est inclus dans [m-1,m+1]. Or les positions donnant +1 pour un même centre constituent un arc de h=floor((K-1)/2) points consécutifs ; deux tels points ont une séparation circulaire minimale <=h-1. Les intervalles ci-dessus excluent cette possibilité. Aucune lettre ne peut donc faire avancer les deux points simultanément de +1. La somme de leurs déplacements par lettre est <=1, et la somme totale <=L<K, contradiction. Ainsi c>=m+2.

### 1.2. Construction cyclique optimale

Noter [b..c] le mot des cibles consécutives b,b+1,...,c, réduites modulo K.

Pour K=2m+1>=5, partir des deux points relevés 0,m+2. Le mot [m..2m+1] donne au premier +1 à chaque lettre ; au second -1,0, puis m fois +1. En effet, après la première lettre la distance est m, après la seconde m-1 ; le centre est ensuite toujours à distance m du premier et 1 du second. Les sorties sont m+2,K, donc un échange. Pour K=2m>=8, le mot [m-1..2m] part des mêmes points 0,m+2. Les deux premières lettres donnent +1 au premier et -1 au second ; la distance passe de m+2 à m puis m-2. Les m lettres suivantes donnent +1 aux deux : le centre est à distance m-1 du premier et 1 du second. Les sorties sont encore m+2,K. Dans la première lettre, la distance dirigée du second vers le centre est -3, autorisée puisque m>=4. Pour K=6, le mot (2,3,5,0,1) échange 0 et 1, comme le montre le rejeu direct. Toutes ces constructions ont m+2 lettres. □

## 2. Constructions locales universelles (D)

On donne les mots suivants, avec t=floor(K/4), m=floor(K/2). Tous les centres sont réduits modulo K, y compris les centres négatifs.

| Domaine | Mot | Longueur | Rang |
|---|---|---:|---:|
| K=4t+1, t>=1 | [2t..3t] [t-1..2t-1] | m+2 | 2 |
| K=4t+3, t>=1 | [2t+1..3t+1] 0 [t..2t] | m+2 | 2 |
| K=4t, t>=3 | [2t-1..3t-2] (t-3) (3t) [t-1..2t-2] | m+2 | 2 |
| K=4t+2, t>=3 | [2t-1..3t-2] (t-5) (3t) (3t+1) [t-2..2t-2] | m+3 | 4 |

Les cas restants K=6,8,10 ont respectivement pour mots (2,3,5,0,1), (3,4,5,0,1,2), (5,5,6,0,1,2,3), tous de longueur m+2 et de rang deux, échangeant les points de leur image.

### 2.1. Calcul fermé d'un bloc de cibles consécutives

Pour un bloc de n>=1 lettres commençant en b, mettre y=(x-b) mod K dans [0,K-1]. Dans le repère mobile à l'étape i, y_i=(x_i-b-i) mod K ; son évolution est y -> (T_0(y)-1) mod K. Sur 1<=y<=h, elle retranche deux ; à zéro elle envoie sur K-1, qui est fixe ; sur la moitié opposée strictement au-delà de K/2 elle est l'identité. Pour K pair, à y=m elle retranche un, puis les itérations suivantes suivent la première branche. Par induction, le résultat du bloc est (b+n+z) mod K où

    z=K-1                      si y=0,
    z=y-2n si y>=2n, K-1 sinon  si 0<2y<K,
    z=m+1-2n si m+1>=2n, K-1 sinon si 2y=K,
    z=y                        si 2y>K.

Dans la seconde et la troisième ligne, l'éventuel passage par zéro est suivi à la lettre suivante du passage à K-1. La formule est exacte pour toute longueur n.

### 2.2. Vérification analytique des images et de la permutation

Les ensembles ci-dessous sont exprimés modulo K ; les intervalles sont entiers et un intervalle dont la borne inférieure dépasse la supérieure est vide. En appliquant la formule de bloc puis les lettres isolées, on obtient les images intermédiaires suivantes à partir du cercle entier.

* K=4t+1 : après le premier bloc, [t+1,3t] ; après le second, {0,2t-1}. Les images successives de 0 sont t+1,2t-1 ; celles de 2t-1 sont 3t,0. L'image finale est donc échangée.
* K=4t+3 : après le premier bloc, [t+1,3t+1] ; après la lettre 0, [t,2t] union [2t+3,3t+2] ; après le dernier bloc, {0,2t}. Les trajectoires des deux points sont 0 -> t+1 -> t -> 2t et 2t -> 3t+1 -> 3t+2 -> 0.
* K=4t, t>=3 : après le premier bloc, [t,3t-2] union {3t}. Après t-3, l'image est [t-1,3t-5] union {3t-3,3t-1,3t+1}. Après 3t, elle est {t-2,t} union [t+2,3t-4] union {3t-2,3t}. Après le dernier bloc, elle est {0,2t-2}. Les deux trajectoires sont 0 -> t -> t-1 -> t-2 -> 2t-2 et 2t-2 -> 3t-2 -> 3t-1 -> 3t -> 0.
* K=4t+2, t>=3 : après le premier bloc, [t-1,3t-1] union {3t+1}. Après t-5, l'image est [t-2,3t-6] union {3t-4} union [3t-2,3t] union {3t+2}. Après 3t, elle est {t-3,t-1} union [t+1,3t-5] union {3t-3,3t-1,3t,3t+1}. Après 3t+1, elle est {t-4,t-2} union [t+2,3t-4] union {3t-2,3t,3t+1}. Après le dernier bloc, elle est {0,2t-3,2t-2,4t+1}. Les quatre trajectoires aux frontières de blocs sont

      0      -> t      -> t-1  -> t-1  -> t-2  -> 2t-2
      2t-3   -> 3t-3   -> 3t-2 -> 3t-1 -> 3t   -> 4t+1
      2t-2   -> 3t-2   -> 3t-1 -> 3t   -> 3t+1 -> 0
      4t+1   -> t-1    -> t-2  -> t-3  -> t-4  -> 2t-3

  Les deux échanges sont (0,2t-2) et (2t-3,4t+1). Cette permutation de rang quatre est d'ordre deux, pas quatre.

Dans tous les cas, la restriction à l'image finale est bijective et d'ordre deux ; le mot représente directement un élément d'un groupe local. Le critère d'A3 donne donc la borne supérieure universelle, et la borne cyclique inférieure donne l'égalité g=c dans les trois premières familles et les trois petits cas. □

## 3. Exclusion exacte pour les modules K=2 mod 4 (V)

Pour K=14,18,...,58, on montre par exploration finie qu'aucun mot de longueur L=m+2 ne représente un élément local d'ordre deux. La borne supérieure précédente prouve alors g=m+3.

Un élément local d'ordre deux contient un cycle de deux points (la restriction à son image est une permutation non identique d'ordre deux). À la longueur L<K, le relèvement et la réflexion permettent de ramener ce cycle à 0,a -> a,K, avec enroulement +1. On peut choisir le point de départ de manière que 1<=a<=m : échanger le rôle des deux points et translater change a en K-a, en conservant l'enroulement positif et la localité. La contrainte de déplacement donne a>=K-L=m-2. On n'a ainsi que trois valeurs initiales de a à traiter.

Pour chaque a, parcourir tous les mots de longueur L avec l'état (i,x,y,F), où x,y sont les positions relevées courantes et F la table complète des images depuis le début du mot. À chaque lettre, éliminer uniquement une collision modulo K des deux points marqués, ou l'impossibilité d'atteindre a,K en au plus L-i lettres selon le déplacement maximal d'une unité par lettre. La déduplication d'états complets identiques est exacte : les lettres futures ont les mêmes effets sur ces quatre coordonnées. À profondeur L, pour chaque état dont les positions relevées sont a,K, on vérifie la non-bijectivité de F sur son image. Cette recherche couvre toute transformation locale candidate, après conjugaison. Elle n'est ni une recherche aléatoire ni un test limité aux mots de la construction.

| K | c(K,2) | g(K,2) |
|---:|---:|---:|
|14|9|10|
|18|11|12|
|22|13|14|
|26|15|16|
|30|17|18|
|34|19|20|
|38|21|22|
|42|23|24|
|46|25|26|
|50|27|28|
|54|29|30|
|58|31|32|

La conjecture précise à ce stade est Delta(K,2)=1 pour tout K=2 mod 4, K>=14. Elle ne découle pas des seules constructions, et l'exclusion finie ne prouve pas cette loi générale. Le §5 en donne la résolution uniforme par certificat symbolique. Pour l'ordre deux, en revanche, la majoration universelle Delta<=1 est démontrée et atteinte dès K=14, donc sup_(K>=5) Delta(K,2)=1.

## 4. Certificat et portée (V)

Le banc vérifie directement les constructions cycliques et locales pour les 297 modules 5..301, soit 46552 étapes de mots. Il compare le calcul fermé du bloc aux applications élémentaires sur tous les points de 363528 cas (deux longueurs t,t+1 et quatre centres par module). Les douze exclusions exactes ont traité 776072 états dédupliqués, 879892 extensions admissibles et 33226 visites terminales avec échange des points. Zéro assertion échouée.

Rejeu : node verification/boolean/verify_order_two_locality.js. Certificat : results/boolean/order_two_locality.json. Les preuves analytiques de c et de la majoration de g sont indépendantes de la borne 301. Les exclusions g=c+1 sont finies jusqu'à 58. Aucun résultat pour le déficit universel aux ordres q>=3 ne découle du théorème d'ordre deux. Les mots de rang quatre montrent pourquoi imposer un rang égal à l'ordre serait une restriction injustifiée pour la métrique locale. Le choix de l'ordre deux est une décision de recherche ; aucune intégration externe, aucun entraînement IA et aucune modification du référentiel normatif. Relecture indépendante et antériorité bibliographique non établies.

## 5. Classification universelle de la congruence 2 modulo 4 (DA)

La conjecture restante du §3 est résolue par une réduction analytique à trois formes de mots, suivie d'un certificat symbolique exact sans borne supérieure sur K.

**Théorème (DA).** Pour tout K=4t+2, t>=3, on a g(K,2)=c(K,2)+1=2t+4. Ainsi, sur tous les modules entiers K>=5,

    c(K,2)=floor(K/2)+2,
    Delta(K,2)=1 si K=2 mod 4 et K>=14,
               0 sinon,
    g(K,2)=c(K,2)+Delta(K,2).

La partie nouvelle est l'exclusion de tout élément local d'ordre deux à longueur cyclique minimale pour K=4t+2. Le témoin à la longueur suivante est celui du §2 (rang quatre). Les résultats de ce paragraphe sont sous statut DA : preuve analytique de la réduction et exclusion paramétrique assistée par ordinateur, à relire indépendamment.

### 5.1. Forme normale de tous les mots cycliques minimaux pairs (D)

Poser K=2m, m>=7, L=m+2. Supposer un mot W de longueur L avec un cycle de deux points. Comme au §1, la somme des déplacements des deux points est +K après réflexion éventuelle (enroulement impair et |somme|<=2L<3K). Par translation et choix d'un point initial, le cycle relevé s'écrit 0,a -> a,K. Les déficits E_x,E_y de déplacement par rapport à +1 sont non décroissants et leur somme finale est 2L-K=4. À toute profondeur, le même argument qu'au §1 impose

    m-2 <= y_i-x_i <= m+2.

Il existe au moins une lettre où les deux points avancent de +1, car sinon la somme totale serait <=L<K. Deux points ne peuvent avancer simultanément de +1 que si leur séparation circulaire minimale est <=m-2. Dans l'intervalle de distances ci-dessus, cela impose exactement les deux distances m-2 et m+2. Pour l'une ou l'autre, la cible permettant le double +1 est unique.

On peut effectuer une rotation cyclique du mot afin de commencer à une telle lettre, puis choisir et translater les deux points du cycle de sorte que leur distance initiale soit m-2. Les points périodiques sont transportés bijectivement par le préfixe lors d'une rotation du mot : pour W=UV, si les applications des deux facteurs sont A,B, alors A entrelace B∘A et A∘B ; sur les ensembles périodiques, A et B sont injectives et fournissent des bijections inverses à une permutation près. En particulier, le nombre de points périodiques est invariant sous rotation du mot. La somme signée des déplacements sur les deux points du cycle est elle aussi inchangée : chaque étape du parcours circulaire des deux trajectoires contribue une fois. **Le rang et la localité ne sont pas supposés invariants sous rotation du mot.**

Dans cette normalisation, le déplacement prescrit du second point est m+2=L : il avance donc de +1 à chaque lettre. Le premier point a un déficit total de quatre. La distance entre les deux points est m-2+E_x ; elle est non décroissante. Les lettres à double +1 ne peuvent donc intervenir qu'avant le premier déficit ou après le dernier, aux deux distances extrêmes. Les lettres à déficit strictement positif sont consécutives. En effectuant une rotation supplémentaire jusqu'à la première de ces lettres, en échangeant les points à la couture du cycle si nécessaire, et en translatant de nouveau, on peut prendre 0,m-2 comme positions initiales. Les doubles +1 forment alors un seul bloc terminal. Cela suit aussi directement de la normalisation à la première lettre de déficit : la distance y-x vaut encore m-2 avant cette lettre, le second point doit avancer +1 pendant tout le mot tourné.

À une lettre exceptionnelle, le déficit du premier point est 1 (immobilité) ou 2 (recul), et la somme des déficits vaut 4. Lorsque le déficit cumulé vaut 2, les points sont antipodaux ; immobiliser l'un impose une cible égale à l'un des deux points, immobilisant aussi l'autre, impossible. Les seules suites de déficits sont donc (2,2), (1,1,2), (1,2,1). En appliquant la règle élémentaire aux deux positions à chaque lettre, on obtient les formes suivantes (les variables p,q sont des entiers, les cibles réduites modulo K) :

| Type | Bloc exceptionnel E | Domaine des centres | Nombre j de lettres |
|---|---|---|---:|
| 0 | (p,q) | m+1<=p<=2m-3, m<=q<=2m-2 | 2 |
| 1 | (m,m,q) | m+1<=q<=2m-1 | 3 |
| 2 | (m,q,2m-1) | m+1<=q<=2m-2 | 3 |

Après E, les positions relevées sont j-4,m-2+j ; leur distance est m+2. Pour un double +1, l'unique centre est x+1 modulo K, et à la lettre suivante ce centre avance d'une unité. Le bloc terminal B est donc [j-3..m-2], de longueur n=m+2-j. Toute transformation ayant un cycle d'ordre deux à longueur minimale est conjuguée par translation et éventuellement réflexion à une rotation cyclique d'un mot E B de ce tableau. La réciproque est vraie pour la possession du cycle, en suivant les déplacements marqués ; elle ne revendique pas la localité. □

### 5.2. Réduction de la localité au rang deux (D)

La formule du bloc consécutif du §2.1 donne, pour B, l'image exacte J=[0,m-2]. En effet n=m ou m-1 et m+1-2n<0 pour m>=7, donc les branches mobiles du premier demi-cercle sont complètement absorbées dans le point de bord ; la moitié opposée fournit l'intervalle indiqué. Le mot canonique E B a une image incluse dans J et permute les deux extrémités 0,m-2. Par monotonie de son relèvement, l'image relevée de tout point de J appartient à [m-2,2m], puisque les sorties relevées des extrémités sont m-2,2m. Comme l'image modulo K est incluse dans J, seules les deux extrémités sont possibles sur J. Le carré de la transformation a donc exactement deux points dans son image. Il n'y a que deux points périodiques, lesquels forment le cycle marqué.

Toute rotation cyclique de E B possède également exactement deux points périodiques, par l'argument de transport du §5.1. Une transformation appartient à un groupe local si et seulement si son image est entièrement périodique (A3). Pour ces mots, cela équivaut donc à avoir rang deux. Il suffit d'exclure le rang deux de **toutes** les rotations, et non seulement du représentant canonique.

### 5.3. Localisation des coutures candidates (D)

Pour des transformations F,G sur K points, rang(G∘F)>=rang(G)+rang(F)-K, car supprimer K-rang(F) entrées du domaine de G supprime au plus autant de points de son image. Une lettre T_b a rang K-2 ; sa précomposition ou postcomposition fait donc perdre au plus deux au rang. Tout bloc de cibles consécutives, même de longueur zéro (identité), a rang au moins m-1 : pour une longueur positive, la moitié opposée strictement au-delà de m fournit m-1 images distinctes dans le repère mobile.

Une rotation coupant à l'intérieur de E s'écrit E_2 B E_1 ; son rang vaut au moins m-1-2j. Pour m>=11 et j<=3, cette borne est >=4, donc ces coutures sont exclues.

Une rotation coupant B après s lettres s'écrit C E A, avec A le préfixe de B de longueur s et C le suffixe de longueur c=n-s. En partant du rang de C et en ajoutant E,A, ou du rang de A et en précomposant par E,C, on obtient les deux bornes

    rang(C E A)>=m-1-2(j+s),
    rang(C E A)>=m-1-2(j+c).

Ici l'ordre de composition est celui des mots, lu de gauche à droite. Si le rang vaut deux, les deux inégalités imposent s,c>=(m-3-2j)/2. Pour m=2t+1, on obtient

    s=t+delta, -1-j<=delta<=4.

Cela laisse seulement huit valeurs de delta pour le type 0 (j=2), neuf pour chacun des types 1 et 2 : 26 familles paramétriques, quel que soit t>=5. Dans ces familles, s et c sont strictement positifs. Les deux points périodiques au moment de la couture sont

    a=s+j-4, z=m+s+j-2.

Ils sont dans [0,K-1] pour t>=5 et les delta indiqués. Le mot tourné C E A échange ces deux points. Si son rang vaut deux, **tout** point d'entrée doit donc être envoyé sur a ou z.

### 5.4. Exclusion symbolique des 26 familles (DA)

Le vérificateur représente les expressions affines en trois paramètres entiers (t,p,q) par quatre coefficients entiers, avec m=2t+1 et K=4t+2. Pour les types 1 et 2, p=0 est imposé comme paramètre auxiliaire inutilisé. Les contraintes initiales sont t>=5 et les bornes du tableau §5.1. Aucun plafond sur t,p,q n'est introduit.

Pour chaque type et chaque delta admissible, le certificat suit symboliquement le mot C E A sur un ensemble de points d'entrée affines. Il utilise exactement la règle élémentaire et la formule fermée des blocs consécutifs du §2.1. À chaque embranchement (comparaison de phase, réduction modulo K, absorption d'un bloc), il ajoute les contraintes linéaires correspondantes à la cellule de paramètres et propage l'expression affine du résultat. Les égalités sont représentées par deux inégalités ; une comparaison stricte d'expressions entières A>B est codée A-B>=1, ce qui conserve tous les paramètres entiers. La réduction modulo K énumère les quotients -2..2 ; avant chaque réduction, deux tests d'infaisabilité certifient que l'expression à réduire est >=-2K et <3K pour tous les paramètres entiers de la cellule. La positivité des longueurs de blocs est également vérifiée. Le rejeu symbolique vérifie d'abord les deux sorties prescrites a->z et z->a.

Les systèmes de contraintes sont testés par élimination exacte de Fourier-Motzkin sur les rationnels. Une contrainte est une forme affine >=0. Pour éliminer une variable, conserver les contraintes de coefficient nul et combiner chaque contrainte de coefficient positif avec chaque contrainte de coefficient négatif, en les multipliant par des entiers positifs afin d'annuler la variable. Les combinaisons sont des conséquences nécessaires ; en l'absence de borne inférieure ou supérieure, aucune combinaison de paire n'est nécessaire. Après élimination de toutes les variables, une constante négative prouve l'infaisabilité. Les simplifications divisent par le PGCD positif et suppriment uniquement les contraintes redondantes de même partie linéaire en conservant la plus stricte. Toute cellule rationnellement infaisable est impossible sur les entiers ; une cellule rationnellement faisable peut éventuellement ne contenir aucun entier, mais elle est conservée. Ainsi aucune hypothèse de faisabilité entière ni aucun arrondi flottant d'optimisation ne sont utilisés. Les multiplications et additions de coefficients sont contrôlées dans le domaine des entiers exacts JavaScript, et l'ordre des éliminations est déterministe.

Pour chaque point test, on garde seulement les cellules dans lesquelles sa sortie vaut a ou z, en ajoutant l'égalité correspondante. C'est une condition nécessaire au rang deux. Les points testés sont, dans l'ordre, les voisins a-2,a-1,a+1,a+2,z-2,z-1,z+1,z+2, puis des points de repère supplémentaires si nécessaire. Pour les 26 familles, les cellules sont toutes éliminées après au plus les six premiers points de cette liste. Ces points sont une décision de construction du certificat ; l'exclusion ne repose pas sur une extrapolation de valeurs numériques de t. Le certificat n'a pas besoin de classifier le rang exact des mots non locaux : montrer que chacun a au moins une troisième image suffit.

| Type | Valeurs de delta | Familles examinées | Familles subsistantes |
|---|---|---:|---:|
| 0 | -3..4 | 8 | 0 |
| 1 | -4..4 | 9 | 0 |
| 2 | -4..4 | 9 | 0 |

Il en résulte qu'aucune rotation de mot minimal d'ordre deux n'est locale pour t>=5. Pour t=3,4 (K=14,18), le certificat parcourt séparément les trois formes normales, toutes leurs valeurs entières de centres et toutes les rotations, et vérifie exactement deux points périodiques et rang au moins trois. Ces deux exclusions sont aussi couvertes indépendamment par le banc A4 du §3. La borne supérieure de la section 2, à longueur m+3, conclut la classification. □

### 5.5. Certificat reproductible (V)

Rejeu : node verification/boolean/verify_order_two_symbolic_exclusion.js. Certificat : results/boolean/order_two_symbolic_exclusion.json.

Banc exécuté : 26 familles symboliques, 42630 tests de faisabilité rationnelle, 357916 combinaisons d'élimination, 32716 embranchements, 9914 contrôles de couverture et de sorties marquées, 90 étapes de filtrage par point test, au plus 12 cellules subsistantes à une étape, aucune cellule finale. Les deux petits modules représentent 98 mots sous forme normale et 1008 rotations, 10458 étapes de rejeu direct ; rang minimal trois dans chaque type. Zéro assertion échouée.

La classification de Delta(K,2) est maintenant complète pour tous les modules entiers. Le certificat est uniforme en t et ne dépend pas d'une extrapolation du banc jusqu'à 58 ou 301. Il ne prouve pas la conjecture Delta(K,q)<=1 pour q>=3. Relecture indépendante et antériorité bibliographique non établies ; référentiel normatif inchangé.
