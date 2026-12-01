# FEP — Classification intégrale complète des cinq parenthésages quaternaires

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0 niveau 1, 2026-12-01. Suite des PR #32–35. Recherche autonome des briques élémentaires. D : démonstration ; DA : démonstration avec certificat affine et contrôle exhaustif d'un domaine fini ; V : vérification. La loi de phase et le noyau consolidé demeurent inchangés.

## 1. Théorème (DA)

Pour K≥4, V=Z^K et epsilon(e_i)=1, soit B_T=E_T N_4 l'évaluation entière après somme des 24 permutations. Numérotons les arbres :

- T1 = ((a⋆b)⋆c)⋆d ;
- T2 = (a⋆(b⋆c))⋆d ;
- T3 = (a⋆b)⋆(c⋆d) ;
- T4 = a⋆((b⋆c)⋆d) ;
- T5 = a⋆(b⋆(c⋆d)).

Pour tout K≥9, les facteurs invariants de Smith sont exactement

T1,T2,T4,T5 : (1 répété K−1 fois,24),
T3 : (1 répété K−2 fois,gcd(K,6),24).

Pour les modules 4..8, la liste complète est la suivante (1^j, 2^j ou 6^j signifie j répétitions, non une puissance arithmétique).

| K | T1,T2 | T3 | T4,T5 |
|---|---|---|---|
| 4 | (6,6,6,24) | identique | identique |
| 5 | (1^4,24) | identique | identique |
| 6 | (1^2,2^3,24) | (2^4,6,24) | (1^4,2,24) |
| 7 | (1^6,24) | identique | identique |
| 8 | (1^6,2,24) | (1^5,2^2,24) | (1^6,2,24) |

En particulier, pour K≥9, l'image entière des quatre arbres non équilibrés est le réseau d'augmentation divisible par 24 ; l'image de T3 y impose aussi le moment circulaire nul modulo gcd(K,6). L'égalité de réseaux n'implique pas l'égalité des applications B_T ni des évaluations E_T.

## 2. Réduction à deux corps premiers (D)

La PR #35 démontre, pour tout arbre d'ordre n≥2, la décomposition du quotient entier

V/im B_T ≅ Z/n! Z ⊕ W/(W∩im B_T),

où W=ker epsilon et le second facteur est annulé par (n−1)!. À n=4, ce second facteur est annulé par 6. Tous les facteurs de Smith sauf le dernier divisent 6, le dernier est 24. Les rangs r_2,r_3 de B_T modulo 2 et 3 déterminent donc entièrement ces facteurs : parmi les K−1 premiers, K−1−r_2 sont divisibles par 2 et K−1−r_3 par 3, avec valuation au plus 1. Or toutes les colonnes ont augmentation 24, donc r_p≤K−1 pour p=2,3.

Par covariance de rotation de la loi, les rotations de chaque colonne appartiennent à l'image. Identifier F_p^K à F_p[X]/(X^K−1), e_i ↔ X^i. Pour des colonnes de polynômes P_j, l'espace engendré par toutes leurs rotations est l'idéal engendré par les P_j dans ce quotient ; sa dimension vaut K−deg gcd(X^K−1,P_1,...,P_j). Un PGCD égal à X−1 suffit à atteindre la borne supérieure.

## 3. Témoins locaux modulo 3 (D)

Les colonnes suivantes sont obtenues en évaluant les 24 permutations étiquetées, répétitions comprises. La loi est celle de la droite sur [0,4] dès K≥9. Le tableau est aussi vérifié par le certificat de la section 5 pour K≥24.

| Arbre | Multiset | Colonne entière |
|---|---|---|
| T1 | (0,0,1,4) | 6e_0+16e_1+2e_2 |
| T2 | (0,0,1,2) | 12e_0+10e_1+2e_2 |
| T4 | (0,0,1,3) | 2e_0+16e_1+6e_2 |
| T5 | (0,0,1,3) | 16e_1+8e_2 |

Modulo 3 chaque colonne est un contraste adjacent non nul, à un scalaire près. Les rotations engendrent W mod 3. Ainsi r_3=K−1 pour les quatre arbres non équilibrés.

## 4. Témoins binaires : rôle de la géométrie cyclique (D/DA)

Pour T1 et T4, le multiset local (0,1,2,4) donne respectivement 12e_1+11e_2+e_3 et 9e_1+9e_2+6e_3. Leurs réductions modulo 2 sont des contrastes adjacents. Donc r_2=K−1 pour K≥9.

Pour T2 et T5, on utilise des configurations proches de l'antipode. Les colonnes entières, leurs évaluations universelles et leurs comparaisons affines figurent dans le vérificateur de la section 5. Voici les réductions binaires suffisantes, valables pour m≥12.

### K=2m+1 impair

Le multiset (0,1,2,m+1) donne :
- T2 : e_(m−1)+e_(m+1) ;
- T5 : e_1+e_2.

Le contraste de pas 2 de T2 engendre W par rotation, puisque gcd(2,K)=1 ; celui de T5 est déjà adjacent. Donc r_2=K−1 dans les deux cas.

### K=2m pair

Pour T5, le multiset (0,1,4,m+2) donne e_(m+2)+e_(m+3), un contraste adjacent.

Pour T2, utiliser trois colonnes binaires :
- A, multiset (0,1,2,m) : e_1+e_2+e_(m−2)+e_(m−1) ;
- B, multiset (0,2,3,m+1) : e_1+e_2+e_(m−1)+e_m ;
- C, multiset (0,1,3,m+1) : e_0+e_1+e_2+e_3+e_(m−1)+e_m.

A+B a pour polynôme X^(m−2)(1+X)^2. C(1)=0, et C'(1)=1 dans F_2 car la somme des exposants vaut 2m+5, impaire. C est donc divisible par X+1 mais pas par son carré. Puisque X est inversible dans F_2[X]/(X^K−1), le PGCD de X^K−1 et des trois polynômes est exactement X+1. D'où r_2=K−1. Cette démonstration fonctionne aussi lorsque m est divisible par une grande puissance de 2 : elle ne suppose aucune semisimplicité.

Cela clôt les grands modules pour les arbres non équilibrés. Pour T3, la PR #35 a établi r_p=K−1−[p|K], p=2,3, dès K≥9, et la description exacte de son réseau par augmentation et moment.

## 5. Certificat affine universel et domaine fini (DA)

Le calcul de chaque colonne de la section 4 est une identité paramétrée, non une conjecture ajustée à des observations. Le certificat représente chaque phase par a*m+b, K=2m+e, e∈{0,1}. Pour m≥12, une comparaison affine g(m) est certifiée si sa pente est nulle ou si le signe strict de g(12) est celui de la pente. Dans ce dernier cas, son signe est constant sur tout m≥12. Toute comparaison ambiguë est rejetée. Les représentants canoniques sont vérifiés dans [0,K) ; la différence est normalisée, puis les comparaisons de d et 2d−K déterminent exactement le pas. Le vérificateur déroule l'arbre pour les 24 permutations avec cette arithmétique affine, compte les sorties et compare à la colonne entière annoncée. Il couvre ainsi tous les m≥12 par un nombre fini d'opérations exactes, et pas seulement les modules échantillonnés.

Exécution effective : 18 certificats affines, 11 649 décisions de signe certifiées, 108 relectures numériques (m=12,13,16,31,64,127). Aucune comparaison ambiguë, aucun échec. Les six témoins locaux sont certifiés pour les deux parités, et les six témoins proches de l'antipode pour leurs parités respectives.

Pour 4≤K≤23, on énumère tous les multisets normalisés (0,b,c,d), 0≤b≤c≤d<K, et leurs rotations. Cette famille couvre tous les multisets par covariance, car une entrée quelconque peut être déplacée en 0. Le rang est déterminé par élimination modulaire exacte ; on peut arrêter les insertions d'un système lorsque K−1 est atteint, sans interrompre l'évaluation des colonnes. 74 675 colonnes normalisées (cinq arbres), 200 rangs. Les résultats pour K=9..23 confirment les formules universelles de la section 1 et complètent le domaine m<12. Pour les petits modules 4..8, les rangs par arbre sont explicitement enregistrés dans la sortie ; la section 2 en déduit les facteurs de Smith. Les preuves combinent donc un certificat universel pour K≥24 (les deux parités) et une énumération exhaustive du domaine restant.

Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_quaternary_smith_complete.js`.
Résultats : `results/FEP_6.0_niveau1_voies/verify_quaternary_smith_complete.txt`.

## 6. Conséquences et limites

Pour K≥9, le nombre de réseaux images distincts parmi les cinq arbres vaut exactement 1 si gcd(K,6)=1 et 2 sinon. Au module 6, les trois profils distincts ont des indices 192, 2304 et 48 (respectivement T1/T2, T3 et T4/T5). Au module 8, les deux indices valent 48 et 96. L'indice 2304 est obtenu par 2^4·6·24. Pour K≥9, les indices sont 24 et 24 gcd(K,6). En particulier le profil de Smith n'est pas un invariant complet du parenthésage : pour les modules premiers ≥11, les cinq profils coïncident. Cela ne contredit pas la dissociativité complète des évaluations non symétrisées.

Le recours à des témoins antipodaux fournit une preuve d'accessibilité du réseau maximal aux modules cycliques concernés ; il ne démontre pas à lui seul l'impossibilité d'obtenir d'autres témoins locaux ni ne classifie le cas de la droite entière. Aucune classification des arbres d'ordre ≥5 n'est revendiquée. Le moment de la PR #35 reste une contrainte pour les arbres parfaits supérieurs, dont la complétude est ouverte. Prochaine question : distinguer, à l'ordre 8 et aux autres ordres composites, les contraintes de moment des obstructions de valuation supérieure ; étudier aussi la comparaison avec la droite entière.

Sources primaires : [filtration factorielle](FEP_niveau1_valuation_factorielle.md), [classification ternaire](FEP_niveau1_smith_ternaire.md), [moment et arbre quaternaire équilibré](FEP_niveau1_smith_equilibre_moment.md). Les outils de Smith, d'idéaux de polynômes et de PGCD sont classiques. Antériorité bibliographique des classifications spécifiques non établie. PDF cumulatif et lois inchangés. Aucun workflow CI exécuté pour ce lot.
