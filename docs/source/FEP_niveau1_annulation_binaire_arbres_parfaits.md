# FEP — Annulation binaire universelle des arbres parfaits et réfutation de la conjecture des seuils

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0 niveau 1, 2026-12-01. Suite des PR #35–40. D : démonstration ; DA : démonstration avec certificat symbolique exact ; V : recoupement fini. Briques élémentaires, loi de phase et noyau consolidé inchangés.

## 1. Résultat principal (DA)

Pour le module cyclique K≥4, soit T_h l'arbre binaire parfait de hauteur h, n=2^h, B_h=E_(T_h) N_n, où N_n est la somme non normalisée des n! permutations des étiquettes. Alors

**B_h mod 2 = 0 pour tout K≥4 et tout h≥4.**

Sur la droite entière, avec f(a,b)=a+sgn(b−a) et vecteurs de phase à support fini, on a plus fortement

**B_h mod 2 = 0 pour tout h≥3.**

Ces résultats portent sur la symétrisation complète des arbres parfaits, non sur la loi élémentaire, l'évaluation sans symétrisation, les arbres non parfaits ou le noyau FEP consolidé. Ils sont valables sur toute extension de F_2, puisque les coefficients entiers de B_h sont pairs.

Les annulations sont des identités universelles, démontrées ci-dessous par une réduction algébrique suivie d'un certificat symbolique fini indépendant de K. Elles ne résultent pas d'une extrapolation d'échantillons numériques. L'ordre 8 sur le cycle n'est pas universellement nul : K=15 et (0,2,6,7,9,10,11,14) donnent le support binaire {8,10} (PR #38). Sur la droite, l'ordre 4 n'est pas nul non plus : (0,1,2,4) donne {1,3}. Les deux seuils d'annulation universelle sont donc minimaux sur leurs domaines respectifs.

## 2. Algèbre commutative de variables de carré nul (D)

Travaillons dans une algèbre commutative de caractéristique 2, engendrée par un nombre fini de variables de carré nul ; par exemple R=F_2[t_1,...,t_n]/(t_1²,...,t_n²). Tout élément de l'idéal des éléments sans terme constant a un carré nul : le carré d'une somme est la somme des carrés, et tout monôme non constant contient un générateur de carré nul.

Pour un vecteur x=(x_i) à coefficients dans cet idéal (à support fini sur Z), définissons une application quadratique Q par

Q(x)=sum_{a<b} x_a x_b (e_(f(a,b))+e_(f(b,a))).

L'ordre a<b ne sert qu'à choisir une fois chaque paire non ordonnée de phases distinctes. Les termes diagonaux de la forme x_a² sont nuls. La somme des coordonnées de Q(x) est nulle : chaque paire donne deux contributions, dont la somme vaut zéro en caractéristique 2. L'application Q n'est pas le carré x⋆x au sens formel sur R : celui-ci vaut aussi Q(x) pour les x_i de carré nul, mais l'itération quadratique et l'extraction de coefficients sont l'objet spécifique de la preuve.

Pour des phases d'entrée a_1,...,a_n, poser x_i=sum_{j:a_j=i} t_j. Le coefficient de t_1...t_n dans Q^h(x) est exactement B_h(e_(a_1)⊗...⊗e_(a_n)) mod 2.

Preuve par induction sur h. À hauteur 0, les coefficients de degré 1 codent les feuilles. À hauteur suivante, le coefficient d'un produit de variables distinctes de cardinal 2^h provient des partitions de ces étiquettes en deux moitiés de même taille. Pour deux phases de sortie distinctes des moitiés, le produit x_a x_b compte les choix de sous-ensembles affectés aux deux phases et le terme e_f(a,b)+e_f(b,a) additionne les deux orientations de la racine. Si les deux moitiés donnent la même phase, les deux orientations ont la même sortie et s'annulent ; il n'y a pas de partition d'étiquettes fixée par échange de moitiés non vides. Les monômes à étiquettes répétées sont nuls. Les permutations internes sont comptées par l'hypothèse inductive. Cela correspond exactement à la récurrence de la PR #39, modulo 2. □

Il suffit donc de démontrer que l'itération Q^4 est identiquement nulle sur le cycle, et Q^3 sur la droite, dans l'algèbre commutative de carré nul. Toutes les itérations supérieures s'annuleront également, puisque Q(0)=0.

## 3. Récurrence locale des fenêtres et antipodes (D)

Soit K=2m+e, e∈{0,1}, et l=m+e−1, longueur de l'arc ouvert positif de la loi de phase. Pour un vecteur u de coefficients de carré nul, noter

S(u)=sum_i u_i, A_i(u)=sum_{j=1}^l u_(i+j),
y_i=u_i A_i(u).

Pour K pair, noter aussi z_i=u_i u_(i+m). Tous les indices sont cycliques. Pour K impair, on prend z_i=0. Par la loi de phase, la contribution à la coordonnée i de Q(u) provient des pas de i−1 vers i, des pas de i+1 vers i, et, pour K pair, de la paire antipodale {i,i+m}. La somme sur l'arc négatif partant de i+1 est S(u)+u_(i+1)+A_(i+1)(u), plus u_(i+1+m) lorsque K est pair. En utilisant u_(i+1)²=0, on obtient

Q(u)_i = y_(i−1)+y_(i+1)+S(u)u_(i+1)+z_i+z_(i+1).        (1)

En sommant (1) sur l'arc positif, les sommes intermédiaires des y s'annulent deux à deux ; les z se télescopent. D'où

A_i(Q(u)) = y_i+y_(i+1)+y_(i+l)+y_(i+l+1)
             +S(u)A_(i+1)(u)+z_(i+1)+z_(i+l+1).          (2)

Ces identités sont valables pour toute longueur l≥1, même lorsque des indices coïncident. Pour l=1, les deux occurrences de y_(i+1) s'annulent comme il se doit. Elles couvrent donc aussi K=4.

Posons q_(h,i)=(Q^h(x))_i et w_(h,i)=A_i(Q^h(x)). Pour h≥0,

y_(h,i)=q_(h,i) w_(h,i),
z_(h,i)=q_(h,i) q_(h,i+m) pour K pair, zéro sinon.

Initialisation q_(0,i)=x_i, w_(0,i)=A_i(x). Dans les équations (1) et (2) qui donnent le niveau h+1 à partir du niveau h, le terme S(u) est S(x) si h=0, et zéro si h≥1. Ceci vient de S(Q(u))=0 et ne suppose aucune division.

## 4. Certificat symbolique universel (DA)

### 4.1 Générateurs indépendants et spécialisation

Pour calculer q_(h,0), les seules coordonnées nécessaires apparaissent à des indices de la forme am+b, où a,b sont des entiers. Réduire a à 0 ou 1 en remplaçant 2m par −e. Les coordonnées formelles correspondantes X_(a,b) sont traitées comme des générateurs indépendants de carré nul. On ajoute deux autres générateurs de carré nul S et A, représentant S(x) et A_0(x).

Les fenêtres initiales sont déterminées à partir des deux relations exactes

A_m(x) = S(x)+A_0(x)+x_0                        si e=1,
A_m(x) = S(x)+A_0(x)+x_0+x_m                    si e=0,

et de l'identité de translation

A_(i+1)(x)=A_i(x)+x_(i+1)+x_(i+l+1).

À partir de A_0 ou A_m, une suite finie de translations d'entier b, positive ou négative (la même relation se lit dans les deux sens), donne toutes les fenêtres nécessaires. Cette construction ne dépend pas de la valeur numérique de m.

Les générateurs formels sont indépendants dans l'algèbre source. Lorsqu'on spécialise à un module concret, deux indices formels distincts peuvent désigner une même coordonnée, notamment aux petits modules. Cette identification est un homomorphisme bien défini de l'algèbre commutative de carré nul : chaque image a un carré nul. De même, S et A sont spécialisés à des sommes de coordonnées, elles aussi de carré nul. Une identité nulle dans l'algèbre formelle est donc nulle après toute spécialisation. Aucun seuil sur m, aucune hypothèse de non-collision des indices et aucune interpolation ne sont requis.

### 4.2 Arithmétique et normalisation

Le certificat représente un polynôme par l'ensemble de ses monômes non nuls. Chaque monôme est un masque des générateurs qu'il contient.

- Addition : différence symétrique des ensembles de masques (coefficients dans F_2).
- Multiplication : pour chaque paire de masques M,N, le produit est nul si M∩N≠∅ ; sinon c'est le masque M∪N. Deux occurrences égales s'annulent.
- Les récurrences (1) et (2) sont déroulées avec mémorisation des formes à chaque hauteur et indice, jusqu'à la coordonnée q_(4,0).

Les nombres de monômes des formes normales obtenues sont les suivants :

| Cadre | h=1 | h=2 | h=3 | h=4 | Générateurs formels |
|---|---:|---:|---:|---:|---:|
| K pair | 8 | 66 | 260 | 0 | 20 |
| K impair | 6 | 37 | 180 | 0 | 19 |

Le zéro final est l'ensemble vide de monômes, et non une évaluation ponctuelle. L'algorithme exact constitue un certificat de l'identité q_(4,0)=0 dans les deux algèbres formelles ; la récurrence, les règles de multiplication et les assertions de formes normales sont intégralement reproduites dans le fichier de vérification. La covariance par translation donne q_(4,i)=0 pour toute coordonnée i. La spécialisation décrite en §4.1 couvre tous K≥4. L'extraction du coefficient de §2 donne donc B_4 mod 2=0. Puis Q(0)=0 conclut pour toutes les hauteurs h≥4. □

### 4.3 Droite entière

Sur Z, utiliser la fenêtre de queue A_i(u)=sum_(j>i) u_j (somme finie pour chaque vecteur à support fini) et y_i=u_i A_i(u). Il n'y a pas d'antipode. La même analyse de la loi donne

Q(u)_i=y_(i−1)+y_(i+1)+S(u)u_(i+1),
A_i(Q(u))=y_i+y_(i+1)+S(u)A_(i+1)(u).

La seconde relation est obtenue par télescopage jusqu'au bord du support. La fenêtre initiale est reconstruite par A_(i+1)=A_i+x_(i+1) à partir du générateur A=A_0. Le certificat se déroule avec les seuls indices entiers (sans m), et donne les nombres de monômes 4,8,0,0 aux hauteurs 1,2,3,4, sur 11 générateurs au total. Ainsi q_(3,0)=0 identiquement ; la translation et §2 concluent à l'annulation pour h≥3. □

## 5. Conséquences arithmétiques et réfutation (D)

### 5.1 Réfutation de la conjecture des seuils

La conjecture formulée à la PR #38 prédisait, pour chaque ordre n=2^h et tout K assez grand, les facteurs de Smith

(1 répété K−2 fois, gcd(K,(n−1)!), n!).

La PR #39 donnait un critère nécessaire et suffisant. Pour p=2, h≥4, le rang nécessaire était K−1−[2|K], strictement positif pour K≥4. Or l'identité ci-dessus donne le rang exact zéro pour tous ces modules. Par conséquent, **il n'existe aucun seuil K_0(2^h) pour lequel la conjecture soit vraie, dès h≥4**. Il ne s'agit pas d'une nouvelle liste d'exceptions de petite taille.

Les classifications démontrées aux ordres 2,4,8 demeurent inchangées. Le moment et le critère de la PR #39 demeurent valides : ce dernier permet précisément de constater l'échec de sa condition binaire nécessaire. Les résultats impairs de la PR #40 à l'ordre 16 demeurent également valides.

À l'ordre 16, pour tout K≥4, tous les K facteurs de Smith de B_4 sont pairs. En effet, B_4 est de rang entier K (les colonnes constantes donnent 16!e_i), et toutes ses entrées sont paires. Pour G=W/(W∩im B_4), la composante G_2 vérifie

dim_F2(G_2/2G_2)=K−1.

La structure 2-primaire est donc une somme de K−1 groupes cycliques non triviaux, et non un seul groupe cyclique. Les exposants exacts restent à classifier ; ils appartiennent à [1,11], par le contraste factoriel 15!W⊆im B_4∩W. Pour K≥31, la classification impaire de la PR #40 se combine avec ce résultat : les K−1 premiers facteurs ont une partie binaire non triviale et leur partie impaire est 1 sauf éventuellement pour le dernier d'entre eux, qui porte gcd(K,638512875). Le facteur final de B_4 reste 16!. Aucune valeur précise des K−1 exposants binaires n'est déduite de l'annulation modulo 2 seule.

### 5.2 Divisibilité exponentielle aux hauteurs suivantes

La récurrence entière des multisets de la PR #39 est une somme de produits bilinéaires des colonnes du niveau précédent, multipliés par des coefficients binomiaux entiers. Si toutes les coordonnées de toutes les colonnes du niveau h sont divisibles par 2^a, alors celles du niveau h+1 sont divisibles par 2^(2a). Il suffit d'appliquer la bilinéarité et l'intégralité des coefficients de la récurrence.

Ainsi, sur le cycle K≥4,

v_2(B_h)≥2^(h−4) pour h≥4,

où v_2(B_h) désigne le minimum des valuations binaires de ses coefficients non nuls. Sur Z, de même,

v_2(B_h)≥2^(h−3) pour h≥3.

Sur le cycle, cette borne s'applique à chacun des facteurs invariants de Smith. Elle n'est pas présentée comme une égalité. En particulier, aux ordres 16,32,64,128, tous les facteurs sont respectivement divisibles par 2,4,16,256, indépendamment du module. La divisibilité du dernier facteur n! est généralement beaucoup plus forte. Sur la droite, la borne ne présuppose pas de forme de Smith d'un réseau de rang infini.

Ce phénomène isole une obstruction binaire liée à la profondeur de l'arbre et à la loi de phase, supplémentaire aux deux contraintes de somme et de moment. La classification intégrale aux ordres supérieurs doit désormais rechercher les valuations après division par un facteur binaire commun, plutôt que des témoins non nuls modulo 2 de B_h lui-même.

## 6. Contrôles indépendants et reproductibilité (V/DA)

Le vérificateur exécute les trois certificats symboliques avec arithmétique exacte de monômes de carré nul, puis spécialise les formes normales aux variables des étiquettes et compare les coefficients à un second évaluateur.

L'évaluateur indépendant utilise les sous-ensembles étiquetés, des partitions non ordonnées en deux moitiés de taille égale et les deux orientations de la loi de phase originale. Il ne réutilise ni les fenêtres ni les expressions de Q. Dans la spécialisation des monômes, le coefficient du produit de toutes les variables étiquetées est calculé par le déterminant modulo 2 de la matrice des formes linéaires (permanent et déterminant coïncident en caractéristique 2). On vérifie les coefficients de sortie sur le cycle entier ou l'intervalle de support sur Z.

Exécution effective :
- 551138 produits de monômes symboliques (413749 pair, 136498 impair, 891 droite) ;
- 230 relectures indépendantes par sous-ensembles étiquetés, dont 18 à l'ordre 16 ; 2889 comparaisons de coefficients après spécialisation ;
- 274194 états de sous-ensembles, 28242536 contributions modulaires ;
- contrôles positifs non nuls à l'ordre 8 cyclique (K=15) et à l'ordre 4 sur Z.

Toutes les assertions finales ont réussi. Une première rédaction du vérificateur combiné comportait une erreur syntaxique de parenthésage, corrigée avant l'exécution concluante ; le certificat symbolique initial avait déjà donné les trois annulations. Les recoupements finis ne constituent pas une énumération de tous les multisets de taille 16. L'universalité découle des identités locales, des spécialisations algébriques et des formes normales nulles. Le certificat ne requiert ni permutation factorielle de 16 étiquettes, ni calcul sur un module maximal, ni hypothèse de stabilité empirique.

Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_perfect_binary_annihilation.js`.
Résultat : `results/FEP_6.0_niveau1_voies/verify_perfect_binary_annihilation.txt`.

## 7. Suite et limites

Priorité : déterminer la valuation commune exacte de B_4 et le rang du quotient B_4/2 mod 2, puis les exposants des facteurs invariants binaires ; étudier si la borne de doublement à toute hauteur peut être améliorée. Les obstructions impaires aux hauteurs h≥5 restent ouvertes. La conjecture originale est réfutée pour h≥4 ; aucune conjecture de remplacement complète n'est affirmée ici. La preuve concerne les arbres parfaits et ne permet pas de généraliser l'annulation aux autres parenthésages.

Sources primaires : [moment et contraste factoriel](FEP_niveau1_smith_equilibre_moment.md), [classification octaire](FEP_niveau1_smith_octaire_complet.md), [critère primaire et récurrence](FEP_niveau1_smith_octaire_petits_critere_general.md), [ordre 16 impair](FEP_niveau1_smith_ordre16_impair.md). Les algèbres de variables de carré nul, les calculs de coefficients et les formes normales de Smith sont des outils classiques. L'antériorité bibliographique de l'identité d'annulation spécifique à FEP reste à établir. PDF cumulatif inchangé. Aucun workflow CI exécuté pour ce lot.
