# FEP — Classification complète du rang K−4 en module pair

Référentiel : ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1. Suite des PR #12 à #14. Aucune loi modifiée. Les formules conjecturales du §2 de la PR #14 deviennent des théorèmes assistés par ordinateur (DA), pour tout K pair≥16. Les parties analytiques s'appuient sur les théorèmes des PR #8, #13 et #14. Les cas K<16 ne sont pas inclus dans les nouvelles formules.

## 1. Énoncé (DA)

Posons K=2m≥16, r=K−4. N est le nombre de transformations de rang r ; J le nombre d'images ; H_s le nombre de couples (noyau, image) atteints contenant exactement s transformations ; G_s le nombre de ces couples qui sont des groupes locaux d'ordre s (classes H maximales de groupe). Tous les indices non énumérés ont une valeur nulle.

- J=K(K+77)/2.
- N=K(2K³+443K²−1804K+6880)/8.

| Cas | H_1 | Autres H_s |
|---|---:|---|
| m pair | 1720m | H_(r/4)=8m²(m+45), H_(r/2)=271m² |
| m=1 mod 4 | 1720m | H_(r/2)=m²(4m+447), H_r=2m² |
| m=3 mod 4 | 1720m | H_(r/2)=m²(4m+451) |

| Cas | G_1 | Autres G_s |
|---|---:|---|
| m pair | 104m | G_(r/4)=2m(m+16), G_(r/2)=13m |
| m=1 mod 4 | 104m | G_(r/2)=m(2m+43), G_r=2m |
| m=3 mod 4 | 104m | G_(r/2)=m(2m+45) |

En particulier, les ordres des groupes maximaux de rang r sont exactement ceux des indices G_s non nuls. Les sous-groupes propres ont les ordres diviseurs correspondants ; le tableau ne compte pas ces sous-groupes une seconde fois.

## 2. Règle exacte sur les trous et coordonnées d'une transformation

Soit H le complément d'une image, B_b={b−1,b,b+1}. Les deux trous obligatoires de T_b sont b+m−1 et b+m+1, et son unique fibre non singleton est B_b. Si x est un trou hors de B_b, T_b(x) est un trou de l'image suivante, car sa fibre dans T_b est singleton. Le point b est un trou si et seulement si B_b⊆H. On obtient donc la règle exacte, modulo K :

H' = {b+m−1,b+m+1} ∪ T_b(H\\B_b) ∪ ({b} si B_b⊆H, ensemble vide sinon).

Le nombre de trous ne diminue jamais. Lorsqu'il vaut au moins trois, un centre dont le triplet ne contient aucun trou entraîne au moins cinq trous au successeur ; il peut être omis pour le rang K−4. Au rang K−4 les seules transitions conservées sont celles qui contiennent au moins deux trous dans leur triplet.

Un noyau d'une transformation circulaire monotone de rang r≥2 est déterminé par les K−r coupures manquantes D={x:f(x)=f(x+1)}. À noyau fixé, une transformation est déterminée par l'image et le décalage d'index dans l'ordre circulaire des r blocs (chapitre 18). Pour un ensemble de trous H, notons canon(H) le minimum lexicographique parmi les rotations qui placent un trou en 0. Une image est représentée par (j,s), avec j l'indice de la forme canonique h_j et H=h_j+s. On ordonne les positions occupées du représentant h_j par leurs représentants entiers 0,...,K−1, puis on les translate de s. À noyau fixé, l'index t modulo r de l'image du premier bloc définit toute la transformation. Les coordonnées sont (j,s,t). Si h_j a un stabilisateur non trivial par rotation, chaque application admet exactement autant de représentations que la taille du stabilisateur ; on en tient compte dans les dénombrements.

## 3. Famille générique (D)

Une image générique a deux paires de trous séparées, centrées en a,a+d, 5≤d≤m−4. Les paires sont identifiées de manière unique car les distances entre paires sont ≥3. Les d donnent m−8 orbites distinctes de taille K. Le théorème de la PR #14 prouve que cette famille est fermée à rang constant, que chaque composante physique est un cycle, et calcule les longueurs et permutations d'un tour.

Un noyau générique consiste en deux fibres triples centrées en a,a+d, avec le même intervalle de d. Il correspond aux quatre coupures manquantes a−1,a,a+d−1,a+d. Les m−8 formes ont chacune une orbite de taille K. Pour ce noyau, e=P_(a+d)∘P_a est idempotent (P_b=T_(b+m)∘T_b), et son image générique est obtenue en supprimant les extrémités des deux triplets. Toute transformation f de ce noyau vérifie f=f∘e. Si f est représentée par un mot w, appliquer w à e donne f, sans perte de rang à aucun préfixe. Ainsi toutes les transformations de ce noyau sont exactement celles obtenues à partir de e par les circuits de rang constant, sans aucune hypothèse de mobilité supplémentaire.

Si d≠m−d+1, la longueur du cycle est 2K lorsque m est pair, K lorsque m est impair. Son groupe est respectivement d'ordre r/4 ou r/2. Si 2d=m+1, m impair, la longueur est K/2 lorsque m=1 mod 4 et K lorsque m=3 mod 4 ; le groupe est d'ordre r ou r/2. Dans tous les cas, le produit longueur × ordre vaut Kr/2 : à chaque image sur le cycle, on obtient autant de transformations que de permutations du groupe d'un tour. Par conséquent N_gen=K(m−8)Kr/2=4m²(m−8)(m−2).

Le nombre de couples H de chaque multiplicité est déduit directement des longueurs : pour m pair, H_(r/4),gen=2K²(m−8) ; pour m=1 mod 4, H_(r/2),gen=K²(m−9), H_r,gen=K²/2 ; pour m=3 mod 4, H_(r/2),gen=K²(m−8). Chaque noyau générique porte exactement un groupe maximal : une image transversale doit omettre deux points dans chaque triplet ; dans la famille générique, les trous à distance 2 dans chaque triplet ne peuvent être que ses deux extrémités. Il s'agit de l'image de e. D'où G_(r/4),gen=K(m−8) si m pair ; G_(r/2),gen=K(m−9), G_r,gen=K si m=1 mod 4 ; G_(r/2),gen=K(m−8) si m=3 mod 4.

## 4. Certificat affine universel des images exceptionnelles (DA)

Pour m≥64, le programme représente une position par l'expression entière am+b, avec a,b entiers exacts. La comparaison de deux expressions est autorisée seulement si leur différence a un signe constant sur m≥64 : son signe en 64 et celui de sa pente concordent (ou la différence est identiquement nulle). Une réduction modulo 2m (ou r) calcule un quotient en 64, puis vérifie symboliquement que le reste est dans l'intervalle voulu sur tout le domaine. Toutes les clés de résidus distinctes sont contrôlées en fin de calcul : ordonnées en 64, chaque paire adjacente reste strictement ordonnée sur m≥64. Les résidus ne peuvent donc pas se confondre pour un autre m. Ainsi la branche symbolique n'est pas un calcul au seul module 128, ni une interpolation entre modules.

Le parcours d'images part de H={0,2}, représentant des images à deux trous. À deux trous, les centres éloignés de plus de 10 de 0 et de m mènent directement à des images génériques : l'ancienne paire est translatée uniformément de ±1, la nouvelle est centrée à l'antipode du générateur. Par exemple si 11≤b≤m−11, les centres résultants sont 2 et b+m, de distance courte m−b+2∈[13,m−9]. Pour m+11≤b≤2m−11 les centres sont 0 et b−m, de distance comprise entre 11 et m−11. Ces états génériques sont fermés par le §3. Ils peuvent être omis du parcours exceptionnel. À trois ou quatre trous, seuls les centres à distance ≤1 d'un trou sont testés, par le §2. Les formes sont canonicalisées après chaque transition, ce qui est exact par covariance de rotation.

Le parcours affine se termine avec exactement 47 formes exceptionnelles à quatre trous ; 46 ont un stabilisateur trivial, une a un stabilisateur d'ordre 2. Le même résultat est vérifié séparément par arithmétique entière pour 8≤m<64. Donc J=K(m−8)+46K+K/2=K(K+77)/2.

## 5. Graphe des formes et groupes de circuits (DA)

Une arête de rang constant entre formes i et j est étiquetée par (s,t)∈Z_K×Z_r. Ici le trou-set successeur est h_j+s, et le premier point occupé de h_i est envoyé sur l'index t dans l'ordre occupé de h_j translaté de s. L'index de z dans le complément trié de h_j est z−#{h∈h_j:h<z}. La monotonie circulaire implique que tous les autres indices avancent du même t. Les étiquettes s'additionnent lors d'une composition. On inclut les réécritures de coordonnées dues à la symétrie des formes (aucune action physique). Avec elles, les circuits physiques sont exactement les parcours fermés en forme dont le déplacement s est nul modulo K.

Dans chaque composante fortement connexe, choisir un sommet racine et un chemin vers chaque sommet, de poids p_i. Les différences p_i+w_ij−p_j engendrent le sous-groupe W des poids de circuits. En effet, en prolongeant les deux chemins jusqu'à la racine, chaque différence est différence de deux poids de circuits ; dans un groupe fini l'inverse d'un poids est obtenu en répétant le circuit. Réciproquement les poids de circuits télescopent en sommes de différences. Le groupe de permutations physiquement réalisable sur une image est donc W∩({0}×Z_r). Cela vaut en chaque sommet de la composante, l'ambiance étant abélienne.

Le certificat exact trouve les sept composantes suivantes (indices des racines dans la liste lexicographique des formes, à partir de zéro). Posons A=(m−1,m−1), B=(m,m−2).

| Racine | Nombre de formes | Sous-groupe W ou borne exacte suffisante |
|---:|---:|---|
| 0 | 7, dont la forme symétrique | {(s,t): s+t pair} |
| 7 | 8 | <A> |
| 26 | 3 | <A> |
| 1 | 9 | inclus dans <B> |
| 2 | 6 | inclus dans <B> |
| 8 | 10 | trivial |
| 27 | 4 | trivial |

Pour la racine 0, toutes les différences vérifient la condition de parité et les deux différences (1,−1), (m,m−2) sont présentes modulo (K,r). Elles engendrent le sous-groupe annoncé : elles donnent (0,2) et permettent tout premier déplacement. Pour 7 et 26, toutes les différences sont des multiples de A et A ou −A est présent. Pour 1 et 2, l'intersection de <B> avec le sous-groupe vertical est triviale car B est d'ordre 2 et sa première coordonnée est non nulle. Les vérifications sont faites symboliquement, puis séparément pour les petits m.

Pour m pair, <A> est exactement {(s,t):s=t mod 4}, car pgcd(K,r)=4 et m−1 est premier avec K et r ; pour m impair, <A> est exactement {(s,t):s,t pairs}, car m et m−2 sont premiers entre eux et (m−1)/2 est premier avec chacun. Dans les deux cas son indice est 4 et son cardinal Kr/4. Le groupe vertical a ordre r/4 ou r/2 respectivement. La racine 0 fournit r/2 pour les deux parités.

L'existence d'un idempotent sur au moins une image de chacune des sept composantes est certifiée par sept mots explicites (voir WITNESSES) dont l'image est un transversal du noyau ; une puissance de chacun est idempotente. La propriété est transportable à toute image de la composante : un chemin quotient de retour peut être complété en un retour physique par répétition d'un circuit (le déplacement s est dans un groupe fini). Si e est l'idempotent de l'image de départ, composer avec les chemins aller et retour donne une transformation d'image cible dont la restriction à cette image est une permutation ; une puissance donne l'idempotent cible. Alors tout circuit physique fournit un élément du groupe local en précomposant par cet idempotent. Les bornes de groupes sont donc atteintes, et pas seulement des majorations.

Les ordres et les tailles de composantes sont également contrôlés pour 8≤m<64 par calcul exact. Le calcul du groupe vertical utilise le PGCD des mineurs 2×2 de la matrice des différences complétée par (K,0),(0,r) : si D est l'indice du réseau dans Z² et g le PGCD de ses premières coordonnées, le pas vertical vaut D/g et l'ordre du groupe vertical vaut rg/D.

## 6. Tous les noyaux exceptionnels et toutes leurs graines (DA)

Une transformation de rang K−4 apparaît pour la première fois soit après un rang K−2, soit après un rang K−3. On normalise son premier générateur à T_0. Le parcours des rangs supérieurs retrouve les 54 applications de la PR #13. Les représentants sont des mots de longueur ≤9 à centres am+b avec a∈{0,1}, |b|≤2 ; les candidats conservés au rang supérieur ont longueur ≤10, centres |b|≤4. Ces bornes sont vérifiées dans le nouveau certificat. Pour comparer ces mots sur tout le cycle, il suffit des voisinages |b|≤16 de 0 et m et d'un point dans chacun des deux arcs restants : les pas ne peuvent franchir une frontière de signe au cours d'un mot, et le déplacement est constant sur ces arcs (lemme de localité de la PR #13). Les deux rangs supérieurs sont donc parcourus exhaustivement, symboliquement.

Pour une transition initiale du rang K−2 vers K−4, les seuls deux représentants normalisés sont T_0 et P_0. Si b est éloigné de plus de 10 de 0 et m, les deux nouvelles coupures de noyau sont celles d'un triplet séparé de celui de T_0 (centre b pour P_0, centre b±1 pour T_0) ; image et noyau sont génériques. Pour les autres centres on calcule explicitement les coupures, les trous et la valeur d'un représentant de bloc. Pour une transition depuis le rang K−3, on teste tous les centres à distance ≤1 des trous. Les mots obtenus ont longueur ≤10 et |b|≤10. Toutes leurs coupures manquantes sont dans les voisinages |b|≤20 de 0 et m : hors de ces voisinages, l'application est une translation. Les calculs affines certifient que chaque graine est soit générique à la fois en noyau et image, soit exceptionnelle à la fois. Les mêmes vérifications sont faites exactement pour les petits m en parcourant toutes les positions.

Chaque graine exceptionnelle est normalisée selon le noyau (minimum lexicographique des quatre coupures manquantes après rotation) ; toutes les rotations qui réalisent ce minimum sont retenues. On obtient exactement 54 formes de noyaux exceptionnels. Pour chaque forme D, la liste des graines en coordonnées (j,s,t) est exhaustive. À partir de ces graines, les transitions de rang constant ne modifient plus le noyau. Le graphe d'images avec poids fournit donc toutes les transformations et aucune autre. La famille générique est fermée par le §3 et le certificat ne trouve aucune transition de rang constant de la famille exceptionnelle vers la générique.

## 7. Comptage symbolique et histogrammes (DA)

Les composantes 0,7,26 forment une partie fermée sans arêtes avec les quatre autres. Elles contiennent toutes le sous-groupe <A> des poids de circuits. À chaque sommet, la présence d'une coordonnée (s,t) implique la présence de tout son coset modulo <A>. Il suffit donc de propager les quatre cosets : étiquette s−t mod 4 pour m pair, ou (s mod 2,t mod 2) pour m impair. Chaque coset représente Kr/4 coordonnées. Dans les quatre composantes restantes, on propage les coordonnées affines exactes ; leurs poids de circuits sont triviaux ou d'ordre 2, et le parcours fini se termine. Ce procédé ne stocke pas les Kr coordonnées d'une grande composante.

Notons d_D le nombre de rotations stabilisant la forme du noyau et d_j celui de la forme d'image. Une coordonnée correspond à une application pour un noyau fixe ; la division par d_j élimine les réécritures de la même application. Il y a K/d_D noyaux dans l'orbite de D. Ainsi chaque coset contribue K·Kr/(4d_Dd_j) transformations, et chaque coordonnée isolée contribue K/(d_Dd_j). Le certificat, pour chacune des quatre classes m mod 4, donne les sommes de poids respectivement 483/2 et 860. Il en résulte

N_exc=(483/2)K²r/4+860K=483m²(m−2)+1720m.

Avec N_gen du §3, cela donne le polynôme du §1.

Pour les histogrammes H, fixer s et compter les t. Si m pair, chaque coset atteint donne r/4 indices t pour tout s ; si m impair, chaque coset donne r/2 indices pour les s de sa parité. Il faut donc pondérer chacune des deux parités par K/2. Dans les petites composantes, le programme compte directement les t pour chaque s. Pour les histogrammes G, l'image doit être un transversal du noyau. Les quatre trous doivent donc tous appartenir à U=D∪(D+1), et chaque bloc non singleton du noyau doit conserver exactement un point. Puisque la forme h_j contient 0, seules les translations s∈U doivent être testées. Cette condition est nécessaire et suffisante. Si l'image est transversale, toute application du couple est une permutation sur l'image, possède une puissance idempotente et appartient au groupe maximal de ce couple. Sinon aucune ne l'est.

Le certificat donne exactement les coefficients suivants pour les seuls noyaux exceptionnels :

| Cas | H_1/K | H_(r/4)/K² | H_(r/2)/K² | G_1/K | G_(r/4)/K | G_(r/2)/K |
|---|---:|---:|---:|---:|---:|---:|
| m pair | 860 | 106 | 271/4 | 52 | 24 | 13/2 |
| m impair | 860 | 0 | 483/4 | 52 | 0 | 61/2 |

Toutes les autres valeurs exceptionnelles sont nulles. En additionnant les contributions génériques du §3, on obtient exactement les deux tableaux du §1.

## 8. Reproduction, portée et limites

Lancer, avec Python 3.10+ et les assertions activées (sans -O) :

    python3 verification/FEP_6.0_monoides/verify_rank4_count.py

Le programme importe verify_rank4_complete.py. La qualification vérifie les quatre classes de m mod 4 sur le domaine symbolique m≥64, les 56 modules pairs de 16 à 126, et les 300 configurations génériques de K=18 à 64 par parcours physique du cycle. Toutes les assertions ont réussi. L'exécution du script principal est nécessaire pour le contrôle global de non-collision des clés affines ; le module auxiliaire seul n'est pas le certificat complet. Les sorties brutes sont conservées dans results/FEP_6.0_monoides/verify_rank4_count.txt. Les programmes sont des vérificateurs, pas une nouvelle loi ni une nouvelle architecture ML.

La caractérisation des graines et du graphe fournit en outre un critère effectif complet d'appartenance au rang K−4. Les quatre conjectures du §2 de la PR #14 (N, J, H et G) sont ainsi résolues sur leur domaine K≥16 pair, sous statut DA. Cette démonstration reste à relire indépendamment. Il ne s'agit pas d'une preuve purement analytique des constantes des 54 types exceptionnels.

La classification de tous les rangs du monoïde pair, la conjecture P au rang K−5 et en dessous, l'ordre maximal global des groupes hors des cas déjà démontrés, la croissance asymptotique paire et l'antiassociativité universelle restent ouvertes. Les formules ne doivent pas être appliquées aux modules pairs inférieurs à 16, pour lesquels les calculs historiques sont conservés. L'antériorité bibliographique reste à établir. Le PDF cumulatif n'est pas modifié ; cette source est destinée à son intégration au manuel unique.
