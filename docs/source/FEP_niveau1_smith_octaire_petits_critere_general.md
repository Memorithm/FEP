# FEP — Classification octaire des petits modules et critère primaire à toute hauteur

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0 niveau 1, 2026-12-01. Suite des PR #35–38. D : démonstration ; V : calcul exact fini. Briques élémentaires, loi de phase et noyau consolidé inchangés.

## 1. Classification complète de l'arbre parfait à huit feuilles (D/V)

Pour T parfait à huit feuilles, B=E_T N_8 sur le réseau V=Z^K, W=ker epsilon, L=im B, G=W/(W∩L). La PR #35 établit V/L ≅ Z/40320 Z ⊕ G, et 5040 G=0. La PR #38 classifie K≥15. Nous complétons ici tous les modules restants K=4..14 par calcul exhaustif entier. Les facteurs invariants de B, dans l'ordre de divisibilité, sont :

| K | Facteurs de Smith (1^j, etc. signifie j répétitions) |
|---:|---|
| 4 | (5040^3,40320) |
| 5 | (4^3,20,40320) |
| 6 | (8^4,48,40320) |
| 7 | (2^5,14,40320) |
| 8 | (2^3,4^2,8,16,40320) |
| 9 | (1^7,9,40320) |
| 10 | (1^4,2^4,20,40320) |
| 11 | (1^10,40320) |
| 12 | (1^9,2,12,40320) |
| 13 | (1^12,40320) |
| 14 | (1^12,14,40320) |
| ≥15 | (1^(K−2),gcd(K,5040),40320) |

Les onze premières lignes sont des résultats de calcul exact exhaustif, la dernière un théorème démontré dans la PR #38. Pour K=4, on retrouve indépendamment la formule (n−1)! trois fois, puis n!, de la PR #32.

La formule du réseau de somme et moment est donc exacte à l'ordre 8 pour K∈{9,11,13} et tout K≥14 ; elle échoue précisément pour K∈{4,5,6,7,8,10,12} dans le domaine K≥4. Les obstructions supplémentaires sont exclusivement binaires : la composante impaire de G est Z/gcd(K,315) pour K≥5. K=4 demeure exceptionnel pour les composantes impaires également. Le seuil entier minimal au-delà duquel la formule vaut sans exception est K_0(8)=13, puisque K=12 est un contre-exemple et tous les K≥13 sont couverts. Ne pas confondre cette égalité de réseaux images avec l'accessibilité de transformations ou d'états par la dynamique FEP.

## 2. Récurrence exacte sur les multisets (D)

Pour une hauteur h, n=2^h, noter C_h(m) la colonne entière de l'évaluation symétrisée pour le multiset de multiplicités m=(m_0,...,m_(K−1)), de somme n. À hauteur 0, C_0(e_i)=e_i. Pour h≥1,

C_h(m) = sum_{a+b=m, |a|=|b|=n/2} (prod_i binom(m_i,a_i)) [C_(h−1)(a) ⋆ C_(h−1)(b)].

Preuve : considérer les n étiquettes distinctes portant les phases, y compris les étiquettes de même valeur. Le multiset de la moitié gauche est a ; il y a prod_i binom(m_i,a_i) façons de choisir ses étiquettes. Les permutations internes des deux moitiés sont comptées par les colonnes C_(h−1), dont le produit bilinéaire évalue la racine. Chaque permutation globale possède un unique sous-ensemble gauche. Donc chaque permutation est comptée une fois. Ceci vaut sur Z et après toute réduction modulaire. □

À n=8, on peut parcourir les paires non ordonnées de multisets de taille 4 et ajouter les deux orientations du produit si les deux multisets diffèrent, une seule s'ils coïncident. Le coefficient combinatoire est identique dans les deux orientations. On accumule directement toutes les colonnes de taille 8. Les colonnes de taille 4 sont calculées par les 24 permutations étiquetées. Il n'est plus nécessaire de répéter 8! évaluations pour chaque multiset ; la méthode est récursive à toute hauteur. Elle ne rend cependant pas les grandes hauteurs automatiquement tractables : le nombre de multisets est binom(K+n−1,n), et le nombre de paires au niveau suivant croît quadratiquement en celui des multisets du niveau inférieur.

Dans le vérificateur de n=8 et K≤14, les multiplicités sont encodées en base 9, sans collision ni dépassement de la précision entière de JavaScript (codes <9^14<2^53). Les coefficients de chaque colonne sont non négatifs et leur somme vaut 40320 ; le stockage sur 32 bits non signés est exact. Les coefficients combinatoires sont calculés à partir des petites factorielles entières.

## 3. Critère général : les rangs primaires suffisent presque toujours (D)

Soit h≥1, n=2^h, D=(n−1)!, T parfait à n feuilles, L=im(E_T N_n), G=W/(W∩L). On a D G=0 et V/L ≅ Z/n! Z ⊕ G. Le moment circulaire de la PR #35 donne une surjection G→Z/gcd(K,D) Z.

**Théorème.** Pour K≥4, l'égalité G≅Z/gcd(K,D) Z est équivalente à la réunion des conditions suivantes :

(A) Pour tout premier p divisant D,
rang_Fp(E_T N_n)=K−1−[p|K].

(B) Si K≡2 mod 4 et 4|D, il existe au moins une colonne c de E_T N_n telle que O(c)=sum_(i impair) c_i ≡2 mod 4.

Dans tous les autres cas, aucun test à précision supérieure aux corps premiers n'est nécessaire. Si D=1, les conditions sont vides et la formule suit déjà du contraste factoriel. Le critère n'est pas une démonstration que (A) et (B) sont satisfaites à toute hauteur : c'est une réduction nécessaire et suffisante de cette question.

### 3.1 Passage du rang au groupe cyclique

Fixer un premier p|D, s=v_p(D). Les colonnes de B ont somme n! et L contient n!e_0, donc L∩W est engendré par les colonnes diminuées de n!e_0. Le rang mod p de B est celui de ce réseau réduit dans W/pW (p|n!). Par conséquent dim_Fp G_p/pG_p=K−1−rang_Fp B, où G_p est la composante p-primaire de G. Si p ne divise pas K et (A) vaut, G_p/pG_p=0 donc G_p=0. Si p divise K et (A) vaut, G_p est cyclique non trivial, d'ordre p^a, avec

min(v_p(K),s)≤a≤s.

La borne inférieure provient de la surjection du moment. Si v_p(K)≥s, la classification primaire est déjà obtenue.

### 3.2 Symétries diédriques et contraste générateur

Poser d_i=e_(i+1)−e_i, indices modulo K. Ils engendrent W et leur somme est nulle. La rotation R:e_i→e_(i+1) et la réflexion J:e_i→e_(-i) préservent la loi de phase par covariance ; elles préservent donc L, W et G_p. Elles vérifient JRJ^(-1)=R^(-1).

Dans le cas cyclique G_p≅Z/p^a Z, R agit par multiplication par une unité lambda modulo p^a. Les classes des d_i sont lambda^i fois celle de d_0 ; puisque ces contrastes engendrent, d_0 est un générateur de G_p. Le groupe des automorphismes d'un groupe cyclique est abélien. La relation diédrique entraîne donc lambda=lambda^(-1), soit lambda²=1 modulo p^a. De plus le moment réduit modulo p^b, b=min(v_p(K),s), est un morphisme surjectif sur G_p, et est invariant par R sur W : la rotation modifie le moment d'un multiple de K, car epsilon(W)=0. Puisque le moment de d_0 vaut 1, on obtient lambda≡1 mod p^b.

La somme des d_i impose dans Z/p^a Z

1+lambda+...+lambda^(K−1)=0.

### 3.3 Premiers impairs

Si p est impair, lambda≡1 mod p et lambda²=1 mod p^a. Le facteur lambda+1 est une unité, d'où lambda=1 mod p^a. La somme des contrastes impose alors K=0 mod p^a. Donc a≤v_p(K), et la borne précédente donne a=min(v_p(K),s). Le groupe primaire est exactement Z/gcd(K,p^s) Z. Aucun calcul de Smith modulo p² ou au-delà n'est nécessaire dès que le rang maximal compatible avec le moment est démontré.

### 3.4 Premier 2

Si K est impair, le groupe est trivial sous (A). Si v_2(K)≥s, la borne d'exposant suffit. Sinon posons v=v_2(K)≥1 et s>v.

Si v≥2, lambda≡1 mod 4. La relation lambda²=1 et K pair ramènent la somme des contrastes à (K/2)(1+lambda)=0 mod 2^a. Or 1+lambda a valuation binaire exactement 1 (ou, si a≤1, la conclusion est déjà acquise). Il s'ensuit a≤v, donc a=v. L'exposant est déterminé par le rang et les symétries.

Reste v=1 et s≥2. Si a≥2, la somme des contrastes modulo 4, avec K/2 impair et lambda²=1, impose 1+lambda=0 mod 4. Ainsi lambda=-1 mod 4. Dans G_2/4G_2, identifier d_0 à 1. Pour chaque i≥0, e_i−e_0=d_0+...+d_(i−1) a pour image 0 si i est pair, 1 si i est impair. Donc c−n!e_0 a pour image O(c) mod 4. Or c−n!e_0 est nul dans G_2, contradiction avec (B). On a nécessairement a=1.

### 3.5 Nécessité et conclusion

Si G≅Z/gcd(K,D), les dimensions modulo p donnent (A). Dans le cas K≡2 mod 4 et 4|D, G_2 a ordre 2. Si toutes les colonnes avaient O(c)≡0 mod 4, la forme linéaire O:W→Z/4 Z, surjective car O(d_0)=1, s'annulerait sur L∩W et induirait une surjection G→Z/4, impossible. Les O(c) sont paires par le moment modulo 2, donc au moins une colonne vérifie (B).

La suffisance résulte des sections 3.1–3.4 en recomposant les groupes primaires. Par la formule de V/L, le résultat est équivalent aux facteurs de Smith (1^(K−2),gcd(K,D),n!). L'image est exactement le réseau des deux congruences d'augmentation et de moment, par égalité d'indices comme dans la PR #38. □

## 4. Conséquence pour la conjecture des arbres parfaits

Pour démontrer la conjecture de la PR #38 aux ordres 16,32,..., il n'est plus nécessaire de contrôler individuellement les valuations supérieures de tous les facteurs. Il suffit de produire, pour chaque premier divisant (n−1)!, des familles de colonnes dont les rotations atteignent les rangs K−1 ou K−2 imposés par (A). En termes polynomiaux, ceci équivaut à un PGCD de degré 1 ou 2 avec X^K−1 (lorsque p|K, ce PGCD est (X−1)^2, par le moment). Pour K≡2 mod 4, l'unique test supplémentaire est un témoin de masse impaire 2 modulo 4. Ce résultat explique rétrospectivement le rôle de ce témoin dans la PR #38 et généralise le mécanisme de relèvement sans supposer de colonnes locales particulières.

Les petites exceptions de §1 montrent que (A) n'est pas automatique, même lorsque n≤K. La conjecture d'un seuil à chaque hauteur demeure ouverte pour n≥16. La présente note ne prouve ni l'existence de ce seuil général ni des valeurs pour les ordres supérieurs.

## 5. Contrôles et certificat de calcul fini (V)

Pour K=4..14, le vérificateur calcule toutes les colonnes à l'aide de §2, vérifie la somme et le moment de chacune, puis utilise quatre réductions sur Z/16, Z/9, F_5 et F_7. Le calcul du réseau W∩L utilise la base e_i−e_0, i≥1. Il suffit donc de supprimer la coordonnée zéro des colonnes diminuées de 40320 e_0.

Pour chaque anneau primaire, un algorithme incrémental construit une famille triangulaire génératrice. Lorsqu'un pivot d'une valuation plus basse est trouvé, il remplace le pivot précédent après multiplication par une unité et réinsertion de l'ancienne ligne. L'annulateur du nouveau pivot (la puissance p^(s−v) multipliée par la ligne) est inséré dans les coordonnées suivantes, ce qui conserve les relations de torsion. Les opérations sont exactes et ne divisent que des coefficients multiples de la puissance pivot. Toutes les colonnes sont ensuite réduites à zéro dans la famille finale. Son indice p-adique est la somme des valuations des pivots (une coordonnée sans pivot contribue s). En parallèle, on retient les colonnes originales responsables de modifications de la famille et on calcule leurs facteurs par une seconde réduction de Smith, avec choix du pivot de valuation minimale dans le bloc restant. La somme des valuations doit coïncider avec l'indice de la première famille. Les témoins originaux appartiennent à l'image, et la famille triangulaire la contient ; l'égalité des indices certifie l'égalité des sous-modules et les facteurs invariants annoncés.

Exécution effective :
- 497365 colonnes de multisets complètes, construites à partir de 6390912 paires non ordonnées de multisets de taille quatre ; toutes sommes et tous moments contrôlés ;
- 164 colonnes recalculées indépendamment par les 40320 permutations étiquetées, soit 6612480 évaluations directes ;
- 1989460 tests d'appartenance aux réseaux primaires ; 44 réductions de Smith indépendantes sur les familles témoins ;
- 34 vérifications de la conclusion du critère primaire dans les cas où ses hypothèses par premier sont satisfaites.

Toutes les assertions ont réussi. Les calculs à domaine fini sont exhaustifs pour les colonnes, non pour les combinaisons linéaires de colonnes ; ces dernières sont traitées par les algorithmes exacts de réseau. Le contrôle direct des permutations est un recoupement échantillonné de la récurrence démontrée, pas une seconde énumération factorielle complète. La réduction primaire indépendante porte sur les colonnes témoins, avec preuve d'égalité des indices et contrôle de toutes les colonnes.

Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_octary_small_and_rank_criterion.js`.
Résultat : `results/FEP_6.0_niveau1_voies/verify_octary_small_and_rank_criterion.txt`.

Sources primaires : [moment et contraste factoriel](FEP_niveau1_smith_equilibre_moment.md), [torsion primaire octaire](FEP_niveau1_smith_octaire_primaire.md), [classification octaire K≥15](FEP_niveau1_smith_octaire_complet.md). La forme normale de Smith, la décomposition primaire et la covariance diédrique relèvent de méthodes classiques ; l'antériorité bibliographique des résultats spécifiques à FEP reste à établir. PDF cumulatif et lois inchangés. Aucun workflow CI exécuté pour ce lot.
