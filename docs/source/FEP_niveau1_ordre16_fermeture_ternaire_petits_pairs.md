# FEP — Fermeture du domaine ternaire et classification intégrale supplémentaire à l'ordre 16

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0 niveau 1, 2026-12-01. Suite des PR #39,40,44–47. D : démonstration ; DA : démonstration assistée par certificat exact ; V : recoupement fini. Recherche purement algébrique des briques élémentaires. Loi de phase et noyau consolidé inchangés.

## 1. Résultats

Soit B=B_4 l'évaluation entière symétrisée de l'arbre parfait à 16 feuilles, K≥4, V=Z^K, W=ker epsilon, L=im B, H=L∩W, G=W/H. La PR #35 donne V/L ≅ Z/16!Z ⊕ G et 15! G=0. Posons d=gcd(K,638512875), où 638512875=15!/2^11.

**Théorème A.** Pour tout K≥15 et tout p impair divisant 15!, le rang de B modulo p vaut K−1−[p|K] et G_p≅Z/gcd(K,p^v_p(15!)) Z. Ainsi G_impair≅Z/dZ pour tout K≥15.

**Théorème B.** Les modules K=16 et K=20 satisfont eux aussi la formule de la PR #47 pour les grands cycles pairs :

Smith(B)=(4 répété m−1 fois,8 répété m−1 fois,2^a d,16!), K=2m, a=min(11,v_2(K)+2).

Pour K=16, les facteurs sont (4 répété 7 fois,8 répété 7 fois,64,16!) ; pour K=20, (4 répété 9 fois,8 répété 9 fois,80,16!).

Avec les PR #44 et #47, la classification intégrale est donc désormais valable :
- pour tout K impair≥15, selon la formule (2 répété K−2 fois,2d,16!) ;
- pour tout K pair≥24 et pour K=16,20, selon la formule du théorème B.

Dans le domaine K≥4, seuls K=4..14,18,22 restent à traiter intégralement dans la présente série (K=4 possède déjà la formule générale factorielle de la PR #32). Il ne s'agit pas d'une classification à toutes les hauteurs.

## 2. Fermeture du domaine ternaire K=15..30 (DA)

La PR #40 donne les rangs maximaux pour p=5,7,11,13 dès K≥15 et p=3 dès K≥31. Il reste exactement seize modules à traiter en caractéristique 3.

Par le moment circulaire de la PR #35 et l'augmentation, rang_F3 B ≤ K−1−[3|K]. Pour des colonnes de polynômes P_j, les rotations engendrent un idéal du module cyclique F_3[X]/(X^K−1), de dimension K−deg gcd(X^K−1,P_1,...,P_j). Il suffit donc de trouver un petit nombre de colonnes atteignant la borne. La PR #39 démontre que ce rang maximal pour un premier impair détermine toute la composante primaire : la rotation sur le quotient cyclique est triviale par la relation diédrique et le moment.

L'exploration initiale a utilisé la récurrence exacte des multisets de la PR #39, avec des multiplicités principalement égales à 2, afin de limiter le nombre de sous-multisets. Pour K=27,29,30, le témoin antipodal de la PR #40, directement évalué sur ces trois modules, atteint également le rang maximal. Les témoins trouvés sont enregistrés intégralement dans le nouveau vérificateur : 22 multisets, au plus deux par module.

Le vérificateur indépendant utilise les sous-ensembles des 16 étiquettes distinctes. Pour chaque bipartition non ordonnée de deux moitiés, il ajoute les deux orientations du produit, pondérées par les multiplicités de sortie des sous-arbres ; il ne réutilise pas les poids binomiaux du premier évaluateur. Les coefficients sont réduits modulo 3 à chaque état, et les additions entières dans un état ne dépassent pas la précision de l'accumulateur de 32 bits : au maximum 2 fois C(16,8)/2 fois K² fois 4, inférieur à 2^32 pour K≤30. Les colonnes obtenues sont comparées aux témoins annoncés, puis leurs PGCD cycliques sont calculés exactement.

| K | Rang modulo 3 | Nombre de témoins |
|---:|---:|---:|
| 15 | 13 | 2 |
| 16 | 15 | 2 |
| 17 | 16 | 1 |
| 18 | 16 | 2 |
| 19 | 18 | 1 |
| 20 | 19 | 2 |
| 21 | 19 | 1 |
| 22 | 21 | 1 |
| 23 | 22 | 1 |
| 24 | 22 | 1 |
| 25 | 24 | 1 |
| 26 | 25 | 2 |
| 27 | 25 | 1 |
| 28 | 27 | 2 |
| 29 | 28 | 1 |
| 30 | 28 | 1 |

Dans chaque cas le PGCD monique vaut X−1 si 3 ne divise pas K et (X−1)^2 sinon. Les rangs atteignent leur borne supérieure démontrée. Le critère de la PR #39 fixe donc G_3≅Z/gcd(K,729)Z ; les quatre autres premiers impairs étaient déjà traités par la PR #40. La décomposition primaire conclut le théorème A. □

## 3. Certificat d'indice binaire pour K=16 et K=20 (D/DA)

### 3.1 Réseau candidat

Les identités universelles des PR #43,45,47 valent pour tout cycle pair K≥4, indépendamment des seuils de classification des rangs. Elles donnent H⊆4W et, pour u∈H/4,

u_i≡u_(i+m) mod 2, sum_(i=0)^(m−1) u_i≡0 mod 2,
M(u)≡0 mod 2^(a−2), a=min(11,v_2(K)+2).

Noter C le sous-réseau de W défini par ces trois conditions. Dans W/2W de dimension 2m−1, le sous-espace antipodal de somme nulle est J_m(W_m), de dimension m−1. Les deux premières conditions imposent donc un indice 2^m. Sur ce réseau, M(u) est pair, puisque M(u) mod 2 = m sum_(i<m) u_i mod 2. Le vecteur 2(e_1−e_0) appartient au réseau et possède moment 2 ; la condition sur le moment ajoute exactement un facteur d'indice 2^(a−3). Ainsi

[W:C]=2^(m+a−3).

L'inclusion H/4⊆C fournit une borne inférieure sur l'indice binaire de H/4, et donc sur ses valuations. La partie impaire de l'indice de H/4 n'est pas considérée dans ce calcul.

### 3.2 Témoins et Smith modulo 512

La PR #35 assure 15!W⊆H ; par division exacte, (15!/4)W⊆H/4. Sa valuation binaire est 9. On peut donc calculer toute la composante binaire en réduisant H/4 modulo 512 dans W/512W. En effet, la composante impaire de W/(H/4) disparaît dans ce quotient modulaire, tandis que sa composante binaire, annulée par 512, subsiste intégralement.

Pour une colonne entière b de B, le contraste (b−16!e_0)/4 appartient à H/4. Sa réduction modulo 512 est celle de b/4 puisque 16!/4 est divisible par 512. La division est calculée correctement en évaluant d'abord b modulo 2048, où tous ses coefficients sont divisibles par 4. Dans la base e_i−e_0, i≥1 de W, on conserve les coordonnées 1..K−1. On inclut les K rotations de chaque témoin.

Trois colonnes ont été sélectionnées par exploration des multisets pour chacun des deux modules. Elles ont été recalculées indépendamment par les sous-ensembles d'étiquettes modulo 2048. La réduction de Smith sur Z/512 choisit à chaque étape un pivot de valuation minimale, le normalise par multiplication par une unité, puis élimine la ligne et la colonne par des opérations élémentaires inversibles. Les coefficients à éliminer sont multiples de la puissance pivot, et cette divisibilité est vérifiée. Le choix du pivot garantit que les valuations ne décroissent pas. L'indice est le produit des puissances de 2 des facteurs obtenus ; une coordonnée sans pivot contribuerait 2^9.

| K | Lignes témoins avec rotations | Valuations du réseau témoin dans W | Indice |
|---:|---:|---|---:|
| 16 | 48 | 0 répété 7, 1 répété 7, 4 | 2^11 |
| 20 | 60 | 0 répété 9, 1 répété 9, 2 | 2^11 |

Les deux indices sont exactement 2^(m+a−3) : a=6 au module 16 et a=4 au module 20. Le sous-module témoin est inclus dans la réduction de H/4, elle-même incluse dans celle de C. Le réseau C contient 512W, si bien que son indice reste inchangé après réduction modulo 512. L'égalité des indices prouve donc l'égalité des trois sous-modules modulaires. Les valuations du réseau témoin sont celles de H/4 ; multiplier par 4 ajoute 2 à chacune.

Ainsi G_2≅(Z/4Z)^(m−1) ⊕ (Z/8Z)^(m−1) ⊕ Z/2^aZ dans ces deux cas. Le théorème A donne la partie impaire : d=1 pour K=16 et d=5 pour K=20. L'adjonction du facteur terminal 16! de la PR #35 conclut le théorème B. □

La caractérisation de L par les cinq congruences de la PR #47 s'étend donc également aux modules 16 et 20 par le même argument d'indice. Elle s'étend à tous les modules pairs K≥24, maintenant que le théorème A traite aussi 24..30. La caractérisation impaire de la PR #44 s'étend à tous les modules impairs K≥15. Il s'agit de réseaux images entiers, non d'une accessibilité dynamique.

## 4. Qualification et limites

Deux nouveaux vérificateurs effectivement exécutés :

- `node verification/FEP_6.0_niveau1_voies/verify_perfect16_ternary_gap.js` : 22 relectures indépendantes, 325842 états de sous-ensembles, 539086594 contributions modulaires, 16 PGCD cycliques de rang maximal.
- `node verification/FEP_6.0_niveau1_voies/verify_perfect16_binary_K16_K20.js` : 6 relectures indépendantes, 88866 états, 236682484 contributions modulaires, deux réductions primaires exactes sur 48 et 60 lignes témoins.

Toutes les assertions finales ont réussi. Les sorties complètes, incluant les entrées, les colonnes et les facteurs, sont enregistrées dans results/FEP_6.0_niveau1_voies/ sous les mêmes noms avec extension .txt. L'exploration initiale des témoins ternaires à multiplicités moins contraintes a dépassé la limite de temps ; la recherche à multiplicités principalement égales à deux a résolu le blocage. Les essais binaires limités aux modules 18 et 22 n'ont pas atteint le réseau candidat : aucune conclusion universelle d'annulation supplémentaire n'en est tirée. Les modules 18 et 22 restent ouverts pour la composante binaire ; leurs composantes impaires sont désormais classifiées. Les modules 5..14 restent à traiter intégralement. Le cas K=4 est déjà couvert par la formule factorielle de la PR #32, soit (15!,15!,15!,16!).

Le choix de traiter en priorité les lacunes ternaires et d'utiliser des certificats d'indice pour deux petits modules pairs est une décision de méthode de recherche. Aucun workflow CI exécuté, PDF cumulatif inchangé, antériorité bibliographique non établie. Aucune modification des lois fondamentales ni application à l'attention.

Sources primaires : [moment et réseau factoriel](FEP_niveau1_smith_equilibre_moment.md), [critère primaire](FEP_niveau1_smith_octaire_petits_critere_general.md), [ordre 16 impair](FEP_niveau1_smith_ordre16_impair.md), [opérateurs divisés](FEP_niveau1_ordre16_operateurs_divises.md), [symétrie antipodale](FEP_niveau1_ordre16_symetrie_antipodale_mod8.md), [moment renforcé](FEP_niveau1_ordre16_moment_renforce.md). Prochaine priorité : spécialisation exhaustive de la forme modulo 8 de la PR #45 aux modules pairs 18 et 22 et autres petits modules, puis classification de leurs réseaux binaires.
