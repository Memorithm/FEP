# FEP — Arbre parfait à huit feuilles : classification intégrale pour K≥15

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0 niveau 1, 2026-12-01. Suite directe des PR #35 et #37. D : démonstration ; DA : démonstration avec certificat affine et vérification finie du domaine restant ; V : contrôle. Recherche des briques élémentaires. Aucune modification de la loi de phase.

## 1. Théorème principal (DA)

Pour tout entier K≥15, soit T l'arbre binaire parfait à huit feuilles, V=Z^K, W=ker epsilon (epsilon(e_i)=1), L=im(E_T N_8), G=W/(W∩L), où N_8 est la somme non normalisée des permutations des huit étiquettes. Alors

**G ≅ Z/gcd(K,5040) Z.**

En particulier, les facteurs invariants de Smith de E_T N_8 sont exactement

**(1 répété K−2 fois, gcd(K,5040), 40320).**

L'image entière est exactement le réseau

L={z∈Z^K : sum_i z_i=0 mod 40320, sum_i i z_i=0 mod gcd(K,5040)}.

Son indice est 40320 gcd(K,5040). Le moment circulaire et l'augmentation sont donc des conditions nécessaires et suffisantes d'appartenance à ce réseau entier. Elles ne constituent pas une condition d'accessibilité dans le monoïde des transitions de phase, ni une description des colonnes individuelles (évaluations ponctuelles).

Ce résultat complète la PR #37 : sa composante impaire Z/gcd(K,315) est conservée ; on démontre ici G_2≅Z/gcd(K,16), y compris le cas où ce groupe est trivial.

## 2. Rappels et cadre de la réduction binaire (D)

Par la PR #35, V/L≅Z/40320 Z ⊕ G, et G est annulé par 7!=5040=16·315. Par la PR #37, valable pour K≥15 :

- G_impair≅Z/gcd(K,315) Z ;
- H=W/(2I²+16W) surjecte sur G_2, où I=(X−1) dans Z[X]/(X^K−1), identifié additivement à W ;
- G_2 surjecte sur Z/gcd(K,16) Z par le moment.

L'identification des e_i aux monômes X^i donne I/I²≅Z/K Z. Le quotient H a la décomposition

H≅(Z/2 Z)^(K−2) ⊕ Z/q Z, q=gcd(2K,16).

Tout contraste de pas 2, réduit sur F_2, et toutes ses rotations engendrent un sous-espace de dimension K−gcd(2,K) : c'est l'idéal engendré par 1+X² dans F_2[X]/(X^K−1). On peut aussi le voir directement : les différences de pas 2 engendrent le noyau de la somme des coordonnées sur chaque orbite de la translation de pas 2, et cette translation possède gcd(2,K) orbites.

## 3. Deux témoins antipodaux et domaine fini (DA)

Nous établissons l'existence, pour tout K≥15, d'une colonne c de E_T N_8 telle que :

(i) sa réduction binaire est e_u+e_(u+2) (indices modulo K) ;

(ii) si K est pair, la masse des coordonnées impaires O=sum_(i impair) c_i vérifie O≡2 mod 4.

Pour K=2m pair et m≥12, choisir le multiset de huit phases
(1,3,m−6,m,m+2,m+3,m+4,2m−5).
Sa colonne réduite modulo 2 est e_(m+1)+e_(m+3), et O≡2 mod 4.

Pour K=2m+1 impair et m≥12, choisir
(2,6,m−1,m,m+1,m+2,2m−3,2m−1).
Sa colonne binaire est e_1+e_(2m), un contraste de pas 2 au raccord circulaire.

Pour m≥24, ces identités sont certifiées par arithmétique affine exacte : les phases sont représentées par des paires (a,b) signifiant am+b, et la loi utilise des comparaisons de d et 2d−K. Chaque signe est constant sur m≥24, car la pente est nulle ou le signe strict en m=24 coïncide avec celui de la pente. Toute comparaison ambiguë est rejetée. Les représentants canoniques et les différences normalisées sont contrôlés. Le certificat ne suppose pas que l'identité constatée à une valeur de m se prolonge automatiquement.

Le calcul symbolique utilise des sous-ensembles S d'étiquettes de taille 1,2,4,8. Pour une phase z, C_S(z) compte les permutations de ces étiquettes évaluées sur l'arbre parfait correspondant. Initialisation : C_{i}=e_(a_i). Récurrence exacte sur les partitions ordonnées S=A ⊔ B, |A|=|B| :

C_S(z)=sum_{A,B} sum_{f_K(x,y)=z} C_A(x) C_B(y).

La récurrence compte chaque permutation exactement une fois, par son sous-ensemble gauche et les deux permutations internes. Elle est valable avec des phases répétées, bien que les témoins choisis ici soient distincts. Elle permet de calculer les colonnes affines entières et de vérifier leur augmentation 2!,4!,8! aux étapes respectives.

Pour rendre l'identité contrôlable sans calcul sur un module arbitrairement grand, voici les seules contributions impaires des colonnes affines calculées :

| Parité de K | Phases de coefficients impairs | Coefficients entiers |
|---|---|---|
| K=2m | m+1, m+3 | 4555, 6609 |
| K=2m+1 | 1, 2m | 875, 927 |

Pour K=2m, le certificat donne la masse des phases impaires O=21890 si m est pair, et O=7098 si m est impair. Dans les deux cas O≡2 mod 4. Les autres coefficients de chacune des colonnes et toutes les comparaisons sont inclus dans le vérificateur et sa sortie. La somme de chaque colonne est 40320.

Pour K=24..47, les mêmes deux familles sont contrôlées directement en énumérant les 40320 permutations. Pour K=15..23, les témoins sont les suivants ; chaque ligne est vérifiée par énumération directe des 40320 permutations.

| K | Entrées | Support binaire | O mod 4 (si pair) |
|---:|---|---|---|
| 15 | 0,2,6,7,9,10,11,14 | 8,10 | — |
| 16 | 0,4,5,6,10,11,14,15 | 4,6 | 2 |
| 17 | 0,3,4,5,6,13,14,15 | 4,6 | — |
| 18 | 1,6,8,9,10,11,12,16 | 8,10 | 2 |
| 19 | 0,1,3,7,8,12,16,18 | 0,17 | — |
| 20 | 0,3,4,6,11,12,13,18 | 11,13 | 2 |
| 21 | 1,2,3,4,6,11,15,20 | 12,14 | — |
| 22 | 1,4,5,6,7,12,14,17 | 4,6 | 2 |
| 23 | 1,8,9,11,12,13,16,21 | 10,12 | — |

Ainsi (i) et (ii) sont établies sur tout le domaine K≥15, par certificat affine universel à partir de m=24 et vérification finie explicite en dessous. Les témoins ont été trouvés par exploration, mais la preuve ne dépend pas de la distribution des essais exploratoires.

## 4. Rang binaire exact (D)

La réduction modulo 2 de L est incluse dans l'hyperplan d'augmentation nulle. Lorsque K est pair, le moment de la PR #35 fournit une seconde contrainte indépendante. Par le témoin (i), les rotations de c engendrent un espace de dimension K−gcd(K,2). On obtient donc

rang_F2(E_T N_8)=K−gcd(K,2).

Si K est impair, G_2/2G_2=0, donc G_2=0 puisque G_2 est un 2-groupe fini.

Si K est pair, G_2/2G_2 a dimension 1. Le groupe G_2 est donc cyclique : dans la décomposition en facteurs invariants 2-primaires, chacun des facteurs non triviaux contribue exactement une dimension modulo 2.

Cela réduit déjà la PR #37 à un unique facteur éventuel, avec une valuation comprise entre min(v_2(K),4) et min(v_2(K)+1,4).

## 5. Élimination exacte du bit supplémentaire (D)

Soit K=2m et v=v_2(K)≥1. Si v≥4, les deux bornes de la PR #37 coïncident et le groupe cyclique est d'ordre 16. Supposons donc 1≤v≤3, d=2^v, q=2d=gcd(2K,16).

Soit c la colonne du témoin (ii) et R la rotation de phase d'un cran agissant linéairement sur V. Considérons le contraste entier

y=sum_{j=0}^{m−1} R^(2j)c − m·40320 e_0.

Comme L est invariant par rotation et contient 40320 e_0, y∈L∩W. La somme des rotations paires remplace chaque coordonnée paire par la masse paire E=40320−O et chaque coordonnée impaire par O. Les deux masses sont paires (puisque O≡2 mod 4), donc y∈2W.

Définissons le moment sur les représentants canoniques, mu_q(z)=sum_i i z_i mod q. Il induit un morphisme H→Z/q : les différences secondes circulaires ont moment entier égal à 0 ou un multiple de K, donc 2I² est annihilé modulo q puisque q|2K ; 16W est également annihilé. Ce morphisme est surjectif (mu_q(e_1−e_0)=1).

Sa restriction à 2H est injective. En effet, 2H est cyclique d'ordre q/2=d par la décomposition de H ; la restriction surjecte sur 2(Z/q), lui aussi d'ordre d. En particulier, l'unique élément d'ordre 2 de 2H est celui de moment d modulo q.

Calculons exactement le moment de y :

mu_q(y)=E m(m−1)+O m²
       =40320 m(m−1)+Om
       ≡ K mod q.

En effet 40320 est divisible par q, et O≡2 mod 4 implique Om≡2m=K mod 2K, donc modulo q. Puisque K=2^v·u avec u impair, K≡d mod q. Ainsi la classe de y dans 2H est l'unique élément d'ordre 2 de ce groupe.

Or y est dans L∩W, donc cette classe est annulée dans G_2, quotient de H. L'image de 2H dans G_2 est 2G_2 ; son ordre est au plus d/2. Comme G_2 est cyclique non trivial, son ordre est au plus d. Le morphisme du moment de la PR #37 donne l'autre inégalité : G_2 surjecte sur Z/d. Donc

G_2≅Z/d Z.

Avec le cas impair et le cas v≥4, ceci démontre G_2≅Z/gcd(K,16) pour tout K≥15. Il est essentiel d'utiliser le moment modulo q sur H, et non de supposer qu'il s'agit d'un invariant de toutes les colonnes : q ne divise pas K dans les cas 1≤v≤3. Le calcul du contraste pair y est précisément ce qui permet de lever cette ambiguïté arithmétique.

## 6. Classification intégrale et précision p-adique (D)

La composante impaire de la PR #37 et la composante binaire ci-dessus ont des ordres premiers entre eux. Par le théorème chinois,

G≅Z/gcd(K,5040) Z.

La décomposition de la PR #35 donne V/L≅Z/40320 ⊕ G. Puisque gcd(K,5040)|40320, on obtient les facteurs de Smith annoncés en §1.

Le réseau défini par les deux congruences de §1 contient L par la PR #35. Son indice est exactement 40320 gcd(K,5040), car e_0 et e_1−e_0 assurent la surjectivité des deux coordonnées de congruence. Cet indice est celui de L, donc les réseaux coïncident.

Pour tout premier p et toute précision k≥1, le cardinal de l'image de B=E_T N_8 sur (Z/p^k Z)^K (le domaine est le tenseur d'ordre 8 réduit modulo p^k) est exactement

|im(B mod p^k)| =
p^{(K−2)k + max(0,k−min(v_p(K),v_p(5040))) + max(0,k−v_p(40320))}.

Les rangs sur F_p pour p∈{2,3,5,7} valent K−1−[p|K], et pour p>7 le rang est K. Ces formules ne supposent aucune primalité du module K.

En particulier, les arbres parfaits d'ordre 4 (K≥9) et d'ordre 8 (K≥15) possèdent tous deux exactement le réseau de somme et de moment imposé par (n−1)! et n!. Ceci suggère la question, non résolue, de la même égalité aux hauteurs supérieures et d'un seuil de module approprié à chaque ordre. Aucun résultat de classification pour n=16 ou K=4..14 à n=8 n'est revendiqué ici.

## 7. Contrôles indépendants (V/DA)

Le vérificateur exécute deux certificats affines (m≥24) avec 82 983 décisions de signe certifiées et 9 228 produits symboliques pondérés. Il confronte les colonnes à une évaluation indépendante de toutes les permutations étiquetées : 56 colonnes, 2 257 920 évaluations, modules K=15..64 ainsi que 100,101,127,128,255,256. Les 33 modules du domaine fini K=15..47 sont inclus. Les sommes de rotations paires sont contrôlées par 28 calculs directs du moment et de la parité.

En complément, les trois témoins locaux de la PR #37 et le nouveau témoin antipodal sont utilisés, avec toutes leurs rotations, pour calculer exactement les facteurs locaux modulo 16 sur la base de W. Pour K=15..64, 50 réductions de Smith locales retrouvent les K−2 valuations nulles et la dernière min(v_2(K),4). Il s'agit d'un contrôle des quatre familles de témoins, pas d'une énumération exhaustive de tous les multisets d'ordre 8 ; la borne supérieure de l'image vient du théorème du moment. Toutes les assertions ont réussi.

Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_octary_smith_complete.js`.
Résultat : `results/FEP_6.0_niveau1_voies/verify_octary_smith_complete.txt`.

Sources primaires : [moment et arbres parfaits](FEP_niveau1_smith_equilibre_moment.md), [classification primaire octaire](FEP_niveau1_smith_octaire_primaire.md), [classification quaternaire](FEP_niveau1_smith_quaternaire_complet.md). Les outils de groupes abéliens finis, Smith et polynômes cycliques sont classiques ; l'antériorité bibliographique de cette classification spécifique à FEP reste à établir. PDF cumulatif inchangé. Aucun workflow CI exécuté pour ce lot.

Prochaine question : classer séparément les petits modules K=4..14 à l'ordre 8, puis chercher une construction de témoins à toute hauteur et des obstructions par les moments d'ordre supérieur.
