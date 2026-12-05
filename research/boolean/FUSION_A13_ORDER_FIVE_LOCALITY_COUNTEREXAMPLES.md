# FEP × Boole A13 — Obstruction à la saturation cyclique et réfutation du déficit universel unitaire

Note de recherche non normative, prolongeant [A12](FUSION_A12_ORDER_FIVE_SECTOR_METRICS.md). On conserve les longueurs minimales c(K,q), g(K,q) et Delta(K,q)=g-c, mesurées en générateurs élémentaires.

## 1. Résultat principal (V)

La conjecture générale Delta(K,q)<=1 est fausse. Deux contre-exemples exacts sont :

    c(27,5)=11, g(27,5)=13, Delta(27,5)=2 ;
    c(28,5)=12, g(28,5)=14, Delta(28,5)=2.

Ce sont les premiers contre-exemples dans les modules étudiés à l'ordre cinq (K=7..28, l'ordre étant absent pour K<=6). Ils ne sont pas déclarés premiers parmi tous les ordres supérieurs. Les exclusions à la longueur cyclique minimale et à la longueur suivante sont complètes. Les témoins locaux de longueur c+2 sont vérifiés par rejeu de la transformation entière. Ainsi sup_(K,q admissibles) Delta(K,q)>=2 ; on ne revendique aucune borne supérieure universelle nouvelle.

## 2. Borne analytique renforcée (D)

Poser m=floor(K/2), H=floor((K-1)/2) et M=K-H+1=m+2. Considérons un cycle de q points, q>=5, à enroulement +1 et longueur L<K/2. Les notations a_j,d_j,E_j(i),D_j(i) sont celles d'A12. En particulier

    0 < D_j(i) = d_j+E_j(i)-E_(j+1)(i) <= L,
    0 <= E_j(i) <= L-d_j.

Par A12, la somme des déplacements des q points est au plus q-2 à chaque lettre. Appelons maximale une lettre où cette somme vaut q-2. Deux configurations de déplacements seraient possibles : q-1 positifs et un négatif, ou q-2 positifs et deux immobiles. La seconde est impossible à l'horizon L<K/2 : dans le seul cas où deux points peuvent être immobiles, K pair, ils occupent le centre et l'antipode ; tous les autres points marqués se trouvent dans le demi-cercle positif, donc le demi-cercle négatif est vide, imposant un écart consécutif K/2>L. Une lettre maximale possède donc exactement un point négatif.

Si le point négatif est d'indice j, les q-1 points positifs consécutifs dans l'ordre circulaire sont contenus dans un arc entier de largeur H-1. Le complément de leur étendue est la somme des deux écarts qui encadrent le point négatif. On a ainsi

    D_(j-1)(i)+D_j(i) >= M.

Or cette somme est

    d_(j-1)+d_j+E_(j-1)(i)-E_(j+1)(i) <= L+d_j.

En conséquence, si d_j<M-L, la trajectoire j ne peut jamais être négative lors d'une lettre maximale. Elle y avance toujours de +1.

### 2.1. Inégalité du premier maximum (D)

Supposons de plus (q-3)L<K, de sorte qu'il existe au moins une lettre maximale (sinon la somme totale des déplacements serait <=(q-3)L<K). Poser B=(q-2)L-K. Par le majorant des déplacements, B>=0. Chaque lettre non maximale contribue au moins une unité à ce budget B. Il y a donc au plus B lettres non maximales.

Pour tout indice j, soit d_j>=M-L, soit sa trajectoire n'accumule de déficit que lors des lettres non maximales. Dans le second cas, son déficit final L-d_j est au plus 2B. D'où

    d_j >= D_min = max(1,min(M-L,L-2B)).

Avant la première lettre maximale, à la profondeur i<=B, chaque déficit est au plus 2i. Pour son point négatif j, l'inégalité sur les deux écarts donne

    d_(j-1)+d_j >= M-2B.

La somme des q écarts vaut K. Les q-2 autres sont au moins D_min. On obtient la condition nécessaire

    K >= M-2B+(q-2)*max(1,min(M-L,L-2B)).

Elle est analytique et indépendante du rang de la transformation entière. Elle ne s'applique qu'aux cycles d'enroulement +1 (ou -1 après réflexion), sous L<K/2 et (q-3)L<K. Lorsque q=5 et L<K/2, ces conditions sont automatiques pour tout cycle après normalisation du signe, par A12. Le certificat utilise donc cette inégalité pour exclure certains horizons d'ordre cinq avant toute exploration.

### 2.2. Saturation interdite aux ordres q>=5 (D)

Pour tout ordre q>=5 réalisable, on a la borne universelle

    c(K,q) >= floor(K/(q-2))+1.

Preuve. Un horizon inférieur à K/(q-2) est exclu par A12, puisque cet horizon est inférieur au demi-module. Si K/(q-2) n'est pas entier, la borne annoncée en découle. Sinon supposons L=K/(q-2). A12 impose |w|=1 ; on réfléchit si nécessaire. Toutes les lettres sont maximales puisque B=0. Si M>2L, aucune lettre maximale n'est possible (la somme des deux écarts est <=2L). Si M<=2L, on a D_min=M-L (positif), et la condition précédente impose

    K >= M+(q-2)(M-L) = (q-1)M-K,
    donc 2K >= (q-1)M.

Mais q-1>=4 et M>K/2, contradiction. Ceci exclut l'égalité. □

À q=5, la borne stricte floor(K/3)+1 améliore ceil(K/3) lorsque K est divisible par trois. L'inégalité du premier maximum permet aussi d'exclure certains horizons pour les autres résidus ; elle n'est pas présentée comme une formule exacte de c(K,5). Par exemple elle exclut L=9 pour K=26, L=9 pour K=27 et L=10 pour K=28, tandis que des horizons plus longs nécessitent encore un calcul ou un autre argument.

## 3. Quatre nouveaux minima exacts (V)

| K | c(K,5) | g(K,5) | Delta | Rang du témoin local |
|---:|---:|---:|---:|---:|
| 25 | 11 | 12 | 1 | 10 |
| 26 | 12 | 12 | 0 | 10 |
| 27 | 11 | 13 | 2 | 5 |
| 28 | 12 | 14 | 2 | 10 |

Les témoins ci-dessous sont des mots de centres, lus de gauche à droite modulo K.

| K | Témoin cyclique minimal | Témoin local minimal |
|---:|---|---|
| 25 | 15,16,17,18,0,0,0,0,7,8,9 | 14,15,17,18,19,22,0,6,7,9,10,11 |
| 26 | 15,16,17,18,19,24,0,0,1,6,7,8 | 20,21,22,3,3,3,10,11,12,13,18,19 |
| 27 | 17,18,19,24,25,0,4,5,10,11,12 | 17,18,19,20,21,4,25,9,9,10,11,12,16 |
| 28 | 14,18,19,20,21,2,3,4,5,10,11,12 | 16,17,18,19,20,0,22,26,7,8,9,10,11,12 |

Le certificat calcule les images de toutes les entrées, puis teste la période exacte cinq. Un témoin local doit avoir toute son image de période cinq ; aucune restriction au rang cinq n'est imposée. Les témoins locaux de rang dix ont deux cycles de cinq points. L'exclusion de K=28 à la longueur treize ne résulte donc pas d'un filtre qui aurait écarté les rangs multiples de cinq.

## 4. Certificat d'exhaustivité

Le parcours reprend l'automate des cinq déficits et les filtres locaux d'A12. Deux améliorations sûres sont utilisées :

* parmi les cinq rotations cycliques du quintuplet initial des écarts, ne garder que le représentant lexicographiquement minimal. Il s'agit d'un choix d'un autre point initial du même cycle et d'une conjugaison par translation, non d'une rotation du mot. Les transformations locales sont conservées sous cette conjugaison ;
* à chaque transition, imposer que l'augmentation de la somme des déficits soit au moins deux, conformément à A12. Ce contrôle par lettre renforce le seul contrôle cumulé de l'ancien banc.

Les horizons plus courts que ceil(K/3) sont exclus par A12 ; ceux rejetés par l'inégalité du §2.1 sont enregistrés séparément. Tous les autres horizons strictement inférieurs au témoin cyclique sont parcourus intégralement. Pour chaque horizon local de c à g-1 inclus, on parcourt toutes les racines normalisées, avec la fenêtre de rang et les relations rétrogrades de A12. Les relations de sortie autorisent les immobilités. Le filtre de chemins fermés de longueur cinq ne supprime que les points qui ne peuvent appartenir à aucun cycle périodique admissible. Le critère sectoriel utilise le budget de déficit restant. Aucune borne artificielle de chemins, d'états ou de rang n'est utilisée. Tous les horizons d'exclusion sont <=floor(K/2), y compris L=12 pour K=27 et L=13 pour K=28, donc les hypothèses du filtre sont respectées.

En particulier :

| K | Horizon local exclu | États marqués | Visites comprimées |
|---:|---:|---:|---:|
| 27 | 11 | 64187 | 4 |
| 27 | 12 | 877970 | 1729 |
| 28 | 12 | 572854 | 215 |
| 28 | 13 | 4914778 | 176294 |

Aucun terminal local n'est atteint. Une apparition de terminal ferait échouer le certificat. Les témoins locaux de longueur treize et quatorze sont ensuite rejoués indépendamment. Cela démontre les deux écarts exacts de deux lettres, et non une simple absence de témoin dans une recherche interrompue.

## 5. Rejeu et portée

Résultat exécuté : 4245 racines non canoniques écartées, trois horizons exclus analytiquement, 17203 racines canoniques, 7200 exclusions de racines par fenêtre de rang, 7342350 états marqués comptés avec multiplicité, 640 racines coaccessibles pour les exclusions locales, 179524 visites comprimées (153865 exclusions, 578 doublons), 178884 extensions, 179524 contrôles de cohérence marquée, huit témoins rejoués (97 lettres), zéro assertion échouée.

Rejeu : node verification/boolean/verify_order_five_locality_counterexamples.js. Certificat : results/boolean/order_five_locality_counterexamples.json. Les résultats du §2 sont D ; les minima du §3 sont V. Les contre-exemples réfutent la conjecture générale Delta<=1, pas les théorèmes d'ordre 2,3,4. Une nouvelle question est de savoir si le déficit est uniformément borné, et s'il est non borné pour un ordre fixe. Aucune conclusion asymptotique n'est tirée des deux contre-exemples. Le choix de normaliser les rotations de gaps et d'étudier les horizons successifs est méthodologique. Le coût des exclusions croît encore avec K ; aucun résultat universel de localité à l'ordre cinq, aucun entraînement IA ni transfert externe. Référentiel normatif inchangé ; relecture indépendante et antériorité bibliographique non établies.
