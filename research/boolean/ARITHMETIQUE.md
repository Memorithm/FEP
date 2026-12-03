# Piste 3 — Circuits arithmétiques sur le codage booléen FEP

Référentiel : FEP 6.0 Release 1.0, niveau 1, §§1–4, blob ea0f39f7e582f126d4e7230a8c987fccc951596e. Prolongement de research/boolean/RECHERCHE.md, PR82 fusionnée. Lois et manuscrit gelés. D = démonstration ; V = contrôle fini. Les coûts sont des nombres de nœuds FEP dans des DAG avec partage de sous-expressions identiques, élimination des nœuds inutilisés, constantes et copies gratuites. La profondeur est la longueur du chemin critique en unités abstraites d'opération. Aucun temps physique, débit, énergie, surface silicium ou gain matériel n'est mesuré.

## 1. Rappel et additionneur complet compact (D)

Pour B≥2,L≥1,K≥2,S≥1 entiers, constantes de référence, τ=ceil(S/4), fixer un symbole a et C_b=(a^L,0,0,(-1)^b,(τ,...,τ)), J_b identique mais résilience τ. Comme établi dans la PR82, XOR(X,Y)=X⊗Y, AND(X,Y)=((X⊗(Y⊖J_1))⊕J_1)⊗C_1. Une porte XOR coûte un écho ; AND coûte quatre opérations, profondeur 4 (effacement, écho, assemblage, écho). L'ordre des deux opérandes d'AND peut être choisi librement pour la fonction booléenne, pas pour ses états intermédiaires.

Pour x,y,c bits encodés, poser p=XOR(x,y), q=XOR(x,c), s=XOR(p,c), c'=XOR(x,AND(q,p)). Identité : c'=x XOR ((x XOR y) AND (x XOR c))=maj(x,y,c). Si y=c=1−x, c'=1−x ; autrement c'=x. Donc x+y+c=s+2c'. La somme et la retenue sont des codes C exacts. Partager p entre les deux sorties donne 8 nœuds : 6 échos, 1 effacement, 1 assemblage, profondeur maximale 6. Il s'agit d'une construction, non d'une preuve de minimalité. Le demi-additionneur, XOR et AND indépendants, coûte 5 nœuds et a profondeur 4.

Pour n bits et retenue initiale arbitraire, chaîner ces cellules. Le coût est 8n et la profondeur 5n+1 : p est calculé à profondeur 1, son masque E(p,J1) à profondeur 2 ; si c_i est disponible à profondeur d_i, q à d_i+1, la sortie de l'AND à max(d_i+1,2)+3, et c_(i+1) à max(d_i+5,6). Avec d_0=0, d_i=5i+1 pour i≥1. Le chemin de somme ne dépasse pas celui de retenue finale.

## 2. Propagation plus rapide (D)

Poser p_i=x_i XOR y_i, g_i=x_i AND y_i. Alors c_(i+1)=g_i XOR (p_i AND c_i), car g_i et p_i ne peuvent valoir simultanément 1. Les sorties de somme sont p_i XOR c_i. Calculer g_i en parallèle, et utiliser AND(c_i,p_i) afin de préparer l'effacement de p_i avant l'arrivée de c_i. Coût 11n, profondeur 4n+2 (récurrence d_(i+1)=max(2,d_i)+4 ; g_i profondeur 4 ne retarde pas le dernier XOR). Les deux architectures diffèrent donc en taille et profondeur, pas en valeur calculée.

## 3. Calcul préfixe par composition associative (D)

Une cellule définit une fonction de retenue f(c)=g XOR(p AND c). Composer un bloc bas (P_l,G_l) puis un bloc haut (P_h,G_h) donne
    P=P_l AND P_h,
    G=G_h XOR (P_h AND G_l).
Cela découle de la distributivité de AND sur XOR ; la composition des fonctions est associative, et la formule est aussi associative sur les quatre couples binaires. Sur les blocs issus d'une addition, P et G sont disjoints, mais l'identité de composition n'exige pas cette disjonction.

Les deux AND peuvent orienter P_h en deuxième opérande et partager son effacement E(P_h,J1). Une cellule complète de préfixe coûte donc au plus 8 opérations FEP : un effacement, deux triples écho/assemblage/écho, et un écho final. La profondeur depuis les quatre entrées est au plus 5. Avec une retenue initiale arbitraire, calculer tous les préfixes des p_i,g_i puis c_(i+1)=G_(0..i) XOR (P_(0..i) AND c_0). Pour le réseau par doublement (Kogge–Stone), m=Σ_(d=1,2,4,...<n)(n−d) cellules, coût ≤11n+8m, profondeur ≤10+5ceil(log2 n).

### 3.1. Incorporation de la retenue initiale

Remplacer g_0 par la retenue de l'additionneur compact du §1 (calculée avec c_0). Dans chaque préfixe commençant à 0, la composante G est désormais la retenue réelle ; plus besoin d'un AND et d'un XOR de sortie pour chaque préfixe. Cette affirmation suit directement de la composition : si le bloc bas contient la retenue déjà évaluée, G_h XOR(P_h AND G_l) est la nouvelle retenue. La valeur de P d'un préfixe commençant à 0 n'a pas d'usage ultérieur pour produire G ; les nœuds inutilisés sont retirés. Les p_i d'origine restent disponibles pour s_i.

Le coût de base (avec toutes les sommes et le premier carry) est 6n+2, d'où une borne 6n+2+8m. La profondeur est au plus 7+5ceil(log2 n). Le graphe effectivement produit est plus court que cette borne, par les dépendances exactes et l'élimination des nœuds inutiles.

### 3.2. Réseau Brent–Kung

Une montée aux distances d=1,2,4,... combine les indices i=2d−1 modulo 2d avec i−d. Puis une descente aux distances décroissantes (depuis l'avant-dernière distance de montée) combine i=3d−1 modulo 2d avec i−d. À la montée, les extrémités des blocs dyadiques portent les produits de leurs blocs ; à la descente, les extrémités impaires restantes reçoivent le préfixe du bloc précédent. Les valeurs sont lues avant chaque couche. Chaque préfixe inclusif est alors disponible, y compris pour n non puissance de deux (restriction d'un réseau à la puissance de deux supérieure, les indices ≥n ne contribuent jamais aux indices <n).

Pour n=2^k, k≥1, la montée a n−1 cellules, la descente n−k−1, soit 2n−k−2. En général, le compte est ≤2n, en sommant les cellules de montée et de descente (chaque extrémité de bloc est traitée au plus une fois dans chaque). La profondeur est ≤7+10ceil(log2 n), coût ≤22n+2. Ces bornes et celles du §3.1 sont des bornes logiques, pas des performances VLSI. La topologie Brent–Kung est classique : R. P. Brent et H. T. Kung (1982), A Regular Layout for Parallel Adders, IEEE Transactions on Computers 31(3), 260–264, DOI https://doi.org/10.1109/TC.1982.1675982. La contribution ici est la réalisation et la mutualisation des opérations FEP sur un encodage fixe, pas l'invention du préfixe parallèle.

## 4. Comptages exacts des circuits construits (V)

Chaque nœud est indexé par son opération et ses opérandes ordonnés ; seuls les ancêtres de l'une des sorties sont comptés. Les résultats pour n=64 :
- compact : 512 opérations, profondeur 321 ;
- fast-ripple : 704, 258 ;
- doublement classique : 3272, 31 ;
- doublement avec incorporation de c0 : 2765, 30 ;
- Brent–Kung avec incorporation de c0 : 1157, 47.
Le dernier économise 1608 nœuds par rapport au doublement incorporé, avec 17 niveaux supplémentaires. Par rapport à la version compacte il échange davantage de nœuds contre une profondeur environ 6,83 fois moindre. Aucun optimum global de taille/profondeur n'est établi.

## 5. Qualification et contre-test (V)

verify_native_arithmetic.js : oracle général de mots décorés avec sélection par comptage des concurrents (pas de tri), appariement ordinal ; LCS=min des longueurs sur le domaine invariant à symbole unique. Six profils (L,K,S)=(1,2,1),(1,3,5),(2,5,16),(3,4,63),(6,8,1000),(8,13,3). Cinq architectures, largeurs 1,2,3,4,8,16,32,64,128. Toutes les valeurs des opérandes et de c0 pour 1..4 bits (20400 additions), puis 5850 cas de grande largeur, dont cas limites (chaînes de retenue complètes, débordements) et 32 tirages pseudo-aléatoires déterministes par configuration. 26250 additions exécutées, 391530 états de sortie vérifiés intégralement contre l'addition entière BigInt. La preuve générale couvre tous les B, K ; l'espace complet officiel n'est pas énuméré. Les deux premiers bancs de trois puis cinq architectures ne sont pas cumulés.

countercheck_arithmetic.js : oracle indépendant du secteur uniforme (longueur 0 ou L, force uniforme, résilience, polarité, phase fixée à 0), composition récursive de préfixes par division en deux blocs, sans réemploi de l'algorithme de doublement/descente. Six couples (L,S), quinze largeurs incluant des tailles non puissances de deux (5,7,15,31,63,127). 5334 additions, 76902 états de sortie et 76902 retenues intermédiaires comparés à la référence arithmétique. Le premier essai du contre-test échouait à cause de concat(carry.at(-1)) qui décomposait l'état de retenue en quatre champs ; correction en concat([carry.at(-1)]) et ajout d'une assertion de longueur. Rejeu réussi. Le premier oracle et ses résultats ne sont pas affectés.

Reproduction : node verification/boolean/verify_native_arithmetic.js ; node verification/boolean/countercheck_arithmetic.js. Résultats : results/boolean/native_arithmetic.json, arithmetic_countercheck.json. Les deux exécutions ont été effectuées dans le moteur JavaScript disponible. Pas de compilation Rust ni qualification RemoteOps pour ce lot ; aucun benchmark matériel. L'antériorité des réalisations spécifiquement FEP reste à établir. Manuscrit et lois inchangés. Prochaines questions : minimisation des circuits multi-sorties, soustraction/comparaison, multiplication et encodages alternatifs avec compromis de normalisation.