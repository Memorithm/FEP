# FEP — Arbre parfait à seize feuilles : classification primaire impaire

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0 niveau 1, 2026-12-01. Suite des PR #35–39. D : démonstration ; DA : démonstration par certificat affine et vérification finie du domaine restant ; V : contrôle. Recherche des briques élémentaires ; loi de phase et noyau consolidé inchangés.

## 1. Résultat (D/DA)

Soit T l'arbre parfait à 16 feuilles (hauteur 4), B=E_T N_16 l'évaluation entière après somme des permutations, V=Z^K, W=ker epsilon, L=im B, G=W/(W∩L). Selon les PR #35 et #39, G est annulé par D=15!, et V/L ≅ Z/16! Z ⊕ G. On a

15! = 2^11 · 3^6 · 5^3 · 7^2 · 11 · 13 = 1307674368000,
16! = 20922789888000.

**Théorème.** Pour p=5,7,11,13 et K≥15, et pour p=3 et K≥31,

rang_Fp B = K−1−[p|K], et G_p ≅ Z/gcd(K,p^v_p(15!)) Z.

En particulier, pour tout K≥31, la composante d'ordre impair de G est exactement

G_impair ≅ Z/gcd(K,638512875) Z.

La composante impaire de V/L est donc Z/638512875 Z ⊕ Z/gcd(K,638512875) Z. La composante 2-primaire n'est pas classifiée dans cette note. Les rangs binaires et, le cas échéant, le témoin modulo 4 du critère de la PR #39 restent nécessaires. Il ne s'agit pas d'une preuve de la conjecture intégrale à l'ordre 16, ni d'un résultat à toute hauteur.

## 2. Récurrence exacte et borne supérieure (D)

Pour un multiset de multiplicités m de somme n=2^h, C_h(m) est la colonne entière de B pour ces phases. On utilise la récurrence démontrée dans la PR #39 :

C_h(m) = sum_(a+b=m, |a|=|b|=n/2) (prod_i binom(m_i,a_i)) (C_(h−1)(a)⋆C_(h−1)(b)).

Cette récurrence est exacte sur tout anneau de coefficients : elle partitionne les permutations d'étiquettes selon le sous-ensemble gauche. Toutes les colonnes ont augmentation n!. Le moment circulaire des arbres parfaits (PR #35) donne mu(C_h(m))=(n−1)! sum_i i m_i mod K. Pour p|15!, les colonnes mod p appartiennent à W/pW et, si p|K, au noyau du moment modulo p. Ces deux contraintes indépendantes donnent l'borne supérieure K−1−[p|K].

L'image modulo p est stable par rotation ; sous e_i↔X^i, elle est un idéal de F_p[X]/(X^K−1). Pour toute famille de colonnes P_j, l'espace engendré par leurs rotations a dimension K−deg gcd(X^K−1,P_1,...,P_j). Le critère de la PR #39 affirme que, pour p impair, l'égalité du rang à sa borne suffit à déterminer toute la composante p-primaire, y compris les valuations supérieures. La preuve utilise l'action diédrique sur le quotient cyclique et non une extrapolation de facteurs de Smith calculés sur F_p.

## 3. Quatre premiers impairs : trois témoins locaux (D/V)

Sur la droite entière, f(a,b)=a+sgn(b−a). Les trois multisets suivants sont tous contenus dans [0,7] :

- A : deux copies de chacune des phases 0,1,2,3,4,5,6,7 ;
- B : quatre copies de chacune des phases 0,1,2,3 ;
- C : une copie de chacune des phases 0,1,2,3 et trois copies de chacune des phases 4,5,6,7.

La récurrence entière donne les colonnes suivantes (on omet le facteur monomial correspondant au premier exposant non nul dans chaque ligne) :

| Témoin | Premier exposant | Coefficients consécutifs du polynôme |
|---|---:|---|
| A | 1 | 840606720,1361149181184,9099405156096,9099405156096,1361149181184,840606720 |
| B | 0 | 39868194816,10421526749184,10421526749184,39868194816 |
| C | 2 | 542985120,1189532871648,8746718331168,10319977715328,666017883648,101088 |

Chaque somme vaut 16!. Les coefficients sont calculés exactement : 16!<2^53, et les contributions de la récurrence sont non négatives ; le vérificateur rejette toute perte de précision entière. Pour tout K≥15, les sorties internes restent dans [0,7] et les distances sont strictement inférieures à K/2. Les trois colonnes sont donc identiques à celles de la droite, par une preuve de localité valable pour tout K≥15.

Dans F_p[X], après retrait des facteurs monomiaux, le PGCD monique des trois polynômes est exactement :

| p | PGCD |
|---:|---|
| 5 | 1+3X+X² |
| 7 | 1+5X+X² |
| 11 | 1+9X+X² |
| 13 | 1+11X+X² |

Les quatre résultats s'écrivent (X−1)². Ils sont certifiés par l'algorithme d'Euclide exact dans le vérificateur, indépendamment de K. Les monômes retirés sont inversibles dans l'anneau cyclique, donc le sous-espace engendré par les rotations des trois colonnes a dimension K−deg gcd(X^K−1,(X−1)²). La racine 1 de X^K−1 a multiplicité 1 si p ne divise pas K, et au moins p sinon. Le rang atteint donc la borne K−1−[p|K] dans les quatre caractéristiques. Le critère de la PR #39 conclut :

G_5≅Z/gcd(K,125) Z,
G_7≅Z/gcd(K,49) Z,
G_11≅Z/gcd(K,11) Z,
G_13≅Z/gcd(K,13) Z.

Cela vaut même si le module K est divisible par une grande puissance de p. Les calculs sur F_p suffisent grâce au critère général, et non parce que toutes les valuations seraient déjà visibles sur F_p.

## 4. Caractéristique 3 : témoin antipodal (DA)

Les trois témoins locaux précédents ont tous leurs coefficients divisibles par 3. Il faut une autre construction ; on ne déduit pas de cet échec que toutes les colonnes locales possibles sont divisibles par 3.

Pour K=2m+e, e∈{0,1}, m≥16 (et m=15 lorsque e=1), prendre le multiset de 16 phases

(2,4,4,5,5,7,9,9,11,14,m+7,m+7,m+8,m+8,m+9,m+10).

Ses colonnes modulo 3 sont :

- K=2m+1 : e_6−e_7−e_(m+6)+e_(m+7) ;
- K=2m : −e_6+e_7−e_(m+6)+e_(m+8).

Pour m≥32, la récurrence est exécutée sur les phases affines am+b modulo K=2m+e. Chaque signe de comparaison est certifié constant sur m≥32 : la pente est nulle ou le signe strict à m=32 coïncide avec celui de la pente. Toute comparaison ambiguë est rejetée. Les représentants canoniques et les différences réduites sont vérifiés après chaque pas. Les coefficients sont calculés modulo 3 ; les partitions de coefficient binomial nul modulo 3 peuvent être omises exactement. Ce certificat démontre les deux identités pour tous les m≥32, sans extrapolation. Les 33 modules K=31..63 sont vérifiés séparément par récurrence numérique exacte. Les deux identités valent donc pour tout K≥31.

### 4.1 Module impair

Le polynôme de la colonne est X^6(1−X)(1−X^m). Puisque gcd(m,2m+1)=1, les seules racines communes de X^m−1 et X^K−1 sont 1. Lorsque 3 ne divise pas K, la racine 1 de X^K−1 est simple. Lorsque 3|K, m n'est pas divisible par 3 ; la racine 1 du facteur X^m−1 est alors simple, donc la multiplicité dans la colonne est exactement 2. Le PGCD cyclique est (X−1) si 3 ne divise pas K et (X−1)² sinon.

### 4.2 Module pair

Le polynôme est X^6(X−1)[1+X^m(X+1)]. Soit z une racine de X^(2m)−1 dans une clôture algébrique de F_3. On a z^m=±1. Si z^m=1, l'annulation du crochet impose z+2=0, soit z=1. Si z^m=−1, le crochet vaut −z, non nul. Il n'y a donc pas d'autre racine commune. Lorsque 3|K, m est divisible par 3 et la dérivée du crochet en 1 vaut 2m+1=1 dans F_3. La multiplicité de 1 dans la colonne est exactement 2. Lorsque 3 ne divise pas K, la racine de X^K−1 est simple. Le même PGCD cyclique que dans le cas impair est obtenu.

Ainsi rang_F3 B=K−1−[3|K] pour K≥31. La PR #39 donne G_3≅Z/gcd(K,729) Z. Le théorème chinois réunit les cinq composantes impaires et conclut le §1.

## 5. Vérificateur et recoupements (V/DA)

Le vérificateur utilise la récurrence exacte de la PR #39 en encodant les multisets de sous-entrées dans une base à radices mixtes. Les scissions sont ordonnées ; une scission de coefficient nul dans le corps utilisé est ignorée. L'augmentation à chaque état est contrôlée. Les coefficients entiers sont des entiers sûrs de JavaScript. Les certificats affines emploient des paires (a,b) codant am+b. Les PGCD sont calculés par division euclidienne exacte sur F_p.

Un second évaluateur indépendant indexe les sous-ensembles des 16 étiquettes par des masques binaires ; à chaque partition non ordonnée de deux moitiés, il ajoute les deux orientations du produit. Aucun poids binomial n'est utilisé par cette seconde méthode. Les deux évaluateurs sont comparés sur les trois témoins locaux pour chacun des quatre premiers p=5,7,11,13 (K=17) et le témoin ternaire sur huit modules K=31,32,63,64,65,66,100,101.

Exécution effective :
- 121323 états de multisets, 108097853 produits pondérés ;
- deux certificats affines, 55320150 décisions de signe certifiées ; 33 modules du domaine fini K=31..63 ;
- 20 relectures indépendantes par sous-ensembles étiquetés, 296220 états de sous-ensembles, 300881678 contributions modulaires ;
- 490 calculs de PGCD cycliques, K=31..128 pour les cinq premiers impairs.

Toutes les assertions ont réussi. Les recoupements ne sont pas une énumération de 16! permutations ni de tous les multisets de taille 16. Les familles témoins suffisent parce que la borne supérieure du rang est démontrée, et le critère primaire de la PR #39 fixe ensuite les valuations.

Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_perfect16_odd_primary.js`.
Résultat : `results/FEP_6.0_niveau1_voies/verify_perfect16_odd_primary.txt`.

## 6. Limites et suite

Les essais exploratoires en caractéristique 2 n'ont pas fourni de témoin suffisant. Ils ne constituent ni une preuve de rang nul ni une réfutation de la conjecture. Il reste à établir ou réfuter le rang maximal binaire à l'ordre 16, puis à rechercher le témoin de masse impaire 2 modulo 4 dans les modules K≡2 mod 4 si le rang maximal est atteint. Les composantes impaires pour K<15, la composante ternaire pour K<31, la classification intégrale des petits modules et les hauteurs h≥5 restent ouvertes dans cette note. Les trois colonnes locales et la construction affine ont été choisies après exploration, non par une règle récursive universelle de construction des témoins à toute hauteur.

Sources primaires : [moment et arbres parfaits](FEP_niveau1_smith_equilibre_moment.md), [classification octaire complète](FEP_niveau1_smith_octaire_complet.md), [récurrence et critère primaire](FEP_niveau1_smith_octaire_petits_critere_general.md). Les méthodes polynomiales et les décompositions primaires sont classiques ; l'antériorité bibliographique des classifications spécifiques à FEP reste à établir. PDF cumulatif inchangé. Aucun workflow CI exécuté.
