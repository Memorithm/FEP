# FEP — Synchronisation et groupes de permutations des modules réels

Référentiel ZEKRITI TAREK, FEP 6.0 niveau 1. Extension expérimentale, sans modification normative. D : démonstration ; V : vérification finie.

## 1. Cadre

Pour M=|K|>0, alpha=frac(1/M), le registre minimal I est Z si alpha est irrationnel, Z/pZ si alpha=q/p est réduit (q=0,p=1 admis). La loi saturée est F(x,y)=x+u(y-x), où u(d) vaut +1, -1 ou 0 selon que frac(d alpha) appartient à (0,1/2), (1/2,1) ou aux frontières. La translation droite T_b(x)=F(x,b) agit sur I. Le monoïde considéré est celui des compositions finies de T_b, avec le mot vide. Le rang est le cardinal de l'image. Une synchronisation est une composition envoyant toutes les phases considérées vers une même phase.

## 2. Classification rationnelle (D)

Pour p>=3, exactement deux cas :

* Si p est impair et q=(p+1)/2, le monoïde est un groupe de permutations, de rang minimal p.
* Dans tous les autres cas, le monoïde contient toutes les constantes, de rang minimal 1.

Pour p=1,2 toutes les translations sont l'identité, de rang p.

Preuve de la contraction des paires. Par covariance, il suffit d'étudier le couple (0,d), avec d choisi comme distance cyclique dans l'ordre des indices, 1<=d<=floor(p/2) (échanger les deux points si nécessaire). Pour d>=2, noter delta=dq mod p, a=floor((p-1)/2). Si 2<=delta<=2a, choisir r,s dans [1,a] tels que r+s=delta. Choisir la cible b avec bq=r mod p, possible car q est inversible. Les directions respectives sont +1 et -1 : la différence devient d-2. Si delta=1, prendre b=d : la différence devient d-1. Le seul cas restant est p pair, delta=p-1. Prendre b=d+p/2 modulo p : bq=p/2-1 car q est impair, et la seconde direction est nulle (antipode). La différence devient d-1.

Si d=1 et q<p/2, la cible b=1 fusionne les deux points. Si p est pair et q>p/2, choisir b=p/2 : le premier point reste fixe et la seconde direction vaut -1. Si p est impair et q>p/2, prendre b=0 : la différence devient 2. On peut alors fusionner en une transition par le premier argument, car 2q-p appartient à [2,p-1], sauf lorsque 2q-p=1. Ce dernier cas est précisément l'exception annoncée.

Chaque paire dans le cas synchronisable fusionne en au plus d+1 transitions. Appliquer ce procédé à deux éléments quelconques de l'image courante réduit son cardinal d'au moins un, sans séparer des états déjà fusionnés. Il existe donc un mot constant de longueur au plus (p-1)(floor(p/2)+1). La covariance par translation des cibles produit toutes les autres constantes. La borne n'est pas revendiquée optimale.

## 3. Groupe exceptionnel exact (D)

Soit p=2m+1 et q=m+1. Pour les représentants 1<=d<=p-1, u(d)=+1 si d est pair, -1 si d est impair. Ainsi T_b fixe b et échange les paires successives (b+1,b+2), (b+3,b+4), ..., (b+p-2,b+p-1), modulo p. Chaque générateur est une involution, donc le monoïde est un groupe.

T_b et T_(b+2) ont les mêmes transpositions hors du triplet (b,b+1,b+2) ; leur produit est un 3-cycle sur ce triplet. Les 3-cycles consécutifs engendrent A_p : par induction, A_j agit transitivement sur les paires non ordonnées des j premiers points pour j>=3 (pour j=3 par rotation ; pour j>=4 on peut corriger la parité d'une permutation préservant la paire cible en échangeant ses deux points). La conjugaison du dernier 3-cycle par A_j et son inverse produisent tous les 3-cycles contenant le nouveau point. Les 3-cycles engendrent A_p puisque tout produit pair de transpositions se décompose en 3-cycles (deux transpositions à support commun donnent un 3-cycle ou l'identité ; pour quatre points distincts (a b)(c d)=(a c b)(a c d), composition de droite à gauche).

Chaque T_b est de signe (-1)^m. Le groupe est donc exactement A_p si p=1 mod 4, S_p si p=3 mod 4. Son ordre vaut respectivement p!/2 et p!. Ce groupe de transformations n'est pas le groupe des automorphismes du magma.

## 4. Registre irrationnel (D)

Si alpha est irrationnel, toute paire (0,d), d>=2, peut être rapprochée de deux indices. En effet, delta=frac(d alpha) appartient strictement à (0,1). L'intervalle ouvert (max(0,delta-1/2),min(1/2,delta)) est non vide. La densité des phases frac(b alpha) permet de choisir b dans cet intervalle ; les directions des deux points sont +1 et -1. Pour d=1, si alpha<1/2 choisir b=1 ; sinon b=0 donne d=2, puis le raisonnement précédent fusionne les points. Par covariance et réflexion, toute paire fusionne en au plus ceil(d/2)+1 transitions. Cette borne porte sur le nombre de transitions, non sur la taille de l'indice de la cible ni sur le coût de sa recherche.

Tout ensemble fini non vide est donc synchronisable ; après fusion, on peut déplacer le singleton d'un indice dans le sens choisi (la densité assure les deux directions), jusqu'à n'importe quelle phase. En revanche aucun mot fini W de longueur n ne synchronise le registre entier : |W(x)-x|<=n, donc chaque fibre contient au plus 2n+1 indices. Toute image reste infinie dénombrable.

Chaque T_b est non injective (fusion d'une paire d'écart 2), donc aucun mot non vide n'est bijectif. Par conséquent le seul élément inversible du monoïde entier est l'identité. Cela ne classe pas ses groupes locaux à neutre idempotent distinct de l'identité.

## 5. Conséquences pour les axes de recherche (D)

À pi, alpha=1/pi irrationnel : toute famille finie de phases peut être synchronisée exactement, mais jamais le registre dense entier par un mot fini. Les copies pi/(1+j*pi), j>=1, et leurs opposés vérifient la même propriété. Aucun effet propre à pi n'est démontré.

La famille rationnelle exceptionnelle correspond exactement aux modules |K|=p/(jp+(p+1)/2), p>=3 impair, j>=0 entier. Pour j>=1 elle est sous l'unité, avec accumulation à 0 pour chaque p fixé. Ces valeurs non entières sont des îlots de dynamique intégralement réversible au sein de la famille rationnelle, mais aucune affirmation d'isolement topologique n'est faite. Les modules rationnels dans (3,4) sont synchronisables (alpha dans (1/4,1/3)).

## 6. Vérification indépendante (V)

Le vérificateur construit le graphe orienté de toutes les différences de paires et calcule les distances à la diagonale par parcours inverse, sans employer la stratégie constructive de la preuve. Pour les profils synchronisables il synthétise et applique effectivement un mot constant à l'ensemble du registre. Pour les profils exceptionnels il vérifie toutes les involutions et énumère intégralement les groupes p=3,5,7. Domaine : p<=100, 0<=q<p, pgcd(p,q)=1. Résultats : 3044 profils (2993 profils non triviaux synchronisables, 51 profils traités par le test des permutations incluant p=1,2), 15244947 arêtes de paires, 203085 états de différence, 232219 transitions de mots constants, longueur maximale observée 623, ordres des groupes 6,60,5040. Toutes assertions réussies dans le moteur JavaScript. La catégorie de 51 comprend 49 exceptions non dégénérées et 2 registres triviaux ; p=1 est déjà synchronisé, p=2 ne l'est pas. Le nombre total de profils synchronisables est donc 2994.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_real_phase_synchronization.js

Sources internes : [rigidité des modules réels](FEP_niveau1_rigidite_modules_reels.md), [dynamique à pas unitaire](FEP_niveau1_modules_non_entiers_pas_unitaire.md), [monoïdes de transition entiers](FEP_niveau1_chapitre17.md). Portée limitée à la phase saturée, non aux états complets. Les groupes symétriques et alternés, et la synchronisation d'automates finis, sont des notions classiques. Antériorité bibliographique spécifique à cette famille non établie. Relecture indépendante et qualification distante requises.
