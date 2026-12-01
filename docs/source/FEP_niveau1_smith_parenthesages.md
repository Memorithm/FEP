# FEP — Séparation des parenthésages par facteurs de Smith

FEP 6.0 release 1.0 niveau 1, ZEKRITI TAREK. Suite indépendante de la PR #32 encore ouverte. D : preuve ; V : calcul exact fini.

## Réseau d'évaluation (D)
Pour un arbre binaire T à n feuilles, B=E_T N_n, N_n somme de toutes les permutations. Une colonne par multiset suffit : chaque mot distinct est évalué avec multiplicité égale au produit des factorielles des multiplicités. Toutes les colonnes ont augmentation n!. Le réseau image est donc contenu dans le réseau des vecteurs dont la somme est divisible par n!. Il contient n! e_i pour chaque i (idempotence), donc a rang entier plein et son quotient est annulé par n!. En particulier chaque facteur invariant divise n!, et le dernier vaut exactement n! : le quotient surjecte sur Z/n! par augmentation.

Pour n=2 et tout K≥4, les colonnes 2e_i et e_i+e_(i+1) sont disponibles, puisque les phases adjacentes se sélectionnent mutuellement. Leur différence donne e_(i+1)−e_i. Ces contrastes engendrent le noyau entier de l'augmentation. Avec 2e_0 ils engendrent tout le réseau de somme paire. Les facteurs de Smith sont donc 1 (K−1 fois), puis 2.

## Séparation effective (V)
Le vérificateur énumère tous les arbres binaires ordonnés et multisets pour K=4..9, n=2..4, soit 48 matrices. Il évalue chaque permutation distincte, pondère par le stabilisateur et calcule la forme normale de Smith entière avec SymPy. Aucun calcul flottant.

Au module 6, ordre 3, l'arbre a⋆(b⋆c) donne (1,1,1,2,2,6) et (a⋆b)⋆c donne (1,1,1,1,1,6). Les rangs binaires sont 3 et 5. La symétrisation complète ne détruit donc pas toujours les différences d'histoire, contrairement au module 4.

Au module 9, ordre 4, quatre arbres donnent (1,1,1,1,1,1,1,1,24) et un arbre donne (1,1,1,1,1,1,1,3,24). Cette séparation est visible en caractéristique 3 mais pas en caractéristique 2. Les données ne prouvent aucune classification universelle des modules impairs.

Reproduction : python3 verification/FEP_6.0_niveau1_voies/verify_smith_parenthesages.py (SymPy requis). Sortie : results/FEP_6.0_niveau1_voies/verify_smith_parenthesages.txt.

Sources primaires : [reconstruction et contrastes](FEP_niveau1_reconstruction_lineaire_et_contrastes.md), [PR #32](https://github.com/Memorithm/FEP/pull/32). Forme normale de Smith : outil classique ; antériorité des applications spécifiques non établie. Lois et PDF inchangés. Prochaine question : caractériser analytiquement les facteurs à n=3 pour tous les modules.
