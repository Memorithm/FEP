# Classification intégrale des évaluations ternaires symétrisées

FEP 6.0 release 1.0 niveau 1, ZEKRITI TAREK, 2026-12-01. Suite des PR #32 et #33 (ouvertes lors du calcul). D : démonstration ; V : vérification finie. Loi inchangée.

## D — Théorème

Pour K≥5, les facteurs de Smith de B=E_T N_3 sont (1 répété K−1 fois,6), sauf pour K=6 et T=a⋆(b⋆c), où ils sont (1,1,1,2,2,6). Pour K=4 ils sont (2,2,2,6).

Preuve : la loi est f(a,b)=a+sgn du plus court déplacement vers b, avec antipode fixe, modulo K. Une colonne C_T(a,b,c) somme les six permutations avec répétitions. Chaque colonne a somme 6 ; les colonnes constantes sont 6e_i. Le quotient entier est donc annulé par 6 et surjecte sur Z/6 par augmentation. Tous les facteurs divisent 6, le dernier vaut 6. Il suffit de déterminer les rangs modulo 2 et 3.

Modulo 3, pour toute paire adjacente, les deux arbres donnent C_T(i,i,i+1)=4e_i+2e_(i+1). Les réductions sont des contrastes adjacents, qui engendrent l'hyperplan d'augmentation nulle. Rang K−1.

Modulo 2, les colonnes à indices répétés sont nulles (stabilisateur pair). Pour K≥7, les six évaluations du triple (0,1,3) donnent 5e_1+e_2 pour l'arbre gauche et 3e_1+3e_2 pour l'arbre droit. En effet toutes les comparaisons intervenant sont à distance au plus 3, strictement inférieure à K/2. Les rotations donnent tous les contrastes adjacents modulo 2. Rang K−1 pour les deux arbres.

Pour K=5, le triple (0,1,3) donne 2e_0+2e_1+e_2+e_4 pour les deux arbres. Les rotations engendrent les contrastes de pas 2, qui connectent tout le cycle puisque gcd(2,5)=1. Rang 4.

Pour K=6, le triple (0,1,3) donne e_0+3e_1+2e_2 à gauche, donc rang 5 par rotation. À droite il donne e_0+2e_1+2e_2+e_3. Les triples distincts, à rotation et réflexion près, ont pour écarts circulaires (1,1,4), (1,2,3), (2,2,2). Représentants (0,1,2), (0,1,3), (0,2,4). À droite leurs colonnes sont respectivement 6e_1, e_0+2e_1+2e_2+e_3, 2(e_0+e_2+e_4). Modulo 2, elles sont nulles ou contrastes antipodaux. Les rotations du deuxième représentant engendrent exactement les trois contrastes antipodaux indépendants. Rang 3. La réflexion préserve la loi et la propriété antipodale.

Pour K=4, f(a,b) sélectionne les deux phases dans les deux orientations sauf si elles coïncident (alors même sortie). Ainsi e_a⋆e_b+e_b⋆e_a=e_a+e_b sur Z. En regroupant les permutations par la paire interne, chaque arbre donne C_T(a,b,c)=2(e_a+e_b+e_c) par bilinéarité et augmentation. Rang binaire nul, rang ternaire 3. Ceci conclut la classification.

## V — Contrôle indépendant

Énumération de tous les multisets de taille 3, six permutations avec répétitions, deux arbres, deux corps premiers, K=4..64. Élimination exacte modulaire ; contrôle supplémentaire de l'égalité des coordonnées antipodales pour K=6 à droite sur F2. 3 065 860 colonnes, 244 rangs, toutes assertions réussies. Les preuves ci-dessus ne dépendent pas de la borne 64.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_ternary_smith.js.

Sources primaires : [PR #33](https://github.com/Memorithm/FEP/pull/33), [PR #32](https://github.com/Memorithm/FEP/pull/32). Smith et rang modulaire sont classiques ; antériorité de la classification spécifique non établie. PDF inchangé. Prochaine question : ordre 4, séparation par valuations supérieures.
