# FEP-DYAD 05 — Dimension minimale des fonctions booléennes pondérées

Note de recherche non normative, prolongeant DYAD-04 (PR #103, encore en cours lors de la création de cette branche). La question porte sur le nombre minimal de fonctions booléennes libres nécessaires pour représenter exactement une fonction à valeurs dyadiques. Le modèle est autonome et ne requiert pas l'intégration de #103.

## 1. DY9 — Dimension affine pondérée (D)

Soit X non vide et F:X->D=Z[1/2] à image finie V de cardinal v. Définir r(V) comme le plus petit entier r>=0 pour lequel il existe une constante c dans D, des poids w_i dans D et des fonctions f_i:X->{0,1} tels que

    F=c+sum_(i=1..r) w_i*f_i.

Les fonctions booléennes sont libres ; elles ne sont pas restreintes à un dictionnaire de fonctions ni à une famille de circuits. La constante c est gratuite. Ce choix distingue la dimension affine de la dimension sans terme constant. On peut normaliser un spectre en soustrayant son minimum et en multipliant par une puissance de deux pour obtenir un ensemble d'entiers non négatifs contenant zéro. Ces opérations préservent r (les inverses sont également dyadiques).

### 1.1. Théorème de réduction au spectre

r(V) est le plus petit r tel que V soit inclus dans un ensemble affine de sommes de sous-ensembles,

    c+{sum_(i in A) w_i : A subset {1,...,r}}.

La nécessité est immédiate. Pour la suffisance, choisir un profil booléen par valeur de V, puis composer chaque bit de ce profil avec F. Ces nouvelles fonctions sont booléennes et reproduisent F exactement. En particulier, la dimension ne dépend que du spectre des valeurs, et non de la multiplicité de ces valeurs ni de la taille de X. Cela ne veut pas dire que calculer les fonctions de profil à partir des entrées est gratuit.

Après normalisation, écrire V={0,d_1,...,d_k}, d_i distincts positifs, k=v-1. Prendre un profil associé à zéro et complémenter chacune des coordonnées qui y valent 1 ; compenser en changeant les signes des poids et la constante. La constante devient zéro puisque ce profil devient nul. Les d_i correspondent alors à des lignes distinctes non nulles a_i de {0,1}^r. On obtient le critère équivalent

    A*w=d, A dans {0,1}^{k x r}, lignes distinctes non nulles,
    w dans D^r.

Toute solution donne un témoin : les fonctions de profil sont les colonnes de A sur les fibres des valeurs, prolongées par zéro sur la fibre de 0. Le critère reste vrai pour les poids signés, même si certaines sommes de sous-ensembles non utilisées sont négatives. Ne pas imposer arbitrairement w_i>=0 après avoir fixé le profil nul sur la valeur minimale : ce serait une restriction non justifiée si le spectre n'est qu'une partie du cube.

Ce système est une procédure finie de décision pour tout r. En effet, pour chaque A, on peut effectuer une diagonalisation entière par opérations élémentaires unimodulaires de lignes et colonnes (forme normale de Smith), et appliquer les mêmes opérations de lignes au second membre. Un facteur diagonal d_j non nul exige que sa partie impaire divise le second membre entier correspondant ; les lignes nulles exigent un second membre nul. Ces conditions sont exactement la solvabilité dans Z[1/2], car les puissances de deux y sont inversibles. Cette procédure générale est analytique ; le certificat du présent lot implémente uniquement la spécialisation r<=3 ci-dessous, pas une bibliothèque générale de Smith.

### 1.2. Bornes et séparation

Pour v>=1,

    ceil(log2(v)) <= r(V) <= v-1.

Le majorant utilise l'indicateur de chaque valeur différente de la valeur de référence. Si V est normalisé entier et son maximum vaut H>=1, les plans binaires donnent aussi r(V)<=floor(log2(H))+1. Les poids minimaux ne sont pas forcément des puissances de deux individuelles : tout entier est dyadique. Par exemple V={0,1,4,5,10,11,14,15} se représente avec les trois poids 1,4,10 et tous les profils du cube, contre quatre plans binaires canoniques. Trois est optimal par cardinalité.

Le nombre de termes et le coût de leurs circuits sont des notions différentes. Aucune conclusion de performance ou de compression du stockage total ne résulte automatiquement de la dimension.

## 2. Théorème de pire cas linéaire (D)

Pour tout entier v>=3, il existe un spectre de v valeurs nécessitant exactement v-1 fonctions pondérées, même en autorisant des poids rationnels ou réels arbitraires et une constante gratuite.

Construire

    B=(v-2)!+1,
    V={0,1,B,B^2,...,B^(v-2)}.

Supposons une représentation avec r<=v-2. Par la normalisation des profils du §1.1, la colonne d=(1,B,...,B^(v-2)) est dans l'espace colonne d'une matrice A de v-1 lignes et r colonnes binaires. Soit k son rang. Si k=0, d non nul est impossible. Sinon choisir k lignes et k colonnes donnant un mineur carré non nul. Il existe une ligne supplémentaire puisque k<=v-2. Par les déterminants (règle de Cramer), cette ligne et les k lignes choisies satisfont une relation linéaire entière non triviale, avec coefficients de valeur absolue au plus k! : le coefficient de la ligne supplémentaire est le déterminant du mineur choisi ; les autres coefficients sont les déterminants obtenus en remplaçant une de ses lignes. La relation vaut sur les k colonnes indépendantes, et donc sur toutes les colonnes de A.

Appliquée à d, elle donne une relation

    sum_(i=0..v-2) c_i*B^i=0,

où tous les c_i sont entiers, |c_i|<=k!<B, et au moins un c_i est non nul. Réduire modulo B impose c_0=0, puis diviser par B et répéter impose tous les coefficients nuls : contradiction. Cette preuve ne dépend pas de la nature dyadique des poids, seulement de la matrice binaire. Le majorant v-1 par indicateurs achève la preuve. □

Ainsi, le pire cas exact de r parmi tous les spectres de v valeurs est v-1, alors que le meilleur cas est ceil(log2(v)) (prendre un segment d'entiers consécutifs de taille v). Le rapport entre ces deux bornes n'est pas uniformément borné. Les spectres du pire cas construits ici peuvent avoir une grande amplitude ; cela n'est pas une affirmation de pire cas pour une grille à résolution fixée.

## 3. Spectres saturés : identification unique des poids (D)

Si v=2^r et une représentation par r fonctions existe, les 2^r profils doivent être utilisés et toutes les sommes doivent être distinctes. Complémenter les coordonnées des poids négatifs transforme les poids en poids strictement positifs, avec modification de la constante. La constante est alors le minimum du spectre. Après translation, V est exactement l'ensemble des sommes de sous-ensembles des r poids positifs.

Le plus petit élément positif w est le plus petit poids. Ecrire V=S disjoint union (S+w), où S est le spectre des autres poids. Le spectre S se reconstruit uniquement par appariement glouton : prendre le plus petit élément restant a, le placer dans S et retirer a et a+w. Si a+w manque, la représentation est impossible. En effet, dans une décomposition valide, le plus petit élément restant ne peut appartenir seulement à S+w : son antécédent a-w aurait été traité avant et aurait déjà retiré a. Recommencer jusqu'à V épuisé. Itérer la même procédure sur S jusqu'à {0}. Par induction, l'algorithme réussit si et seulement si le spectre est une somme de sous-ensembles sans collisions, et restitue l'unique multiensemble des poids positifs.

Cela donne une caractérisation exacte du cas de cardinalité saturée, y compris pour des poids dyadiques après normalisation. L'unicité ne s'étend pas aux spectres partiels ni aux représentations avec davantage de termes. Pour v=4 et V={0,a,b,c}, 0<a<b<c, le critère se réduit à c=a+b.

## 4. Décision exacte pour trois fonctions (D+V)

Pour un spectre de 5 à 8 valeurs, la borne de cardinalité impose au moins trois fonctions. Après normalisation, énumérer toutes les injections des v-1 valeurs positives vers les sept profils non nuls de {0,1}^3. Toute matrice résultante est de rang trois : une sous-variété linéaire de dimension k se projette injectivement sur k coordonnées indépendantes, donc rencontre le cube en au plus 2^k points. Une matrice de rang <=2 ne pourrait fournir v>=5 profils distincts, zéro compris.

Chaque mineur carré 3x3 binaire a déterminant dans {-2,-1,0,1,2}. Ce fait est certifié indépendamment par les 512 matrices binaires 3x3. Pour chaque injection, choisir trois lignes indépendantes. La règle de Cramer fournit des poids entiers ou demi-entiers si les valeurs normalisées sont entières. Une solution réelle est donc automatiquement dyadique dans ce cas. Les autres lignes fournissent des égalités linéaires en d ; leur satisfaction est nécessaire et suffisante. On peut dédupliquer les systèmes d'égalités identiques en conservant un témoin de profil. Le certificat vérifie les poids reconstruits sur toutes les valeurs du spectre. Il n'impose ni poids positifs, ni une borne de recherche arbitraire sur leurs magnitudes.

Les nombres de profils et systèmes après déduplication sont :

| v | injections | systèmes |
|---:|---:|---:|
| 5 | 840 | 35 |
| 6 | 2520 | 255 |
| 7 | 5040 | 840 |
| 8 | 5040 | 840 |

Ce sont des comptes de systèmes écrits identiquement après le choix du mineur, non nécessairement de sous-espaces distincts. A r>=4, les déterminants peuvent avoir des facteurs impairs ; on ne suppose pas la même automaticité de solvabilité dyadique.

## 5. Classification exhaustive de tous les spectres de quatre bits (V)

Domaine : chaque sous-ensemble V de {0,...,15} contenant 0 et au moins une autre valeur. Il y a 2^15-1=32767 spectres. Pour v=2,3 les bornes suffisent. Pour v=4, le critère saturé tranche entre 2 et 3 (le majorant v-1). Pour 5<=v<=8, le test du §4 tranche entre 3 et 4 (le majorant par quatre plans binaires). Pour v>=9, les deux bornes imposent quatre. L'ensemble constant {0} a dimension zéro et est exclu des statistiques.

| v | dimension 1 | dimension 2 | dimension 3 | dimension 4 |
|---:|---:|---:|---:|---:|
| 2 | 15 | 0 | 0 | 0 |
| 3 | 0 | 105 | 0 | 0 |
| 4 | 0 | 49 | 406 | 0 |
| 5 | 0 | 0 | 1023 | 342 |
| 6 | 0 | 0 | 941 | 2062 |
| 7 | 0 | 0 | 371 | 4634 |
| 8 | 0 | 0 | 44 | 6391 |
| 9..16 | 0 | 0 | 0 | 16384 |

La dernière ligne est la somme des coefficients binomiaux C(15,k), k=8..15 : 16384. Les données JSON détaillent chacune des cardinalités.

Le nombre de spectres où la dimension est strictement inférieure au nombre de plans binaires nécessaires pour représenter le maximum est 2859 sur 32767. La réduction vaut une fonction pour 2723 spectres, deux pour 128, trois pour 8. Les 29908 autres ont la même dimension. Le nombre de plans de référence est floor(log2(max V))+1 ; il ne s'agit pas d'une comparaison contre une implémentation optimisée des plans (certaines fonctions peuvent être identiques ou constantes). La statistique compte uniformément des ensembles de valeurs, pas des données d'un modèle IA ni des distributions observées.

## 6. Certificat et qualification

Rejeu : node verification/boolean/verify_dyadic_minimal_weighted_functions.js.
Certificat : results/boolean/dyadic_minimal_weighted_functions.json.

Le vérificateur utilise de petits entiers exacts et BigInt pour la famille de pire cas. Il rejoue chaque témoin sur chaque valeur de V, vérifie le domaine des déterminants, et recoupe les décisions sur les spectres de 5 à 8 valeurs inclus dans {0,...,7} avec une énumération indépendante de poids demi-entiers signés. Cette dernière est exhaustive dans ce sous-domaine : une solution à trois fonctions a un mineur non singulier de déterminant absolu 1 ou 2, ses cofacteurs ont valeur absolue au plus 1, donc le double de chaque poids est borné en valeur absolue par 2*(7+7+7)=42. L'énumération utilise les triplets ordonnés non décroissants, sans perte par permutation des coordonnées. Les spectres saturés de quatre, huit et seize valeurs de la grille sont aussi recoupés par l'algorithme glouton, ainsi que des spectres générés à partir de poids positifs distincts dans 1..9.

Résultat PASS_EXACT : 32767 spectres, 512 déterminants, 13440 injections, 16282260 évaluations d'égalités linéaires, 257399 vérifications de témoins, 105995 triplets de poids dans l'oracle indépendant, 64 comparaisons à cet oracle, 7025 contrôles de spectres saturés, 65 contrôles arithmétiques de la construction de pire cas, zéro assertion échouée.

Les théorèmes des §§1–3 sont D ; la classification finie est V avec réduction exhaustive démontrée. La dimension affine à fonctions libres est une décision méthodologique. Le modèle ne minimise pas les portes logiques, la précision des poids, la mémoire totale ni la latence. L'extension du solveur exact à r>=4 et aux dictionnaires de fonctions imposées reste ouverte dans ce développement. L'originalité bibliographique du résultat de pire cas n'a pas été établie ; aucune revendication de nouveauté en ce sens. Pas de modification normative FEP, ni de transfert vers un projet IA. Relecture indépendante requise.

Intégration : branche indépendante de #103 au SHA main 1bff178098e620ce4061ee6a35d8f4626607babe, pour ne pas invalider ses CI en cours.
