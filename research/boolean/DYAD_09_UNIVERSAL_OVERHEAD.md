# FEP-DYAD 09 — Surcoût logarithmique universel, blocs de dénominateurs et séparation à base réduite

Note non normative prolongeant DYAD-05 à DYAD-08. On conserve les dimensions affines r_R(V), r_D(V) à fonctions booléennes libres, constante additive gratuite, pour un spectre dyadique fini V non vide. D=Z[1/2]. Le but est de borner le surcoût exact sans confondre coût des fonctions, précision des poids et dimension.

## 1. Théorème de surcoût universel (D)

Pour r=r_R(V),

    0 <= r_D(V)-r <= ceil(log2(floor(r/3)+1)).

Le membre supérieur vaut zéro si r=0. Pour r>=1, il est O(log r). Ce résultat est valable pour tout spectre dyadique fini, sans borne de cardinal, de magnitude ni de précision. Il ne démontre ni que le surcoût est borné par une constante, ni qu'il est non borné.

Une version plus fine dépend du nombre s de poids non dyadiques d'une représentation rationnelle à r termes : on peut la convertir en représentation dyadique à au plus

    r + ceil(log2(floor(s/3)+1))

termes. Les fonctions de correction supplémentaires sont booléennes, même lorsque les fonctions initiales se recouvrent. La preuve donne une recherche bornée de résolution, sans parcourir nécessairement la période des résidus.

### 1.1. Normalisation rationnelle (D)

Pour une représentation réelle minimale, choisir un profil pour chaque valeur et complémenter les coordonnées afin que le profil de référence de la valeur minimale soit nul (DYAD-05). La constante est alors cette valeur dyadique. Soustraire la constante et multiplier les valeurs par une puissance de deux pour obtenir des entiers. La matrice binaire des profils de valeurs non nulles a rang colonne r, sinon un sous-ensemble de colonnes indépendantes représenterait le spectre avec moins de poids réels. La règle de Cramer sur un mineur inversible fournit des poids rationnels. Leur nombre de dénominateurs non dyadiques est s<=r.

La suite s'applique également à une représentation rationnelle non minimale, en prenant son nombre de termes r. Après une multiplication supplémentaire par 2^p0, où p0 couvre les valuations binaires des dénominateurs des poids, écrire ceux-ci N_i/q, q impair positif commun. Toutes les valeurs normalisées demeurent entières. Les s poids initialement non dyadiques sont précisément ceux dont N_i n'est pas nul modulo q.

### 1.2. Inégalité dynamique de doublement (D)

Pour un réel x, noter d(x)=dist(x,Z), dans [0,1/2]. La formule

    d(2x)=min(2*d(x),1-2*d(x))

implique

    2*d(x)+d(2x)<=1.

Pour les poids N_i/q, poser

    delta_j=sum_i d(2^j*N_i/q).

Les poids entiers n'apportent aucune distance et, q impair, un résidu non nul ne devient jamais nul au doublement. Ainsi

    2*delta_j+delta_(j+1)<=s,
    0<=delta_j<=s/2.

La suite est périodique dès j=0, puisque le doublement est une permutation modulo q. Si T est une période, sommer l'inégalité sur un cycle complet donne

    3*sum_(j=0..T-1) delta_j <= s*T.

Il existe donc j tel que delta_j<=s/3.

La moyenne atteint exactement s/3 si et seulement si chaque poids non entier a une partie fractionnaire 1/3 ou 2/3. En effet, l'égalité moyenne implique l'égalité pour chaque résidu actif et chaque étape. Alors d(2x)=1-2*d(x) à chaque étape ; la récurrence périodique a pour unique solution constante d=1/3, puisque l'écart à 1/3 est multiplié par -2 et ne peut être non nul sur une période finie. La réciproque est immédiate. Le cas s=0 est trivial. Cette caractérisation porte sur les distances au plus proche entier, et non sur les dimensions minimales des spectres.

### 1.3. Recherche bornée de précision (D)

On peut éviter l'énumération de la période T. Pour s>=1, prendre

    L=floor(s/2)+1.

En sommant l'inégalité de doublement pour j=0..L-1, on obtient

    3*sum_(j=0..L-1) delta_j
        <= s*L+delta_0-delta_L <= s*L+s/2.

Au moins un des L candidats satisfait

    delta_j <= s/3+s/(6L) < s/3+1/3
             <= floor(s/3)+1.

Le choix j peut être fait en calculant les distances exactes par résidus entiers et en gardant leur somme minimale. Pour s=0 choisir j=0. On ne garantit pas delta_j<=s/3 dans ce parcours borné, mais l'inégalité stricte obtenue suffit à la borne dimensionnelle suivante. Ainsi le nombre de candidats est au plus floor(s/2)+1 et la résolution supplémentaire après suppression des dénominateurs pairs est au plus floor(s/2) bits. Il s'agit d'une borne en nombre de niveaux, pas d'une borne sur la taille binaire du dénominateur commun ni d'une mesure de latence.

### 1.4. Correction entière par fonctions booléennes (D)

Fixer un j fourni par le §1.3, et arrondir chacun des 2^j*N_i/q à l'entier le plus proche n_i. Noter epsilon_i=2^j*N_i/q-n_i. Puisque q est impair, aucune égalité à mi-distance n'intervient. Sur tout profil a effectivement réalisé, la valeur normalisée G(a)=sum_i a_i*N_i/q est entière. La correction

    H(a)=2^j*G(a)-sum_i n_i*a_i=sum_i epsilon_i*a_i

est donc entière. Ses valeurs sont dans l'intervalle de bornes sum_i min(0,epsilon_i) et sum_i max(0,epsilon_i), de largeur delta_j. En notant h_min et h_max ses véritables extrema, on déduit

    0<=h_max-h_min<=floor(s/3).

Le spectre de H-h_min est un ensemble entier contenu dans [0,floor(s/3)]. Il admet une représentation par au plus b=ceil(log2(floor(s/3)+1)) plans de bits booléens. Par conséquent

    G(a)=2^(-j)*(h_min+sum_i n_i*a_i+sum_(k=0..b-1) 2^k*g_k(a)),

où g_k est le bit k de H-h_min. Tous les coefficients sont dyadiques. La constante h_min est gratuite dans la définition de dimension affine. On défait la normalisation initiale par les puissances de deux inverses et la constante de référence. Les valeurs sont conservées exactement, sans supposer que les a_i sont indépendants. Cela prouve le théorème du §1. □

Le facteur un tiers est optimal pour la méthode de largeur moyenne, et aussi pour l'amplitude de cette correction dans certaines familles. Prendre r poids égaux à 1/3 et les profils de poids de Hamming multiple de trois. A toute échelle 2^j, les résidus signés sont tous +1/3 ou tous -1/3 ; la correction H prend exactement floor(r/3)+1 valeurs consécutives, à un changement de signe près. Par cardinalité, leur représentation affine séparée requiert exactement ceil(log2(floor(r/3)+1)) fonctions. Cela ne minore pas le surcoût minimal total : dans cet exemple particulier, la fonction de départ est elle-même le quotient du poids de Hamming et peut être représentée directement par peu de fonctions. La distinction est essentielle.

## 2. Unification par blocs de dénominateurs (D)

Considérer une représentation rationnelle normalisée comme au §1.1, avec sortie entière et dénominateurs individuels réduits q_i impairs. Former le graphe des indices des poids, en reliant i et j lorsque pgcd(q_i,q_j)>1. Soient G_1,...,G_t ses composantes connexes. Les indices de poids entiers (q_i=1) sont isolés. Poser Q_b=ppcm_(i dans G_b) q_i. Les Q_b sont premiers entre eux deux à deux.

Pour chaque profil réalisé a, écrire

    G(a)=sum_b G_b(a),
    G_b(a)=sum_(i dans G_b) w_i*a_i = z_b(a)/Q_b.

La notation G_b désigne ici, selon le contexte, la composante d'indices ou sa fonction partielle. Puisque G(a) est entier, chaque G_b(a) est entier : multiplier par le produit des Q_b puis réduire modulo Q_b. Tous les autres termes disparaissent et le coefficient du numérateur z_b est inversible modulo Q_b. Donc Q_b|z_b. Les blocs deviennent des sous-problèmes indépendants d'intégralité. Ceci ne suppose pas que leurs fonctions booléennes soient indépendantes ou que tous les profils soient réalisables.

**Corollaire d'équivalence à dimension arbitraire.** Si une représentation réelle minimale rationnelle possède uniquement des composantes de cardinal au plus six, alors r_D(V)=r_R(V). En effet, le spectre de chaque fonction partielle entière a une dimension réelle au plus égale au cardinal de sa composante. DYAD-07 assure l'égalité réelle/dyadique pour chacune d'elles. En sommant leurs représentations dyadiques, on n'augmente pas le nombre total de fonctions, et la dimension réelle minimale est déjà une borne inférieure. □

Plus généralement, pour un bloc de cardinal k>=7, le §1 fournit un surcoût au plus ceil(log2(floor(k/3)+1)); les blocs de cardinal <=6 n'ont aucun surcoût par DYAD-07. Additionner ces majorants donne une borne complémentaire à la borne globale du §1. On peut retenir le minimum des deux. L'additivité des majorants ne démontre pas l'additivité des dimensions minimales, et en particulier ne permet pas de sommer les minorations de séparation DYAD-08. Une tentative de recherche par produit de tranches n'a pas fourni de minoration additive valide dans ce lot.

Exemple : une représentation normalisée comportant 20 poids dont les facteurs impairs se répartissent en quatre composantes de cinq indices satisfait ce critère de conversion sans surcoût, même si les dénominateurs sont grands. Il ne s'agit pas d'une hypothèse que tous les spectres de dimension 20 ont ce type de représentation.

## 3. DYAD-08 à base réduite par déterminants augmentés (D)

Dans le lemme de verrouillage de DYAD-08, une relation de Cramer lambda_h issue d'une matrice binaire C de rang k est obtenue par expansion du déterminant d'un mineur augmenté sur k+1 lignes. Pour chaque colonne a_i de la matrice binaire A à verrouiller, le coefficient z_i=lambda_h*a_i est lui-même, au signe près, le déterminant de la matrice binaire carrée de taille k+1 obtenue en joignant cette colonne aux k colonnes indépendantes de C sur ces lignes. Cette identité suit de l'expansion de Laplace suivant la dernière colonne.

Il n'est donc pas nécessaire de borner séparément les coefficients de lambda_h puis leur somme. Par la transformation en matrice +/-1 et l'inégalité de Hadamard (DYAD-07),

    |z_i| <= H_(k+1),
    H_n=(n+1)^((n+1)/2)/2^n.

Pour un entier r>=7, prendre U=max_(1<=n<=r+1) (floor(H_n)+1), et B le plus petit entier >=U congru à 1 modulo 3. Les nombres floor(H_n)+1 sont déterminés par comparaison entière des carrés, sans calcul flottant. Pour toute représentation alternative à au plus r colonnes, |z_i|<B. L'unicité de la relation sum_i z_i*B^i=0 utilisée dans DYAD-08 est donc encore valable. Toutes les autres étapes de sa preuve (rigidité de la tranche, normalisation des profils, caractère non dyadique des poids et témoin à r+1 fonctions pour r<=11) demeurent inchangées.

En particulier, r=7 donne U=77 et B=79, au lieu de 40321. Le spectre

    V={ (sum_(i in A) 79^i)/3 :
         A subset {0,...,6}, |A| in {0,3,6} }

possède 43 valeurs entières distinctes, de minimum 0 et maximum 82067987120, et

    r_R(V)=7, r_D(V)=8.

La preuve de séparation est universelle pour cette construction à base réduite. On ne revendique pas la plus petite base possible ni le plus petit spectre en amplitude ou en cardinal.

| r | Ancienne base | Nouvelle base | Valeurs | Dimension dyadique |
|---:|---:|---:|---:|---:|
| 7 | 40321 | 79 | 43 | 8 |
| 8 | 362881 | 196 | 85 | 9 |
| 9 | 3628801 | 523 | 170 | 10 |
| 10 | 39916801 | 1459 | 341 | 11 |
| 11 | 479001601 | 4249 | 683 | 12 |

## 4. Certificat et qualification (V)

Rejeu : node verification/boolean/verify_dyadic_universal_overhead.js.
Certificat : results/boolean/dyadic_universal_overhead.json.

Le banc utilise des entiers BigInt pour les poids rationnels, les congruences, les corrections et les spectres de grande magnitude. Il parcourt les multiensembles de résidus pour q=1,3,5,7,9,11 et une à cinq coordonnées ; il ajoute 130 cas déterministes de numérateurs signés pour treize dénominateurs, jusqu'à dix coordonnées et q=65537. Les profils de chaque petit cube sont évalués, avec sélection des sorties entières. Le parcours de période vérifie la moyenne et son cas d'égalité pour les dénominateurs bornés ; le parcours court vérifie la largeur suffisante, y compris au grand dénominateur. Les quinze familles de poids égaux à 1/3 contrôlent le caractère exact de l'amplitude de correction. La séparation en composantes de dénominateurs est contrôlée sur 65 cas, y compris des composantes reliées par plusieurs premiers et des poids entiers. Le code contrôle 400 identités de déterminant augmenté sur des matrices binaires de tailles 2..6, ainsi que les bornes de Hadamard entières et les nouveaux spectres des dimensions 7..11. Ces contrôles de Laplace ne sont pas une énumération des déterminants 8x8 à 12x12 : la borne de Hadamard est analytique.

Résultat PASS_EXACT :

| Contrôle | Nombre |
|---|---:|
| Configurations principales de poids | 7600 |
| Niveaux examinés | 20785 |
| Inégalités de doublement contrôlées | 13170 |
| Contrôles de moyenne périodique | 7605 |
| Recherches courtes (dont familles exactes) | 7615 |
| Profils entiers et corrections vérifiés | 51060 |
| Reconstructions par bits | 51060 |
| Familles d'amplitude exacte | 15 |
| Cas de blocs de dénominateurs | 65 |
| Profils entiers de ces blocs | 428 |
| Contrôles d'intégralité et de coprimalité | 1754 |
| Spectres à base réduite | 5 |
| Valeurs distinctes rejouées | 1322 |
| Bornes de Hadamard | 55 |
| Identités de Laplace | 400 |

Zéro assertion échouée.

## 5. Portée et prochaine étape

Les §§1–3 donnent des résultats analytiques D, avec vérifications finies V. Le choix du plus proche entier, du parcours dyadique court et du graphe de dénominateurs est méthodologique. Le modèle exige une représentation rationnelle disponible ; il ne résout pas la recherche de la représentation réelle minimale. L'usage du terme constant gratuit est celui de DYAD-05. Les fonctions de correction peuvent être plus coûteuses à calculer que les fonctions initiales. Aucun gain de calcul, de portes, d'inférence IA ou de stockage n'est démontré. Le surcoût universel est au plus logarithmique, mais une séparation non bornée ou une borne constante reste à démontrer. La priorité suivante est une minoration du surcoût pour des familles composées, avec prise en compte des fonctions de correction partagées. L'antériorité bibliographique et la relecture indépendante restent à établir. Aucun transfert logiciel externe ; référentiel normatif FEP inchangé.

Intégration : branche empilée sur le commit e3d8d9e2b1bfb17888164b33904aebf8bfab4236 de #104, pour préserver ses deux contrôles en cours. La dépendance #104 doit être intégrée avant la qualification finale de cette branche sur main.
