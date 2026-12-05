# FEP-DYAD 17 — Construction polynomiale déterministe des blocs rigides héréditaires

Note non normative prolongeant DYAD-16. Pour q>=2, 2<=c<=q, n=2q+c, on conserve le domaine tronqué aux couches de poids de Hamming 0,q,2q. Un bloc admissible contient zéro, est de pleine dimension et rigide (seules les formes linéaires booléennes sont zéro et les projections), et chacune de ses faces nulles possède ces propriétés dans les n-1 coordonnées libres.

## 1. Théorème (D)

Il existe un constructeur déterministe, polynomial en n, produisant un bloc admissible de cardinal

    |S| <= 8n+11 + C(ceil(n/floor(c/2)),2)
                   + 120*ceil(log2(K))+1,
    K=2(n+1)(q+1)^2(c+1)^2.

En particulier |S|=O(q+q^2/c^2) uniformément dans la plage considérée. La minoration de DYAD-16 donne le même ordre asymptotique. Le constructeur n'énumère ni toutes les formes binaires sur une base de n lignes, ni tous les profils de la couche q. La complexité est polynomiale en la largeur explicite n, pas en log(q). La preuve ne garantit ni le cardinal minimal exact ni une complexité pratique optimale.

## 2. Graine à quatre couplages (D)

Choisir deux références I disjointes de q indices, chacune traitée séparément. Ordonner une référence I=(i_0,...,i_(q-1)) et son complément J=(j_0,...,j_(q+c-1)). Définir quatre couplages, chaque couplage étant un ensemble d'arêtes à extrémités distinctes :

    M1 = {(i_k,j_k): 0<=k<q}
    M2 = {(i_k,j_((k+1) mod q)): 0<=k<q}
    M3 = {(i_k,j_(q+k)): 0<=k<c}
    M4 = {(i_((k+1) mod q),j_(q+k)): 0<=k<c}.

Le graphe non orienté union de M1 et M2 est un cycle sur les 2q coordonnées de I et des q premiers indices de J. Chaque coordonnée supplémentaire de J a deux voisins distincts dans I par M3,M4. Ce graphe est connexe ; il reste connexe après suppression de n'importe quelle coordonnée de J, puisque le cycle privé d'un sommet reste un chemin, et les autres sommets supplémentaires restent attachés au cycle ou au chemin.

Pour chaque référence, ajouter à S le profil I. Pour chacun de ses quatre couplages, ajouter tous les profils d'échange simple I-{i}+{j}, le profil échangeant toutes les arêtes du couplage, puis chacun des profils obtenus en échangeant toutes les arêtes sauf une. Tous sont de poids q, car les arêtes d'un couplage sont disjointes. Ajouter également zéro. Avant suppression des doublons, le cardinal est au plus 1+2*(1+4+2*(2q+2c))=11+8(q+c)<=8n+11.

Sur une face f=0, choisir la référence qui ne contient pas f (si les deux conviennent, prendre la première). Supprimer du graphe les arêtes touchant f. Pour chaque couplage, tous ses échanges simples restants et son échange complet restant sont présents sur cette face : si f était une extrémité cible du couplage, utiliser le profil échangeant toutes les arêtes sauf celle incidente à f. Cette propriété est centrale. Sur le bloc entier, choisir la première référence sans suppression.

Les différences des profils de référence et d'échange simple engendrent l'hyperplan de somme nulle par connexité. La référence a somme q non nulle, donc le bloc et chacune de ses faces sont de pleine dimension dès la graine.

## 3. Réduction polynomiale des formes candidates (D)

Soit L(a)=sum_i w_i*a_i une forme linéaire booléenne sur la graine du bloc ou de la face. Poser b=L(I) dans {0,1}. Pour toute arête survivante (i,j), la différence delta=w_j-w_i appartient à {0,1-2b}, puisque le profil d'échange simple a valeur b+delta dans {0,1}. Dans un couplage, le profil échangeant toutes les arêtes survivantes a valeur b+sum delta dans {0,1}. Tous les deltas non nuls ont le même signe et magnitude 1 ; il y en a donc au plus un par couplage.

On peut énumérer les deux valeurs de b, puis, pour chacun des quatre couplages, le choix d'une arête active ou d'aucune. Il y a au plus 2(q+1)^2(c+1)^2 possibilités par domaine. Au lieu de 2^n affectations sur une base arbitraire, le bloc entier et les n faces réunis ont au plus K possibilités. Les arêtes prescrivent toutes les différences. En fixant d_root=0, parcourir un arbre couvrant, reconstruire les différences entières d_i=w_i-w_root et vérifier les arêtes hors arbre. Rejeter une affectation incohérente. Il reste une seule solution possible, car sum_(i dans I) w_i=b impose

    q*w_i = b - sum_(j dans I) d_j + q*d_i.

Chaque chemin simple traverse au plus quatre arêtes actives, donc |d_i|<=4. Les numérateurs entiers z_i=q*w_i ont |z_i|<=8q+1. Rejeter les formes non booléennes sur les profils déjà présents ; retirer de la liste à éliminer zéro et les projections, qui sont les formes autorisées. Cette énumération est exhaustive sous les contraintes de la graine, sans approximation numérique.

Ajouter avant ce filtrage la couverture des paires de DYAD-16 : partition en g=ceil(n/floor(c/2)) groupes, compléter l'union de chaque paire de groupes à c indices omis, ajouter le profil complémentaire de poids 2q. Cela coûte au plus C(g,2) profils. Les formes exceptionnelles |a|/q et |a|/q-a_i sont alors éliminées sur tout domaine (bloc ou face), comme dans DYAD-16. Il reste seulement des candidats non exceptionnels. Le lemme de rejet uniforme DYAD-16 assure que chacun d'eux est invalidé par au moins 1/120 des profils de poids q du bloc entier, en ne comptant un rejet de forme de face que si le profil omet sa coordonnée fixée.

## 4. Sélection déterministe par espérance conditionnelle exacte (D)

Soit P la liste des candidats non triviaux encore compatibles, M=|P|>0. Pour un profil uniforme de poids q, le nombre moyen de candidats rejetés est au moins M/120. Pour produire un tel profil sans parcourir C(n,q) possibilités, fixer ses coordonnées successivement, en conservant à chaque décision une espérance conditionnelle au moins égale à la précédente.

Pour chaque candidat, stocker son numérateur entier z et l'indice f de sa face (ou aucun). Une programmation dynamique calcule pour chaque suffixe i..n-1, chaque cardinal k<=q et chaque somme entière s le nombre D_i(k,s) de sélections de cardinal k et de somme z égale à s, en excluant f. Initialiser D_n(0,0)=1, les autres valeurs à zéro. La récurrence est

    D_i(k,s)=D_(i+1)(k,s)+D_(i+1)(k-1,s-z_i)

si i est autorisé, et seulement le premier terme si i=f. Les compteurs sont des entiers exacts. La somme d'au plus q numérateurs a une magnitude O(q^2), donc la table a O(n*q*q^2)=O(n^4) cellules possibles par candidat.

Pour un préfixe fixé, un candidat de face dont f est déjà sélectionné ne peut plus être rejeté par ce profil. Sinon, soit p la somme de numérateurs déjà sélectionnés et k le nombre d'indices encore nécessaires. Le nombre de complétions rejetant ce candidat est le nombre binomial de complétions autorisées (sans f) moins

    D_i(k,-p)+D_i(k,q-p).

Les deux termes comptent exactement les complétions donnant une sortie booléenne. Pour chaque choix possible de la prochaine coordonnée (0 ou 1), sommer ces nombres sur tous les candidats. Diviser par le nombre total de complétions de poids q dans le bloc, sans restriction de face, pour obtenir l'espérance conditionnelle. Comparer les deux fractions par produits croisés exacts. Un choix de probabilité non nulle maximise ou égale l'espérance précédente, puisqu'elle est la moyenne pondérée des deux nouvelles espérances. Au terme du préfixe, une unique complétion est fixée ; le nombre effectif de rejets est au moins M/120.

Ajouter ce profil de poids q, retirer les candidats rejetés et répéter. Aucun profil déjà présent ne peut rejeter un candidat encore compatible. Après j ajouts, il reste au plus K*(119/120)^j <= K*exp(-j/120) candidats. Pour j=120*ceil(log2(K))+1, cette borne est strictement inférieure à 1 (K>1). Donc le constructeur termine avec zéro candidat non trivial. Le cardinal annoncé résulte de la graine, de la couverture et de ce nombre d'ajouts. Les projections et zéro sont toujours booléens ; la pleine dimension est déjà imposée. Toutes les faces sont donc rigides simultanément.

## 5. Complexité et transfert théorique (D)

K=O(n^5), la graine et la couverture ont O(n^2) profils, chaque candidat se reconstruit en O(n) opérations et peut être testé sur la graine et la couverture en temps polynomial. Le nombre d'ajouts correctifs est O(log n). La programmation dynamique peut être implémentée par tableaux indexés par (i,k,s) avec décalage des sommes signées. Elle utilise au plus O(n^4) cellules par candidat. Même en conservant toutes les tables et en les reconstruisant à chaque étape, O(n^9 log n) opérations arithmétiques sur les tables suffisent pour la correction (une borne volontairement grossière). Les compteurs de complétions et les sommes agrégées ont O(n+log K) bits, les comparaisons par produits croisés également une longueur polynomiale. Le calcul du graphe, du filtrage et des complétions binomiales est polynomial ; aucune recherche exponentielle n'est requise pour le constructeur général. On peut réutiliser les tables ou réduire leur mémoire, mais ce lot ne qualifie pas ces optimisations.

Le programme de référence utilise des Map pour les sommes accessibles et BigInt pour les compteurs, masques et grands témoins numériques. Les petits numérateurs et compteurs de boucles sont des Number sur les cas bornés exécutés ; pour une implémentation sans limite de taille machine, utiliser des entiers exacts pour ces indices et sommes, ou des tableaux bornés avec contrôle des débordements. Le banc inclut volontairement un oracle exponentiel indépendant pour n<=12 ; cet oracle est un test de la construction, pas une étape nécessaire du constructeur polynomial.

Les hypothèses structurelles de DYAD-14 restent satisfaites, et les couches restent 0,q,2q. Les blocs produits peuvent donc être utilisés dans les spectres de localisation de DYAD-16, avec r=sum_b(2q_b+c_b) et r_K=r+ceil(log2(u_K+1)). On ne démontre aucun gain de coût en portes ni d'inférence IA par cette réduction de la complexité du constructeur.

## 6. Qualification reproductible (V)

Rejeu : node verification/boolean/verify_dyadic_polynomial_rigid_construction.js.
Certificat : results/boolean/dyadic_polynomial_rigid_construction.json.

Le banc construit dix blocs, vérifie la connexité de chaque graphe et face, la présence de chaque échange survivant, la couverture de toutes les paires, la borne de numérateurs, les identités de partition des complétions et la monotonie de l'espérance conditionnelle par produits croisés. Chaque ajout est rejoué sur les candidats réels, puis une seconde énumération polynomiale depuis les couplages confirme leur élimination. Pour les n<=12, un oracle indépendant du choix des arêtes actives énumère toutes les sorties booléennes sur une base d'échanges issue d'un arbre couvrant. Il confirme que seules les formes autorisées subsistent. Le champ historique oracleBad du JSON compte ces formes survivantes autorisées (pas des erreurs). Les profils finaux sont enregistrés en masques décimaux BigInt. Chaque profil est également contrôlé par un témoin entier du spectre verrouillé à un bloc.

| q | c | n | Graine | Couverture ajoutée | Candidats initiaux | Corrections | Cardinal |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 2 | 2 | 6 | 16 | 15 | 0 | 0 | 31 |
| 3 | 2 | 8 | 33 | 28 | 4 | 2 | 63 |
| 3 | 3 | 9 | 46 | 28 | 0 | 0 | 74 |
| 4 | 2 | 10 | 39 | 45 | 16 | 3 | 87 |
| 4 | 4 | 12 | 60 | 15 | 0 | 0 | 75 |
| 5 | 4 | 14 | 69 | 21 | 12 | 4 | 94 |
| 6 | 3 | 15 | 67 | 91 | 66 | 7 | 165 |
| 8 | 4 | 20 | 87 | 45 | 180 | 8 | 140 |
| 12 | 4 | 28 | 111 | 91 | 628 | 11 | 213 |
| 16 | 4 | 36 | 135 | 153 | 1332 | 10 | 298 |

PASS_EXACT : 336 graphes, 1344 contrôles d'échanges complets, 1584 paires couvertes, 785706 choix de couplages initiaux et autant au rejeu final, 98278 choix cohérents avant filtrage, 7695 tables de comptage, 7226998 cellules renseignées, 1035 décisions conditionnelles vérifiées, 45 ajouts, 39168 formes de l'oracle exhaustif dont 475 survivantes autorisées, 1240 témoins entiers, zéro assertion échouée.

Les cardinaux sont des témoins, pas des minima ; sur plusieurs petits cas ils sont plus grands que ceux du glouton exhaustif DYAD-16. Aucun chronométrage comparatif normalisé n'a été exécuté. La preuve du temps polynomial est analytique et les cas n<=36 sont une qualification bornée du programme.

## 7. Portée et intégration

Choix méthodologiques : cycle biparti, quatre couplages, couverture par groupes et dé-randomisation exacte par comptage de sommes. La construction résout le problème de polynomialité en largeur explicite et conserve l'ordre optimal du cardinal. Les constantes, les minima exacts et une implémentation Rust optimisée restent ouverts. Le référentiel normatif FEP reste inchangé. Aucun transfert externe, aucune revendication d'originalité bibliographique ou de gain IA. Relecture indépendante requise.

Branche empilée sur DYAD-16, commit 2fa5708c18e47bfed3b6cfd85aab9e74c13c74ef de #112, afin de préserver les lots antérieurs. La première tentative d'écriture GitHub a échoué par déconnexion ; après contrôle de l'absence de branche, la création et les écritures du vérificateur et du certificat ont réussi.
