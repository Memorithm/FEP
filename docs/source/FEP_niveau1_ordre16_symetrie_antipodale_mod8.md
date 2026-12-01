# FEP — Symétrie antipodale universelle modulo 8 et rang divisé exact sur les cycles pairs

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0 niveau 1, 2026-12-01. Suite des PR #41–44. D : démonstration ; DA : démonstration avec certificat symbolique exact ; V : recoupement fini. Recherche exclusivement algébrique des briques élémentaires. Loi de phase et noyau consolidé inchangés.

## 1. Théorèmes (D/DA)

Soit K=2m≥4, V=Z^K, W=ker epsilon, T_4 l'arbre binaire parfait à 16 feuilles, B_4=E_(T_4) N_16. La PR #43 démontre 4|B_4 sur tous les cycles pairs. Posons D_4=B_4/4, entier.

Pour tout K pair≥4, toute colonne de D_4 modulo 2 vérifie

c_i=c_(i+m) pour tout i, et sum_(i=0)^(m−1)c_i=0.

En particulier im(D_4 mod 2) est contenue dans le sous-espace antipodal de somme nulle sur le demi-cycle, de dimension m−1.

**Pour tout K pair≥24, ainsi que K=16 et K=20, cette inclusion est une égalité :**

im(D_4 mod 2)={c∈F_2^(2m): c_i=c_(i+m), sum_(i=0)^(m−1)c_i=0},
rang_F2(D_4)=m−1.

Ainsi exactement m−1 facteurs invariants de Smith de B_4 ont valuation binaire 2, et les K−(m−1)=m+1 autres ont valuation au moins 3. Le dernier facteur vaut 16! ; parmi les K−1 facteurs du quotient des contrastes G, les m facteurs restants ont valuation comprise entre 3 et 11.

Nouveau résultat multilinéaire : pour tout K pair≥4, B_4(w_1⊗...⊗w_16) est divisible par 8 dès qu'au moins 14 des 16 feuilles entières ont augmentation nulle. Ceci ne suppose pas que les deux autres feuilles aient augmentation nulle.

L'annulation de certaines composantes ne porte pas sur la loi de phase non symétrisée. Les modules pairs 4..14,18,22 ne sont pas classifiés ici quant au rang exact, même si les deux contraintes universelles s'appliquent. Les valuations supérieures des facteurs de Smith restent ouvertes.

## 2. Brique élémentaire : quotient pondéré des polynômes (D)

Reprendre les puissances divisées de la PR #43. Pour la précision 8, il est possible de calculer dans un quotient de l'anneau des polynômes ordinaires, qui représente exactement les coefficients nécessaires après spécialisation dans les variables d'étiquettes de carré nul.

Soit alpha=(alpha_1,...,alpha_d) un multi-indice et v(alpha)=sum_j v_2(alpha_j!). Définir l'idéal J de Z[L_1,...,L_d] par les conditions, coefficient par coefficient,

c_alpha divisible par 2^max(0,3−v(alpha)).

C'est bien un idéal : v(alpha+beta)≥v(alpha), et même v(alpha+beta)≥v(alpha)+v(beta), par intégralité des coefficients binomiaux. Ainsi un terme annulé à une précision pondérée ne peut réapparaître dans un produit.

Pour des formes linéaires entières l_j dans R_N=Z[t_1,...,t_N]/(t_i²), le produit l^alpha est divisible par prod alpha_j! : chacune des puissances l_j^d est d! fois une somme de monômes à étiquettes distinctes. Par conséquent la spécialisation L_j↦l_j induit un morphisme Z[L]/J→R_N/8R_N. Ceci reste valable lorsque les l_j sont dépendantes ou coïncident, y compris les petites tailles de module.

Le coefficient de L^[alpha] dans la base des puissances divisées est c_alpha prod alpha_j!. Pour mesurer sa valuation ou savoir s'il vaut 4 modulo 8, seule la partie binaire de ce produit importe ; ses facteurs impairs ne changent pas la valuation ni un résidu de valuation 2.

Dans le quotient pondéré :

- tout exposant ≥4 est interdit, puisque 4! est divisible par 8 ;
- les exposants 2 et 3 ont chacun une contribution de valuation 1 ;
- un monôme avec au moins trois exposants ≥2 est nul ;
- pour un monôme avec r exposants ≥2, son coefficient ordinaire est réduit modulo 2^(3−r).

Il ne s'agit pas de remplacer le produit par une loi booléenne : les coefficients ordinaires sont exacts aux précisions pondérées requises, et la conversion en puissances divisées tient compte des factorielles. Le quotient évite de calculer les termes qui sont identiquement invisibles lors de toute extraction de coefficients modulo 8.

## 3. Certificat universel de symétrie (DA)

### 3.1 Récurrence exacte

Pour K=2m, l=m−1, reprendre les formules entières de la PR #43 pour P_0(x)=x et P_(h+1)(x)=P_h(x)⋆P_h(x). Noter q_(h,i)=P_h(x)_i, w_(h,i)=A_i(P_h(x)), A_i(u)=sum_(j=1)^l u_(i+j), S_h=epsilon(P_h(x))=S^(2^h). Poser y_(h,i)=q_(h,i)w_(h,i), z_(h,i)=q_(h,i)q_(h,i+m), d_(h,i)=q_(h,i)^2.

Les deux récurrences entières sont

q_(h+1,i)=d_(h,i)−d_(h,i+1)+y_(h,i−1)−y_(h,i+1)
             +S_h q_(h,i+1)+z_(h,i)−z_(h,i+1),

w_(h+1,i)=d_(h,i+1)−d_(h,i+l+1)
             +y_(h,i)+y_(h,i+1)−y_(h,i+l)−y_(h,i+l+1)
             +S_h w_(h,i+1)+z_(h,i+1)−z_(h,i+l+1).

L'initialisation emploie les générateurs S,A=A_0,x_(am+b), avec 2m=0 dans les indices cycliques. L'identité A_m=S−A−x_0−x_m et le déplacement A_(i+1)=A_i−x_(i+1)+x_(i+l+1) déterminent toutes les fenêtres de départ. Le quotient pondéré du §2 permet d'exécuter exactement ces récurrences modulo 8. Aucun seuil sur m n'est imposé pour les identités formelles.

### 3.2 Calcul et forme normale

Le certificat code un monôme par deux masques de 20 bits : les bits bas et hauts des exposants 0,1,2,3. L'addition des exposants est calculée par XOR des bits bas et propagation de la retenue. Un chevauchement de bits hauts, ou une retenue sur un bit haut existant, donne un exposant ≥4 et est supprimé. Au-delà de deux bits hauts, le terme est également nul. Le coefficient est réduit à la précision pondérée 8,4 ou 2.

Pour multiplier deux polynômes, les termes du second sont groupés par valuation pondérée v_2(c)+v(alpha). Les groupes dont la somme avec la valuation du premier terme atteint 3 sont omis : la superadditivité de v(alpha) garantit leur nullité. Les autres produits sont calculés dans le quotient exact. Le certificat compare aussi, pour tous les exposants élémentaires 0..3 et coefficients 0..7, les réductions par produit et la multiplication par la factorielle de l'exposant total.

Les formes normales de la coordonnée 0 ont les nombres de termes suivants, classés selon la valuation de leur coefficient en puissances divisées :

| Hauteur | Valuation 0 | Valuation 1 | Valuation 2 |
|---:|---:|---:|---:|
| 1 | 8 | 1 | 0 |
| 2 | 66 | 145 | 44 |
| 3 | 260 | 5851 | 19217 |
| 4 | 0 | 0 | 2784 |

Les deux premières colonnes reproduisent exactement les comptes modulo 4 de la PR #43. Au niveau 4, tous les coefficients résiduels valent 4 modulo 8.

Le certificat évalue dans le même anneau formel q_(4,0), q_(4,m) et w_(4,0), puis calcule leurs combinaisons :

| Forme | Monômes non nuls |
|---|---:|
| q_(4,0) | 2784 |
| q_(4,m) | 2784 |
| q_(4,0)−q_(4,m) | 0 |
| w_(4,0) | 2784 |
| w_(4,0)+q_(4,m) | 0 |

Ce sont des formes normales nulles, pas des valeurs calculées à un module particulier. La spécialisation du §2 et l'extraction des coefficients d'étiquettes prouvent, pour toute entrée entière,

B_4(a)_0−B_4(a)_m≡0 mod 8,
sum_(i=1)^m B_4(a)_i≡0 mod 8.

Par covariance de translation, les deux identités valent à tout indice. La divisibilité globale par 4 permet de les lire dans D_4 modulo 2. Une translation d'un cran ou l'égalité antipodale donne la somme sur les indices 0..m−1. On obtient les deux contraintes universelles du §1. □

## 4. Témoin adjacent dans le quotient antipodal (DA)

Le témoin de la PR #44 engendrait les contrastes de pas 2 sur le quotient de taille m. Lorsque m est pair, il laissait une contrainte de parité éventuelle à départager. Nous remplaçons ce témoin par un contraste de pas 1.

Pour K=2m≥24, prendre les 16 phases (les répétitions sont intentionnelles)

(0,1,1,1,8,m−2,m−2,m−2,m,m+1,m+2,m+3,m+4,2m−3,2m−2,2m−1).

Le certificat affine en indices am+b pour m≥24, et les calculs numériques séparés pour K=24,26,...,46, établissent exactement

B_4(a) ≡ 4(e_0+e_1+e_m+e_(m+1)) mod 8.

La loi est évaluée sur chaque niveau par tables affines fermées. Chaque signe est constant pour m≥24 si la pente est nulle ou si le signe strict au seuil coïncide avec celui de la pente ; sinon le certificat rejette le calcul. Les représentants canoniques et les différences réduites sont vérifiés. Les 16 étiquettes sont distinctes même lorsque leurs phases se répètent ; les bipartitions non ordonnées des étiquettes et les deux orientations de la racine comptent exactement les permutations. Toutes les coordonnées sont obtenues modulo 8. Pour m=12..23, les mêmes identités sont contrôlées directement. Des relectures supplémentaires couvrent K=48,64,100.

Deux témoins numériques supplémentaires donnent aussi un contraste adjacent dans le quotient :

- K=16, phases (0,1,2,4,5,6,6,7,8,8,8,9,11,12,14,15), support de B_4/4 modulo 2 {1,2,9,10} ;
- K=20, phases (0,1,2,3,5,6,6,9,10,13,13,13,14,16,18,19), support {0,1,10,11}.

Pour chacun de ces modules et pour tout K≥24 pair, l'image contient donc un contraste adjacent doublé aux antipodes. L'application injective J_m:F_2^m→F_2^(2m), e_j↦e_j+e_(j+m), identifie le sous-espace antipodal au module quotient. La rotation de phase agit comme la rotation du quotient. Les rotations de J_m(e_0+e_1) engendrent J_m(W_m), de dimension m−1 : les différences successives le long d'un chemin dans le cycle quotient constituent une base de son hyperplan d'augmentation nulle.

Le §3 donne l'inclusion opposée, donc l'égalité et le rang exact. Contrairement au témoin de pas 2, le nouveau témoin fonctionne aussi quand m est pair et ne conserve pas séparément la somme des coordonnées de chaque parité sur le demi-cycle. Il réfute cette contrainte supplémentaire pour ces modules. □

## 5. Restriction par le nombre de feuilles d'augmentation nulle (D/DA)

Dans les 2784 monômes résiduels de q_(4,0), le générateur S possède **exactement l'exposant 3**. Le certificat le vérifie terme par terme, et contrôle le degré total 16. Les exposants de A sont distribués ainsi :

| Exposant de A | Nombre de termes |
|---:|---:|
| 0 | 416 |
| 1 | 2048 |
| 2 | 64 |
| 3 | 256 |

Par spécialisation à x=sum_j t_j w_j, S devient sum_j epsilon(w_j)t_j. Si au moins 14 des 16 feuilles ont augmentation nulle, S ne contient qu'au plus deux variables d'étiquettes distinctes. Dans R_16, S³ est alors exactement nul, puisque tout produit de trois facteurs doit répéter une de ces variables. Chaque monôme résiduel contient S³ et s'annule, et les monômes supprimés par le quotient sont déjà nuls modulo 8. La translation donne cette conclusion pour toutes les coordonnées. L'extraction du produit des seize variables démontre l'assertion de §1.

Le résultat est plus fort que la seule annulation sur W^⊗16 : deux feuilles arbitraires peuvent encore être présentes sans supprimer la divisibilité par 8. Il ne prouve pas que toutes les entrées comportant trois feuilles d'augmentation non nulle produisent une valeur non nulle après division ; il s'agit d'une condition nécessaire, non suffisante.

En particulier, si toutes les augmentations des feuilles u_j sont paires, décomposer u_j=w_j+epsilon(u_j)e_0. Le terme tout en w_j est divisible par 8, et tous les autres termes possèdent un coefficient pair multipliant une valeur de B_4 déjà divisible par 4. Donc B_4(u_1⊗...⊗u_16) est divisible par 8. Ceci renforce la propagation par blocs de la PR #43 pour les cycles pairs.

Soit a_h la valuation commune minimale à hauteur h. Pour h≥1 et b≤a_h, b<2^h−1, les colonnes normalisées B_h/2^b ont augmentation (2^h)!/2^b paire. La composition de blocs (PR #42) donne alors

a_(h+4) ≥ 16 b+3.

Avec la borne initiale a_4≥2 (PR #43), cette inégalité donne par induction, pour h=4t+r, t≥1, 0≤r<4,

a_h(K) ≥ 2^r (11·16^(t−1)−1)/5.

En effet b_4=2 et b_(4t+4)=16 b_(4t)+3 ; les r niveaux supplémentaires doublent la borne. La condition b<2^h−1 est toujours satisfaite, puisque la formule est (11·2^h/16−2^r)/5, strictement inférieure à 2^h−1 sur ce domaine. Le taux asymptotique de cette borne est 11/80 du nombre de feuilles n=2^h, à un terme borné près ; c'est une amélioration de 2/15 de la PR #43, pas une égalité asymptotique démontrée pour la valuation elle-même. □

## 6. Conséquences pour les facteurs de Smith (D)

Les facteurs de Smith de D_4 sont ceux de B_4 divisés par 4, puisque B_4=4D_4 et que D_4 est entier. Le rang de D_4 modulo 2 compte ses facteurs invariants impairs. Les m−1 facteurs de valuation exactement 2 de B_4 sont donc les m−1 premiers ; les m+1 suivants ont valuation au moins 3. Le dernier facteur est 16!, et les K−1 précédents divisent 15!, d'après la PR #35.

Pour K≥24 pair, ou K=16,20, la partie binaire de G=W/(W∩im B_4) possède exactement m−1 facteurs cycliques d'ordre 4 et m facteurs cycliques dont l'ordre est une puissance de 2 entre 8 et 2048. Ce résultat n'identifie pas les m exposants restants. La partie impaire pour K≥31 demeure celle de la PR #40. La classification intégrale paire reste donc partielle.

## 7. Contrôles et reproductibilité (V/DA)

Deux nouveaux vérificateurs enregistrés et exécutés :

1. `node verification/FEP_6.0_niveau1_voies/verify_perfect16_even_antipodal_mod8.js` — 20 générateurs, 194 formes mémorisées, 712472965 paires de produits compatibles avec les valuations, 6568807 produits pondérés survivants, 1024 contrôles élémentaires ; les deux identités de symétrie et les 2784 exposants de S vérifiés.
2. `node verification/FEP_6.0_niveau1_voies/verify_perfect16_even_adjacent_quotient.js` — 2091 entrées de tables affines et 18883 décisions de signe certifiées ; 15 relectures numériques de la famille, deux témoins supplémentaires et une évaluation affine ; 266598 états de sous-ensembles et 643588708 contributions modulaires.

Toutes les assertions finales ont réussi. Les résultats sont enregistrés sous results/FEP_6.0_niveau1_voies/ avec les mêmes noms et l'extension .txt.

Une première tentative de calcul symbolique modulo 8 non optimisée a dépassé la limite de temps. Un prototype C++ local a servi à explorer le quotient pondéré et a obtenu les mêmes comptes que le vérificateur JavaScript final. Le certificat reproductible enregistré est celui effectivement exécuté en JavaScript avec groupement par valuations. Le choix du quotient pondéré et de la méthode de calcul est une décision de recherche, non une nouvelle loi fondamentale. Aucun workflow CI n'a été exécuté. PDF cumulatif inchangé. L'antériorité bibliographique des identités spécifiques à FEP n'est pas établie.

Sources primaires : [moment et facteur terminal](FEP_niveau1_smith_equilibre_moment.md), [ordre 16 impair](FEP_niveau1_smith_ordre16_impair.md), [augmentation et blocs](FEP_niveau1_augmentation_valuations_blocs.md), [puissances divisées modulo 4](FEP_niveau1_puissances_divisees_mod4.md), [opérateurs divisés ordre 16](FEP_niveau1_ordre16_operateurs_divises.md).

Prochaines questions : petits modules pairs non classifiés (4..14,18,22), relèvement modulo 16 pour déterminer les m exposants binaires restants, et structure des réseaux antipodaux après division et passage à des précisions supérieures. Recherche exclusivement algébrique.
