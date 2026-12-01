# FEP — Relèvement modulo 4 par puissances divisées et valuations exactes sur les cycles impairs

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0 niveau 1, 2026-12-01. Suite des PR #41–42. D : démonstration ; DA : démonstration avec certificat symbolique exact ; V : recoupement fini. Recherche des briques élémentaires. Loi de phase et noyau consolidé inchangés.

## 1. Théorèmes (D/DA)

Soit B_h=E_(T_h) N_(2^h), évaluation entière symétrisée de l'arbre binaire parfait de hauteur h, et a_h(K) la valuation binaire minimale de ses coefficients non nuls, comme dans la PR #42. W=ker epsilon dans Z^K, epsilon(e_i)=1.

Les nouveaux résultats sont :

- Pour tout K pair ≥4, B_4 est divisible par 4, donc a_4(K)≥2.
- Pour tout K impair ≥21, a_4(K)=1 exactement.
- Pour tout K impair ≥5, la restriction B_4 à W^⊗16 est divisible par 4 ; par le premier résultat, cela vaut aussi pour les modules pairs.
- Sur la droite entière, a_3(Z)=1 exactement ; B_4 est divisible par 4.

Le dernier résultat d'annulation mod 4 sur Z suit déjà du doublement, mais est retrouvé par le certificat. La valeur exacte de a_4 pour les modules pairs n'est pas classifiée. Les petits modules impairs 5..19 restent ouverts pour a_4. Ces résultats portent sur l'évaluation symétrisée entière, non sur l'évaluation non symétrisée ni sur le noyau consolidé.

Les trois premières assertions renforcent les bornes de la PR #42 et permettent de distinguer deux mécanismes : annulation universelle sur cycle pair et annulation sous augmentation nulle sur cycle impair.

## 2. Brique élémentaire : algèbre entière de puissances divisées (D)

Le certificat de la PR #41 utilise des variables de carré nul en caractéristique 2. Ce modèle formel ne peut pas être relevé en déclarant naïvement toutes les sommes de variables de carré nul modulo 4 : le carré d'une somme peut être non nul, même si les variables initiales ont carré nul.

On utilise à la place l'algèbre entière des puissances divisées, tronquée au degré total 16. Pour des générateurs formels L_1,...,L_d, sa base est formée des symboles

L^[alpha] = prod_j L_j^[alpha_j], alpha_j≥0, sum alpha_j≤16,

avec multiplication L^[alpha] L^[beta] = (prod_j binom(alpha_j+beta_j,alpha_j)) L^[alpha+beta] si le degré est au plus 16, et zéro au-delà. Cette algèbre est le sous-anneau engendré par les monômes prod_j L_j^alpha_j / alpha_j! dans l'algèbre polynomiale rationnelle tronquée ; la notation est formelle et ne demande jamais de diviser par un entier dans Z/4.

Soit R_N=Z[t_1,...,t_N]/(t_j²). Pour toute forme linéaire entière l=sum_j c_j t_j, l^d/d! appartient à R_N : il vaut la somme sur les sous-ensembles de taille d des produits prod c_j t_j. Par conséquent l'affectation L_j^[d] ↦ l_j^d/d! définit un morphisme de l'algèbre des puissances divisées vers R_N (tronquée au degré 16 si nécessaire), puis un morphisme modulo 4. Ceci est vrai pour des formes linéaires dépendantes, avec coefficients négatifs ou phases coïncidentes. En particulier les sommes de coordonnées et les fenêtres peuvent être utilisées comme générateurs indépendants dans le calcul symbolique ; les relations concrètes sont rétablies par spécialisation.

Posons x_i=sum_j c_(i,j) t_j, où le vecteur de feuille j est w_j=sum_i c_(i,j)e_i. Définissons P_0(x)=x et P_(h+1)(x)=P_h(x)⋆P_h(x). Comme dans la PR #42, le coefficient de t_1...t_(2^h) dans P_h(x) est B_h(w_1⊗...⊗w_(2^h)). La preuve partitionne les étiquettes en deux moitiés ordonnées au niveau de la racine. Elle est entière et ne présuppose aucune annulation. Le calcul formel des coordonnées P_h par puissances divisées permet donc de démontrer des congruences sur tous les tenseurs de feuilles.

## 3. Récurrence exacte sur les entiers (D)

Pour K=2m+e, e∈{0,1}, l=m+e−1, reprendre les fenêtres positives A_i(u)=sum_(j=1)^l u_(i+j), S(u)=sum_i u_i, y_i=u_i A_i(u), et z_i=u_i u_(i+m) pour K pair, zéro pour K impair.

Pour un vecteur u à coefficients dans un anneau commutatif quelconque, sans hypothèse de carré nul, la loi de phase donne exactement

(P_1(u))_i = u_i²−u_(i+1)² + y_(i−1)−y_(i+1) + S(u)u_(i+1) + z_i−z_(i+1).   (1)

En effet les contributions au point i sont la paire égale (i,i), les pas positifs partant de i−1, les pas négatifs partant de i+1, et, pour K pair, l'antipode fixe. La fenêtre négative partant de i+1 est S(u)−u_(i+1)−A_(i+1)(u)−[K pair]u_(i+1+m). D'où (1).

Sommer sur la fenêtre positive de i donne, par télescopage,

A_i(P_1(u)) = u_(i+1)²−u_(i+l+1)²
 + y_i+y_(i+1)−y_(i+l)−y_(i+l+1)
 + S(u) A_(i+1)(u) + z_(i+1)−z_(i+l+1).   (2)

Enfin S(P_1(u))=S(u)² par bilinéarité et augmentation multiplicative. Ces trois identités se substituent aux récurrences de caractéristique 2 de la PR #41. Elles conservent notamment les carrés et les signes, qui sont nécessaires pour le relèvement modulo 4.

Sur Z, la fenêtre est la somme finie A_i(u)=sum_(j>i)u_j pour tout vecteur à support fini ; les termes de l'autre bord dans (2) disparaissent, ainsi que les termes antipodaux.

Les fenêtres de départ se calculent exactement par

A_m(x)=S(x)−A_0(x)−x_0−[K pair]x_m,
A_(i+1)(x)=A_i(x)−x_(i+1)+x_(i+l+1).

Sur Z on utilise A_(i+1)=A_i−x_(i+1). Ces relations couvrent les translations positives et négatives. Les indices am+b sont normalisés par 2m=−e sur le cycle. Tous ces calculs sont indépendants de la taille numérique du module et sont valables en cas de coïncidence d'indices après spécialisation.

## 4. Certificat modulo 4 (DA)

Le vérificateur implémente la multiplication exacte de puissances divisées au degré ≤16. Les monômes sont codés par entiers BigInt contenant des champs de cinq bits par exposant ; l'addition de codes représente l'addition des multi-indices sans débordement (degré total ≤16). Les coefficients binomiaux sont construits modulo 4 par le triangle de Pascal. Une optimisation omet un produit si son coefficient est déjà pair et si un chevauchement binaire des exposants donne un coefficient binomial pair, ou si au moins deux bits des exposants se chevauchent et imposent un coefficient divisible par 4. La validité de ces deux tests est contrôlée exhaustivement sur toutes les paires d'exposants non négatifs de somme ≤16 dans le tableau de Pascal : deux chevauchements dans des champs différents fournissent chacun un facteur 2, et deux dans le même champ fournissent un facteur 4. Les autres produits utilisent les coefficients binomiaux exacts, y compris les unités impaires distinctes de 1. Aucun raccourci de carré nul n'est appliqué modulo 4.

À chaque hauteur, le certificat calcule la forme normale de la coordonnée 0, avec les fenêtres récursives et les générateurs de départ S, A=A_0 et X_(a,b) représentant x_(am+b). Voici les nombres de termes non nuls, et entre parenthèses le nombre de coefficients égaux à 2 modulo 4 :

| Cadre | h=1 | h=2 | h=3 | h=4 |
|---|---:|---:|---:|---:|
| K pair | 9 (1) | 211 (145) | 6111 (5851) | 0 |
| K impair | 7 (1) | 126 (89) | 3183 (3003) | 128 (128) |
| Z | 5 (1) | 36 (28) | 22 (22) | 0 |

Les nombres de termes impairs aux hauteurs 1,2,3 reproduisent exactement le certificat modulo 2 de la PR #41 (8,66,260 sur cycle pair ; 6,37,180 sur cycle impair ; 4,8,0 sur Z). Les formes du niveau 4 sont entièrement nulles sur cycle pair et sur Z, et entièrement paires sur cycle impair. Par spécialisation de l'algèbre des puissances divisées et covariance de translation, on obtient les annulations modulo 4 annoncées au §1, pour tous les modules pairs, indépendamment de collisions éventuelles des coordonnées.

Plus précisément, les 128 monômes de la forme finale impaire possèdent tous un exposant strictement positif du générateur S, et 6 d'entre eux n'utilisent pas A. Par conséquent, si les feuilles w_j ont augmentation nulle, alors S(x)=0 et la spécialisation de chaque terme est nulle modulo 4. Ceci prouve l'annulation de B_4 sur W^⊗16 pour les cycles impairs, sans seuil de taille. Pour les cycles pairs, l'annulation globale est déjà plus forte. □

## 5. Valuation exacte sur les grands cycles impairs et sur la droite (DA)

Il faut encore vérifier que les monômes symboliques non nuls peuvent effectivement être réalisés avec les phases de FEP : le certificat seul ne suppose pas l'indépendance des formes linéaires après spécialisation.

### 5.1 Témoin impair d'ordre 16

Le certificat trouve le coefficient 2 modulo 4 du monôme de puissances divisées

S^[1] A^[1] X_(0,0)^[1] X_(0,1)^[3] X_(0,−1)^[1]
 X_(1,1)^[1] X_(0,2)^[1] X_(1,2)^[1] X_(0,−2)^[1]
 X_(1,−1)^[1] X_(0,−3)^[1] X_(1,−2)^[1] X_(0,−4)^[1] X_(1,−3)^[1].

Le degré total est 16. Tous les indices formels utilisés dans le certificat appartiennent aux deux plages b et m+b, |b|≤4. Pour K=2m+1≥21 ces plages sont disjointes modulo K et excluent deux phases auxiliaires i=5 et u=K−5. La première appartient à la fenêtre positive de 0, la seconde n'y appartient pas.

Le système de formes linéaires (S,A_0,x_j pour les coordonnées formelles utilisées) admet donc des vecteurs duaux entiers explicites :

- pour S : v_S=e_u ;
- pour A : v_A=e_i−e_u ;
- pour la coordonnée locale x_j : v_j=e_j−e_i si j est dans l'arc positif, sinon v_j=e_j−e_u.

Chaque v possède exactement la valeur 1 sur sa forme linéaire correspondante, et 0 sur toutes les autres. Pour chaque générateur du monôme témoin, prendre autant de feuilles égales à son vecteur dual que son exposant. Introduire une variable t distincte pour chacune des 16 feuilles. Après spécialisation, chaque générateur devient la somme des t affectés à lui seul. Dans une puissance divisée d'une telle somme, le coefficient du produit de ses d variables distinctes vaut 1. Il s'ensuit que le coefficient du produit de toutes les variables dans la forme finale est exactement le coefficient 2 du monôme sélectionné ; tout autre monôme a un multi-indice différent et ne peut contribuer à ce produit.

Ainsi la coordonnée 0 de B_4 sur ce tenseur de vecteurs entiers vaut 2 modulo 4 pour tout K impair≥21. Par multilinéarité, si toutes les colonnes sur les vecteurs de base étaient divisibles par 4, cette valeur le serait aussi. Or la PR #41 assure leur divisibilité par 2. Donc a_4(K)=1 exactement, pour tous les K impairs≥21. Il ne s'agit pas de l'affirmation que le tenseur de contrastes et de v_S est une colonne de base unique : il constitue un témoin entier du diviseur commun. □

### 5.2 Droite entière à l'ordre 8

Le certificat donne également le coefficient 2 modulo 4 du monôme

S^[1] A^[1] x_0^[1] x_1^[1] x_(−1)^[1] x_(−2)^[3].

Sur Z, choisir i=5,u=−5, en dehors de tous les indices formels utiles. Les mêmes vecteurs duaux, avec la condition j>0 pour l'appartenance à la fenêtre, donnent une spécialisation de degré 8 de coefficient 2 modulo 4. L'annulation modulo 2 de la PR #41 donne l'autre inégalité. Donc a_3(Z)=1 exactement. □

## 6. Conséquences aux hauteurs supérieures (D)

La composition des blocs de la PR #42 donne a_(h+r)≥2^r a_h+a_r. Pour les cycles pairs, a_4≥2 entraîne pour h=4t+r, 0≤r<4,

a_h(K) ≥ 2^(r+1)(16^t−1)/15.

C'est une borne de valuation asymptotique 2n/15 à un terme borné près (n=2^h). Elle peut être combinée point par point avec les autres bornes de la PR #42.

Pour tout cycle impair, le nouveau résultat sur W^⊗16 permet un gain supplémentaire si l'augmentation normalisée est paire. Soient des vecteurs entiers u_j dont les augmentations sont paires. Écrire u_j=w_j+epsilon(u_j)e_0 avec w_j∈W. Dans le développement multilinéaire de B_4, le terme tout en w_j est divisible par 4, et tout autre terme contient un coefficient pair multipliant une valeur de B_4 déjà paire par la PR #41. Donc B_4(u_1⊗...⊗u_16) est divisible par 4. L'argument vaut aussi pour les cycles pairs, où la condition d'augmentation est superflue.

Si h≥1 et b≤a_h, b<2^h−1, les colonnes normalisées B_h/2^b ont augmentation (2^h)!/2^b paire, par la formule de Legendre. Dans la composition par blocs de hauteur 4, elles jouent le rôle des u_j précédents. D'où

a_(h+4)(K) ≥ 16 b+2.

Pour K impair, à partir de b_4=1 et en itérant tous les quatre niveaux, on obtient pour h=4t+r, t≥1, 0≤r<4,

a_h(K) ≥ 2^r(17·16^(t−1)−2)/15.

La borne à chaque étape est strictement inférieure à 2^h−1 (elle est de la forme (17·2^h/16−2^(r+1))/15), ce qui justifie la réutilisation de la condition d'augmentation. Cette nouvelle borne est asymptotiquement 17n/240, et améliore n/15 de la PR #42. Elle s'applique à tous les modules impairs K≥5, même ceux dont la valuation exacte de départ n'est pas connue. Les bornes restent des inégalités ; aucune optimalité aux hauteurs supérieures n'est revendiquée.

En particulier, à K=31 on résout l'encadrement de la PR #42 : a_4(31)=1. À K=32, son témoin modulo 32 donne a_4(32)≤3, et le nouveau théorème donne 2≤a_4(32)≤3. La détermination d'un éventuel relèvement modulo 8 sur les cycles pairs reste ouverte.

## 7. Contrôles et reproductibilité (V/DA)

Le certificat est réalisé avec arithmétique exacte modulo 4 ; aucun coefficient de puissance divisée ne nécessite de division non inversible. Le vérificateur indépendant utilise les sous-ensembles de feuilles étiquetées, les bipartitions non ordonnées et les deux orientations du produit de phase original. Il ne réutilise ni les fenêtres ni les polynômes formels. Il contrôle les témoins duaux entiers, les modules pairs et la restriction aux contrastes.

Exécution effective :
- 294226455 paires de produits formels parcourues (244978869 cycle pair, 49226050 cycle impair, 21536 droite) ; les produits nuls peuvent être éliminés par les tests du §4 ;
- 177831 états de sous-ensembles et 125214032 contributions modulaires dans les recoupements indépendants ;
- 13 évaluations indépendantes : témoins impairs K=21,31,51 ; témoin sur Z ; six évaluations paires K=4,8,16,22,32,64 ; trois restrictions aux contrastes K=21,31,51.

Les 13 relectures et toutes les assertions de formes normales, de coefficients témoins et de table binomiale ont réussi. L'universalité découle de la récurrence entière, du certificat symbolique et des spécialisations, non d'une exploration aléatoire du domaine des entrées.

Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_perfect_divided_power_mod4.js`.
Résultat : `results/FEP_6.0_niveau1_voies/verify_perfect_divided_power_mod4.txt`.

Sources primaires : [annulation binaire universelle](FEP_niveau1_annulation_binaire_arbres_parfaits.md), [augmentation et valuations par blocs](FEP_niveau1_augmentation_valuations_blocs.md), [ordre 16 impair](FEP_niveau1_smith_ordre16_impair.md). Les puissances divisées sont une construction algébrique classique, ici employée pour un certificat spécifique de FEP. L'antériorité bibliographique des identités obtenues n'est pas établie. PDF cumulatif inchangé. Aucun workflow CI exécuté pour ce lot.

Prochaine question : étudier le relèvement modulo 8 sur les cycles pairs, déterminer les valuations des petits modules impairs et le rang des opérateurs divisés. Le choix de la méthode des puissances divisées est une décision de recherche, non une nouvelle loi fondamentale.
