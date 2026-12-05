# Une question ternaire mixte améliore la reconstruction dès cinq feuilles

4 décembre 2026. Note de recherche pour FEP 6.0, référentiel de Tarek Zekriti. Elle prolonge la [preuve par coupures](BORNE_ADAPTATIVE_23_10.md) et la [PR 24](https://github.com/Memorithm/FEP/pull/24). Statut proposé : démonstration assistée par certificat fini. La relecture scientifique reste ouverte.

## Résultat

L’objet de l’article est le coût d’identification d’un parenthésage fixe. Pour K≥5, la dissociativité est héritée de l’opération 33 de Csákány et Waldhauser, à renommage et opposition près. La cible asymptotique est $2n+o(n)$. [Tables vérifiées, travaux connexes et obstacle au transfert de la pile](ANTERIORITE_ET_LECTURE.md)

Pour un arbre binaire fixe à n feuilles ordonnées et la loi ternaire $L(a,b)=a+\operatorname{sgn}(b-a)$, soit q(n) le coût optimal en interrogations adaptatives dans le pire cas. Une interrogation fixe les n phases et observe seulement la racine. Le modèle couvre la restriction FEP à {0,1,2} et K entier ≥ 5.

* Pour $1\le n\le11$, $q(n)=\lceil\log_2 C_{n-1}\rceil$, où $C_i$ est le nombre de Catalan.
* Pour tout $n\ge2$, $q(n)\le\lfloor43n/20\rfloor$. Dès $n\ge1280$, $q(n)\le\lfloor43n/20-2\log_2 n-4\rfloor$.
* Le [certificat Rust du 5 décembre](TAMARI_LECTURE_DOUZE.md) établit $q(12)=16$. Les seuls arguments de cette note donnaient $16\le q(12)\le17$.

Le premier écart avec la stratégie de coupure de la racine apparaît à n=5. Les seules nouvelles stratégies terminales nécessaires à la preuve globale portent sur cinq et huit feuilles.

## Pourquoi quatre questions suffisent à cinq feuilles

Un arbre à cinq feuilles peut avoir j=1,2,3,4 feuilles à gauche de la racine. Ces quatre familles ont respectivement 5,2,2,5 éléments. Si toutes les réponses avant l'identification de j dépendent exclusivement de j, chaque famille occupe un préfixe distinct de l'arbre de décision. Les profondeurs encore nécessaires après identification sont au moins 3,1,1,3. Dans un arbre de décision binaire de profondeur 4, cela réserverait au moins $8+2+2+8=20$ places sur 16. Cette obstruction s'applique même à des questions arbitraires sur j.

Le premier test de notre stratégie à quatre questions soumet le mot (0,2,0,1,2). Voici le nombre de parenthésages de chaque type pour les deux réponses.

| Feuilles à gauche, j | Réponse 1 | Réponse 2 |
|---:|---:|---:|
| 1 | 5 | 0 |
| 2 | 1 | 1 |
| 3 | 1 | 1 |
| 4 | 0 | 5 |

Chaque branche contient sept possibilités. Deux arbres de même coupure peuvent déjà avoir donné des réponses différentes. Les 12 questions conditionnelles suivantes, réparties entre les branches et déclarées dans le certificat, distinguent chaque possibilité en au plus trois consultations supplémentaires le long du chemin suivi. Trois questions en tout n'ont que huit suites de réponses pour 14 arbres.

## Certificats terminaux et insertion dans un grand arbre

Le [certificat](../../results/reconstruction/ternary_policies.json) décrit deux arbres de décision binaires par leurs questions en préordre. Un entier encode les n−1 premiers chiffres en base trois, avec les zéros initiaux. Le dernier chiffre est 2. On lit d'abord la branche de réponse 1 puis celle de réponse 2. Une branche s'arrête dès qu'il ne reste qu'un parenthésage candidat. Les 13 et 428 nœuds de décision des deux certificats sont tous vérifiés sur leurs candidats. Ils donnent des profondeurs maximales de 4 et 9 pour respectivement 14 et 429 parenthésages.

Chaque question locale se relève en une question globale par le §2 de la preuve par coupures. En particulier, sa dernière feuille vaut 2 et les seules réponses locales possibles sont 1 et 2. Un frère gauche rempli de 1 transmet la réponse. Lorsqu'il faut franchir un frère droit, on choisit sa phase constante pour que les deux réponses restent distinctes. Les phases du contexte ne dépendent que des coupures déjà identifiées.

## Récurrence et borne générale

Reprendre le coût alphabétique du §3 de la [preuve par coupures](BORNE_ADAPTATIVE_23_10.md), avec la possibilité de terminer par les certificats aux tailles 5 et 8. Noter G le coût ainsi construit. Chaque autre taille utilise les poids $G(j)+G(n-j)$. Le calcul exact donne les coûts suivants. La minoration par dénombrement est valable pour toute stratégie, puisqu'à question fixée chaque réponse est 1 ou la valeur de la dernière feuille.

| n | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Nombre d'arbres | 1 | 1 | 2 | 5 | 14 | 42 | 132 | 429 | 1430 | 4862 | 16796 | 58786 |
| Minoration | 0 | 0 | 1 | 3 | 4 | 6 | 8 | 9 | 11 | 13 | 15 | 16 |
| G(n) | 0 | 0 | 1 | 3 | 4 | 6 | 8 | 9 | 11 | 13 | 15 | 17 |

Pour la récurrence forte du §4 de la preuve par coupures, prendre $c=43/20$, $M=1280$, $N=2560$ et $U(n)=cn-2\log_2 n-4$. Le vérificateur contrôle $20G(n)\le43n$ pour $n<M$, puis $2^{20(G(n)+4)}n^{40}\le2^{43n}$ pour $M\le n\le N$. Pour $k<M$, choisir les longueurs de code positives et croissantes du même procédé, cette fois sous la contrainte

$$
2^{20(G(k)+1+l_k)}N^{40}\le 2^{43k}(N-k)^{40}.
$$

Leur masse de Kraft vaut $1\,008\,845/1\,048\,576$. La queue, de longueurs $1+\lfloor\log_2(k^2)\rfloor$, a une masse au plus $1/1279$. La somme est majorée par $1\,291\,361\,331/1\,341\,128\,704<1$. Le code alphabétique existe. Pour $n>N$ et $k=\min(j,n-j)<M$, le coût de la coupure et du petit fils est au plus $U(n)-U(n-k)$ par la contrainte précédente. Pour $k\ge M$, la marge $4+2\log_2(k(n-k)/n)$ couvre $1+l_k$. Cela clôt l'induction. Le coefficient optimal entre 2 et 2,15 reste ouvert.

| n | Borne calculée par coupures | Borne calculée avec les deux certificats |
|---:|---:|---:|
| 100 | 216 | 200 |
| 256 | 572 | 533 |
| 1024 | 2331 | 2177 |
| 2048 | 4678 | 4372 |

## Reproduction

Depuis la racine du dépôt, exécuter :

    python3 -B verification/reconstruction/verify_ternary_hybrid.py

Le vérificateur valide chaque partition des certificats, puis reconstruit chacun des 23 714 arbres jusqu'à onze feuilles avec un oracle utilisant une seconde implémentation de la loi par table littérale. Il compte 320 124 interrogations globales et contrôle la profondeur maximale à chaque taille. Il teste aussi 15 358 décodages de coupure autour du changement de code et rejoue les inégalités en entiers exacts. La preuve générale utilise l'induction ci-dessus. L'antériorité bibliographique du résultat spécifique à FEP reste à examiner.
