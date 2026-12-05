# FEP-DYAD 16 — Compromis optimal entre largeur et cardinal des blocs rigides

Note de recherche non normative, prolongeant DYAD-14 et DYAD-15. Les domaines sont tronqués aux trois couches de poids de Hamming 0,q,2q. On ne suppose pas de minimalité parmi toutes les contraintes booléennes pondérées ou tous les domaines possibles.

## 1. Théorème de compacité (D)

Pour des entiers q>=2 et 2<=c<=q, poser n=2q+c et

    L(q,n)={a dans {0,1}^n : |a| dans {0,q,2q}}.

Noter N_min(q,n) le cardinal minimal d'un sous-ensemble S de L(q,n) contenant zéro, engendrant R^n, dont les seules formes linéaires booléennes sont zéro et les projections coordonnées, et tel que chaque face de coordonnée zéro possède ces mêmes propriétés dans son espace de n-1 coordonnées libres.

On démontre les bornes explicites

    max(n+1, ceil(C(n,2)/C(c,2))) <= N_min(q,n)
    N_min(q,n) <= 244*n+3+C(ceil(n/floor(c/2)),2).

Il en résulte, uniformément sur 2<=c<=q,

    N_min(q,2q+c)=Theta(q+q^2/c^2).

Le cas de largeur minimale c=2 est nécessairement quadratique. L'ordre linéaire en q est réalisable lorsque c=Omega(sqrt(q)), et ce seuil de largeur supplémentaire est également nécessaire pour un cardinal O(q), dans la famille considérée. En particulier, c=max(2,ceil(sqrt(q))) donne une construction à n=2q+O(sqrt(q)) coordonnées et O(q) profils. Les constantes du majorant explicite ne sont pas optimisées.

## 2. Minoration par couverture de paires (D)

La pleine dimension du bloc et la présence de zéro imposent |S|>=n+1.

Fixer deux indices distincts f,i. Sur la face a_f=0, la forme linéaire

    L_i(a)=|a|/q-a_i

vaut zéro sur le profil nul, appartient à {0,1} sur la couche q, et vaut 1 sur tout profil de poids 2q contenant i. Elle n'est ni nulle ni une projection : ses coefficients sur les n-1 coordonnées libres valent 1/q, sauf en i où ils valent 1/q-1, et la face est de pleine dimension. Si aucun profil de poids 2q n'omet simultanément f et i, cette forme serait booléenne sur toute la face, en contradiction avec sa rigidité.

Par conséquent, les ensembles de coordonnées omises par les profils de poids 2q doivent couvrir toutes les paires de [n]. Chaque tel profil omet c coordonnées et couvre C(c,2) paires. Il en faut au moins ceil(C(n,2)/C(c,2)). Cette minoration ne repose pas sur une construction particulière.

Pour c=2, chaque paire exige son propre profil de poids 2q. La couche 2q complète est donc obligatoire. Cela explique pourquoi le bloc quadratique de DYAD-15 ne peut pas être remplacé par un bloc linéaire à la même largeur 2q+2 et avec les mêmes exigences. L'argument s'applique même à la tranche complète au module deux : le profil de poids 3q éventuel n'appartient à aucune face nulle.

## 3. Base commune de rang héréditaire à coût linéaire (D)

Choisir deux ensembles de référence I_1,I_2 disjoints de q coordonnées. Pour chaque référence I, poser J=[n] privé de I. Choisir deux ancres distinctes dans I et deux ancres distinctes dans J (q>=2 et |J|>=q+2). Ajouter le profil I et les profils obtenus par un seul échange i dans I vers j dans J lorsque i est une ancre de I ou j est une ancre de J. Il y a au plus 1+2|I|+2|J|=1+2n profils par référence.

Ajouter également zéro. Ce domaine initial contient au plus 4n+3 profils.

Pour le bloc entier, et pour chaque face de coordonnée f fixée à zéro, choisir une référence I qui ne contient pas f (une telle référence existe car les deux références sont disjointes). Dans la face, J'=J privé de f contient encore au moins une des ancres de J. Le graphe d'échanges contient tous les liens d'une ancre de I vers J', et tous les liens de I vers une ancre restante de J'. Il est connexe. Les différences de lignes entre I et ses échanges engendrent l'hyperplan de somme nulle ; la ligne I, de somme q non nulle, complète cet espace. Ainsi le domaine initial contient une base dans chacun des espaces libres. Une forme linéaire booléenne sur ce domaine est nécessairement déterminée par ses sorties binaires sur cette base. Il y a au plus 2^n candidats pour le bloc entier et 2^(n-1) candidats pour chaque face.

Cette étape ne prétend pas imposer à elle seule la rigidité.

## 4. Couverture explicite des paires (D)

Partitionner [n] en g=ceil(n/floor(c/2)) groupes non vides, chacun de taille au plus floor(c/2). Pour chaque paire de groupes distincts, prendre leur union et la compléter arbitrairement à exactement c coordonnées. Ajouter le profil de poids 2q dont cet ensemble est le complément. Puisque g>=2, toute paire de coordonnées est couverte par au moins un ensemble omis : deux groupes distincts si les coordonnées sont dans des groupes différents, et le groupe qui les contient avec n'importe quel autre groupe sinon.

Cette étape ajoute au plus C(g,2) profils. Dans le bloc entier comme dans chaque face, elle élimine les formes |a|/q (valeur 2 sur un profil de poids 2q) et |a|/q-a_i (valeur 2 sur un profil de poids 2q omettant i, et également f s'il s'agit d'une face). Ces formes sont les exceptions qui pourraient être booléennes sur toute la couche q.

## 5. Lemme de rejet uniforme sur la couche q (D)

Soit d=n ou d=n-1 le nombre de coordonnées libres du bloc ou d'une face. Dans les deux cas, 2q+1<=d<=3q. Soit L(a)=sum_i w_i*a_i une forme linéaire réelle. On montre que, sauf si L est une des formes

    0, |a|/q, a_i, |a|/q-a_i,

la probabilité qu'elle ne soit pas booléenne sur un profil choisi uniformément parmi les C(d,q) profils de poids q est au moins 1/60. Les quatre types d'exceptions ci-dessus sont exactement ceux qui sont booléens sur toute la couche q, par l'argument suivant.

Si une différence w_i-w_j n'appartient pas à {-1,0,1}, apparier les profils contenant i et pas j à ceux obtenus par échange de i et j. Les deux valeurs d'une paire ne peuvent pas être simultanément booléennes. Les deux classes disjointes ont chacune une probabilité

    q*(d-q)/(d*(d-1)) >= 1/6,

donc le taux de rejet est au moins 1/6. L'inégalité suit de q/d>=1/3 et (d-q)/(d-1)>=1/2.

Sinon toutes les différences appartiennent à {-1,0,1}. Les coefficients sont tous égaux ou prennent deux niveaux distants de 1. Si chacun des deux niveaux est présent au moins deux fois, choisir deux indices hauts et deux indices bas. Apparier les profils qui contiennent les deux hauts et aucun des deux bas à ceux qui les échangent. La différence de valeur est 2, donc au moins une valeur par paire est non booléenne. La probabilité de chacune des deux classes est

    q*(q-1)*(d-q)*(d-q-1)/(d*(d-1)*(d-2)*(d-3)) >= 1/60.

En effet, q/d>=1/3, (q-1)/(d-1)>=1/5 puisque q>=2 et d<=3q, (d-q)/(d-2)>=1/2, et (d-q-1)/(d-3)>=1/2. Le produit donne 1/60.

Si tous les coefficients sont égaux, la valeur de L sur la couche q est constante ; elle est soit non booléenne partout, soit L est 0 ou |a|/q. Si un niveau est présent une seule fois, la valeur dépend uniquement de la présence de cette coordonnée. Les deux classes ont chacune une probabilité au moins 1/3. Si toutes deux sont booléennes, leurs valeurs, distantes de 1, imposent L=a_i ou L=|a|/q-a_i selon le niveau exceptionnel. Sinon le taux de rejet est au moins 1/3.

Ainsi le taux de rejet uniforme est au moins 1/60 pour toute forme non exceptionnelle, indépendamment de la magnitude et de la nature arithmétique des coefficients.

Choisissons maintenant un profil de poids q uniformément sur les n coordonnées du bloc. Pour une forme candidate de la face f, la probabilité d'omettre f est (n-q)/n>=1/2 ; conditionnellement à cette omission, la distribution est uniforme sur la couche q de la face. Le taux de rejet par un profil du bloc est donc au moins 1/120 pour toute forme candidate non exceptionnelle d'une face. Pour le bloc entier, la même borne vaut a fortiori.

## 6. Achèvement probabiliste et constructeur glouton exact (D)

Après les sections 3 et 4, considérer tous les candidats booléens issus de la base du bloc entier et des bases des n faces, qui passent les profils déjà ajoutés et ne sont ni nuls ni projections. Il y en a au plus

    K_0 <= (n+1)*2^n.

Les formes exceptionnelles non triviales de la section 5 ont été éliminées par la couverture. Chaque candidat restant est donc rejeté avec une probabilité au moins 1/120 par un profil uniforme de poids q du bloc.

Si l'on ajoute M=240n profils indépendants choisis ainsi, la probabilité qu'au moins un candidat non trivial subsiste est au plus

    (n+1)*2^n*(119/120)^(240n)
    <= (n+1)*2^n*exp(-2n)
    < (n+1)*2^(-n) < 1

pour n>=6. Il existe donc un choix de M profils qui impose simultanément la rigidité du bloc entier et de toutes ses faces. Les doublons peuvent être supprimés. Avec les coûts des sections 3 et 4, on obtient le majorant 244n+3+C(g,2).

Le même majorant est constructif sans hasard : énumérer les candidats depuis leurs bases, éliminer ceux qui sont déjà invalides, puis choisir à chaque étape un profil de poids q maximisant le nombre de candidats restants qu'il rejette (ordre lexicographique ou numérique pour départager les ex aequo). Par moyenne sur la couche q, ce nombre est au moins 1/120 du nombre de candidats restants. Après au plus 240n étapes, aucun candidat non trivial ne subsiste par le même calcul. La construction garantit une taille de sortie linéaire dans le régime c=Omega(sqrt(q)), mais cette version du constructeur effectue des énumérations exponentielles en n. On ne revendique pas un algorithme polynomial de construction ou de certification pour tous les q.

Le résultat asymptotique découle de n=Theta(q), floor(c/2)=Theta(c), et g=O(q/c). La minoration par couverture vaut Omega(q^2/c^2) uniformément pour 2<=c<=q, et la pleine dimension donne Omega(q). La somme des deux est équivalente, à facteur constant près, à leur maximum. Ceci achève la preuve de la section 1.

## 7. Conséquence pour les profils dimensionnels de localisation (D)

Les blocs ainsi construits ont précisément les propriétés structurelles utilisées dans la preuve de DYAD-14 : zéro, pleine dimension, rigidité du bloc et de toutes ses faces nulles. Le quotient |a|/q appartient à {0,1,2}. Ils peuvent donc remplacer les blocs de DYAD-15 sans changement du mécanisme de verrouillage et du budget correctif. Pour des modules q_b>=2 et des paramètres c_b compris entre 2 et q_b, prendre n_b=2q_b+c_b et r=sum_b n_b. Le même spectre entier construit par DYAD-14 avec ces blocs satisfait, pour tout sous-anneau unitaire K des réels,

    r_K(V)=r+ceil(log2(u_K+1)),
    u_K=#{b : 1/q_b n'appartient pas à K}.

Le nombre de valeurs est le produit des cardinaux des blocs. On peut le borner par un produit de O(q_b+q_b^2/c_b^2), avec constante absolue. En particulier, en choisissant c_b=max(2,ceil(sqrt(q_b))), chaque bloc a O(q_b) profils tout en gardant n_b=2q_b+O(sqrt(q_b)) coordonnées.

Ce changement modifie les spectres et leur dimension réelle r ; il conserve la formule du surcoût, pas nécessairement la dimension absolue des constructions précédentes à largeur 2q_b+2. On ne déduit ni une réduction de l'amplitude des valeurs verrouillées, ni un minimum global sur les spectres, ni une réduction du coût logique d'inférence.

## 8. Certificat et qualification (V)

Rejeu : node verification/boolean/verify_dyadic_cardinality_width_tradeoff.js.
Certificat : results/boolean/dyadic_cardinality_width_tradeoff.json.

Le vérificateur contrôle par des inégalités entières exactes les bornes de probabilités et de cardinal pour q=2..128, c=2..q, sur les deux nombres de coordonnées libres n et n-1. Le facteur de l'union est vérifié en BigInt. Ces tests finis ne remplacent pas les lemmes analytiques.

Le constructeur glouton exact est exécuté pour les dix couples q=2..5, c=2..q. La couverture par groupes est générée et vérifiée pour chaque paire. Les bases utilisent une référence I et un arbre couvrant des échanges : d_i=w_i-w_root est déterminé par les différences des sorties binaires sur les lignes d'échange et la ligne I ; q*w_root est obtenu en retranchant la somme des q différences de la sortie de référence. Les coefficients sont ainsi représentés sous forme de numérateurs entiers avec dénominateur q. Les identités d'inverse sont vérifiées pour toutes les affectations binaires sur toutes les bases. Pour les petits n<=15, les coefficients, masques et sommes restent des entiers exacts dans les limites de Number et des opérations bit à bit.

Le constructeur énumère les candidats sur le bloc entier et chaque face, puis sélectionne exactement le profil de poids q qui élimine le plus de candidats encore compatibles. Il vérifie à chaque étape le budget 1/120. Après la construction, une seconde énumération exhaustive depuis les mêmes bases contrôle que tous les candidats non triviaux ont disparu. Le profil nul et les projections sont évidemment booléens sur ces domaines. Le certificat conserve tous les profils retenus (masques binaires), leur cardinal et les paramètres de génération. Les témoins entiers du spectre verrouillé à un bloc sont rejoués en BigInt.

| q | c | n | Profils certifiés | Couche tronquée complète | Ajouts gloutons |
|---:|---:|---:|---:|---:|---:|
| 2 | 2 | 6 | 31 | 31 | 1 |
| 3 | 2 | 8 | 61 | 85 | 6 |
| 3 | 3 | 9 | 68 | 169 | 9 |
| 4 | 2 | 10 | 86 | 256 | 6 |
| 4 | 3 | 11 | 95 | 496 | 11 |
| 4 | 4 | 12 | 69 | 991 | 11 |
| 5 | 2 | 12 | 115 | 859 | 6 |
| 5 | 3 | 13 | 123 | 1574 | 10 |
| 5 | 4 | 14 | 84 | 3004 | 12 |
| 5 | 5 | 15 | 95 | 6007 | 13 |

Ces cardinaux sont des témoins, pas des minima certifiés. La croissance en c n'est pas nécessairement monotone pour ce constructeur particulier.

PASS_EXACT : 56896 contrôles de probabilités, 8128 contrôles du facteur d'union et 8128 intervalles de cardinal, 1104384 contrôles d'inverse de bases, 585 paires couvertes, 552192 formes candidates initiales et 552192 formes lors du rejeu final, 15313392 évaluations de formes, 12757059 évaluations gloutonnes, 85 ajouts, 827 témoins entiers, zéro assertion échouée.

## 9. Portée et intégration

La minoration, le majorant et l'ordre asymptotique sont des théorèmes D dans la famille définie. Les dix blocs explicites et le banc borné sont V. Le choix de deux références disjointes, de la couverture par groupes et du glouton exhaustif est méthodologique. Le coût quadratique est optimal à largeur minimale, mais les constantes, les minima exacts pour chaque (q,c) et un constructeur de complexité polynomiale restent ouverts dans ce développement. La famille originale de DYAD-10 à sept coordonnées reste non résolue pour certains nombres de blocs. Aucun gain de performance IA ni transfert logiciel externe démontré. Référentiel normatif FEP inchangé ; relecture indépendante et antériorité bibliographique à établir.

Intégration : branche empilée sur DYAD-15, SHA 4140381fe4f6802c0b866af46d73639a4ab666fc de #111. #109 fusionnée avec contrôles réussis, SHA 3ce62eb0e2b56c101124d39668c462f9cd83b2f3. #110 redirigée vers main et manifeste réconcilié au SHA c1f5553c5a85aaccd55cd4778707cf580f756587 ; sa nouvelle qualification est nécessaire avant intégration des branches dépendantes.

