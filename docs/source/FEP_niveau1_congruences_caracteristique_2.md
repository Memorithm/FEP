# FEP — Congruences de phase, simplicité et jacobiateur en caractéristique 2

Référentiel ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1. Suite des PR #17, #21, #24, #25 et #26. Recherche sur l'algèbre autonome. Les résultats concernent le magma de phase f_K et, lorsqu'indiqué, sa linéarisation libre. Aucune modification du noyau complet. D = démonstration ; V = contrôle fini.

## 1. Classification complète des congruences (D)

Posons M=|K| pour les modules signés non nuls. Une congruence est une relation d'équivalence ~ compatible avec f_M dans ses deux arguments. L'identité et la relation universelle sont toujours des congruences. Un magma non trivial est dit simple s'il ne possède que ces deux congruences (terminologie standard de l'algèbre universelle).

Théorème : pour tout M≥5, le magma de phase est simple, sans condition de primalité. La loi sur la droite entière f_0(a,b)=a+sign(b−a) est également simple.

Preuve finie. Soient a~b, a≠b. Si b n'est pas antipodal à a, f_M(a,a)=a et f_M(a,b)=a±1 donnent une paire de phases adjacentes équivalentes. Si b=a+m est antipodal (M=2m≥6), prendre le premier argument a+1 : f_M(a+1,a)=a et f_M(a+1,b)=a+2. On obtient a~a+2 ; ces deux phases sont distinctes et non antipodales, donc on revient au premier cas. Une fois a~a+1 obtenu (éventuellement en renommant la paire), appliquer dans le second argument la phase a+2 : f_M(a,a+2)=a+1 et f_M(a+1,a+2)=a+2. Par répétition, toutes les paires adjacentes deviennent équivalentes et la congruence est universelle. □

Sur la droite entière, toute paire distincte donne immédiatement une paire adjacente équivalente, par f_0(a,a) et f_0(a,b). Le même argument avec le second argument a+2 propage vers les indices croissants. Avec a−1 comme second argument, f_0(a,a−1)=a−1 et f_0(a+1,a−1)=a, donc on propage aussi vers les indices décroissants. □

### Petits modules

M=1 : une seule congruence. M=2 : projection gauche, deux congruences ; M=3 : projection droite, cinq congruences, toutes les partitions de trois éléments.

M=4 : exactement cinq congruences, à savoir :
1. égalité ;
2. seule fusion {0,2} ;
3. seule fusion {1,3} ;
4. les deux fusions {0,2} et {1,3} ;
5. relation universelle.

Preuve. Si a~a+1, fixer le premier argument a+2 : f_4(a+2,a)=a+2 (antipode), f_4(a+2,a+1)=a+1 (voisin). Par répétition toutes les phases sont équivalentes. Une congruence propre est donc contenue dans la relation d'égalité de parité. Il reste les quatre choix indépendants de fusionner ou non les deux paires antipodales. Chacun est compatible : f_4(a,b) sélectionne a lorsque a,b sont de même parité et b sinon. Remplacer une entrée par son équivalent de même parité ne modifie pas le choix de l'argument ; la sortie reste équivalente. □

En particulier le treillis des congruences de M=4 est le carré à quatre éléments surmonté de la relation universelle. Il ne faut pas le réduire à la chaîne égalité/parité/universel.

## 2. Décomposition ternaire exacte du module 4 (D)

Notons Q_E le quotient de f_4 par la seule fusion de {0,2}, Q_O celui par la seule fusion de {1,3}. Chacun a trois éléments. Dans Q_E, l'élément fusionné est noté 0 et les deux autres A,B ; la loi est celle de la table ternaire de M=4 de la PR #16 : 0 agit à gauche comme identité et à droite comme absorbant, tandis que sur {A,B} la loi est projection gauche. Q_O est isomorphe à Q_E par une rotation d'une unité. Ce magma ternaire n'est pas le magma L des modules M≥5 : L est simple (si −1~+1, fixer le second argument −1 pour obtenir −1~0 ; si −1~0, fixer +1 pour obtenir 0~+1 ; le cas symétrique suit par réflexion). Le quotient ternaire de M=4 ne l'est pas, puisqu'il permet encore de fusionner ses deux éléments actifs.

Les deux quotients Q_E,Q_O ont une projection commune sur le quotient de parité P, magma à deux éléments dont la loi est projection droite. L'application

a ↦ ([a]_E,[a]_O)

est un morphisme injectif, car les deux congruences ont pour intersection l'égalité. Elle est surjective sur le produit fibré Q_E ×_P Q_O, composé des couples de même parité. Ce produit fibré possède 1×2+2×1=4 éléments, exactement les quatre images. Ainsi f_4 est isomorphe à ce produit fibré de deux magmas ternaires. Ce résultat porte uniquement sur la loi de phase. Le quotient P n'est pas f_2, qui est projection gauche.

## 3. Obstruction aux réductions modulaires (D)

Pour M≥4 et tout diviseur propre d de M avec 2≤d<M, la réduction r_d: Z/MZ → Z/dZ ne transporte jamais f_M vers f_d.

Si M≥5, la simplicité de f_M suffit : le noyau d'un morphisme doit être une congruence ; r_d est ni injective ni constante. Pour M=4, d=2 est le quotient de parité, mais la loi induite est projection droite, non f_2. On peut aussi donner des témoins directs : d=2, prendre (0,1) ; d≥3 et M>2d, prendre (0,d) ; d≥3 et M=2d, prendre (0,d−1). Dans chaque cas les deux évaluations diffèrent après réduction.

Plus généralement, tout morphisme non constant de f_M avec M≥5 vers un autre magma de phase fini f_N est injectif. En particulier N≥M. Pour deux phases adjacentes a,a+1, les deux lois f_M(a,a+1)=a+1 et f_M(a+1,a)=a imposent que leurs images soient adjacentes. Un chemin d'images injectif ne peut changer de sens, car il reviendrait immédiatement sur une image antérieure. La fermeture du cycle impose N|M et donc N=M. Les seuls morphismes non constants entre ces modules sont ainsi les rotations et réflexions du même cycle. Pour la droite entière, tout endomorphisme non constant est de la forme x↦c±x, par le même argument de voisinage et d'injectivité. Aucun morphisme non constant de la droite vers un magma fini, ni d'un module fini M≥5 vers la droite, n'existe.

La décomposition chinoise des anneaux de phase ne devient donc pas une décomposition en produit des magmas FEP correspondants. Ce résultat ne réfute pas d'autres encodages injectifs ni des calculs auxiliaires utilisant des restes. La simplicité n'interdit pas la présence de sous-magmas propres, notamment le sous-magma L. Elle ne constitue pas un critère de primalité ou de super-primalité.

## 4. Rang du jacobiateur sur tout corps (D)

Soit V_M l'espace libre sur C_M, sur un corps F quelconque, avec e_a ⋆ e_b = e_(f_M(a,b)). Notons epsilon(e_a)=1, W=ker epsilon, et pour M pair W_2 le sous-espace défini par les deux sommes de coefficients (parité paire et impaire) nulles.

Le jacobiateur du commutateur [x,y]=x⋆y−y⋆x est J(x,y,z)=[[x,y],z]+[[y,z],x]+[[z,x],y]. Il est alterné dans toute caractéristique (y compris 2), et epsilon J=0. L'identité J = somme alternée de l'associateur sur S_3 est une identité entière, ne nécessitant aucune division par 3!.

### Caractéristique différente de 2

La preuve de la PR #21 sur Q s'étend à tout corps de caractéristique différente de 2 : les contrastes translatés e_(a+2)−e_a engendrent W lorsque M est impair, W_2 lorsque M est pair. Le témoin pour M=4 est 2(e_2−e_0), et pour M=2m avec m impair≥5 le témoin J(0,2,m)=e_2−e_3+e_(m−1)−e_(m−2) a une somme paire égale à 2, non nulle dans ces caractéristiques. Les bornes supérieures de la PR #21 proviennent de la projection du crochet sur un espace de dimension 2 lorsque 4|M, et des trois classes de triplets pour M=6 ; elles n'utilisent aucune division. D'où :
- M≤3 : rang 0 ;
- M=6 ou 4|M : rang M−2 ;
- autres M≥4 : rang M−1.

### Caractéristique 2

Pour M≤4, le commutateur sur les vecteurs de base est simplement [e_a,e_b]=e_a+e_b. Pour M≤3 cela suit de la loi de projection, pour M=4 du sélecteur qui choisit, sur les deux ordres d'une paire, chacun des deux arguments exactement une fois. Par bilinéarité :

[x,y]=epsilon(y)x+epsilon(x)y.

Le crochet est alterné et satisfait Jacobi : le sous-espace W est abélien pour le crochet et, en choisissant e_0 avec epsilon(e_0)=1, [e_0,w]=w pour w∈W. C'est l'algèbre de Lie F e_0 ⋉ W avec action identité, y compris les cas dégénérés de petite dimension. Le rang de J est 0. Le produit ⋆ au module 4 n'est cependant pas associatif : la dissociativité complète de la PR #16 se transporte aux évaluations sur les vecteurs de base, en toute caractéristique.

Pour M impair≥5, le témoin J(e_0,e_1,e_2)=e_2−e_0 et ses rotations engendrent W, puisque 2 est premier avec M. Ainsi rang J=M−1.

Pour M pair≥6, définir la projection linéaire P:e_a↦u_(a mod 2), où u_0,u_1 forment une base d'un espace de dimension 2. Sur les phases de même parité les deux sorties f_M(a,b) et f_M(b,a) ont même parité (égalités ou antipodes compris), donc P[e_a,e_b]=0. Sur les phases de parité opposée, les deux sorties ont des parités opposées : soit les deux pas inversent les parités, soit, à l'antipode, aucun pas ne les inverse. Dans les deux cas, en caractéristique 2, P[e_a,e_b]=u_0+u_1. Ainsi P transporte le commutateur vers le crochet alterné [u_0,u_1]=u_0+u_1. Tout crochet alterné de dimension 2 vérifie Jacobi, le jacobiateur étant alterné de degré 3. Il s'ensuit PJ=0, donc im J⊆W_2. Le témoin ternaire et ses rotations engendrent W_2, d'où im J=W_2 et rang J=M−2.

Sur la droite entière, le même argument de parité s'applique dans toute caractéristique, même différente de 2 (aucun antipode) ; les différences de voisins de même parité engendrent exactement les vecteurs à support fini dont les deux sommes de parité sont nulles. L'image de J a codimension 2.

Conclusion : en caractéristique 2, le commutateur est un crochet de Lie exactement pour M≤4 parmi les modules finis ; il ne l'est ni pour M≥5 ni sur la droite. L'obstruction perd une dimension pour M≥10 avec M≡2 mod 4 par rapport à la caractéristique zéro, et s'annule complètement à M=4. Aucun effet exclusif aux super-premiers ne ressort de cette classification.

## 5. Symétrisation non normalisée et factorielles en F_2 (D)

Sur un espace vectoriel V de dimension M, poser N_n=sum_{pi∈S_n} P_pi. En caractéristique 2, la somme alternée coïncide avec N_n ; pour n≥2, N_n²=n!N_n=0. Le projecteur normalisé n'existe pas. Pour un tenseur de base de multiplicité m_j de chaque indice, N_n est la somme sur l'orbite des permutations, multipliée par prod_j m_j! : ce facteur est impair exactement lorsque tous les indices sont distincts. Les orbites distinctes ont supports disjoints. Par conséquent, pour n≥1, rang N_n=binom(M,n), avec convention zéro pour n>M. Pour n≥2, im N_n⊆ker N_n et dim(ker N_n/im N_n)=M^n−2binom(M,n). Pour n=1, N_1 est l'identité et ce dernier quotient n'est pas défini.

L'image de N_n est canoniquement isomorphe à wedge^n V via l'application alternante de l'algèbre extérieure vers les tenseurs (signes égaux en caractéristique 2). En particulier N_n se factorise par wedge^n V : la composition de la projection extérieure et de l'inclusion alternante dans l'autre ordre est n! fois l'identité sur wedge^n V, donc zéro pour n≥2. Ces observations sont classiques pour les sommes de permutations ; elles ne constituent pas une nouveauté propre à FEP.

Application à M=4 : par le comptage entier de la PR #24, pour chaque arbre T et tenseur pur de vecteurs de base,

E_T N_n(e_(a_1)⊗...⊗e_(a_n))=(n−1)! sum_i e_(a_i)

dans tout corps. En caractéristique 2, E_T N_n est donc nul pour n≥3 ; pour n=2, son image est W, de dimension 3 ; pour n=1, E_T N_1 est l'identité. Même si la somme de permutations est non nulle sur certains tenseurs d'ordre 3 ou 4, sa composition avec toute évaluation FEP au module 4 les annule. Le jacobiateur J=A_3 N_3 s'annule ainsi également par ce mécanisme.

Pour M≥5, J=A_3 N_3 est non nul en caractéristique 2 ; son rang est donné à la section 4. L'effacement de la différence d'évaluations à l'ordre 3 est donc spécifique à M=4 parmi les modules complètement dissociatifs. Ne pas confondre ces identités de la somme non normalisée avec les composantes isotypiques en caractéristique zéro.

## 6. Vérifications indépendantes (V)

Le programme verify_modular_characteristic_congruences.js a effectivement été exécuté : il calcule les deux expansions entières du jacobiateur, vérifie les contraintes sur les sommes et calcule les rangs par élimination sur F_2, F_3, F_5 ; calcule les congruences principales par fermeture sous les translations gauche et droite (les égalités ajoutées engendrent la relation par transitivité) ; énumère toutes les partitions pour les petits modules ; contrôle des témoins de réduction et les sommes de permutations sur les multisets. La rotation permet de choisir (0,b,c) comme représentants des triplets et (0,d) comme représentants des paires non ordonnées.

Résultats : 41 664 triplets normalisés, 192 contrôles de rang pour M=1..64 ; 45 760 tests de projection de parité du commutateur en caractéristique 2, 4 225 triplets sur Z ; 1 454 congruences principales pour M=2..64 et M∈{101,127,128,251,256} ; 5 295 partitions exhaustives pour M=1..8 ; 390 réductions par diviseur réfutées pour M=4..128 ; 917 multisets pour M=1..6,n=1..5 ; 30 rangs de N_n, 180 termes d'évaluation de N_n au module 4. Toutes les assertions finales ont réussi. Une première exécution a réfuté l'hypothèse erronée d'une unique congruence propre non triviale au module 4 ; la classification à cinq congruences a été établie ensuite. Le contrôle final confirme cette correction. Les résultats universels reposent sur les preuves analytiques, non sur l'extrapolation des tests.

Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_modular_characteristic_congruences.js`.
Sortie : `results/FEP_6.0_niveau1_voies/verify_modular_characteristic_congruences.txt`.

Positionnement bibliographique : Burris et Sankappanavar, *A Course in Universal Algebra*, Springer, 1981, chapitre II (congruences, homomorphismes et quotients), https://link.springer.com/book/9781461381327. Sources internes : [tensorisation et jacobiateur](FEP_niveau1_tensorisation_jacobi.md), [symétrisation du module 4](FEP_niveau1_reconstruction_lineaire_et_contrastes.md), [programme de représentations finies](FEP_niveau1_programme_representations_finies.md). Les méthodes d'algèbre universelle, les algèbres de Lie et le comptage d'orbites sont classiques. L'antériorité des classifications pour f_K reste à établir. La structure des idéaux de la linéarisation, les représentations modulaires au-delà de N_n et les congruences du noyau consolidé complet restent ouvertes. Le PDF cumulatif demeure inchangé.
