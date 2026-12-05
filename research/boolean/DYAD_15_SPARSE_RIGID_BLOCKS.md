# FEP-DYAD 15 — Seuil de rigidité exact et blocs modulaires quadratiques

Note non normative prolongeant DYAD-08, DYAD-13 et DYAD-14. On distingue les tranches complètes, pour lesquelles les seuils de rigidité sont exacts, et les sous-ensembles construits ici pour réduire le cardinal des spectres. La dimension affine autorise des fonctions booléennes libres et une constante gratuite dans l'anneau de coefficients.

## 1. Classification des tranches complètes (D)

Pour q>=2 et n>=1, poser P(q,n)={a dans {0,1}^n : |a|=0 mod q}. Noter L(a)=sum_i c_i*a_i. La pleine dimension est une condition de la rigidité : elle garantit l'unicité des coefficients d'une forme linéaire sur le domaine.

Si n<q, la tranche ne contient que zéro. Si n=q, elle contient zéro et le profil tout-un, et son rang vaut un. Pour n>=q+1, elle est de pleine dimension : les q+1 profils de poids q sur q+1 coordonnées forment un bloc J-I inversible, puis chaque coordonnée supplémentaire peut être introduite par un profil de poids q ayant cette coordonnée comme pivot.

Pour n=q+1, les seuls profils non nuls sont les n lignes de ce bloc inversible. Chaque affectation binaire de leurs valeurs détermine une unique forme linéaire booléenne. Il y en a exactement 2^n.

Pour n>=q+2, comparer des profils de poids q différant par un échange de deux coordonnées. On obtient c_i-c_j dans {-1,0,1}. Les coefficients sont tous égaux ou prennent deux valeurs alpha,alpha+1. Si les deux classes ont chacune au moins deux coordonnées, le nombre de coefficients hauts sélectionnés parmi les q coordonnées d'un profil peut varier d'au moins deux (car q>=2 et n-q>=2), contradiction. Si un seul coefficient est haut, les deux valeurs sur la couche q imposent alpha=0 : L est une projection. Si un seul coefficient est bas, elles imposent alpha=1/q-1 : L=|a|/q-a_i. Si tous les coefficients sont égaux, L=0 ou L=|a|/q sur la première couche.

Pour q+2<=n<2q, toutes ces formes restent booléennes sur le domaine entier, qui n'a qu'une couche non nulle. Elles sont distinctes et donnent 2n+2 formes. Pour n=2q, le profil tout-un élimine la forme |a|/q (valeur 2), mais conserve |a|/q-a_i (valeur 1), donnant 2n+1 formes. Pour n>=2q+1, il existe un profil de poids 2q qui omet la coordonnée basse i, et L=|a|/q-a_i y vaut 2. Il ne reste que zéro et les projections, soit n+1 formes. Les profils de poids supérieur, lorsqu'ils existent, ne peuvent pas éliminer une projection ou zéro.

Ainsi, parmi les tranches complètes de pleine dimension, la rigidité est équivalente à n>=2q+1. Chaque face de coordonnée zéro est P(q,n-1), donc la pleine dimension et la rigidité de toutes ces faces exigent et suffisent n>=2q+2. Ces seuils sont exacts dans cette famille ; aucune minimalité n'est affirmée pour d'autres domaines ou contraintes modulaires pondérées.

## 2. Construction compacte S_q (D)

Pour n=2q+2, noter [n] l'ensemble des indices 0..n-1 et choisir deux ensembles de référence I_1,I_2 disjoints de cardinal q, par exemple les q premiers et les q suivants. Pour chaque référence I, poser J=[n] privé de I. Fixer une paire I_0 de I et un triplet J_0 de J (possible pour tout q>=2). Construire les supports de poids q suivants :

1. I ;
2. tous les I-{i}+{j}, i dans I, j dans J ;
3. tous les I-A+B, A paire de I, B paire de J_0 ;
4. tous les I-I_0+B, B paire de J.

Prendre l'union des deux familles, ajouter zéro et tous les profils de poids 2q (compléments des paires de [n]). Le domaine S_q ainsi obtenu contient uniquement les couches 0,q,2q. Sa taille, en comptant les supports avant suppression des doublons, est au plus

    1+2*(1+q*(q+2)+3*C(q,2)+C(q+2,2))+C(2q+2,2)
      = 8q^2+7q+6.

Cette construction est explicite et quadratique en nombre de profils ; elle ne prétend pas minimiser ce nombre.

## 3. Rigidité de S_q et de ses faces nulles (D)

Considérer soit S_q entier, soit une face obtenue en supprimant une coordonnée fixée à zéro. Dans les deux cas, au moins une des références disjointes I ne rencontre pas la coordonnée supprimée. Sur les indices libres, noter J' son complément. Le domaine considéré contient I et tous les échanges simples entre I et J'. Il contient les doubles échanges depuis n'importe quelle paire de I vers les paires du triplet J_0 restant dans J' (il en reste au moins deux éléments), ainsi que tous les doubles échanges depuis I_0 vers les paires de J'. Il contient aussi tous les profils de poids 2q sur les indices libres et le profil nul.

Pleine dimension : les différences entre le profil I et ses échanges simples donnent tous les vecteurs e_j-e_i pour i dans I et j dans J'. Ces vecteurs engendrent l'hyperplan de somme nulle (le graphe biparti complet est connexe). Le profil I, de somme q non nulle, complète cet espace. Ainsi la tranche considérée engendre tout l'espace des coordonnées libres.

Pour une forme linéaire booléenne sur ce domaine, les différences de coefficients entre I et J' appartiennent à {-1,0,1} par comparaison avec I. Deux coordonnées de I se comparent en utilisant le même j de J', et deux coordonnées de J' en utilisant le même i de I. Donc toutes les différences de coefficients sont dans {-1,0,1} ; ils sont tous égaux ou prennent deux niveaux alpha,alpha+1.

Il reste à interdire une répartition intermédiaire des niveaux (au moins deux hauts et au moins deux bas parmi les indices libres). Par rapport au support I, un échange simple peut accroître le nombre de hauts si I contient un bas et J' un haut, et le diminuer si I contient un haut et J' un bas. Lorsque les deux directions sont possibles, la variation entre les deux profils issus de I est au moins deux, contradiction avec la booléanité.

Si seule l'augmentation est possible, soit I ne contient aucun haut, soit J' ne contient aucun bas. Dans le premier cas, il existe au moins deux hauts dans J' et le double échange depuis I_0 vers cette paire augmente de deux. Dans le second, il existe au moins deux bas dans I et le double échange de cette paire vers une paire disponible de J_0 augmente de deux. Si seule la diminution est possible, le raisonnement est symétrique (I tout haut ou J' tout bas). L'absence des deux directions serait incompatible avec la présence des deux niveaux et des deux ensembles non vides. Ainsi les profils sélectionnés suffisent à exclure toutes les répartitions intermédiaires.

Si tous les coefficients sont égaux, les couches q et 2q imposent la forme nulle. Si un seul coefficient est haut, la pleine présence des échanges simples assure que la couche q sélectionnée contient à la fois un profil avec et un sans cette coordonnée ; on obtient une projection. Si un seul coefficient est bas, la même propriété impose la forme |a|/q-a_i. Or le nombre de coordonnées libres est au moins 2q+1 et tous leurs profils de poids 2q sont présents ; en omettant i, cette forme vaut 2. Elle est exclue.

Il ne reste que zéro et les projections. Une forme affine booléenne se ramène au cas linéaire par sa valeur au point nul et un éventuel changement de signe. Ainsi S_q et chacune de ses faces nulles sont de pleine dimension et rigides. Cette preuve vaut uniformément pour q>=2, indépendamment du choix des deux références disjointes et des paires et triplets spécifiés.

## 4. Extension du profil exact DYAD-14 à q>=2 et réduction de cardinal (D)

Prendre une liste quelconque q_b>=2, et remplacer les blocs complets de DYAD-14 par les blocs S_(q_b). Conserver n_b=2q_b+2, r=sum_b n_b, R=r+ceil(log2(t+1)), Q=ppcm_b q_b, B=1+Q*(R+1)!, N_i=B^i. Sur le produit X des S_(q_b), poser F(a)=sum_i N_i*a_i/q_(bloc(i)). Le spectre V=F(X) est entier et injectif par la même congruence et le même verrouillage que DYAD-14. Les matrices locales sont de pleine dimension (§3), donc le verrouillage impose r_R(V)=r.

Pour tout sous-anneau unitaire K des réels, soit u_K le nombre de blocs dont 1/q_b n'appartient pas à K. Le témoin à correction partagée de DYAD-14 reste valable : chaque quotient |a_b|/q_b appartient à {0,1,2}, et le quotient total H sur les blocs obstructifs appartient à [0,2u_K]. La minoration par budget correctif m<=s-1 reste également valable. En effet, sa preuve (DYAD-14 §5) n'utilise que la pleine dimension et la rigidité affine des blocs et de leurs faces nulles, les coefficients de F hors de K sur les blocs obstructifs, et l'indépendance des blocs dans le produit. Toutes ces hypothèses sont vérifiées par §3. La preuve du lemme des deux états couvre également un mélange de blocs entiers et de faces rigides. Les bases factorielles assurent le verrouillage pour toutes les représentations alternatives de taille <=R.

On obtient donc, sur le même spectre V pour tous les K :

    r_K(V)=r+ceil(log2(u_K+1)),
    |V|=produit_b |S_(q_b)| <= produit_b (8q_b^2+7q_b+6).

Le module 2 est désormais inclus : pour n=6 la tranche complète de parité paire a 32 profils, dont le profil tout-un de poids 6. Notre construction S_2 contient précisément les 31 profils de poids 0,2,4, et omet le profil tout-un afin de conserver H_b<=2. Ses faces nulles sont les tranches de parité paire à cinq coordonnées, déjà rigides. On obtient un spectre de 31 entiers distincts, de dimension réelle 6, de dimension entière 7, de dimension dyadique 6. Pour t blocs S_2, la dimension sur Z ou Z[1/b] avec b impair est 6t+ceil(log2(t+1)), tandis que sur Z[1/b] avec b pair elle est 6t. Il ne s'agit pas d'une preuve que six est la première dimension de séparation entre Z et Z[1/2] : la famille de pleine dimension P(2,5) donne aussi une obstruction, mais ne possède pas la propriété de faces utilisée ici.

Le théorème de localisation est inchangé dans sa formule dimensionnelle et étendu en domaine. Le cardinal de chaque bloc est maintenant quadratique au lieu de comporter le terme binomial C(2q+2,q). Les grandes bases de verrouillage ne sont pas réduites par ce procédé ; on ne déduit donc pas de borne améliorée sur l'amplitude maximale des valeurs.

| q | Coordonnées | Couche tronquée complète (0,q,2q) | S_q construit |
|---:|---:|---:|---:|
| 2 | 6 | 31 | 31 |
| 3 | 8 | 85 | 73 |
| 4 | 10 | 256 | 146 |
| 5 | 12 | 859 | 235 |
| 6 | 14 | 3095 | 330 |
| 8 | 18 | 43912 | 568 |
| 12 | 26 | 9658026 | 1236 |
| 16 | 34 | 2203961992 | 2160 |
| 32 | 66 | 7007092303604024776 | 8416 |
| 64 | 130 | 93627207254809778476711843125851256136 | 33216 |
| 128 | 258 | 22808389501945323521370235814932426617680529344732563728928741504415097247816 | 131968 |

Les tailles S_q du tableau proviennent du générateur de référence (deux ensembles contigus, paires et triplets choisis par ordre croissant). Les autres tailles sont des coefficients binomiaux exacts, et non une matérialisation des tranches complètes géantes.

## 5. Qualification (V)

Rejeu : node verification/boolean/verify_dyadic_sparse_rigid_blocks.js.
Certificat : results/boolean/dyadic_sparse_rigid_blocks.json.

Le vérificateur classe les formes linéaires booléennes sur les tranches complètes pour q=2..5, n=q+1..2q+2, en sélectionnant une base par élimination rationnelle exacte et en énumérant les sorties booléennes sur cette base. Il vérifie de même les S_q pour q=2..5 et toutes leurs faces nulles pour q=2..4. Le calcul des inverses est rationnel BigInt ; l'évaluation de petites sommes entières utilise Number uniquement après contrôle de la borne n^2*max(abs(coefficient))<=MAX_SAFE_INTEGER. Les identités d'inverse sont contrôlées directement. Pour q=2..5, tous les échanges de paires et toutes les colorations intermédiaires des indices sont contrôlés, sur le bloc entier et chacune de ses faces, indépendamment des tests de formes.

Les tailles S_q sont calculées par génération effective des supports jusqu'à q=128 pour les 12 modules du certificat, avec dénombrement des faces. Le banc ne classe pas toutes les formes pour les grands q ; la rigidité générale résulte de la preuve. Les produits [2], [2,2] et [2,3] sont testés exhaustivement pour les témoins numériques. Les produits [2,4,5] et [2,2,3,5] font l'objet de 64 profils déterministes chacun. Chaque sous-ensemble de blocs est testé comme ensemble obstructif pour le témoin partagé, même si ce sous-ensemble n'est pas réalisable par un anneau localisé. La minoration des dimensions n'est pas obtenue par énumération de toutes les représentations alternatives, mais par la preuve DYAD-14 sous les hypothèses vérifiées.

PASS_EXACT : 10760 formes candidates complètes, 11776 formes candidates sur domaines compacts et faces, 448847 évaluations, 50 bases de pleine dimension et 50 inverses vérifiés, 632 faces dénombrées, 35584 contrôles de variation des niveaux, 1402 échanges vérifiés, 3383 profils de produits, 3255 valeurs distinctes vérifiées exhaustivement, 14494 reconstructions exactes. Zéro assertion échouée.

## 6. Portée

Les seuils sont exacts pour les tranches complètes. La réduction quadratique est un majorant constructif et non un minimum ; les choix de références disjointes, de paires et de triplets sont méthodologiques. Les blocs compacts modifient les spectres mais conservent leurs profils exacts de dimension. Ce résultat ne résout pas la famille initiale V_t à sept coordonnées pour les t encore ouverts, ne minimise pas l'amplitude des valeurs et ne démontre aucun gain de coût en portes, mémoire totale, latence ou inférence IA. Aucun transfert externe réalisé. Référentiel normatif FEP inchangé ; relecture indépendante et antériorité bibliographique à établir.

Intégration : branche empilée sur DYAD-14 (0350fa1a5cd99fd5bad521db5cb61ee7247bde53) afin de préserver les lots antérieurs. #108 fusionnée au SHA d1574161169bed9185dd34e819e7048a2439ca34. Les PR dépendantes doivent être réconciliées et qualifiées sur main dans l'ordre de leurs dépendances.

