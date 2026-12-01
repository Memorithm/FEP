# FEP — Opérateurs divisés à l'ordre 16 : rangs impairs exacts et valuation paire exacte

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0 niveau 1, 2026-12-01. Suite des PR #40–43. D : démonstration ; DA : démonstration avec certificat exact ; V : recoupement fini. Recherche des briques élémentaires, sans modifier la loi de phase ni les interactions du noyau consolidé.

## 1. Théorèmes (D/DA)

Soit B_4=E_(T_4) N_16 l'évaluation entière symétrisée de l'arbre parfait à 16 feuilles, K≥4, V=Z^K, W=ker epsilon. Noter a_4(K) la valuation binaire minimale des coefficients non nuls de B_4. La PR #41 donne 2|B_4 ; la PR #43 donne 4|B_4 pour K pair.

**A. Sur tous les cycles impairs K≥5 :**

rang_F2(B_4/2) = 0 si K=5,7,9,11,13, et K−1 si K≥15.

Par conséquent a_4(K)≥2 pour K=5,7,9,11,13 ; a_4(K)=1 exactement pour tout K impair≥15. Dans ce dernier domaine, l'image de B_4/2 modulo 2 est W_F2.

**B. Pour tout cycle pair K=2m≥24 :**

a_4(K)=2 exactement, et rang_F2(B_4/4)≥m−gcd(m,2).

Le rang exact sur les cycles pairs n'est pas revendiqué ; les modules pairs 4..22 restent ouverts pour la valuation commune, sauf résultats antérieurs au module 4.

**C. Pour tout K impair≥31 :**

Smith(B_4)=(2 répété K−2 fois, 2 gcd(K,638512875), 16!).

C'est une classification intégrale, pas seulement une classification de rang. Elle remplace la forme conjecturée réfutée dans la PR #41 sur ce domaine. Aucune classification complète de l'ordre 16 pour tous les modules n'est revendiquée.

## 2. Cycles impairs : le témoin divisé engendre tous les contrastes (DA)

### 2.1 Construction de la PR #43 et support complet

Pour K=2m+1≥21, reprendre le monôme témoin de la PR #43 :

S^[1] A^[1] X_(0,0)^[1] X_(0,1)^[3] X_(0,−1)^[1]
 X_(1,1)^[1] X_(0,2)^[1] X_(1,2)^[1] X_(0,−2)^[1]
 X_(1,−1)^[1] X_(0,−3)^[1] X_(1,−2)^[1] X_(0,−4)^[1] X_(1,−3)^[1].

Les puissances divisées ont un coefficient 2 modulo 4 dans la coordonnée zéro de B_4. Le tenseur témoin utilise une feuille v_S=e_(K−5), une feuille v_A=e_5−e_(K−5), et, pour chaque générateur X_(a,b), autant de feuilles que son exposant, toutes égales au vecteur v_j=e_j−e_5 si j=am+b mod K appartient à {1,...,m}, ou v_j=e_j−e_(K−5) sinon.

La PR #43 démontre que la coordonnée 0 de l'évaluation sur ce tenseur vaut 2 modulo 4. Le nouveau certificat calcule **toutes les coordonnées** et donne

B_4(v_1⊗...⊗v_16) ≡ 2e_0+2e_(K−2) mod 4.

Pour m≥24, le calcul est exact en indices affines am+b, avec K=2m+1. Une comparaison affine est acceptée seulement si sa pente est nulle ou si son signe strict à m=24 coïncide avec celui de la pente. Toute comparaison ambiguë est rejetée. Les représentants canoniques et les différences réduites sont vérifiés. À chaque niveau, on construit la table de f sur toutes les phases produites au niveau précédent ; la fermeture des tables est contrôlée. La récurrence des sous-ensembles étiquetés évalue ensuite les 16 feuilles modulo 4, en utilisant les deux ordres à chaque bipartition non ordonnée. L'affinité et les signes certifiés assurent que cette unique récurrence représente exactement tous les modules du domaine. Les 14 modules impairs 21..47 sont couverts par des calculs numériques exacts séparés. Le résultat vaut donc pour tout K impair≥21, sans extrapolation.

Le tenseur témoin n'est pas une seule colonne de base : ses feuilles sont des vecteurs entiers. La multilinéarité assure toutefois que sa valeur appartient au réseau image de B_4, et après division au réseau image de B_4/2. Les calculs donnent ainsi, modulo 2,

(e_0+e_(K−2)) ∈ im(B_4/2).

### 2.2 Rang et facteurs binaires

La rotation des phases est une symétrie de f et donc de l'image du divisé. Toutes les rotations du contraste e_0+e_(K−2) appartiennent à cette image. Comme K est impair, la translation de pas 2 possède un seul cycle. Les contrastes entre phases successives de ce cycle engendrent tout W_F2 : les K−1 arêtes d'un chemin obtenu en retirant une arête du cycle constituent une base des contrastes. On a ainsi rang≥K−1.

La somme de chaque colonne du divisé est 16!/2, paire ; l'image est donc incluse dans W_F2. Ceci donne le rang exact K−1 et l'égalité d'images. □

## 3. Petits modules impairs : spécialisation exhaustive des puissances divisées (DA)

La PR #43 donne la forme normale de la coordonnée 0 de B_4 modulo 4 sur un cycle impair, constituée de 128 monômes de puissances divisées, tous de coefficient 2. On peut les diviser formellement par 2 et calculer leur spécialisation modulo 2. Cette procédure ne divise aucun coefficient dans un anneau où 2 est non inversible : le certificat produit les représentants 0 ou 2 modulo 4, et le morphisme du sous-groupe 2Z/4Z vers F_2 envoie 2 sur 1.

La spécialisation dans les K générateurs réels x_i utilise :

X_(a,b) ↦ x_(am+b mod K),
S ↦ sum_(i=0)^(K−1) x_i,
A ↦ sum_(i=1)^m x_i.

Dans l'algèbre des puissances divisées, (sum x_i)^[d]=sum_(sum alpha_i=d) prod x_i^[alpha_i]. Une multiplication de puissances divisées de même générateur a coefficient binomial ; modulo 2, ce coefficient vaut 1 exactement lorsque les exposants additionnés n'ont aucun bit commun. Le vérificateur utilise cette règle classique (Lucas en base 2), ou de façon équivalente la parité des coefficients du triangle de Pascal. Il spécialise chaque monôme des 128, en énumérant exhaustivement les multi-indices de S et A, dont les exposants appartiennent à {0,1,3}. Les collisions d'indices réels sont prises en compte par les mêmes coefficients binomiaux. L'addition s'effectue par annulation des monômes en double.

Le polynôme résultant représente toute la coordonnée 0 de B_4/2 modulo 2. Pour une entrée de base ayant un multiset de multiplicités alpha de somme 16, la coordonnée 0 de sa colonne est exactement le coefficient de prod x_i^[alpha_i] : remplacer x_i par la somme des variables d'étiquettes portant i, puis extraire le produit de toutes les variables. Cette extraction est exacte même pour les phases répétées. La rotation reconstitue toutes les autres coordonnées.

Les seuls multisets susceptibles de produire une colonne non nulle sont donc les rotations des monômes restants. Le certificat les groupe en orbites de rotation, puis calcule le PGCD des polynômes de colonnes avec X^K−1 sur F_2. Comme l'image est stable par rotation, le rang est K moins le degré de ce PGCD. Une orbite dont aucun représentant n'a de monôme résiduel produit nécessairement une colonne nulle ; elle peut être omise sans réduire le rang.

| K | Monômes non nuls de coordonnée 0 | Orbites de multisets non nulles | Rang de B_4/2 modulo 2 |
|---:|---:|---:|---:|
| 5 | 0 | 0 | 0 |
| 7 | 0 | 0 | 0 |
| 9 | 0 | 0 | 0 |
| 11 | 0 | 0 | 0 |
| 13 | 0 | 0 | 0 |
| 15 | 106 | 15 | 14 |
| 17 | 760 | 263 | 16 |
| 19 | 1884 | 754 | 18 |

Les témoins de PGCD non nul sont imprimés dans les résultats, avec leurs entrées et leurs supports complets, et évalués indépendamment par les sous-ensembles étiquetés modulo 4. Le calcul exhaustif est celui des spécialisations de la forme symbolique, pas celui de toutes les permutations de 16 étiquettes pour chaque multiset. La réduction à cette forme est justifiée par la preuve entière des PR #42–43.

Avec §2, ceci établit le rang binaire divisé exact pour tous les K impairs≥5. Le seuil minimal impair à partir duquel la valuation commune vaut 1 est K=15 ; K=13 donne encore une annulation modulo 4. Le seuil exact concerne seulement cette propriété, pas la classification intégrale de toutes les composantes. □

## 4. Cycles pairs : contre-exemple universel à l'annulation modulo 8 (DA)

Pour K=2m≥26, prendre les seize phases distinctes

(0,2,4,m−5,m−4,m−3,m−1,m,m+1,m+2,m+5,m+6,2m−4,2m−3,2m−2,2m−1).

Le certificat affine (m≥24) avec K=2m et le calcul séparé sur K=26,28,...,46 donnent exactement

B_4(a) ≡ 4(e_(m−3)+e_(m−1)+e_(2m−3)+e_(2m−1)) mod 8.

Les tables affines et leurs signes sont contrôlés de la même façon qu'au §2 ; les feuilles sont cette fois de simples vecteurs de base. Des relectures numériques supplémentaires couvrent K=48,64,100,102. Pour K=24, un autre témoin est (1,2,3,4,5,6,7,9,10,13,15,17,18,19,20,23), de support mod 8 égal à 4(e_4+e_6+e_16+e_18).

La PR #43 démontre la divisibilité globale par 4 sur les cycles pairs. Chaque témoin possède un coefficient 4 mod 8, d'où a_4(K)=2 exactement pour tout K pair≥24. En particulier, il n'existe pas d'annulation universelle modulo 8 sur les cycles pairs. L'encadrement de la PR #43 est résolu en K=32.

Le polynôme du témoin divisé modulo 2, après retrait d'un facteur monomial inversible, est P=(1+X²)(1+X^m). Pour K=2m, X^K−1=(1+X^m)^2 dans F_2[X]. Le PGCD vaut (1+X^m) gcd(1+X²,1+X^m), de degré m+gcd(2,m). Les rotations du témoin engendrent donc un espace de dimension 2m−m−gcd(2,m)=m−gcd(2,m). Le témoin spécial de K=24 a la même forme polynomiale après translation. Il en résulte le minorant de rang de §1.

Ce sous-espace est constitué de vecteurs invariants par translation antipodale et de contrastes sur le quotient de taille m (une contrainte de somme sur chaque orbite de pas 2). La présence de cette structure dans le témoin ne suffit pas à démontrer qu'elle contient toute l'image du divisé : la preuve de rang exact sur les cycles pairs reste ouverte. □

## 5. Classification entière sur les cycles impairs K≥31 (D)

Reprendre L=im B_4, G=W/(W∩L). La PR #35 donne la décomposition V/L≅Z/16!Z ⊕ G ; les K−1 facteurs de Smith de G divisent 15!. La PR #41 assure leur divisibilité par 2 (puisque L∩W⊆2W). Le rang K−1 du divisé B_4/2 modulo 2 (§2–3) implique que exactement K−1 facteurs de Smith de B_4 ont valuation binaire 1 : la multiplication globale par 2 multiplie tous les facteurs de Smith par 2, et le rang réduit compte les facteurs impairs du divisé. Le dernier facteur de B_4 vaut 16! et a valuation 15. Il en résulte G_2≅(Z/2Z)^(K−1).

La PR #40 classifie, pour K≥31, la partie impaire de G comme Z/gcd(K,638512875)Z, avec 638512875=15!/2^11. La recomposition des facteurs par le théorème chinois fournit

Smith(B_4)=(2^(K−2),2 gcd(K,638512875),16!),

où 2^(K−2) signifie ici une répétition de K−2 facteurs égaux à 2, non la puissance entière 2 élevée à K−2. Le dernier facteur est divisible par tous les précédents. Ainsi le quotient entier est la somme directe de Z/16!Z, de K−2 copies de Z/2Z, et de Z/(2 gcd(K,638512875))Z.

De manière équivalente, le réseau image est exactement

L={z∈2Z^K : sum_i z_i=0 mod 16!, sum_i i z_i=0 mod gcd(K,15!)}.

En effet L est inclus par divisibilité, augmentation et moment. Sur 2Z^K, ces deux congruences se ramènent, par z=2u et K impair, à epsilon(u)=0 mod (16!/2) et mu(u)=0 mod gcd(K,15!). Leurs indices se multiplient, car e_0 et e_1−e_0 assurent la surjectivité simultanée. L'indice total dans Z^K est 2^K(16!/2)gcd(K,15!), égal au produit des facteurs de Smith établis ci-dessus. L'inclusion est donc une égalité. Cette caractérisation est celle d'un réseau entier, non d'une accessibilité dynamique. □

Pour K impair 15..29, la composante binaire est également entièrement classifiée ; la composante impaire de la PR #40 est démontrée pour p=5,7,11,13 dès K≥15, mais pas pour p=3 sur tout cet intervalle. Nous n'affirmons donc pas la formule intégrale sur ces modules.

## 6. Qualification et reproduction (V/DA)

Trois vérificateurs réellement exécutés :

1. `node verification/FEP_6.0_niveau1_voies/verify_perfect16_odd_divided_rank.js` — 2103 entrées de tables affines, 18998 comparaisons certifiées ; 14 modules finis et une évaluation affine du témoin complet, 119 contrôles de l'orbite de pas 2 ; 222165 états de sous-ensembles et 46618200 contributions modulaires.
2. `node verification/FEP_6.0_niveau1_voies/verify_perfect16_small_odd_divided_rank.js` — reproduction des 128 monômes de la PR #43 (49226050 paires formelles), 51732 tentatives de produits lors des spécialisations, 2750 monômes résiduels et 1032 orbites non nulles ; 20 évaluations indépendantes de colonnes avec 296220 états de sous-ensembles et 213894894 contributions modulaires.
3. `node verification/FEP_6.0_niveau1_voies/verify_perfect16_even_valuation_mod8.js` — 2811 entrées de tables affines, 25363 comparaisons certifiées ; 15 relectures de la famille numérique, une évaluation affine et un témoin supplémentaire K=24 ; 116 PGCD de rang, 251787 états de sous-ensembles et 756562526 contributions modulaires.

Toutes les assertions finales ont réussi. Les résultats sont dans les fichiers de mêmes noms avec extension .txt sous results/FEP_6.0_niveau1_voies/. Les certificats affines sont des preuves universelles par constance des signes et tables de phase fermées, non des prolongements de séries numériques. La spécialisation des petits modules est exhaustive sur les formes normales, les relectures de colonnes étant des recoupements indépendants échantillonnés.

Le choix de commencer par la classification des rangs divisés impairs, puis de chercher un témoin pair modulo 8, est une décision de méthode de recherche. Les exposants exacts des autres facteurs binaires pairs, les petits modules pairs, les valuations supérieures pour les petits impairs, la composante ternaire de K=15..29 et l'ordre 32 restent ouverts. Aucune loi fondamentale modifiée, PDF cumulatif inchangé, aucun workflow CI exécuté. L'antériorité bibliographique des identités spécifiques à FEP reste à établir.

Sources primaires : [ordre 16 impair](FEP_niveau1_smith_ordre16_impair.md), [annulation binaire](FEP_niveau1_annulation_binaire_arbres_parfaits.md), [augmentation et blocs](FEP_niveau1_augmentation_valuations_blocs.md), [puissances divisées modulo 4](FEP_niveau1_puissances_divisees_mod4.md). Les puissances divisées, Lucas, les PGCD cycliques et la forme de Smith sont des méthodes classiques. Prochaine priorité : rang exact de B_4/4 sur les cycles pairs et analyse de l'éventuelle contrainte antipodale sur toute son image.
