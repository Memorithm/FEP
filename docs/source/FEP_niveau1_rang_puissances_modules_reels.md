# FEP — Rang exact des puissances de translation droite en module réel

Référentiel : ZEKRITI TAREK, FEP 6.0, niveau 1. Extension expérimentale à pas unitaire, dans la continuité des notes sur les modules réels. D : démonstration ; V : vérification finie. Aucune modification du noyau normatif.

## 1. Notations (D)

M=|K|>0, alpha=frac(1/M). Pour un module rationnel M=p/q' réduit, p>=3, poser q=q' mod p, h=min(q,p-q), F=1+[p pair]. La translation droite à cible 0, sur les phases normalisées j/p, est T(0)=0, T(p/2)=p/2 si p pair, T(j)=j-q mod p si 0<2j<p, et T(j)=j+q mod p si 2j>p.

Le centre attractif est 0 si 2q<p, et p/2 si 2q>p. Poser c=0 si 2q>p et p impair, c=1 sinon. Il vaut 1 lorsque le centre attractif est dans le registre. Poser A=(p-F)/2. Les points non fixes ont des distances au centre j=1,...,A si c=1, et j+1/2 pour j=0,...,A-1 si c=0, avec un point de chaque signe pour chaque distance.

## 2. Théorème de rang (D)

Pour tout entier t>=0, le rang ensembliste de T^t est exactement

    R_t=F+2 max(A-th,h-c).

En particulier R_inf=F+2(h-c), la perte totale vaut p-R_inf, et le premier instant de stabilisation des images est

    tau=floor((A-1+c)/h).

Preuve : centrer les coordonnées signées au centre attractif, hors des points fixes. La dynamique sur ces coordonnées est x -> x-h sign(x). Les points fixes restent dans chaque image. Par réflexion, les images sont symétriques. Si les distances positives présentes sont les B premières distances de la grille, B>=h-c, leurs images positives proviennent (i) des distances négatives strictement inférieures à h, qui donnent exactement les h-c premières distances positives, et (ii) des distances positives strictement supérieures à h, qui donnent les B-h premières distances si B>=h. Une distance égale à h atteint le centre fixe. Ainsi B'=max(B-h,h-c), y compris lorsqu'une des listes est vide. Comme B_0=A, induction. La stabilisation est équivalente à A-th<=h-c, soit t>=ceil((A-h+c)/h)=floor((A-1+c)/h). Le rang est celui de la transformation de phases et non celui d'un opérateur sur les états FEP complets.

Pour p=1,2 le registre minimal est une projection gauche, T est l'identité, donc R_t=p et tau=0.

## 3. Distribution exacte des transitoires (D)

Pour tout point non fixe, le nombre D de transitions jusqu'à l'entrée dans un cycle est floor(|x|/h), où x est sa coordonnée signée au centre attractif. En effet, chaque pas réduit la distance de h tant qu'elle est >=h ; un reste nul atteint le centre et un reste non nul de distance <h appartient déjà à un 2-cycle. Pour les points fixes D=0.

Ainsi, pour tout entier t>=1,

    #{j:D(j)>=t}=2 max(0,A-th+c).

Le délai maximal est exactement tau. Le nombre de points de délai t>=1 s'obtient par différence des deux queues successives. La moyenne uniforme est la somme des queues divisée par p :

    E[D]=2[tau(A+c)-h tau(tau+1)/2]/p.

Cette distribution porte sur la translation à cible constante, pas sur la fermeture synchrone d'un ensemble ni sur le monoïde engendré par des cibles variables.

## 4. Cercle complet : mesure des images et voisinage de pi (D)

Sur le cercle normalisé R/Z, soit d=min(alpha,1-alpha)>0 avec alpha distinct de 1/2. En coordonnées centrées, hors des deux points fixes, la même règle x -> x-d sign(x) agit sur (-1/2,1/2). Les distances positives de l'image de T^t constituent un intervalle, à des extrémités près, de longueur max(1/2-td,d), par le même raisonnement. La mesure de Lebesgue normalisée de l'image vaut donc

    lambda(im T^t)=max(1-2td,2d).

La fraction des points de délai >=t est max(0,1-2td) pour t>=1 ; les extrémités n'affectent pas cette mesure. Si alpha=0, T est l'identité ; si alpha=1/2, T est une involution sur le cercle complet. Les deux cas ont des images de mesure 1 et des délais nuls.

Pour tout M dans (3,4), d=1/M est dans (1/4,1/3). Toutes les trajectoires sont périodiques après au plus une transition, y compris les points fixes. En particulier, à pi, l'image stabilisée a mesure 2/pi et la fraction perdue est 1-2/pi. Cette mesure est celle du cercle complet, non une proportion uniforme sur l'ensemble dénombrable dense H_pi. La conclusion ne singularise pas pi au sein de (3,4).

Les copies M=pi/(1+n*pi), n entier positif, ont la même valeur de alpha et donc les mêmes résultats normalisés. Pour les modules signés, le résultat dépend de |K|. Pour les approximants 22/7, 333/106 et 355/113, les rangs après une transition sont respectivement 14, 211 et 225 ; dans les trois cas tau=1.

## 5. Vérification et limites (V)

Le vérificateur indépendant énumère la table en résidus normalisés, calcule les images successives sans utiliser la formule, puis mesure le délai de chaque état par le critère T^2(x)=x (périodes 1 ou 2). Domaine : 3<=p<=160, 1<=q<p, pgcd(p,q)=1. Résultat lors de l'exécution dans le moteur JavaScript : 7 804 profils, 58 968 rangs, 833 932 trajectoires initiales et 1 784 888 transitions de délai, toutes assertions réussies.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_real_phase_rank_profile.js

Sources internes : [dynamique à pas unitaire](FEP_niveau1_modules_non_entiers_pas_unitaire.md), [rigidité des modules réels](FEP_niveau1_rigidite_modules_reels.md), [croissance synchrone](FEP_niveau1_croissance_synchrone_modules_reels.md). Choix méthodologique : étude de la compression ensembliste à cible fixe, sans application externe ni changement du pas. Les énoncés analytiques sont proposés à la relecture ; antériorité bibliographique et qualification distante non établies. La campagne finie ne prouve pas seule les énoncés universels.
