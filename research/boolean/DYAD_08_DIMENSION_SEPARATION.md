# FEP-DYAD 08 — Première séparation exacte des dimensions réelle et dyadique

Note de recherche non normative, prolongeant DYAD-05 à DYAD-07. On conserve la dimension affine à fonctions booléennes libres, avec constante additive gratuite. D=Z[1/2]. Le résultat réfute l'égalité universelle conjecturée entre les dimensions réelle et dyadique. Il s'agit d'une construction mathématique interne au programme FEP-DYAD, sans revendication d'antériorité scientifique.

## 1. Théorèmes (D)

Pour chaque entier r>=7, il existe un spectre entier fini V_r tel que

    r_R(V_r)=r,
    r_D(V_r)>=r+1.

De plus, pour 7<=r<=11,

    r_D(V_r)=r+1.

Pour r arbitraire, la même construction donne

    r+1 <= r_D(V_r) <= r-1+ceil(log2(floor(r/3)+1)).

Combiné à DYAD-07 (preuve analytique et certificat modulaire fini), le premier exemple établit que 7 est exactement la plus petite dimension réelle minimale à laquelle une séparation peut survenir. Les bornes du présent travail sont démontrées analytiquement. Le banc fini corrobore la construction et ne se substitue pas à la preuve.

## 2. Tranche booléenne rigide modulo trois (D)

Pour r>=7, définir

    P_r={a dans {0,1}^r : |a|=0 mod 3},

où |a| est le poids de Hamming. Le profil nul appartient à P_r. La matrice A ayant pour lignes les profils non nuls de P_r a rang colonne r. En effet, les quatre triples parmi les quatre premières coordonnées donnent le bloc J_4-I_4 de déterminant -3 ; pour chaque coordonnée i>=4, ajouter le triple {0,1,i}, qui ajoute une coordonnée pivot. Cette construction utilise les indices 0..r-1.

Lemme de rigidité : toute forme linéaire réelle l(a)=sum_i c_i*a_i qui prend ses valeurs dans {0,1} sur P_r est soit nulle, soit une projection sur une seule coordonnée.

Preuve pour r=7. Pour deux indices i,j, choisir deux autres indices distincts. La différence des valeurs sur les triples construits avec ces deux autres indices et respectivement i ou j vaut c_i-c_j. Elle appartient à {-1,0,1}. Tous les coefficients sont donc égaux ou prennent deux valeurs alpha,alpha+1.

Si tous valent alpha, les valeurs sur un triple et un sextuple sont 3alpha et 6alpha ; leur appartenance simultanée à {0,1} impose alpha=0.

Sinon, soit k le nombre de coefficients hauts alpha+1, 1<=k<=6. Sur les triples, le nombre de coefficients hauts parcourt tous les entiers de max(0,3-(7-k)) à min(3,k). Si 2<=k<=5, cet intervalle a une largeur au moins deux, impossible pour une sortie booléenne. Si k=1, les valeurs des triples 3alpha et 3alpha+1 imposent alpha=0 : on obtient une projection. Si k=6, les valeurs des triples 3alpha+2 et 3alpha+3 imposent alpha=-2/3. Le sextuple des six coefficients hauts donne alors 6(alpha+1)=2, contradiction. Cela épuise les cas.

Pour r>7, restreindre l à chaque sous-cube de sept coordonnées en mettant les autres à zéro. Sa tranche modulo trois est contenue dans P_r, donc la preuve précédente s'applique. Chaque coefficient appartient à {0,1}, et aucun couple de coefficients ne peut être simultanément égal à 1 (choisir sept coordonnées contenant ce couple). Le lemme est établi. □

Ce lemme concerne les formes linéaires sur la tranche, pas toutes les fonctions booléennes définies sur elle. Il montre en particulier pourquoi un remplacement affine/linéaire préservant le profil nul ne peut éliminer le facteur impair en restant dans l'espace colonne de A.

## 3. Spectre entier explicite et verrouillage des espaces colonnes (D)

Pour chaque r>=7, choisir

    B=(r+1)!+1,
    N_i=B^i, i=0..r-1,
    F_r(a)=(sum_i N_i*a_i)/3, a dans P_r,
    V_r=F_r(P_r).

Puisque B=1 modulo 3 et |a|=0 modulo 3, F_r est entier. Comme B>=2, la représentation en base B à chiffres 0 ou 1 est unique : les valeurs sont distinctes pour tous les profils. Le spectre contient zéro. La fonction est représentée avec r poids réels N_i/3, dont aucun n'est dyadique.

Pour montrer qu'aucune autre représentation par r fonctions ou moins ne peut éviter ces dénominateurs, on utilise le lemme suivant.

**Lemme de verrouillage.** Soit A une matrice binaire de rang colonne r, de m lignes. Soit d=A*N/3 avec N_i=B^i et B>(r+1)!. Si une matrice binaire C de m lignes et au plus r colonnes vérifie d dans Im_R(C), alors Im_R(C)=Im_R(A), C a exactement r colonnes et rang r.

Preuve. Noter k le rang de C. Si k=0, d non nul ne peut appartenir à son image ; d non nul car A a rang colonne r et N non nul. Sinon, choisir k lignes I et k colonnes J donnant un mineur carré non singulier. Pour chaque ligne h hors de I, prendre la relation de Cramer entre cette ligne et les lignes I, sur les colonnes J. Puisque ces k colonnes forment une base de l'espace colonne, la relation est valide sur toutes les colonnes. Elle s'écrit lambda_h*C=0, avec lambda_h entier, support dans I union {h}, coefficient non nul en h, et coefficients de valeur absolue <=k! (développement du déterminant de matrices binaires k x k). Les lambda_h forment une base réelle du noyau à gauche de C : leurs coordonnées hors I ont des supports disjoints et non nuls, et leur nombre est m-k.

Puisque d appartient à Im_R(C), lambda_h*d=0. Posons z=lambda_h*A. Chaque z_i est entier et |z_i|<=(k+1)k!<B. Donc

    sum_i z_i*B^i=0.

Réduire modulo B impose z_0=0, puis diviser par B et répéter impose tous les z_i nuls. Ainsi lambda_h*A=0 pour toutes les relations de base. Il s'ensuit Im_R(A) inclus dans Im_R(C). La première image a dimension r ; la seconde a dimension au plus r. Les deux coïncident et C est de rang r. □

Appliquons le lemme à A formée des profils non nuls de P_r et au vecteur d des valeurs correspondantes. Toute représentation affine de V_r par k<=r fonctions booléennes peut être normalisée en complémentant les fonctions qui valent 1 sur le profil de référence de la valeur zéro, de manière à supprimer la constante et à donner à zéro le profil nul. Elle fournit une matrice binaire C sur les autres valeurs, avec d=C*w. Les lignes sont indexées par les valeurs distinctes, donc aussi par les profils de P_r. Par le verrouillage, chaque colonne de C appartient à Im_R(A). Elle est donc une forme linéaire booléenne sur P_r, y compris au profil zéro. Par le lemme de rigidité, elle est nulle ou une colonne de A. Le rang r impose que C soit A à permutation de colonnes près. Les poids sont nécessairement N_i/3 dans l'ordre correspondant, par injectivité de A.

Cela démontre à la fois que r_R(V_r)=r (aucune représentation plus courte) et que r_D(V_r)>r (aucune représentation dyadique de même dimension). La preuve exclut toutes les fonctions booléennes libres, toutes les constantes dyadiques, tous les poids dyadiques signés et toutes les précisions, sans énumérer des poids de taille bornée. □

## 4. Témoin dyadique et déficit exact (D)

Poser H(a)=|a|/3, entier entre 0 et floor(r/3). Comme N_0=1,

    F_r(a)=H(a)+sum_(i=1..r-1) ((N_i-1)/3)*a_i.

Chaque coefficient (N_i-1)/3 est entier. H est représenté par ses b=ceil(log2(floor(r/3)+1)) plans de bits booléens, de poids 1,2,...,2^(b-1). La représentation comporte r-1+b fonctions et des poids exclusivement entiers. Elle fournit le majorant du §1. Pour 7<=r<=11, b=2, d'où l'égalité r_D(V_r)=r+1. Aucun résultat exact au-delà de r=11 n'est déduit de ce majorant, et l'existence d'un écart non borné reste ouverte.

### Premier contre-exemple

    r=7, B=40321,
    V_7={ (sum_(i in A) 40321^i)/3 :
              A subset {0,...,6}, |A| in {0,3,6} }.

Cardinal : 1+C(7,3)+C(7,6)=43. La valeur maximale est 1432442781814902690244890242 (rejouée exactement). Il ne s'agit pas d'une construction de petite amplitude ni d'une preuve de minimalité du nombre de valeurs d'un contre-exemple ; le résultat de minimalité concerne la dimension réelle. Avec 7 fonctions, les seules représentations normalisées possibles utilisent les sept coordonnées et les poids 40321^i/3, à permutation près. Avec 8 fonctions, le témoin entier du §4 suffit. L'écart exact vaut une fonction.

Le même procédé fournit :

| Dimension réelle | Nombre de valeurs | Dimension dyadique |
|---:|---:|---:|
| 7 | 43 | 8 |
| 8 | 85 | 9 |
| 9 | 170 | 10 |
| 10 | 341 | 11 |
| 11 | 683 | 12 |

## 5. Certificat et qualification (V)

Rejeu : node verification/boolean/verify_dyadic_dimension_separation.js.
Certificat : results/boolean/dyadic_dimension_separation.json.

Le banc reconstruit toutes les tranches P_r pour r=7..11. Les r lignes de base du §2 sont utilisées pour paramétrer une forme linéaire par ses valeurs sur cette base. Ces valeurs doivent être binaires : il suffit donc de tester les 2^r vecteurs possibles de valeurs. L'inverse rationnel de la base est calculé exactement avec un dénominateur commun 3, vérifié sur les vecteurs unité et sur chaque candidat. Les formes sont évaluées sur les profils de la tranche, et seules les formes nulles ou coordonnées survivent. Pour chaque profil, le banc vérifie l'intégralité, la distinction des valeurs et le témoin à r+1 poids entiers. Les poids réels et entiers sont enregistrés en chaînes décimales BigInt, sans conversion flottante. Le verrouillage est une preuve analytique ; les petits tests de base et le rejeu des témoins ne constituent pas une recherche exhaustive de toutes les matrices alternatives.

Résultat PASS_EXACT :

| Contrôle | Nombre |
|---|---:|
| Profils des cinq tranches | 1322 |
| Contrôles de l'inverse de base | 4013 |
| Formes linéaires candidates | 3968 |
| Evaluations de formes | 82763 |
| Formes booléennes survivantes | 50 |
| Valeurs entières distinctes contrôlées | 1322 |
| Témoins de représentation entière | 1322 |
| Contrôles arithmétiques de la base | 50 |

Zéro assertion échouée.

## 6. Portée et suites

Ce résultat donne une obstruction universelle à l'unification exacte à dimension constante entre poids réels et dyadiques, même avec fonctions booléennes libres. Il ne concerne pas seulement les dictionnaires imposés du DYAD-06 et ne repose pas sur l'échec du mécanisme suffisant du DYAD-07. L'exemple utilise volontairement une grande base factorielle pour verrouiller les espaces colonnes ; ce choix méthodologique ne minimise ni la magnitude du spectre, ni sa résolution, ni le coût des fonctions. Une approximation des poids réels à précision dyadique finie reste possible ; elle n'est pas une représentation exacte de même dimension.

Prochaines questions : obtenir un contre-exemple de petite amplitude, étudier la dimension dyadique exacte de V_r pour r>=12, et déterminer si r_D-r_R est uniformément borné. Aucun résultat de performance IA ni transfert externe ; référentiel normatif FEP inchangé. L'antériorité bibliographique et la relecture indépendante restent à établir.
