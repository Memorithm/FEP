# FEP — Niveau 1 : la conjecture P est fausse ; cardinaux pairs exacts jusqu'à K = 22

Référentiel : ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1. Aucune loi modifiée.
Fait suite à la [note sur les monoïdes pairs](FEP_niveau1_monoides_pairs.md) (PR #12), qui formulait la
conjecture P, et aux classifications des rangs K−3 et K−4 (PR #13 à #15).
Statuts : D = démonstration, DA = démonstration assistée par ordinateur, V = calcul fini exact,
C = conjecture.

## 1. Résultat principal (V)

La conjecture P affirmait ceci : pour K pair ≥ 8 et 2 ≤ r ≤ K−5, un élément de OP_K de rang r appartient
à M_K si et seulement si son noyau est admissible et son image est atteinte.

**Elle est fausse dès K = 16.** Les contre-exemples sont aux rangs K−5 et K−6 pour K = 16 et 18, et aux
rangs K−8 à K−5 pour K = 20 et 22. Le plus simple est un noyau admissible de rang 10 pour K = 16, que
M_16 ne réalise avec aucune image. Dans la notation où « | » marque une coupure f(i) ≠ f(i+1) et « . »
une absence de coupure, ses 16 rotations sont celles de

    . . | | . | . | | | | . | . | |      (positions 0 à 15)

Ce noyau a un bloc de trois points {0,1,2} et quatre blocs de deux points {4,5}, {6,7}, {11,12}, {13,14}.
Il est symétrique par rapport à l'axe qui passe par le centre 1 du triplet et son antipode 9.

Corrections qui en découlent dans la PR #12 (note `FEP_niveau1_monoides_pairs.md`) :

- les cardinaux « prédits » pour K = 16 à 22 (§4) sont faux. Les valeurs exactes sont au §3 ci-dessous ;
- la structure « rectangle plein jusqu'au rang K−5 » (§3, point 2) n'est vraie que pour K ≤ 14.

Claude était l'auteur de la PR #12 ; ces corrections sont donc aussi des autocorrections.

> **Complément.** La PR #22 ([obstruction universelle des noyaux pairs](FEP_niveau1_obstruction_noyaux_pairs.md)) démontre analytiquement (D) que deux de ces noyaux absents, aux rangs K−5 et K−6, le restent pour **tout** K pair ≥ 16. La réfutation de P vaut donc pour tous les modules pairs ≥ 16, et pas seulement pour ceux calculés ici.

## 2. Méthode et contrôles

Une transformation de rang r ≥ 2 préservant l'ordre circulaire s'écrit (D, I, t). D est l'ensemble des
coupures, I l'image, et t l'indice de f(0) dans I trié. Le bloc j (le bloc 0 contient 0) est envoyé sur
le point d'indice t+j mod r de I.

**Lemme (D).** Soit g un générateur injectif sur I. Alors g∘f a le même noyau D, l'image g(I) et un
indice t' qui ne dépend que de (I, t, g). Si g fusionne deux ou trois points consécutifs de I, d'indices
p, p+1, (p+2), alors g∘f a pour noyau D privé des coupures qui suivent les blocs p−t, (p−t+1) mod r. Son
image et son indice ne dépendent encore que de (I, t, g).

Preuve : la composition préserve l'ordre circulaire, la fibre non triviale de g est un triplet
consécutif, et f envoie le bloc j sur le point t+j. □

Ce lemme donne un programme dynamique exact rang par rang, sans énumérer les éléments. Pour chaque noyau
D, on calcule l'ensemble des (I,t) atteints : ce sont les « graines » venues des rangs r+1 et r+2, puis
leur clôture par les arêtes injectives. La clôture vaut tout l'ensemble dès que les graines touchent
chaque composante fortement connexe source du graphe des (I,t). On stocke alors un simple indicateur
« plein ». Programme : `verification/FEP_6.0_monoides/even_rank_dp.cpp`.

Contrôles (V) :

1. **Modules impairs.** Le programme redonne exactement la formule 18.2 du chapitre 18 pour K = 5, 7, …, 15.
2. **Modules pairs déjà énumérés.** Il redonne |M_K| et toute la distribution par rang pour K = 4, …, 14,
   en particulier |M_14| = 257 430 944 (énumération complète de la PR #12).
3. **Rangs hauts.** Il redonne les formules DA des PR #13 à #15 : 42K au rang K−3 et
   K(2K³+443K²−1804K+6880)/8 au rang K−4, pour K = 16 à 22.
4. **Énumération directe indépendante du rang K−5 pour K = 16.** Le programme historique
   `even_high_ranks.c` de la PR #12, qui fait un parcours en largeur sur les transformations elles-mêmes,
   donne `11:100855040`, exactement la valeur du programme dynamique. La conjecture P en prédisait
   11·3696·2928 = 119 040 768.
5. **Second programme pour le rang K−5.** `conjP_rank_K_minus_5.cpp` énumère tous les éléments de rang
   ≥ K−4, en déduit les graines et teste la couverture des composantes sources. Il retrouve les mêmes
   N(K, K−5) pour K = 10 à 22, ainsi que les mêmes noyaux absents ou incomplets.

## 3. Cardinaux exacts (V)

| K | \|M_K\| exact | ancienne prédiction sous P |
|---:|---:|---:|
| 14 | 257 430 944 | (énuméré) |
| 16 | 4 516 569 361 | 4 535 887 889 |
| 18 | 78 227 363 152 | 78 349 762 252 |
| 20 | 1 346 164 825 181 | 1 347 401 072 661 |
| 22 | 22 845 057 813 964 | 22 857 914 699 412 |

L'écart reste petit en proportion (0,4 % à K = 16, 0,1 % à K = 20). L'observation qualitative de la
PR #12, selon laquelle M_K pair remplit presque tout l'idéal de OP_K, n'est donc pas remise en cause.
La structure exacte, en revanche, l'est.

Rangs où le rectangle {noyaux admissibles} × {images atteintes} × r est plein :

| K | P vraie pour r ≤ | P fausse aux rangs | noyaux admissibles absents | noyaux présents incomplets |
|---:|---:|---|---|---|
| 10 | 5 = K−5 | (K−4 et au-dessus) | — | — |
| 12 | 7 = K−5 | (K−4 et au-dessus) | — | — |
| 14 | 9 = K−5 | (K−4 et au-dessus) | — | — |
| 16 | 9 | 10, 11 | 16 (r=10), 160 (r=11) | 416 (r=11) seulement |
| 18 | 11 | 12, 13 | 162 (r=12), 774 (r=13) | 864 (r=13) seulement |
| 20 | 11 | 12 à 15 | 20, 320, 1520, 2660 | 1220 (r=15) seulement |
| 22 | 13 | 14 à 17 | 352, 2618, 6644, 6776 | 1342 (r=17) seulement |

## 4. Ce qui survit : conjecture P′ (C)

Les calculs pour K ≤ 22 montrent que l'échec de P vient presque entièrement des **noyaux**.

**Conjecture P′.** Soit K pair ≥ 10.

1. Pour 2 ≤ r ≤ K−6, chaque noyau présent porte le rectangle complet :
   (D, I, t) ∈ M_K pour toute image atteinte I et tout t.
2. Pour r ≤ r*(K) = min(K−5, 2⌈K/4⌉+1), tous les noyaux admissibles sont présents.
   P est donc vraie exactement sur ce domaine.
3. Au rang K−5, il existe des noyaux présents incomplets dès K = 16.

Le point 2 est un ajustement sur K = 10 à 22, avec r* = 5, 7, 9, 9, 11, 11, 13. La forme
2⌈K/4⌉+1 suggère un effet de K mod 4, semblable à celui des rangs K−4 (PR #15). Elle doit être
confirmée pour K = 24 et 26. Le point 1 ramène la classification paire à deux questions séparées :
quels noyaux sont atteints, et quelles images sont atteintes.

## 5. Pourquoi un analogue pair du lemme 18.3 ne pouvait pas exister

En module impair, le lemme de mobilité 18.3 déplace librement les trous grâce aux K²(K−2)
transformations de rang K−2. En module pair, il n'y en a que 2K (théorème 17.3) : les T_b et les
idempotents P_b = T_(b+μ)∘T_b, qui contractent {b−1,b,b+1} en b et fixent tout le reste. Les P_b
n'autorisent qu'un mouvement local : un point marqué suivi de deux trous avance d'une case. Un intervalle
de trous de longueur ≥ 1 ne peut donc jamais être vidé par des P_b. Seuls les T_b vident des intervalles,
et ils réinsèrent toujours les trous de part et d'autre de l'antipode du centre contracté. Cette rigidité
antipodale ne se dissipe pas avec le nombre de trous. Les noyaux absents le montrent : le contre-exemple
du §1 est symétrique autour de l'axe centre-antipode. Un « lemme de mobilité pair » valable jusqu'au rang
K−5 était donc impossible. Toute démonstration future devra tenir compte de cette contrainte antipodale.

## 6. Reproduction

```sh
g++ -O2 -std=c++17 -o even_rank_dp verification/FEP_6.0_monoides/even_rank_dp.cpp
./even_rank_dp 16            # SHOWMISS=1 affiche les formes des noyaux absents
g++ -O2 -std=c++17 -o conjP verification/FEP_6.0_monoides/conjP_rank_K_minus_5.cpp
./conjP 16 5
gcc -O2 -o even_high_ranks verification/FEP_6.0_monoides/even_high_ranks.c
./even_high_ranks 16 5 28    # ~6 Go de mémoire, 2 minutes
```

Sorties : `results/FEP_6.0_monoides/even_rank_dp_K4-16.txt`, `even_rank_dp_K18-22.txt`,
`conjP_rank_K-5_K10-22.txt` et `even_high_ranks_K16_d5.txt`. Le programme dynamique prend moins d'une
minute jusqu'à K = 20. Les limites de mémoire viennent du graphe des (I,t), qui contient environ
r·binom(K,r) sommets.
