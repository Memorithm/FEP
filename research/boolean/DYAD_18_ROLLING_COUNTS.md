# FEP-DYAD 18 — Comptage roulant exact par division du polynôme des sous-ensembles

Note non normative prolongeant DYAD-17. On optimise la phase de sélection conditionnelle des profils, sans changer la graine, l'énumération des couplages, la couverture de paires, les règles de départage, les domaines ou les théorèmes de dimension. Le but de ce lot est une réduction de stockage du comptage, non un changement de la fonction objectif ni un gain de temps supposé.

## 1. Théorèmes (D)

Pour une forme candidate de DYAD-17 sur le bloc entier ou une face, ses numérateurs entiers z_i=q*w_i ont tous le même résidu modulo q, et leur amplitude est au plus 4q. Il existe donc une écriture

    z_i = beta + q*e_i,
    beta = min_(i libre) z_i,
    e_i dans {0,1,2,3,4}.

Pour un profil de poids q sur les indices libres,

    L(a)=beta+sum_(i sélectionné) e_i.

Il suffit de compter les sélections de cardinal q avec somme normalisée -beta ou 1-beta pour déterminer la booléanité.

La distribution des sommes de sous-ensembles d'un suffixe peut être maintenue dans une seule table par candidat, par multiplication puis division exacte de facteurs (1+X*Y^e). Le nombre de cellules non nulles ou potentiellement nécessaires par table est au plus

    sum_(k=0..q) (4k+1) = (q+1)*(2q+1).

La mémoire de comptage par candidat passe d'une famille de n+1 tables de suffixes à une seule table roulante de O(q^2) cellules. Le procédé conserve exactement toutes les espérances conditionnelles, donc les profils sélectionnés avec le même départage déterministe. Aucun changement de cardinal final n'est nécessaire.

## 2. Normalisation par les quatre arêtes actives (D)

Reprendre les quatre couplages de DYAD-17 sur la référence choisie (avec suppression éventuelle d'une coordonnée cible pour une face). Le graphe d'échanges est connexe. Pour une forme candidate cohérente, toutes les différences d'arête sont entières, dans {0,1-2b}, avec b=L(I) dans {0,1}. Au plus une arête de chaque couplage est active, donc au plus quatre arêtes ont une différence non nulle.

Pour deux coordonnées libres i,j, prendre un chemin simple entre elles. La différence w_i-w_j est la somme orientée des différences d'arête ; chaque arête active contribue 0 ou +/-1 au plus une fois. Ainsi w_i-w_j est entier et |w_i-w_j|<=4. L'expression de DYAD-17

    z_i=b-sum_(j dans I) d_j+q*d_i

avec d_i=w_i-w_root montre que les z_i sont des entiers congrus modulo q. Choisir beta=min z_i sur les indices libres donne les cinq niveaux de la section 1. Un profil de poids q a somme des z_i égale à q*beta+q*sum e_i. En divisant par q, on obtient L(a)=beta+sum e_i, d'où les deux sommes cibles. Les coordonnées fixées à zéro ne participent ni à la normalisation ni au comptage. Le résultat vaut pour tout candidat cohérent, même si ce candidat est ultérieurement rejeté.

## 3. Table roulante et invariant exact (D)

Pour un ensemble U d'indices encore disponibles (excluant la coordonnée de face), considérer le produit formel

    P_U(X,Y)=prod_(i dans U)(1+X*Y^(e_i)) mod X^(q+1).

Le coefficient D_U(k,s) de X^k Y^s compte exactement les sélections de k indices dans U ayant somme normalisée s. Toutes les valeurs sont des entiers non négatifs. Pour k<=q, seuls les indices de somme 0<=s<=4k peuvent être non nuls, ce qui donne la borne de cellules de la section 1.

Initialisation par multiplication : partir de D_empty(0,0)=1. Pour ajouter une coordonnée de niveau e, mettre à jour les lignes k en ordre décroissant :

    D_new(k,s)=D_old(k,s)+D_old(k-1,s-e).

La ligne k-1 est encore ancienne au moment de la mise à jour. Une seule table suffit, sans copie des lignes dans un second tableau. Pour supprimer une coordonnée de niveau e présente dans U, on a P_U=(1+X*Y^e)*P_(U privé de i). La division exacte donne

    D_new(k,s)=D_old(k,s)-D_new(k-1,s-e).

Cette fois, parcourir k en ordre croissant ; la ligne k-1 est déjà la nouvelle ligne. Les différences sont non négatives, car le produit restant est un polynôme de comptage. Dans une représentation creuse, retirer exactement les termes déplacés de la ligne précédente et effacer les coefficients qui deviennent nuls. Les autres coefficients de la ligne courante ne changent pas. Cette mise à jour est valide après troncature en X, puisque la récurrence ne dépend que des degrés inférieurs.

Par induction sur les ajouts puis les suppressions, la table est exactement la distribution des indices encore disponibles. Un invariant indépendant de masse est

    sum_s D_U(k,s)=C(|U|,k)

pour chaque k. Aucun arrondi, aucune division numérique approchée, et aucun quotient de polynômes à coefficients flottants n'interviennent.

## 4. Espérances conditionnelles et parité du constructeur (D)

Au début d'une étape de correction, créer une table par candidat pour tous ses indices libres. Pour un préfixe de profil fixé, conserver sa somme normalisée p et le nombre k de coordonnées déjà sélectionnées. Avant de choisir la prochaine coordonnée i, retirer i de la table (sauf si i est la coordonnée de face, qui était déjà absente).

Pour le choix b dans {0,1}, il reste q-k-b indices à sélectionner et la somme de préfixe devient p+b*e_i. Le nombre exact de complétions booléennes pour le candidat est

    D_U(q-k-b, -beta-p-b*e_i)
    +D_U(q-k-b, 1-beta-p-b*e_i).

Si un candidat de face a sa coordonnée interdite déjà sélectionnée, il ne peut être rejeté par ce profil ; son comptage est ignoré et sa table peut être libérée. Si le choix courant sélectionnerait cette coordonnée, sa contribution au nombre de rejets est également nulle. Sinon, soustraire les deux comptes booléens du nombre total C(|U|,q-k-b) de complétions autorisées. La somme sur les candidats est le numérateur exact de l'espérance de rejets. Le dénominateur commun est le nombre de complétions dans le bloc, comme dans DYAD-17.

Pour toute complétion de cardinal q, le test de booléanité normalisé est identique au test de somme des anciens numérateurs. La table roulante est exactement la même distribution de suffixe, à changement d'indice des sommes près pour un cardinal fixé. Les numérateurs d'espérance pour les deux choix sont donc identiques à ceux de DYAD-17. Les produits croisés, le choix du bit et la règle de départage (préférer zéro en cas d'égalité) restent identiques. Par induction sur les bits puis les étapes, avec la même liste de candidats et la même graine, le constructeur produit exactement les mêmes profils, dans le même ordre. Ce théorème est indépendant des dimensions du banc.

La borne de rejet d'au moins 1/120 des candidats à chaque ajout, et le nombre O(log n) d'ajouts de DYAD-17, sont conservés.

## 5. Complexité du comptage (D)

Avec q=Theta(n) dans la plage 2<=c<=q, une table roulante possède O(n^2) cellules. Chaque multiplication ou division par un facteur coûte au plus O(n^2) opérations arithmétiques sur les comptes (table dense indexée ou représentation creuse). Il y en a O(n) par candidat et par étape : construction de la table puis suppressions des coordonnées. Les compteurs ont O(n) bits (au plus C(n,k)<=2^n), et les sommes sur candidats et produits croisés une taille binaire polynomiale. Une table commune de coefficients binomiaux coûte O(n^2) cellules ; elle peut être construite par Pascal ou par calcul entier exact.

Avec K=O(n^5) candidats au plus, la mémoire de comptage simultanée est O(K*n^2)=O(n^7) cellules, et le nombre d'opérations arithmétiques de la phase de correction est O(K*n^3*log n)=O(n^8 log n). Ces bornes restent volontairement conservatrices et n'incluent pas un modèle de coût précis des allocations JavaScript. Le comptage par suffixes avec des Map de DYAD-17 pouvait déjà bénéficier de la sparsité des sommes à cardinal fixé : la nouvelle normalisation permet également de resserrer sa borne de cellules à O(n^3) par candidat. Il ne faut donc pas interpréter le passage de la borne grossière O(n^9 log n) de DYAD-17 à O(n^8 log n) comme une preuve d'accélération réelle. Le gain structurel propre à ce lot est la suppression de la dimension suffixe dans le stockage (O(n^3) vers O(n^2) par candidat), à parité exacte de la sélection.

## 6. Qualification reproductible (V)

Rejeu : node verification/boolean/verify_dyadic_rolling_counts.js.
Certificat : results/boolean/dyadic_rolling_counts.json.

Le vérificateur conserve le constructeur de référence de DYAD-17, sauf le noyau de comptage et les compteurs d'audit associés. Il relit le certificat JSON de DYAD-17 (sans le modifier) et vérifie l'égalité de chacun de ses champs de cas, dont la liste ordonnée de tous les profils, et de 14 compteurs communs. Les comparaisons portent sur les dix mêmes blocs, jusqu'à n=36. Le banc conserve également l'oracle exhaustif de petites dimensions, n<=12, qui n'est pas une étape du constructeur. Les numérateurs et indices de somme restent des entiers exacts pour la plage exécutée ; les compteurs de complétions, les masques de profils et les poids verrouillés utilisent BigInt.

Le programme vérifie la normalisation à cinq niveaux de toutes les tables effectivement construites, la non-négativité de chaque soustraction de division, les masses binomiales de chaque ligne après multiplication et suppression, l'identité de partition des numérateurs et dénominateurs d'espérance, la monotonie de l'espérance par produits croisés, et le nombre effectif de candidats rejetés.

Mesure du stockage logique : pour chaque candidat, pendant la construction en ordre inverse de la table roulante, la taille de chaque distribution de suffixe est additionnée, sans conserver ces distributions. À cardinal fixé, la normalisation est une translation et un changement d'échelle injectifs des indices de somme ; les nombres de coefficients non nuls sont donc exactement ceux des anciennes tables. Le compteur dpCells (sans le suffixe terminal vide) coïncide avec celui du certificat DYAD-17. Le pic ancien inclut le coefficient du suffixe terminal pour chaque table, et correspond au maximum, parmi les étapes correctives, de la somme des cellules non nulles des tables que l'ancien constructeur conserverait simultanément. Le pic roulant est le maximum de la somme des tailles des tables initialisées à une étape : les suppressions ne peuvent qu'enlever des coefficients de support, et les candidats inactifs peuvent être libérés. Ces compteurs ne sont ni des octets de RAM, ni des mesures du RSS, ni des temps de calcul. Ils ne comptent pas les structures d'indexation, les candidats, les profils, ni la table binomiale commune.

| q | c | n | Pic ancien (cellules) | Pic roulant (cellules) | Cardinal identique |
|---:|---:|---:|---:|---:|---:|
| 3 | 2 | 8 | 212 | 36 | 63 |
| 4 | 2 | 10 | 1334 | 192 | 87 |
| 5 | 4 | 14 | 1800 | 180 | 94 |
| 6 | 3 | 15 | 12240 | 1188 | 165 |
| 8 | 4 | 20 | 58772 | 4320 | 140 |
| 12 | 4 | 28 | 425020 | 22608 | 213 |
| 16 | 4 | 36 | 1535332 | 63936 | 298 |

Les trois cas sans correction (q,c)=(2,2),(3,3),(4,4) n'allouent aucune table de comptage dans les deux versions. Pour n=36, le rapport des pics logiques est 1535332/63936, environ 24,01 ; la diminution est environ 95,84 %. Les 298 profils sont identiques dans leur ordre. Le compteur de cellules de suffixes reconstruit totalise 7226998 sur les dix cas, comme dans DYAD-17, mais ces cellules ne sont plus conservées en même temps.

PASS_EXACT : 7695 normalisations, 6395883 mises à jour de multiplication, 6126046 contrôles de division non négative, 7182145 contrôles de masse, 215601 suppressions d'indices, 1035 décisions conditionnelles et 45 ajouts. Parité : 90 champs de cas, 1240 profils ordonnés et 14 compteurs communs. Oracle exhaustif : 39168 formes, dont 475 survivantes autorisées (champ oracleBad historique). Zéro assertion échouée.

## 7. Portée, limites et intégration

Le choix de normaliser au minimum et de diviser le polynôme par facteur est méthodologique. Le lot établit une réduction du stockage de comptage et la parité algorithmique, pas une accélération CPU ou une réduction de mémoire physique mesurée. Les bornes théoriques sont en largeur explicite, non en log(q). Les spectres et dimensions de DYAD-14 à DYAD-17 sont conservés. Le constructeur de référence reste en JavaScript ; aucun compilateur Rust n'était disponible dans l'environnement local de ce tour, et aucun port Rust n'a été exécuté ou prétendu qualifié. Aucun matériel partagé ni transfert logiciel externe. Référentiel normatif FEP inchangé ; relecture indépendante requise.

Intégration : #111 fusionnée au SHA 3e4db8a06eed8be66964e460f8c24448be92e491. #112 redirigée vers main et manifeste réconcilié au SHA 299e344a3d645aeda77108203a8a65adb6072dad (61 rejeux JSON). DYAD-18 est empilé sur le SHA 58c3bf7cf11273004b0410a80a4fba4d6a2c0767 de #113 pour conserver les dépendances et les certificats. Les PR doivent encore être qualifiées sur main avant fusion.

