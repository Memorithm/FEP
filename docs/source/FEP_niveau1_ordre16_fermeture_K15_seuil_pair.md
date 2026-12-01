# FEP — Seuil binaire exact des cycles pairs et fermeture intégrale de l'ordre 16 pour K≥15

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0 niveau 1, 2026-12-01. Suite des PR #43–48. D : démonstration ; DA : démonstration par certificat exact ; V : recoupement fini. Recherche exclusivement algébrique des briques élémentaires. Loi de phase et noyau consolidé inchangés.

## 1. Résultats (D/DA)

Soit B=B_4=E_(T_4) N_16 l'évaluation entière symétrisée de l'arbre parfait à 16 feuilles ; V=Z^K, W=ker epsilon, L=im B, H=L∩W, G=W/H. La PR #35 donne V/L≅Z/16!Z ⊕ G et 15!G=0.

**Théorème A.** Pour tout K pair≥4 :

rang_F2(B/4)=0 si K≤14, et K/2−1 si K≥16.

Donc a_4(K)≥3 pour K pair≤14, et a_4(K)=2 exactement pour tout K pair≥16. L'annulation modulo 8 est universelle pour les six cycles pairs de 4 à 14, mais pas pour les cycles 18 et 22. Le seuil exact pair de valuation 2 est 16. Les valuations supérieures pour les petits cycles ne sont pas déterminées ici.

**Théorème B.** Pour les modules K=18 et K=22, les valuations binaires de G sont (2 répété m−1 fois, 3 répété m fois), avec m=K/2. Les composantes impaires sont données par la PR #48. Leurs facteurs de Smith complets sont :

- K=18 : (4 répété 8 fois, 8 répété 8 fois,72,16!).
- K=22 : (4 répété 10 fois, 8 répété 10 fois,88,16!).

Avec les PR #44,47,48, la classification intégrale de B est donc achevée pour **tout K≥15 sans exception**. Poser d=gcd(K,638512875). Pour K impair≥15, Smith(B)=(2 répété K−2 fois,2d,16!). Pour K=2m pair≥16, Smith(B)=(4 répété m−1 fois,8 répété m−1 fois,2^a d,16!), a=min(11,v_2(K)+2).

Les caractérisations des réseaux images des PR #44 et #47, justifiées par égalité d'indices, s'appliquent maintenant sur ces domaines complets. Le module 4 est déjà classifié par la formule factorielle de la PR #32. Seuls K=5..14 demeurent ouverts dans cette classification à l'ordre 16.

## 2. Spécialisation exacte du certificat modulo 8 (DA)

La PR #45 a démontré la divisibilité par 4 sur le cycle pair (PR #43) et les contraintes antipodale et de somme du demi-cycle sur B/4 modulo 2. Son certificat calcule la forme universelle de la coordonnée 0 modulo 8 dans un quotient polynomial pondéré : pour un multi-indice alpha, le coefficient ordinaire est réduit modulo 2^max(0,3−sum v_2(alpha_j!)). Les monômes de valuation pondérée au moins 3 disparaissent. La spécialisation à des formes linéaires d'étiquettes de carré nul donne alors une congruence exacte modulo 8.

Le nouveau vérificateur reproduit la partie du certificat qui calcule q_(4,0). Il retrouve 2784 monômes, chacun de coefficient 4 dans la base des puissances divisées modulo 8. En effet, multiplier le coefficient ordinaire par prod alpha_j! donne le coefficient en puissances divisées ; dans la classe non nulle de valuation 2, les facteurs impairs des factorielles sont sans effet. On passe au coefficient binaire 1 par l'isomorphisme additif 4Z/8Z→F_2. La division par 4 est donc appliquée à des classes effectivement divisibles par 4, non par inversion dans Z/8Z.

Chaque monôme possède le facteur S^[3] (exactement trois occurrences d'augmentation), et les exposants du générateur de fenêtre A sont 0,1,2 ou 3. Tous les exposants des autres générateurs sont entre 0 et 3. Dans l'algèbre des puissances divisées modulo 2, spécialiser X_(a,b) à x_(am+b mod K), S à sum_i x_i et A à sum_(i=1)^(m−1) x_i. Les collisions d'indices sont traitées exactement : la multiplication x^[r] x^[s] est nulle si r et s ont un bit commun, et vaut x^[r+s] sinon, par Lucas. Cette règle s'applique également aux puissances divisées des sommes, dont les coefficients de chaque multi-indice admissible valent 1.

L'algorithme regroupe d'abord les termes selon l'exposant de A après retrait du facteur commun S^[3]. Il spécialise les coordonnées locales avec la règle des bits, puis multiplie chaque groupe par l'expansion de A^[d]. Après addition des quatre groupes, il multiplie la forme restante par l'expansion complète de S^[3]. Ce regroupement est une factorisation dans l'algèbre des puissances divisées : aucun terme de la spécialisation exhaustive n'est omis. Les deux masques d'exposants sont codés par un entier exact inférieur à 2^44 pour K≤22. L'absence de retenue dans les deux masques est exactement la condition de multiplication non nulle modulo 2 ; le XOR des coefficients est représenté par insertion ou suppression dans un ensemble.

Pour une entrée de base ayant multiplicités alpha de somme 16, le coefficient de x^[alpha] dans la forme finale est exactement la coordonnée 0 de B/4 modulo 2 : spécialiser chaque x_i à la somme des variables d'étiquettes portant i et extraire le produit de toutes les variables. Cette égalité, démontrée dans les PR #43–44, reste vraie pour les entrées à répétitions.

Résultats exhaustifs :

| K | Monômes non nuls de coordonnée 0 | Orbites de multisets non nulles | Rang |
|---:|---:|---:|---:|
| 4 | 0 | 0 | 0 |
| 6 | 0 | 0 | 0 |
| 8 | 0 | 0 | 0 |
| 10 | 0 | 0 | 0 |
| 12 | 0 | 0 | 0 |
| 14 | 0 | 0 | 0 |
| 16 | 52480 | 6848 | 7 |
| 18 | 250040 | 57784 | 8 |
| 20 | 667904 | 159656 | 9 |
| 22 | 1463032 | 354047 | 10 |

Pour K≤12, la forme est déjà nulle dans les quatre groupes après collision des coordonnées. Pour K=14, la forme intermédiaire après spécialisation de A possède encore 1864 monômes ; la multiplication par S^[3] les annule tous modulo 2. Cette différence est un constat algébrique exact à ce stade de la factorisation, pas une classification de tous les mécanismes de l'annulation aux petits modules.

Pour retrouver le rang, on groupe les monômes non nuls en orbites de rotation. Pour chaque représentant, les coefficients de ses rotations reconstituent toutes les coordonnées de sa colonne. Le PGCD cyclique des polynômes de colonnes et de X^K−1 donne la dimension de l'idéal image modulo 2. Le vérificateur imprime les témoins qui diminuent le degré du PGCD. Pour K=16,18,20,22, le PGCD final est (1+X)(1+X^m), de degré m+1. Pour K≤14, aucune colonne non nulle n'existe. En combinant avec le certificat universel et les témoins adjacents de la PR #45 pour K≥24, on obtient le théorème A. □

## 3. Deux derniers certificats d'indice binaire (D/DA)

Le réseau candidat C⊆W de la PR #48 est défini, pour le réseau normalisé H/4, par les congruences u_i=u_(i+m) mod 2, sum_(i<m) u_i=0 mod 2, M(u)=0 mod 2^(a−2), a=min(11,v_2(K)+2). L'inclusion H/4⊆C vaut universellement pour les cycles pairs par les PR #43,45,47.

Les deux premières contraintes donnent l'indice 2^m dans W, la troisième apporte 2^(a−3). Ainsi [W:C]=2^(m+a−3). Pour K=18 et K=22, v_2(K)=1, donc a=3 et [W:C]=2^m.

Comme dans la PR #48, on réduit H/4 modulo 512, puisque (15!/4)W⊆H/4 et v_2(15!/4)=9. Le divisé de chaque colonne est évalué en calculant B modulo 2048, puis en divisant les représentants multiples de 4. Le contraste obtenu par soustraction de 16!e_0 a les mêmes coordonnées modulo 512 après division. Les colonnes et leurs rotations sont exprimées dans la base e_i−e_0 de W.

Au module 18, les trois témoins suivants suffisent :
- (0,0,0,5,6,6,6,7,8,9,10,11,13,15,16,17) ;
- (0,1,3,4,5,7,7,8,9,9,9,10,11,15,17,17) ;
- (0,0,0,3,4,5,6,6,6,7,8,10,12,14,16,17).

Au module 22, deux témoins suffisent :
- (0,0,0,7,8,8,8,9,10,11,12,13,15,19,20,21) ;
- (3,4,4,5,6,7,8,9,10,12,13,15,15,18,20,21).

Les premiers témoins aux deux modules sont fournis par la spécialisation exhaustive du §2. Les autres ont été obtenus par exploration de multisets et sélection selon l'indice. Le premier témoin du module 18 donne le support binaire {0,6,7,8,9,15,16,17}, et celui du module 22 donne {0,10,11,21}, exactement comme le prédit le certificat formel. Ils ont été recalculés indépendamment, avec tous les autres témoins, par les sous-ensembles d'étiquettes modulo 2048.

La réduction de Smith exacte sur Z/512, par pivots de valuation minimale, unités et opérations élémentaires, donne :

| K | Lignes témoins avec rotations | Valuations du réseau normalisé | Indice |
|---:|---:|---|---:|
| 18 | 54 | 0 répété 8, 1 répété 9 | 2^9 |
| 22 | 44 | 0 répété 10, 1 répété 11 | 2^11 |

Ces indices coïncident exactement avec l'indice du réseau candidat. L'inclusion des témoins dans H/4, puis dans C, est donc une égalité modulo 512. La composante binaire de G est obtenue en ajoutant 2 à toutes les valuations normalisées. La PR #48 donne d=9 pour K=18 et d=11 pour K=22 ; la recomposition primaire et le facteur terminal 16! concluent le théorème B. □

## 4. Qualification et limites

Deux nouveaux vérificateurs effectivement exécutés :

- `node verification/FEP_6.0_niveau1_voies/verify_perfect16_small_even_divided_rank.js` : 309444783 paires de produits formels compatibles avec les valuations, 3826599 produits survivants, 88235648 tentatives de produits lors des spécialisations, dix rangs exacts.
- `node verification/FEP_6.0_niveau1_voies/verify_perfect16_binary_K18_K22.js` : cinq relectures indépendantes par sous-ensembles étiquetés, 74055 états, 195386840 contributions modulaires, deux réductions primaires de Smith exactes.

Les deux vérificateurs ont réussi toutes leurs assertions. Les résultats complets sont enregistrés sous results/FEP_6.0_niveau1_voies/ avec les mêmes noms et l'extension .txt. L'hypothèse de la fin de la PR #48 selon laquelle K=18 et 22 pourraient présenter une annulation modulo 8 est réfutée par des témoins explicites. La sélection initiale des témoins n'avait pas été suffisante pour atteindre les indices aux deux modules ; la spécialisation exhaustive, suivie d'une recherche ciblée de multiplicités triples, a résolu cette difficulté.

Les vérifications de rang sont exhaustives sur les formes normales modulo 8 pour K pair 4..22 ; elles ne sont pas une énumération de toutes les colonnes sur les entiers. La classification intégrale des petits modules 5..14 reste ouverte. Aucune affirmation n'est faite sur les valeurs exactes de a_4(K) au-delà de la borne a_4≥3 sur les petits cycles pairs. Pour K impair 5..13, la PR #44 donne a_4≥2 ; le relèvement à la précision suivante demeure à étudier. Le choix de factoriser les puissances divisées par S^[3] et de certifier l'indice via des témoins ciblés constitue une décision de méthode de recherche. Aucun workflow CI exécuté, PDF cumulatif inchangé, antériorité bibliographique non établie.

Sources primaires : [puissances divisées modulo 4](FEP_niveau1_puissances_divisees_mod4.md), [opérateurs divisés](FEP_niveau1_ordre16_operateurs_divises.md), [symétrie antipodale](FEP_niveau1_ordre16_symetrie_antipodale_mod8.md), [moment renforcé](FEP_niveau1_ordre16_moment_renforce.md), [fermeture ternaire et petits pairs](FEP_niveau1_ordre16_fermeture_ternaire_petits_pairs.md).

Prochaine priorité : calcul exact des réseaux primaires des dix modules 5..14. Les nouvelles annulations aux petits modules pairs doivent être étudiées à des précisions supérieures, sans supposer que les formules des grands cycles s'y appliquent. Recherche exclusivement algébrique.
