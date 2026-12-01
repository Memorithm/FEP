# FEP — Annulation restreinte par l'augmentation et renforcement des valuations à toute hauteur

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0 niveau 1, 2026-12-01. Suite directe de la PR #41. D : démonstration ; DA : démonstration avec certificat symbolique exact ; V : calcul fini. Recherche exclusivement algébrique des briques élémentaires. Loi de phase et noyau consolidé inchangés.

## 1. Résultats principaux (D/DA)

Soit K≥4, V=Z^K, W=ker epsilon, epsilon(e_i)=1, T_h l'arbre parfait à n=2^h feuilles, B_h=E_(T_h) N_n, et a_h(K) la valuation binaire minimale des coefficients entiers non nuls de B_h. Sur Z on utilise des vecteurs à support fini et on définit la même valuation minimale.

La PR #41 a démontré B_h mod 2=0 dès h=4 sur le cycle et dès h=3 sur Z. Nous établissons ici une différence supplémentaire entre parités du module :

**Pour tout K pair ≥4, B_3 mod 2 s'annule sur W_F2^⊗8, où W_F2=ker epsilon sur F_2. Pour tout K impair ≥21, cette restriction n'est pas nulle.**

L'annulation de la restriction n'est pas l'annulation de B_3 sur tout le domaine. Pour K impair 5..19, la classification de la restriction n'est pas donnée ici. L'assertion positive et les contre-exemples se transposent à toute extension de F_2.

En outre les nouvelles bornes uniformes à toute hauteur sont :

- K impair, h=4t+r, 0≤r<4 : a_h(K) ≥ 2^r(16^t−1)/15.
- K pair, h=1+3t+r, 0≤r<3 : a_h(K) ≥ 2^r(8^t−1)/7.
- Z, h=3t+r, 0≤r<3 : a_h(Z) ≥ 2^r(8^t−1)/7.

Les entiers t,r sont non négatifs ; pour K pair h=0, a_0=0. Ces bornes améliorent le doublement simple de la PR #41. Elles s'appliquent à chaque facteur de Smith de B_h sur le cycle, puisque la matrice entière est divisible par la puissance de 2 correspondante. Il ne s'agit pas de formules d'égalité des valuations ni d'une classification complète des facteurs.

## 2. Annulation sur le sous-espace d'augmentation nulle (DA)

Dans l'algèbre commutative de caractéristique 2 de la PR #41, dont les générateurs sont de carré nul, reprenons Q(x)=x⋆x pour les vecteurs dont les coordonnées appartiennent à l'idéal sans terme constant. Écrire S(x)=epsilon(x), A_i(x)=sum_(j=1)^l x_(i+j), K=2m+e, l=m+e−1. Les récurrences démontrées dans la PR #41 donnent, sous la seule hypothèse supplémentaire S(x)=0,

q_(h+1,i)=y_(h,i−1)+y_(h,i+1)+z_(h,i)+z_(h,i+1),
w_(h+1,i)=y_(h,i)+y_(h,i+1)+y_(h,i+l)+y_(h,i+l+1)+z_(h,i+1)+z_(h,i+l+1),

où q_(h,i)=(Q^h(x))_i, w_(h,i)=A_i(Q^h(x)), y_(h,i)=q_(h,i)w_(h,i), z_(h,i)=q_(h,i)q_(h,i+m) pour K pair et zéro sinon. Initialement q_(0,i)=x_i, w_(0,i)=A_i(x). Les termes en S sont tous nuls, y compris au niveau 0. En particulier, S(Q(x))=0 conserve cette restriction.

Le certificat exact reprend la représentation des indices formels am+b, avec 2m=−e, et des générateurs de carré nul. Il impose S=0 avant de dérouler les récurrences. Les fenêtres initiales proviennent de A_0=A, A_m=A+x_0+[e=0]x_m et A_(i+1)=A_i+x_(i+1)+x_(i+l+1). Les additions sont des différences symétriques de monômes, et un produit contenant deux fois un générateur est nul. Comme dans la PR #41, une spécialisation de générateurs formels à des coordonnées qui coïncident pour un petit module demeure un homomorphisme bien défini.

Les nombres de monômes de q_(h,0) après réduction complète sont :

| Cadre, S=0 | h=1 | h=2 | h=3 | h=4 |
|---|---:|---:|---:|---:|
| K pair | 7 | 46 | 0 | 0 |
| K impair | 5 | 23 | 71 | 0 |
| Z | 3 | 2 | 0 | 0 |

Pour la droite, la fenêtre est A_i=sum_(j>i)x_j, et la récurrence ne contient ni termes antipodaux ni les deux termes de l'autre bord de la fenêtre finie. Le certificat donne de nouveau l'annulation à h=3. Le résultat essentiel nouveau est q_(3,0)=0 pour K pair sous S=0 ; par translation, Q^3(x)=0 sur tous les vecteurs admissibles d'augmentation nulle. Il s'agit d'une identité formelle, indépendante de la valeur de m, et non d'une extrapolation de modules numériques.

Pour des vecteurs w_1,...,w_8∈W_F2, posons x=sum_j t_j w_j dans F_2[t_1,...,t_8]/(t_j²). Alors S(x)=0. L'extraction du coefficient de t_1...t_8 dans Q^3(x) donne B_3(w_1⊗...⊗w_8), par la même partition des étiquettes que dans la PR #41, et par multilinéarité. Le résultat nul démontre l'annulation restreinte pour tout K pair ≥4. □

## 3. Contre-exemple paramétré sur les modules impairs (DA)

Les 71 monômes de q_(3,0) dans l'algèbre formelle impaire à S=0 ne suffisent pas à eux seuls à garantir la non-annulation dans un module concret : les générateurs formels peuvent être liés. Nous construisons donc une spécialisation qui préserve un monôme de degré 8.

Le certificat contient exactement une occurrence non nulle du monôme

A x_0 x_(-1) x_m x_(m+1) x_(-2) x_(-3) x_(m−2).

Les coordonnées formelles utilisées par le certificat appartiennent aux deux plages b et m+b, |b|≤4. Pour K=2m+1, m≥10, ces plages sont disjointes modulo K ; les deux phases auxiliaires 5 et u=K−5 en sont exclues. La phase 5 appartient à l'arc positif de 0, tandis que u n'y appartient pas.

Dans l'ordre des huit facteurs du monôme, attribuons les variables t_1,...,t_8. Poser x=sum_j t_j w_j, avec les huit contrastes binaires suivants :

w_1=e_5+e_u,
w_2=e_0+e_u,
w_3=e_(K−1)+e_u,
w_4=e_m+e_5,
w_5=e_(m+1)+e_u,
w_6=e_(K−2)+e_u,
w_7=e_(K−3)+e_u,
w_8=e_(m−2)+e_5.

Chaque w_j a augmentation nulle. Les sept coordonnées formelles du monôme sont exactement t_2,...,t_8 ; toutes les autres coordonnées formelles valent zéro. La fenêtre positive A_0 vaut t_1 : les contributions de t_4 et t_8 apparaissent deux fois, les autres t_j (j≥2) n'y figurent pas. Les deux auxiliaires assurent la compensation S(x)=0 sans interférer avec les coordonnées formelles.

La forme q_(3,0) est homogène de degré 8. Après cette substitution, seul le monôme sélectionné contribue au produit t_1...t_8, avec coefficient 1. Par extraction, la coordonnée 0 de B_3(w_1⊗...⊗w_8) est égale à 1 sur F_2. Cette construction est valable pour tout module impair K≥21. Le vérificateur recoupe directement la famille sur les 41 modules impairs K=21..101. □

Ce résultat établit une distinction intrinsèque entre la géométrie des cycles pairs et impairs pour la restriction à W. Il ne prétend pas que tous les modules impairs plus petits possèdent le même comportement.

## 4. Composition de blocs et propagation des valuations (D)

### 4.1 Identité générale de composition

Soit R=Z[t_1,...,t_N]/(t_1²,...,t_N²), N=2^(h+r), et x=sum_j t_j e_(a_j). Définissons P_0(x)=x et P_(s+1)(x)=P_s(x)⋆P_s(x), avec les coefficients dans R.

Le coefficient de chaque monôme carré libre de degré 2^s dans P_s(x) est exactement la colonne de B_s correspondant au sous-ensemble des étiquettes du monôme. En effet, le produit bilinéaire partitionne le sous-ensemble en deux moitiés ordonnées ; par induction, toutes les permutations de ces étiquettes sont comptées une fois. Les monômes avec répétitions de variables sont nuls par construction. L'augmentation du coefficient est (2^s)!. Cette identité entière ne repose pas sur une division par le nombre de permutations.

On a donc P_(h+r)(x)=P_r(P_h(x)). Si toutes les colonnes de B_h sont divisibles par 2^b, alors P_h(x)=2^b U avec U entier dans R, et

P_(h+r)(x)=2^(2^r b) P_r(U).

Le même coefficient de degré maximal dans P_r(U) est une somme sur les partitions des N étiquettes en 2^r blocs non ordonnés de taille 2^h : la symétrisation B_r porte sur les sorties des blocs, chacune pondérée par les colonnes normalisées B_h/2^b. Cette description se vérifie en associant à chaque permutation globale ses blocs consécutifs de taille 2^h et ses permutations internes. Par multilinéarité, si B_r est divisible par 2^c, toutes ces contributions le sont. On obtient la borne générale pour un K fixé :

a_(h+r) ≥ 2^r a_h + a_r.

La preuve vaut aussi sur Z avec les supports finis. Elle implique le doublement ordinaire en prenant r=1 et a_1≥0.

### 4.2 Gain supplémentaire pour les modules pairs

Pour K pair, supposons h≥1 et b≤a_h avec b<2^h−1. Le coefficient de chaque monôme de U=P_h/2^b a augmentation (2^h)!/2^b, paire puisque v_2((2^h)!)=2^h−1. Après réduction de R modulo 2, U possède donc une augmentation nulle. Ses coordonnées sont homogènes de degré positif, et leur carré est nul.

L'application P_3 sur U réduit modulo 2 à Q^3 sur U, identiquement nulle par §2. Par conséquent

a_(h+3) ≥ 8b+1.

Cette conclusion est valable pour toute borne admissible b, même si la valuation exacte a_h est inconnue. On ne suppose pas que l'augmentation de B_h/2^a_h est toujours paire : le test b<2^h−1 est explicite. Pour les bornes choisies ci-dessous il est toujours satisfait.

### 4.3 Bornes fermées

Sur K impair, partir de h=0, b=0 et appliquer la récurrence de blocs r=4 avec a_4≥1 (PR #41). Aux hauteurs 4t, on obtient b_(4t)≥(16^t−1)/15, puis le doublement r fois donne 2^r(16^t−1)/15.

Sur K pair, partir de h=1, b=0. Appliquer §4.2 tous les trois niveaux : b_(1+3(t+1))=8b_(1+3t)+1. Par induction b_(1+3t)=(8^t−1)/7, puis doublement r fois. La borne reste strictement inférieure à 2^h−1, comme le montre directement sa forme (2^(h−1)−2^r)/7. La condition d'augmentation est donc conservée.

Sur Z, utiliser a_3≥1 (PR #41) et la composition générale par blocs de hauteur 3 à partir de h=0. On obtient (8^t−1)/7 aux hauteurs 3t, puis le facteur 2^r.

Ces trois suites ont été vérifiées en arithmétique entière exacte jusqu'à h=64 pour contrôle, mais leur validité à toute hauteur découle de l'induction précédente. Voici quelques valeurs :

| h | n | K impair | K pair | Z |
|---:|---:|---:|---:|---:|
| 4 | 16 | 1 | 1 | 2 |
| 6 | 64 | 4 | 4 | 9 |
| 7 | 128 | 8 | 9 | 18 |
| 8 | 256 | 17 | 18 | 36 |
| 10 | 1024 | 68 | 73 | 146 |
| 12 | 4096 | 273 | 292 | 585 |

Le diviseur garanti est 2 élevé à la valuation indiquée. En fonction de n, les bornes s'écrivent (n−2^r)/15, (n/2−2^r)/7 et (n−2^r)/7 respectivement. Elles sont asymptotiquement n/15, n/14 et n/7 à un terme borné près. Ces taux concernent uniquement des bornes inférieures, pas la croissance exacte des valuations. □

## 5. Deux encadrements à l'ordre 16 (V)

La question de l'optimalité de a_4≥1 sur le cycle reste ouverte. Deux témoins exploratoires, recoupés par calcul exact modulo 32 avec la loi originale, donnent néanmoins des bornes supérieures :

- K=31, entrées (3,4,5,6,7,8,9,10,12,16,17,20,21,22,23,28) : le coefficient de phase 22 vaut 20 modulo 32, donc a_4(31)≤2. Avec la PR #41, 1≤a_4(31)≤2.
- K=32, entrées (3,4,6,7,8,9,12,13,15,21,22,23,24,26,27,30) : le coefficient de phase 6 vaut 8 modulo 32, et a_4(32)≤3. Ainsi 1≤a_4(32)≤3.

La valuation de chaque colonne est exactement celle annoncée pour ces deux témoins, puisque tous leurs autres coefficients sont divisibles par la même puissance de 2, comme le montre leur sortie modulo 32. Il ne s'agit pas du minimum parmi toutes les colonnes. Aucun témoin de valuation 1 n'a été obtenu dans l'exploration finie menée ici ; cela n'établit pas l'annulation universelle modulo 4. La recherche exploratoire large en calcul modulaire a atteint une limite de temps et n'est pas comptée comme vérification réussie.

## 6. Contrôles indépendants et reproductibilité (V/DA)

Le vérificateur contient le certificat de formes normales à S=0 (106844 produits symboliques), le contrôle du monôme impair et des plages de coordonnées, et un second évaluateur des colonnes à partir des sous-ensembles étiquetés. Celui-ci n'utilise ni fenêtres ni formes symboliques et applique directement la loi de phase aux deux orientations de chaque bipartition. Les entrées peuvent être des contrastes, traités comme des vecteurs de feuilles.

Exécution finale effective :
- 41 contre-exemples impairs paramétrés, et 156 contrôles de la restriction paire K=4..80 ;
- deux témoins entiers modulo 32 à l'ordre 16 ;
- 49125 états de sous-ensembles, 92039262 contributions modulaires ;
- 194 contrôles entiers des suites de bornes et de leur condition d'augmentation.

Toutes les assertions finales ont réussi. Une première exécution a rejeté une égalité trop forte dans le contrôle des bornes : pour une hauteur décalée de r par rapport au point de départ d'un bloc, le gain dans la formule fermée est 2^r et non 1. Le test a été corrigé pour vérifier l'égalité exacte et l'inégalité générale ; cette correction ne modifie ni les récurrences démontrées ni les formes normales. Les recoupements ne constituent pas une énumération exhaustive des entrées d'ordre 16. L'annulation restreinte et le contre-exemple paramétré reposent sur le certificat symbolique et la spécialisation, et les bornes à toute hauteur sur la composition de blocs.

Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_binary_augmentation_and_block_valuation.js`.
Résultat : `results/FEP_6.0_niveau1_voies/verify_binary_augmentation_and_block_valuation.txt`.

Sources primaires : [annulation binaire universelle](FEP_niveau1_annulation_binaire_arbres_parfaits.md), [récurrence et critère primaire](FEP_niveau1_smith_octaire_petits_critere_general.md), [ordre 16 impair](FEP_niveau1_smith_ordre16_impair.md). Les arguments de composition homogène et les algèbres de carré nul sont classiques ; l'antériorité bibliographique des identités spécifiques à FEP n'est pas établie. PDF cumulatif inchangé. Aucun workflow CI exécuté pour ce lot.

Prochaine question : déterminer la valuation commune exacte a_4(K), développer une méthode symbolique de relèvement modulo 4 des coordonnées de P_4, puis classifier les opérateurs divisés. Étudier séparément la restriction aux contrastes sur les petits modules impairs. Aucune application à l'attention ni modification des lois fondamentales n'est introduite.
