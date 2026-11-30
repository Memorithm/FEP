# FEP — Monoïdes pairs : calcul exact K=14 et structure noyau-image

> **Correctif (30 novembre 2026).** La conjecture P du §3 est **fausse** dès K=16, aux rangs K−5 et K−6, et les cardinaux prédits du §4 sont donc inexacts. Valeurs exactes jusqu'à K=22 et conjecture révisée P′ : [la conjecture P est fausse](FEP_niveau1_conjecture_P_refutee.md). Le texte ci-dessous est conservé pour l'historique ; ses énoncés pour K ≤ 14 restent exacts.

30 novembre 2026. Référentiel de ZEKRITI TAREK, release 1.0, niveau 1. Aucune loi modifiée.
Complète [le positionnement OP_K](FEP_niveau1_positionnement_OP.md) (PR #11) et le chapitre 18.
Statuts : V = calcul fini exact, C = conjecture appuyée par des calculs, D = démonstration.

## 1. Correctif

Après le chapitre 18, Claude avait suggéré que M_K pair resterait à environ 60 % de l'idéal de rang ≤ K−2 de OP_K (valeurs K=6, 8, 10). **C'est faux.** Les nouvelles valeurs réfutent un plafond uniforme de 60 % et suggèrent que la part paire pourrait tendre vers 1. Cette limite reste à démontrer. La suggestion de génération idempotente uniforme était également fausse en module pair, comme le montre le théorème de la PR #11.

## 2. Cardinaux exacts (V)

L'énumération complète, menée avec un autre programme que celui de la PR #11, redonne les valeurs K=6 à 12. Elle ajoute aussi K=13 et K=14.

| K | \|M_K\| | idéal OP_K de rang ≤ K−2, plus l'identité | part |
|---:|---:|---:|---:|
| 10 | 554 771 | 922 781 | 0,601 |
| 12 | 13 178 905 | 16 223 209 | 0,812 |
| 13 | 62 724 702 | (formule 18.2 retrouvée exactement) | |
| 14 | 257 430 944 | 280 813 457 | 0,917 |

Pour K=14, voici la distribution par rang : 2:16 562, 3:397 488, 4:4 008 004, 5:20 040 020, 6:54 108 054, 7:82 402 320, 8:69 147 232, 9:27 079 164, 10:231 469, 11:588, 12:28.

## 3. Structure observée en module pair (V pour K ≤ 14, C au-delà)

Dans OP_K, la classe de Green H d'un couple (noyau D, image I) de rang r contient r éléments. Pour chaque rang, l'énumération compte les couples (D, I) présents dans M_K et le nombre d'éléments de chaque couple. Sorties : `results/FEP_6.0_monoides/even_monoid_stats_K4-14.txt`.

1. **Noyaux.** Chaque noyau présent est admissible, comme en module impair. Pour r ≤ K−5, tous les noyaux admissibles sont présents.
2. **Rectangle plein jusqu'au rang K−5.** Pour 2 ≤ r ≤ K−5, les éléments de rang r forment exactement le produit {noyaux admissibles} × {images atteintes}. Chaque couple porte sa classe H complète, soit r éléments. Il en résulte que N(K,r) = r · A(K,r) · J(K,r). Ici A est le nombre de parties admissibles du chapitre 18 et J(K,r) le nombre d'images de rang r.
3. **Rangs hauts.** Au rang K−2, il y a 2K éléments (théorème 17.3). Au rang K−3, il y en a 42K, tous de multiplicité 1, pour K = 12 à 22. Au rang K−4 apparaissent des multiplicités intermédiaires (4 pour K=12, 5 pour K=14), puis des couples absents. C'est la seule zone où la parité change vraiment la structure.
4. **Images.** J(K,r) se calcule sans énumérer le monoïde, par un parcours sur les parties : l'image d'un mot s'obtient en appliquant les T_b à des ensembles. Pour K ≤ 22, toutes les parties sont des images jusqu'à un rang proche de K/2. Par exemple, K=22 donne 11:705 432/705 432 et 12:646 085/646 646. Au-delà, J décroît. Pour K = 12 à 22, le rang K−3 compte exactement 7K images. Pour K = 16 à 22, le rang K−4 compte K(K+77)/2 images. Sortie : `even_images_K4-22.txt`.

Conséquence : pour r < K/2 et J(K,r) = binom(K,r), M_K contient **toutes** les applications de rang r de OP_K, quelle que soit la parité.

**Conjecture P (C).** Pour K pair ≥ 8 et 2 ≤ r ≤ K−5, un élément de OP_K de rang r appartient à M_K si et seulement si son noyau est admissible et son image appartient à l'ensemble des images atteintes.

## 4. Cardinaux pairs prédits (C)

Les rangs ≥ K−4 se calculent exactement par un parcours restreint : le rang ne croît jamais le long d'un mot. On combine ces rangs exacts avec la conjecture P pour les rangs ≤ K−5. La formule redonne exactement les énumérations pour K=10, 12 et 14.

| K | \|M_K\| prédit | part de l'idéal OP |
|---:|---:|---:|
| 16 | 4 535 887 889 | 0,943 |
| 18 | 78 349 762 252 | 0,959 |
| 20 | 1 347 401 072 661 | 0,978 |
| 22 | 22 857 914 699 412 | 0,988 |

Ces résultats suggèrent, sans le démontrer, une croissance de M_K pair équivalente à celle de OP_K, en (K/2)·binom(2K,K). La localisation de l'effet de parité aux rangs ≥ K−4 et aux images de rang élevé est observée sur les domaines calculés ; son extension générale reste conjecturale.

## 5. Questions ouvertes

- Démontrer la conjecture P. La difficulté est de trouver un substitut au lemme de mobilité des trous (18.3) quand les éléments de rang K−2 sont rigides.
- Caractériser les images atteintes en module pair. Il faut expliquer le premier rang déficitaire, qui est irrégulier : 4, 4, 6, 8, 8, 8, 10, 12 pour K = 8, …, 22.
- Démontrer 42K éléments au rang K−3 et classer les multiplicités au rang K−4. On y trouve les groupes locaux pairs (ordres maximaux du chapitre 17).

## 6. Reproduction

- `verification/FEP_6.0_monoides/even_monoid_stats.c` : énumération complète et statistiques noyau-image (K ≤ 15).
- `even_high_ranks.c` : rangs ≥ K−d jusqu'à K=25.
- `even_images.py` : images par rang.
- `even_predict.py` : cardinaux prédits.
- Sorties dans `results/FEP_6.0_monoides/even_*`.

## 7. Suite : rang K−3

Le [certificat de classification universelle du rang K−3](FEP_niveau1_rang_K_moins_3.md) établit (DA) 42K transformations, 7K images et multiplicité 1 pour tout K pair≥12. Il en découle la borne K−4 sur l'ordre des groupes locaux. P demeure ouverte.
