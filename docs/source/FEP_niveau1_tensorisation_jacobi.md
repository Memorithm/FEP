# FEP — Linéarisation tensorielle, projecteurs factoriels et rang du jacobiateur

Référentiel ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1. Suite des PR #16, #17, #19 et #20. Extension linéaire de la loi de phase, sans modification de celle-ci. D = démonstration ; V = contrôle fini.

## 1. Linéarisation et projecteurs

Pour K entier positif, V_K est l'espace vectoriel libre sur C_K=Z/KZ, sur Q, de base (e_a). Pour le domaine signé de la PR #17, prendre le module effectif |K|. Pour K=0 et la limite locale, prendre l'espace des combinaisons à support fini sur Z. Définir par bilinéarité e_a ⋆ e_b = e_(f_K(a,b)). La linéarisation n'est pas le noyau complet : les combinaisons linéaires ne sont pas des états consolidés FEP.

L'algèbre tensorielle T(V) est associative pour la concaténation. Chaque arbre binaire ordonné T à n feuilles définit séparément une application linéaire d'évaluation E_T: V^⊗n → V. Par la PR #16, les E_T sont distinctes pour K≥4 et, par la PR #17, sur la droite entière. Distinction ne signifie pas indépendance linéaire.

La permutation des facteurs donne une action P_pi de S_n. En caractéristique zéro, les projecteurs classiques sont
Sym_n=(1/n!) sum_pi P_pi,
Alt_n=(1/n!) sum_pi sign(pi) P_pi.
Leur idempotence résulte du fait que chaque permutation apparaît n! fois dans le produit des deux sommes du même type. Ils sont l'identité pour n=1. Les images sont les tenseurs symétriques et alternés ; la somme des deux images ne constitue pas en général tout V^⊗n lorsque n≥3. On étudie E_T Sym_n et E_T Alt_n et leurs différences. En caractéristique première ell, cette normalisation est possible exactement lorsque n<ell. La caractéristique du corps et le module de phase K sont deux paramètres indépendants ; aucune singularité des super-premiers ne découle de ce seul seuil.

## 2. Associateur, commutateur, jacobiateur (D)

Définir A(x,y,z)=(x⋆y)⋆z−x⋆(y⋆z), [x,y]=x⋆y−y⋆x et
J(x,y,z)=[[x,y],z]+[[y,z],x]+[[z,x],y].
En développant les douze termes, J est la somme alternée de A sur S_3, soit J=6 A Alt_3. Le jacobiateur est alterné et induit J: wedge^3 V → V. La convention de signe est celle des crochets imbriqués à gauche ci-dessus.

Notons epsilon(e_a)=1. Par bilinéarité epsilon(x⋆y)=epsilon(x)epsilon(y). Donc tout commutateur et tout jacobiateur appartient à W=ker epsilon. Pour K≥5, l'évaluation sur (e_0,e_1,e_2) donne J=e_2−e_0. Pour K=4, elle donne 2(e_2−e_0). En effet, sur les trois phases consécutives, les tables sont celles de la PR #16. Les six sorties des arbres gauche et droit, dans l'ordre des permutations 012,021,102,120,201,210, sont respectivement (2,1,1,1,1,0) et (1,1,1,1,1,1) pour K≥5 ; pour K=4, (2,1,0,2,1,0) et (0,1,0,2,1,2). Les signes sont +,−,−,+,+,−. Le commutateur n'est donc pas un crochet de Lie pour K≥4, ni sur Z. Pour K=1,2,3, la loi de phase est une projection (ou triviale), sa linéarisation est associative et J=0.

## 3. Classification exacte du rang de J sur Q (D)

Pour K≥4 impair, la covariance de rotation fournit tous les vecteurs e_(a+2)−e_a à partir du témoin précédent. Puisque 2 est premier avec K, ces différences engendrent W de dimension K−1. La borne supérieure de la section 2 est atteinte.

Pour K pair, ces mêmes différences engendrent W_2, sous-espace dont la somme des coefficients est nulle séparément sur les phases paires et impaires ; sa dimension vaut K−2. Il reste à déterminer si un jacobiateur sort de W_2.

Si K est divisible par 4, la projection linéaire P:e_a→u_(a mod 2) vers un espace de dimension 2 transporte le commutateur sur le crochet [u_0,u_1]=u_1−u_0. En effet, des phases de parité opposée sont distinctes et non antipodales, donc les deux pas inversent leur parité. Pour des phases de même parité, les deux sorties ont même parité, y compris au cas antipodal. Ce crochet de dimension 2 satisfait Jacobi : son jacobiateur est alterné de degré 3 et s'annule en dimension 2. Par conséquent PJ=0, im J⊆W_2, et l'égalité suit du témoin.

Si K=2m avec m impair≥5, prendre les phases (0,2,m). Dans l'ordre des permutations donné en section 2, les sorties des deux arbres sont
(2,1,2,2,m−1,m−2) et (1,1,1,3,m−1,m−1).
Ces valeurs suivent directement du pas d'une unité, nul à l'antipode. Donc
J=e_2−e_3+e_(m−1)−e_(m−2).
La somme des coefficients sur les phases paires vaut 2 et sur les impaires −2. Ce vecteur est hors de W_2 ; avec W_2 il engendre W. La formule comprend K=10 où m−2=3.

Pour K=6, les triplets distincts sont, à rotation, réflexion et permutation près, (0,1,2), (0,1,3) et (0,2,4). En effet les trois longueurs des arcs entre points sont une partition positive de 6 en trois termes : (1,1,4), (1,2,3), (2,2,2), à l'ordre près. Les jacobiateurs correspondants sont e_2−e_0, e_3−e_1 et 0. Tous appartiennent à W_2 ; rotations et réflexions préservent W_2. La dimension est K−2.

En résumé :
- rang J=0 pour 1≤K≤3 ;
- rang J=K−2 pour K=6 ou K divisible par 4 ;
- rang J=K−1 pour les autres K≥4.

Sur la droite entière, des phases de parité opposée sont distinctes et sans antipode, donc la même projection P transporte le commutateur vers le crochet de dimension 2. Le témoin J(e_0,e_1,e_2)=e_2−e_0 et toutes ses translatées engendrent les combinaisons finies à somme nulle dans chaque classe de parité. Ainsi im J=ker P, de codimension 2 dans l'espace libre sur Z.

## 4. Rigidité tensorielle des modules premiers (D)

Pour un module premier p, la représentation rationnelle du groupe de rotations sur W est irréductible. En effet, identifier e_a à X^a dans Q[X]/(X^p−1). La rotation d'une unité multiplie par X. Le noyau de l'évaluation en 1 est la composante Q[X]/(Phi_p(X)), avec Phi_p=1+X+...+X^(p−1). Ce polynôme est irréductible sur Q par le critère classique d'Eisenstein appliqué à Phi_p(X+1) et au premier p.

Tout sous-espace de W stable sous la rotation est donc 0 ou W. Les évaluations E_T sont équivariantes sous la rotation simultanée des entrées ; les projecteurs Sym_n, Alt_n commutent avec cette rotation. De plus epsilon E_T sur les tenseurs purs est le produit des epsilon des facteurs, indépendamment de T. Ainsi, pour deux arbres distincts et tout premier p≥5, E_T−E_U est non nul par la dissociativité complète et a image exactement W :
rang(E_T−E_U)=p−1.
Après symétrisation ou antisymétrisation, la différence reste équivariante et d'image incluse dans W ; son rang est nécessairement 0 ou p−1, sans garantie de non-annulation. Ce résultat porte sur le rang d'une application linéaire, pas sur l'injectivité de la loi sur les phases ni sur une capacité de mémoire.

Plus généralement, pour un K composé, W est somme des composantes cyclotomiques rationnelles indexées par les diviseurs d>1 de K. Cette décomposition classique permet de rechercher quelles composantes sont réellement engendrées par chaque défaut tensoriel de FEP. Le théorème ci-dessus en donne un premier exemple : lorsque im J=W_2, c'est précisément la composante cyclotomique d=2 qui manque à W.

Tous les super-premiers p≥5 bénéficient de cette rigidité, mais aussi tous les autres premiers p≥5. Aucun effet spécifique de l'indice premier n'est démontré. Les mêmes arguments ne se transposent pas sans précaution à la caractéristique p : la représentation du cycle n'y est pas semi-simple.

## 5. Contrôles et limites (V)

Le script exécute les deux expansions indépendantes du jacobiateur, vérifie les contraintes sur les sommes de coefficients et les témoins, puis calcule le rang par élimination modulaire sur F_1009 pour K=1..64. L'égalité avec la borne supérieure rationnelle démontrée fournit également un contrôle du rang sur Q, car un mineur non nul modulo 1009 est non nul sur Q. Les triplets (0,b,c), 0<b<c<K, et leurs rotations suffisent par alternance et covariance. 41 664 triplets normalisés contrôlés ; 4 225 triplets entiers (0,b,c), −32≤b,c≤32. Toutes les assertions ont réussi.

Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_tensor_jacobi.js`.
Résultats : `results/FEP_6.0_niveau1_voies/verify_tensor_jacobi.txt`.

Positionnement : la linéarisation d'un magma, les projecteurs de S_n, l'identité entre jacobiateur et associateur alterné et la décomposition cyclotomique sont des outils algébriques classiques. La classification de l'image du jacobiateur pour cette loi de phase est le résultat spécifique étudié ici. Son antériorité bibliographique reste à établir. Pour les projecteurs classiques voir notamment Dominic Joyce, *Tensors and exterior forms*, https://people.maths.ox.ac.uk/~joyce/Nairobi2019/IDG3%2B4handout.pdf ; et les notes de théorie des représentations d'Etingof et al., §2.11, https://brianbi.ca/etingof/2.11. Le PDF cumulatif n'est pas modifié. La classification des différences projetées à arité générale, les composantes de symétrie mixtes et l'extension au noyau FEP complet restent ouvertes.
