# FEP — Arbre parfait à huit feuilles : torsion impaire exacte et borne binaire supérieure

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0 niveau 1, 2026-12-01. Suite des PR #32–36. D = démonstration ; V = contrôle fini. Recherche des briques élémentaires, sans modifier la loi de phase ni les interactions du noyau consolidé.

## 1. Résultat principal (D)

Soit K≥15, V=Z^K, W=ker epsilon, T l'arbre parfait à huit feuilles

T=(((a⋆b)⋆(c⋆d))⋆((e⋆f)⋆(g⋆h))),

B=E_T N_8, L=im B, G=W/(W∩L).

La décomposition de la PR #35 donne

V/L ≅ Z/40320 Z ⊕ G,

et 5040 G=0. On a 5040=2^4·3^2·5·7 et 40320=2^7·3^2·5·7.

**Théorème.** La composante d'ordre impair de G est cyclique et vaut Z/gcd(K,315) Z. Sa composante 2-primaire G_2 est quotient du groupe

(Z/2 Z)^(K−2) ⊕ Z/gcd(2K,16) Z.

En outre G_2 surjecte sur Z/gcd(K,16) Z.

Donc si v=v_2(K), le plus grand exposant binaire a des facteurs invariants de G satisfait

min(v,4) ≤ a ≤ min(v+1,4).

L'exposant a=0 désigne un groupe 2-primaire trivial. Parmi les K−1 facteurs invariants de G (en comptant les 1), au plus un est divisible par 4. Pour K impair tous sont de valuation binaire ≤1 ; pour 16|K, un seul possède une valuation 4 et les autres sont de valuation ≤1. Dans les autres classes paires, il reste au plus une unité d'incertitude sur a.

La forme de Smith de B est par conséquent de la forme

(1 répété K−2−r fois, 2 répété r fois, 2^a gcd(K,315), 40320),

où 0≤r≤K−2 et r=0 si a=0. Les deux paramètres a,r ne sont pas classifiés en général. Cette forme décrit tous les facteurs possibles, mais ne revendique pas que chaque choix permis par ces bornes soit réalisé.

La composante impaire de V/L est exactement Z/315 Z ⊕ Z/gcd(K,315) Z.

## 2. Réseaux circulaires et moments (D)

Dans Z[X]/(X^K−1), identifier e_i à X^i. L'augmentation est l'évaluation en 1, W est l'idéal additif I=(X−1). La covariance de la loi par rotation rend L stable sous multiplication par X. Le moment circulaire est la dérivée formelle en 1 réduite modulo K.

Le réseau I²=(X−1)^2 dans cet anneau possède un quotient

I/I² ≅ Z/K Z.

En effet I est engendré additivement par les différences d_i=e_(i+1)−e_i, indices modulo K, et I² par d_(i+1)−d_i. Dans le quotient tous les d_i deviennent égaux ; leur somme nulle impose K d_0=0. Le moment envoie d_i sur 1 modulo K, y compris au raccord circulaire. Il assure que cet ordre est exactement K, et fournit l'isomorphisme.

Par les facteurs d'augmentation et les contrastes de la PR #35, G est annulé par 7!=5040. Pour tout p^s exactement divisible dans 5040, le groupe G_p s'obtient en réduisant W∩L dans W/p^s W. En particulier il suffit de travailler dans R[X]/(X^K−1), R=Z/p^s Z ; l'idéal I_R est l'image de W. Chaque colonne de B, ramenée dans W en soustrayant 40320 e_0, donne la même réduction que sa colonne originale, puisque p^s|40320.

La PR #35 établit pour l'arbre parfait le moment modulo K : mu(B(a))=5040 sum_i a_i mod K. Donc G surjecte sur Z/gcd(K,5040) Z. Pour tout p primaire cela impose le quotient Z/gcd(K,p^s) Z. En termes de réseaux, les colonnes appartiennent à I²+p^s W dans W, lorsque l'augmentation est soustraite, car le noyau du moment réduit modulo gcd(K,p^s) est exactement ce réseau. Cette contrainte vaut sans hypothèse K≥15.

## 3. Trois colonnes locales (D et V)

Les multisets suivants, à huit étiquettes, produisent les polynômes entiers P_j après sommation des 40320 permutations :

| Multiset | P_j(X) |
|---|---|
| (0,1,2,3,4,5,6,7) | X²(5234+14926X+14926X²+5234X³) |
| (0,0,1,1,2,2,3,3) | 32+20128X+20128X²+32X³ |
| (0,0,1,2,3,4,5,6) | X(1848+16658X+16580X²+5234X³) |

Ces trois colonnes sont identiques sur la droite entière et pour tout K≥15 : toutes les entrées sont dans [0,7], la loi de plus court déplacement coïncide avec celle de la droite sur cet intervalle puisque 2·7<K, et les sorties internes restent dans l'intervalle. Les coefficients sont certifiés par une énumération entière des huit étiquettes sur la droite ; les modules représentatifs sont également contrôlés directement. La preuve universelle utilise la localité, non une extrapolation de valeurs de K.

Les trois polynômes ont augmentation 40320 et moment entier divisible par 5040. Cela découle aussi du théorème du moment sur la droite : la preuve de la PR #35 se transpose mot pour mot aux sommes entières, car f_0(a,b)+f_0(b,a)=a+b exactement.

Une rotation permet d'éliminer le facteur monomial de chacun : soit Q_1=P_1/X², Q_2=P_2, Q_3=P_3/X. Les rotations inverses sont des opérations autorisées sur le réseau linéaire (combinaisons de colonnes par covariance), non des transitions inverses du monoïde. Les Q_j sont donc des colonnes disponibles après rotation. Leurs sommes valent 40320 et leurs moments sont encore multiples de 5040, la translation changeant le moment d'un multiple de l'augmentation.

## 4. Lemme de relèvement polynomial (D)

Soit R=Z/p^s Z et des polynômes U_j∈R[X]. Supposons U_j divisibles par (X−1)^2 et que les quotients H_j=U_j/(X−1)^2 aient un PGCD égal à 1 après réduction dans F_p[X]. Alors l'idéal engendré par les U_j dans R[X] est exactement ((X−1)^2).

En effet, l'identité de Bézout dans F_p[X] se relève en une combinaison des H_j égale à 1+pH dans R[X]. Ce polynôme est inversible, avec inverse somme_{t=0}^{s−1} (−pH)^t, puisque p^s=0. Les H_j engendrent donc 1. La multiplication par (X−1)^2 donne la conclusion. Cette preuve ne suppose aucune semisimplicité de l'anneau cyclique et fonctionne également lorsque p divise K.

Le critère U_j(1)=U'_j(1)=0 dans R équivaut à la divisibilité par (X−1)^2, par division euclidienne par le polynôme monique. Ce lemme est un calcul algébrique classique, ici appliqué aux colonnes spécifiques de FEP.

## 5. Torsion impaire exacte (D)

Pour p^s∈{9,5,7}, les trois Q_j satisfont les hypothèses de divisibilité du lemme. Les quotients par (X−1)^2, réduits modulo p^s, sont :

| p^s | H_1 | H_2 | H_3 |
|---|---|---|---|
| 9 | 5+5X | 5+5X | 3+5X |
| 5 | 4+4X | 2+2X | 3+4X |
| 7 | 5+5X | 4+4X | 5X |

Modulo p, le premier quotient est un multiple non nul de 1+X et le troisième ne s'annule pas en −1. Leur PGCD vaut 1. Le lemme assure que le réseau engendré par les trois colonnes et toutes leurs rotations contient I_R², et même que ces colonnes seules engendrent exactement I_R².

La contrainte générale du moment (§2) implique réciproquement que la totalité de W∩L se réduit dans I_R², puisque I_R/I_R²≅Z/gcd(K,p^s) Z. L'inclusion est donc une égalité. Ainsi

G_3≅Z/gcd(K,9) Z,
G_5≅Z/gcd(K,5) Z,
G_7≅Z/gcd(K,7) Z.

Le produit de ces trois groupes cycliques d'ordres premiers entre eux est Z/gcd(K,315) Z. Les premiers p>7 ne divisent pas 5040 et ne contribuent pas à G.

Il s'agit d'une description exacte aux précisions pertinentes, pas seulement d'un calcul de rang sur F_3. Par exemple si 9|K, la torsion ternaire de G est d'ordre 9, alors que si 3|K et 9 ne divise pas K, elle est d'ordre 3. La première valuation est donc distinguée de la seconde.

## 6. Composante binaire (D)

Les trois Q_j ont des coefficients pairs. Divisons-les par 2 et travaillons d'abord modulo 8 ; l'augmentation est 20160 et le moment est multiple de 2520, tous deux divisibles par 8. Leurs quotients par (X−1)^2 existent. Pour Q_1/2 et Q_3/2, ces quotients valent respectivement 1+X et 4+X modulo 8. Leur PGCD modulo 2 vaut 1 (1+X et X). Le lemme assure que leurs polynômes divisés par 2 engendrent ((X−1)^2) modulo 8.

En multipliant par 2, les Q_j originaux engendrent donc, avec leurs rotations, exactement 2I_R² pour R=Z/16 Z ; Q_2 est lui aussi dans ce sous-réseau. En particulier 2I²+16W ⊆ W∩L+16W. Comme I/I²≅Z/K Z, le réseau I² dans W de rang K−1 a facteurs de Smith (1 répété K−2 fois,K). En multipliant ce réseau par 2 et en ajoutant 16W, le quotient est

W/(2I²+16W) ≅ (Z/2 Z)^(K−2) ⊕ Z/gcd(2K,16) Z.

G_2 est quotient de ce groupe. Son sous-groupe 2G_2 est donc cyclique d'ordre divisant gcd(K,8), et au plus un de ses facteurs invariants peut avoir valuation ≥2. L'exposant maximal satisfait la borne supérieure de la section 1. La contrainte de moment donne la borne inférieure. Pour 16|K, les deux bornes coïncident et le facteur maximal de G a valuation 4. Le facteur 8! provenant de l'augmentation, de valuation 7, est distinct et reste toujours présent.

Les colonnes locales ne suffisent pas à déterminer tout G_2 : elles sont toutes paires, tandis que des colonnes non locales peuvent être impaires. On n'affirme pas que toutes les colonnes locales possibles sont paires. Pour les modules impairs, l'obstruction du moment binaire est triviale mais des facteurs 2 peuvent subsister. Leur détermination, et la résolution du bit d'incertitude sur l'exposant maximal des autres modules pairs, restent ouvertes. Pour K=4..14, cette note ne prétend pas déterminer les nouveaux facteurs.

## 7. Contrôles indépendants (V)

Le vérificateur utilise directement la loi de phase originale et les 40320 permutations étiquetées pour chaque multiset ; il ne réutilise pas les formules des colonnes lors des évaluations. Il compare les trois colonnes sur Z et treize modules cycliques représentatifs de K=15..315, soit 42 colonnes et 1 693 440 évaluations. Les sommes et les moments entiers sont contrôlés, ainsi que les divisions moniques et les PGCD sur F_2,F_3,F_5,F_7.

Il effectue aussi des réductions de Smith locales exactes sur les anneaux Z/16, Z/9, F_5 et F_7, pour K=15..64 : 200 calculs sur les seules colonnes locales, toutes leurs rotations, ramenées dans la base e_i−e_0 de W. L'élimination choisit un pivot de valuation minimale, le normalise par une unité, puis élimine en divisant uniquement les coefficients multiples de cette puissance de p. Les valuations attendues sont (1 répété K−2 fois,min(4,v_2(K)+1)) pour la composante binaire locale, et (0 répété K−2 fois,min(s,v_p(K))) pour les composantes impaires locales. On ajoute ensuite les secondes différences prévues, multipliées par 2 pour la composante binaire, et vérifie que les tailles d'images restent identiques : 200 contrôles d'inclusion. Toutes les assertions ont réussi.

Ces calculs de Smith locaux ne sont pas des calculs de Smith de toutes les colonnes de B : la preuve du moment fournit l'autre inclusion pour les composantes impaires, mais pas pour toute la composante binaire. Les 3 colonnes certifiées et le relèvement polynomial constituent le certificat universel pour K≥15.

Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_octary_primary_smith.js`.
Résultat : `results/FEP_6.0_niveau1_voies/verify_octary_primary_smith.txt`.

Sources primaires : [filtration factorielle p-adique](FEP_niveau1_valuation_factorielle.md), [moment des arbres parfaits et contraste factoriel](FEP_niveau1_smith_equilibre_moment.md), [classification quaternaire](FEP_niveau1_smith_quaternaire_complet.md). Smith, Bézout et le relèvement des unités sont classiques ; antériorité bibliographique des résultats spécifiques à FEP non établie. Aucun changement de loi ni de PDF cumulatif. Aucune CI exécutée. Prochaine question : rang binaire et colonnes antipodales à l'ordre 8, puis critères de relèvement à toute hauteur.
