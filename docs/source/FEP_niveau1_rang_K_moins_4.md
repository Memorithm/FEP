# FEP — Monoïdes pairs, rang K−4 : cycles de deux paires de trous

> **Mise à jour :** les conjectures du §2 (N, J et histogrammes H/G) sont désormais démontrées (DA) pour tout K pair≥16 dans [la classification complète du rang K−4](FEP_niveau1_rang_K_moins_4_complet.md). La présente note conserve la preuve analytique de la famille générique et l'historique des calculs. La conjecture P et les rangs inférieurs restent ouverts.

Référentiel de ZEKRITI TAREK, release 1.0, niveau 1. Suite des PR #12 et #13. Aucune loi modifiée. D = démonstration, DA = démonstration assistée, V = calcul fini exact, C = conjecture.

## 1. Énumération exacte par conjugaison (V)

Pour K pair, partir de T_0 et ne conserver que les transformations dont le nombre de trous h est au plus 4. Par covariance, toutes les autres transformations de ces rangs sont des conjuguées circulaires de celles ainsi obtenues. Si le triplet {b−1,b,b+1} contient p points occupés, le nombre de trous du successeur est h+max(p−1,0). Lorsque h≥3, il suffit donc de tester les centres situés à distance ≤1 d'un trou ; lorsque h=2, tester tous les centres.

Un représentant de conjugaison se calcule en alignant en 0 un des centres de triplets entièrement fusionnés par f et en prenant le minimum des applications ainsi obtenues. Tout représentant rencontré comporte un tel triplet centré en 0 (premier générateur). L'alignement d'un triplet suffit donc à obtenir une canonicalisation complète. Le nombre d'éléments de l'orbite est le plus petit s>0 tel que R_s f R_−s=f. On additionne ces nombres pour obtenir le cardinal global, sans stocker les transformations conjuguées.

Pour les couples noyau-image, utiliser la même canonicalisation, cette fois sur le couple de masques (coupures manquantes, trous). La somme des tailles des orbites des applications associées, divisée par la taille de l'orbite du couple, donne le nombre d'applications de ce couple. Toutes les clés sont comparées intégralement, sans approximation par signatures.

Un couple atteint porte un groupe local si et seulement si son image est un transversal du noyau : dans ce cas toutes ses applications restreintes à l'image sont des permutations, une puissance d'une application donne l'idempotent de ce couple, et tous ses éléments sont inversibles dans la classe, avec cet idempotent pour neutre. Sinon aucune application de ce couple ne peut être idempotente et il ne porte pas de groupe. Ainsi le programme distingue les multiplicités des couples H de celles des groupes locaux.

Calculs réalisés sur les 27 modules pairs K=12,14,...,64. Les résultats K=12..22 reproduisent la PR #12. Le code C++17 est un outil de vérification, non une nouvelle implémentation du noyau.

## 2. Conjectures de dénombrement (C)

Pour tout K pair≥16, conjecturons

N(K,K−4) = K(2K³+443K²−1804K+6880)/8,
J(K,K−4) = K(K+77)/2.

La première formule a été déterminée par interpolation de N/K sur K=16,18,20,22 puis contrôlée sur les 21 autres modules pairs de 24 à 64. La seconde, proposée dans la PR #12, est confirmée sur le même domaine. Aucune de ces concordances ne constitue une preuve.

En posant m=K/2 et r=K−4, les histogrammes suggèrent aussi les lois suivantes (C). H_s est le nombre de couples noyau-image atteints contenant exactement s transformations ; G_s est le nombre de ces couples qui portent un groupe d'ordre s. Pour K≥16, seuls les indices énumérés sont supposés non nuls.

| Condition | H_1 | Autres H_s |
|---|---:|---|
| m pair | 1720m | H_(r/4)=8m²(m+45), H_(r/2)=271m² |
| m=1 mod 4 | 1720m | H_(r/2)=m²(4m+447), H_r=2m² |
| m=3 mod 4 | 1720m | H_(r/2)=m²(4m+451) |

| Condition | G_1 | Autres G_s |
|---|---:|---|
| m pair | 104m | G_(r/4)=2m(m+16), G_(r/2)=13m |
| m=1 mod 4 | 104m | G_(r/2)=m(2m+43), G_r=2m |
| m=3 mod 4 | 104m | G_(r/2)=m(2m+45) |

Les formules sont concordantes pour tous les modules testés de 16 à 64. Les exceptions K=12 et 14 sont conservées dans les résultats bruts. Le calcul du cardinal N à partir de ces histogrammes est N=sum_s s H_s et donne le même polynôme dans les trois cas. Les histogrammes complets ne sont pas démontrés.

## 3. Théorème des deux paires séparées (D)

Soit K=2m≥18, r=K−4 et 5≤d≤m−4. Sur le cycle C_K considérons l'image I=C_K\H avec H={−1,1,d−1,d+1} (mod K). Le plus grand groupe local de M_K dont l'image est I a exactement l'ordre suivant :

- r/4 si m est pair ;
- r si 2d=m+1 et m=1 mod 4 ;
- r/2 dans les autres cas.

Par rotation, le résultat vaut pour toutes les images translatées. Ce théorème ne classifie pas les configurations exceptionnelles de quatre trous.

### 3.1 Existence d'un idempotent sur I

Pour tout b, P_b=T_(b+m)∘T_b est l'application qui envoie b−1,b,b+1 sur b et fixe tous les autres points. Cela résulte de l'opposition des deux pas vers des centres antipodaux ; les points du triplet sont tous envoyés en b, et les autres retrouvent leur valeur. P_b est donc idempotent. Les triplets centrés en 0 et d sont disjoints. Leur produit e=P_d∘P_0 fixe exactement I, est idempotent et possède le rang r.

### 3.2 Graphe des images de rang constant

Un générateur est injectif sur I si et seulement si son triplet contient au moins deux trous. Comme les deux paires sont séparées (distance minimale entre leurs trous égale ou supérieure à 3), les seuls centres possibles sont ceux des paires.

Pour des centres a et a+d, avec 5≤d≤m−4, l'application T_a transforme les centres des paires en a+m et a+d−1. L'écart court orienté, en repartant du second centre, devient d'=m−d+1, encore dans [5,m−4]. Appliquer ensuite T_(a+d−1), sans retourner en arrière, produit les centres a+m−1 et a+d+m−1. Deux pas non rétrogrades correspondent donc à une translation q=m−1. La transition inverse sur l'image est celle de centre antipodal : les deux trous initialement voisins du centre sont absents, donc le générateur et son antipodal s'annulent point par point sur les états occupés. Le graphe des images de cette famille est fini, chaque sommet a deux voisins distincts, et les arêtes portent des bijections inverses ; sa composante est un cycle. Un parcours fermé se réduit, après suppression des allers-retours, à un nombre entier de tours du cycle, dans un sens ou l'autre.

### 3.3 Cas d≠d'

Les ensembles de deux paires ont une origine orientée unique car l'écart d est strictement inférieur à m ; aucune translation non nulle ne fixe un tel ensemble. Le retour à I exige donc un nombre pair de pas, et le nombre de blocs de deux pas dans un tour est L=2m/gcd(2m,m−1).

Sur l'image I, la composition de deux pas suivie de la rotation de coordonnées −q est une permutation circulaire. Le point 0 est envoyé par les deux pas sur 1, puis par la rotation sur m+2 (mod 2m). L'indice de ce point dans la liste croissante des positions occupées commençant par 0 est m−1 : les trois trous 1,d−1,d+1 précèdent m+2, et le trou 2m−1 le suit. Le décalage circulaire induit vaut donc s=m−1 modulo r.

Par covariance les blocs de deux pas successifs ont le même décalage relatif. Après L blocs, la rotation de coordonnées totale est nulle modulo K ; la permutation sur I a pour décalage Ls modulo r. Son ordre vaut r/gcd(r,Ls).

Si m est pair, L=2m et gcd(r,Ls)=2 gcd(m−2,m(m−1))=4. Si m est impair, L=m et gcd(r,Ls)=2 (m−2 impair et premier avec m et m−1). D'où les ordres r/4 et r/2.

### 3.4 Cas central 2d=m+1

Ici m est impair. Un seul pas T_0 transforme les centres 0,d en d−1,m ; c'est une translation q'=(m−1)/2 de la configuration initiale. Un tour nécessite L'=2m/gcd(2m,q') pas. Le point 0, après T_0 et la rotation de coordonnées −q', devient 2m−q'. Son indice dans I est 2m−q'−3, d'où le décalage s'=1−q' modulo r.

Le décalage d'un tour est L's' modulo r. Comme m−2=2q'−1, gcd(m−2,1−q')=1 et gcd(m−2,m)=1. Si m=1 mod 4, q' est pair, L'=m et s' impair : gcd(r,L's')=1. Si m=3 mod 4, q' est impair, L'=2m et gcd(r,L's')=2. D'où les ordres r et r/2.

### 3.5 Passage des circuits aux groupes

Tout élément d'un groupe local d'image I est représenté par un mot qui permute I. Chaque préfixe de ce mot est injectif sur I (une fusion serait irréversible). Il décrit donc un circuit du graphe précédent. Les restrictions possibles sont des puissances de la permutation d'un tour, et leur groupe cyclique majore fidèlement tout groupe local d'image I.

Réciproquement, soit w le mot d'un tour et e l'idempotent du §3.1. La transformation e∘T_w∘e a image I et noyau égal à celui de e ; sa restriction à I est exactement la permutation d'un tour. Ses puissances forment un groupe local dont le neutre est e, et dont l'ordre atteint celui calculé ci-dessus. □

## 4. Corollaire global (D + DA)

Pour K≥18 avec K=2 mod 8, m=1 mod 4 et d=(m+1)/2 satisfait 5≤d≤m−4. Le théorème fournit un groupe d'ordre K−4. La borne universelle K−4 de la PR #13 est donc atteinte :

max{|G|: G groupe local de M_K}=K−4 pour K≥18, K=2 mod 8.

Cette égalité est une conséquence du théorème analytique et de la majoration DA du rang K−3. Pour les autres classes de K mod 8, le maximum global reste ouvert. Les groupes observés à d'autres images ne sont pas tous expliqués par ce théorème. En particulier, les conjectures des §2 et P restent ouvertes.

## 5. Reproduction et statut

- `g++ -O3 -std=c++17 verification/FEP_6.0_monoides/rank4_groups.cpp -o rank4_groups`
- `./rank4_groups 12 64` : énumération exacte par conjugaison, 27 modules. Sorties rank4_groups_K12-64.txt. H et groups comptent des couples, pas des éléments individuels.
- `python3 verification/FEP_6.0_monoides/verify_generic_rank4.py` : contrôle indépendant du théorème, sur les 300 configurations séparées K=18..64 et 204 configurations frontières/centrales K=66..200, soit 504 certificats, sans échec.
- Les limites de l'énumérateur sont explicites : K≤126 (encodage des positions dans des octets), et la plage effectivement exécutée est K≤64. Aucune prétention de complexité optimale.

L'étape suivante est la classification des configurations exceptionnelles de quatre trous (paires proches ou près de l'antipode) puis la preuve des histogrammes, et l'étude de la mobilité après perte supplémentaire de rang pour P. La convergence asymptotique du cardinal pair et l'antiassociativité universelle restent ouvertes. Les résultats sont destinés au manuel unique ; le PDF cumulatif n'est pas modifié dans ce commit. La nouveauté bibliographique du théorème n'est pas établie.
