# FEP-DYAD 04 — Fonctions booléennes pondérées par des poids dyadiques

Note non normative prolongeant [DYAD-03](DYAD_03_COMPOSITION_ENCLOSURES.md), §6, consigne de recherche de l'utilisateur : « Les poids dyadiques pondèrent des fonctions booléennes. » On développe une algèbre de fonctions, non une nouvelle définition du motif FEP. Les applications aux résiliences utilisent les hypothèses explicites de DYAD-02 et DYAD-03 (coefficients fixés, changement de résolution choisi). Les résultats de fermeture et de représentation ne sont pas des revendications de nouveauté bibliographique.

## 1. DY8 — Algèbre pondérée (D)

Soit X un ensemble non vide et D=Z[1/2], l'anneau des rationnels dyadiques signés. Un modèle est une somme finie

    F(x)=sum_i w_i*f_i(x), w_i dans D, f_i:X->{0,1}.

Les fonctions peuvent se recouvrir et être corrélées. Elles ne sont pas des bits d'entrée indépendants. On distingue multiplication des valeurs dans D et produit logique des fonctions. Pour F=sum_i a_i*f_i et G=sum_j b_j*g_j,

    F+G = somme concaténée,
    -F = sum_i (-a_i)*f_i,
    F*G = sum_(i,j) (a_i*b_j)*(f_i AND g_j).

Ces identités sont ponctuelles ; elles prouvent la fermeture sous les opérations d'anneau. Les poids négatifs sont permis. Le produit logique utilise l'idempotence f*f=f, tandis que f+f=2*f dans l'arithmétique pondérée : ne pas confondre addition numérique et XOR.

### 1.1. Théorème des fibres logiques (D)

Fixer r fonctions de départ f_1,...,f_r et leurs profils f(x)=(f_1(x),...,f_r(x)). Soit A l'ensemble des profils effectivement réalisés dans {0,1}^r. Pour a dans A, définir l'indicateur booléen

    I_a(x) = AND_i (f_i(x) si a_i=1, sinon NOT f_i(x)).

Les I_a sont des idempotents orthogonaux, dont la somme vaut 1. L'anneau unitaire engendré par les f_i et les constantes dyadiques est exactement

    {F:X->D : F est constante sur chaque fibre de f}
       = {sum_(a dans A) w_a*I_a : w_a dans D}.

En effet, toute expression en f_i est constante sur une fibre ; réciproquement les indicateurs I_a appartiennent à l'anneau, puisque NOT f_i=1-f_i et la conjonction est le produit. La représentation atomique est unique lorsque seules les fibres non vides sont retenues, par évaluation sur un représentant de chacune. L'anneau est donc isomorphe à D^|A|, avec opérations coordonnées par coordonnées. Aucune hypothèse de finitude de X n'est nécessaire, car le nombre de profils est fini.

Conséquence : augmenter la précision ou changer les poids ne sépare jamais deux entrées ayant le même profil. Pour rendre une nouvelle distinction possible, il faut enrichir les fonctions booléennes de départ. La résolution numérique et la capacité de discrimination logique sont deux invariants distincts.

### 1.2. Borne de représentation

Une somme de r fonctions booléennes pondérées prend au plus 2^r valeurs distinctes. Si la sortie a v valeurs, r>=ceil(log2(v)). Cette borne ne garantit pas une représentation minimale à r fonctions. Par exemple l'ensemble de valeurs {0,1,3,7} ne peut pas être représenté par deux fonctions booléennes pondérées, même en autorisant une constante additive gratuite et des poids signés. Quatre valeurs imposeraient quatre sommes distinctes de deux poids et de cette constante, dont la somme des deux extrêmes serait la somme des deux valeurs intermédiaires. Or 0+7!=1+3. Trois fonctions suffisent par les plans de bits. Cela ne prétend pas résoudre l'optimisation générale du nombre de fonctions ou de portes logiques.

## 2. DY8a — Normalisation par retenues booléennes (D)

Choisir p>=0 tel que w_i=2^(-p)*a_i avec a_i entiers signés. Ecrire a_i=s_i*sum_k 2^k*d_(ik), avec d_(ik) dans {0,1} et s_i dans {-1,0,1}. Poser

    H=2^p*F=sum_i a_i*f_i,
    C_k=sum_i s_i*d_(ik)*f_i.

Les C_k sont des fonctions entières, non nécessairement booléennes. La normalisation par retenue se fait ponctuellement :

    q_0=0,
    b_k=(q_k+C_k) mod 2 dans {0,1},
    q_(k+1)=floor((q_k+C_k)/2).

Le modulo est euclidien, y compris pour les retenues négatives. Par multiplication de l'identité q_k+C_k=b_k+2*q_(k+1) par 2^k et sommation télescopique, si B couvre tous les bits des magnitudes,

    H=sum_(k=0..B-1) 2^k*b_k + 2^B*q_B.

Choisir B assez grand pour que sum_i |a_i| < 2^(B-1). Alors H est dans le domaine signé de B bits et q_B est 0 ou -1. Le dernier bit b_(B-1) est 1 exactement lorsque H<0, et

    F=2^(-p)*(sum_(k=0..B-2) 2^k*b_k - 2^(B-1)*b_(B-1)).

C'est une représentation canonique en complément à deux pour p,B fixés, unique ponctuellement. Chaque b_k est une vraie fonction booléenne sur X, éventuellement dépendante de toutes les f_i. Le calcul ne suppose pas des supports disjoints. Les bits de sortie peuvent également être obtenus par un additionneur booléen à propagation de retenue :

    somme = a XOR b XOR c,
    retenue = (a AND b) OR (a AND c) OR (b AND c).

Ces portes agissent sur les fonctions, pas seulement sur les bits scalaires ; l'identité entière somme+2*retenue=a+b+c se vérifie pour les huit entrées. L'addition des représentations signées modulo 2^B est exacte dans le domaine signé choisi. Le certificat compare indépendamment la récurrence de retenues signées et cet additionneur sur des masques de vérité.

### 2.1. Précision intrinsèque (D)

Le plus petit exposant p_min>=0 tel que 2^p_min*F soit entier en chaque point est déterminé par les valeurs de H. Il est égal à max(0,p-min_(x:H(x)!=0) v_2(|H(x)|)), avec p_min=0 pour H identiquement nul. Preuve : l'écriture à une résolution plus grossière p-k est possible exactement lorsque toutes les valeurs H sont divisibles par 2^k. Les fonctions peuvent donc annuler des bits de poids faible même lorsque les coefficients initiaux nécessitent une grande précision. Il s'agit de la résolution commune minimale de la sortie, non du nombre minimal de fonctions de la représentation.

## 3. DY8b — Formes normales compatibles (D)

Pour X={0,1}^d, toute fonction F:X->D possède l'unique forme multilinéaire arithmétique

    F(x)=sum_(A subset {1,...,d}) c_A * product_(j in A) x_j,
    c_A=sum_(B subset A) (-1)^(|A|-|B|)*F(1_B).

L'identité est l'inversion de Möbius sur les sous-ensembles ; les coefficients restent dyadiques. L'unicité suit de la triangularité des évaluations sur les points 1_B. La transformée de Walsh fournit une seconde forme :

    F(x)=sum_A h_A*(-1)^(sum_(j in A) x_j),
    h_A=2^(-d)*sum_x F(x)*(-1)^(sum_(j in A) x_j).

L'orthogonalité des caractères (somme nulle pour tout caractère non constant) donne cette inversion et l'unicité. Les coefficients sont encore dyadiques. Chaque caractère est 1-2*g_A avec g_A le XOR des variables sélectionnées ; la forme de Walsh appartient donc également à l'algèbre pondérée.

Enfin chaque plan booléen b_k de §2 admet sa propre forme normale algébrique ANF sur GF(2), par la transformée de Möbius modulo deux. La somme pondérée de ces ANF restitue exactement F. Il existe ainsi trois coordonnées compatibles de la même fonction : plans booléens avec retenues, polynôme arithmétique multilineaire, spectre de Walsh. L'ANF des plans utilise XOR, le polynôme arithmétique utilise l'addition dans D : leurs coefficients et leurs degrés ne sont pas assimilés. Les trois formes peuvent avoir des tailles différentes, éventuellement exponentielles en d. Aucune supériorité de coût n'est revendiquée.

## 4. DY8c — Fermeture des lois normalisées et obstructions (D)

Dans le domaine des fonctions à valeurs dans [0,1] de DYAD-03, avec coefficients fixes ou fonctions de coefficients constantes sur les fibres du §1.1 :

    F(x,y;f)=clamp(x+y-f,0,1),
    E(x,y;A)=clamp(A*x*y,0,1),
    C(c)=1-c,
    J(x,y)=sqrt(x*y).

Ici x,y sont des valeurs de fonctions pondérées, et non les variables booléennes élémentaires. Le clamp, le min/max et les comparaisons sont des opérations ponctuelles sur les fibres ; les indicateurs d'une condition sont booléens. Si les entrées et f,A,c sont dyadiques, F,E,C sont dyadiques et appartiennent à l'anneau des fibres. En effet, la saturation ne sélectionne que la valeur calculée ou les constantes 0 et 1. Le résultat ne généralise pas automatiquement la fermeture à des coefficients non dyadiques du manuel : par exemple F(1/2,1/2;1/3)=2/3 et E(1/2,1/2;6/5)=3/10 sont non dyadiques, bien que leurs entrées soient dyadiques. Des annulations et saturations peuvent néanmoins produire des valeurs dyadiques dans des cas particuliers.

Pour J, si le produit positif est 2^e*u avec e entier signé et u entier impair positif, sa racine est dyadique si et seulement si e est pair et u est un carré entier. La nécessité suit de la décomposition unique de la racine dyadique 2^f*v ; la suffisance est immédiate. Le cas produit nul est exact. Par exemple J(1/2,1)=sqrt(1/2) n'est pas dyadique. Pour une expression J à plusieurs profils, la fermeture exacte requiert cette condition sur chaque profil effectivement réalisé. Ces obstructions concernent les lois continues normalisées, pas l'évaluation entière à résolution fixée.

A résolution entière M quelconque, les registres de résilience des lois quantifiées restent des entiers bornés. Les fonctions à valeurs entières ainsi obtenues admettent toujours des plans booléens exacts, indépendamment de la divisibilité de M. Leur valeur normalisée X/M n'est dyadique que si son dénominateur réduit est une puissance de deux. On ne remplace donc pas la résolution normative S=1000 par une puissance de deux sans justification. Les seuils booléens utilisés pour une implémentation peuvent être complexes ; la représentation ne fournit pas à elle seule une borne sur le coût en portes.

## 5. DY8d — Raffinement par prédicats booléens (D)

Pour une valeur réelle normalisée v:X->[0,1] constante sur les fibres, posons L_p=floor(2^p*v), U_p=ceil(2^p*v). Les registres L_p,U_p ont des plans booléens exacts. L'intervalle [2^(-p)*L_p,2^(-p)*U_p] contient v, a une largeur au plus 2^(-p), et est emboîté sous p->p+1. Il s'agit d'une quantification finale de la valeur réelle, à distinguer du calcul à arrondis intermédiaires de DYAD-03.

Le bit additionnel de la borne inférieure est la fonction booléenne

    b_(p+1)=L_(p+1)-2*L_p dans {0,1}.

Ainsi

    2^(-p)*L_p=L_0+sum_(j=1..p) 2^(-j)*b_j.

Le terme entier L_0 est l'indicateur v=1. Les poids dyadiques de cette représentation multiplient des prédicats de précision, et non des variables indépendantes. Les deux bornes coïncident à partir d'une précision finie sur tous les profils si et seulement si toutes les valeurs sont dyadiques. Pour des profils finis, le maximum de leurs précisions individuelles est suffisant. Pour v irrationnel, il n'y a pas de fermeture exacte par une somme finie de poids dyadiques, mais la convergence par encadrement reste exacte au sens des bornes.

Pour J avec produit rationnel a/b>=0, le seuil entier L_p est déterminé sans flottant par

    L_p^2*b <= 2^(2p)*a < (L_p+1)^2*b.

L'entier U_p vaut L_p si la première inégalité est une égalité, sinon L_p+1. Cette règle produit les bits de raffinement de l'intrication et complète le moteur à reste DYAD-02. Le même seuil peut être utilisé pour construire les prédicats booléens sur les profils. Aucun algorithme général de comparaison exacte des expressions arbitrairement imbriquées de racines n'est revendiqué ici.

## 6. Certificat et qualification

Rejeu : node verification/boolean/verify_dyadic_boolean_weights.js.
Résultat : results/boolean/dyadic_boolean_weights.json.

Le banc utilise quatre variables booléennes et leurs 16 affectations, des fonctions composées (conjonctions, XOR, complémentaires et recouvrements) et des poids entiers signés mis à l'échelle dyadique. 105 sommes pondérées et 420 produits sont normalisés à partir de deux mécanismes indépendants (retenues euclidiennes et additionneurs booléens sur masques). Les formes de Möbius arithmétique, de Walsh et les ANF de chaque plan sont inversées exactement. Quatre ensembles de fonctions de départ contrôlent la partition par profils, y compris des fonctions constantes et des profils non séparants. Les opérations normalisées sont testées sur la grille i/16, i=0..16, coefficients rationnels dyadiques et non dyadiques, aux résolutions 2^p, p=0..8. Les racines de référence sont contrôlées par inégalités de carrés entiers. Un exemple fonctionnel complet d'intrication est raffiné sur neuf résolutions, et ses plans booléens sont reconstruits. Les opérations s'effectuent en BigInt ou sur de petits indices exacts.

Résultat PASS_EXACT :

* 525 sommes normalisées (dont produits), 8400 évaluations signées, 68096 comparaisons de retenues, 8544 reconstructions de plans, 525 contrôles de précision commune, 68096 contrôles ANF et 6720 comparaisons de produits ;
* 1680 inversions de Möbius arithmétique, 1680 inversions de Walsh, 1088 contrôles de profils, dont 340 paires ordonnées distinctes non séparées (comptées avec multiplicité entre ensembles de fonctions) ;
* 124848 encadrements rationnels, 41616 encadrements de racines, 166592 contrôles de raffinement, 4624 contrôles de fermeture de racine à la précision testée, 2628 occurrences de dénominateurs impairs non triviaux dans les résultats réduits, 8 cas d'additionneur complet ; zéro assertion échouée.

Les preuves des §§1–5 sont analytiques (D), les nombres du banc sont des contrôles finis (V). Le choix de la normalisation en complément à deux, de l'algèbre des fibres et du changement de résolution est méthodologique. Les résultats ne prouvent pas que les formes sont compactes en taille de circuit, ni une réduction de coût d'inférence IA, ni la fermeture de toutes les lois normatives FEP. L'originalité bibliographique reste à établir. Aucun transfert externe ni changement du référentiel normatif ; relecture indépendante requise.

Prochaine recherche : calculer le coût exact de normalisation et de multiplication de ces poids en portes booléennes ; étudier les compressions par profils, les annulations de coefficients et les seuils communs ; comparer les représentations par plans, ANF et Walsh sans assimiler leurs coûts. L'intégration éventuelle dans des projets externes reste conditionnée à un banc et à l'adéquation de leurs sémantiques.
