# Piste 3 — Soustraction, comparaison, multiplication et portes à garde

Date : 3 décembre 2026. Référentiel immuable FEP 6.0 Release 1.0, niveau 1, blob ea0f39f7e582f126d4e7230a8c987fccc951596e (docs/source/FEP_6.0_manuel.src.html, §§1–4). Suite de research/boolean/RECHERCHE.md (PR82) et ARITHMETIQUE.md (PR83, fusionnée). Lois et manuscrit gelés. D = démonstration ; V = contrôle fini. Paramètres B≥2,L≥1,K≥2,S≥1 entiers, constantes de référence. Taille = nombre de nœuds FEP vivants dans un DAG, avec partage des nœuds identiques, constantes et copies gratuites ; profondeur = chemin critique en unités abstraites. Pas d'affirmation de minimum global ni de performance physique.

## 1. Porte non affine à complément incorporé (D)

Noter τ=ceil(S/4), C_b=(a^L,0,0,(-1)^b,(τ,...,τ)) et J_b le même état de résilience τ. Comme en PR82, XOR est un écho. Poser
    H(X,Y)=((X ⊗ (Y ⊖ J_0)) ⊕ J_0) ⊗ C_0.
H(C_x,C_y)=C_(x AND NOT y), en quatre opérations. Si y=1, l'effacement détruit le motif, l'écho produit le vide, l'assemblage initialise J_0 avec gain τ−floor(S/2), puis le dernier écho fixe le décor C_0. Si y=0, l'effacement est inactif, le premier écho préserve X ; l'assemblage ne change pas sa polarité, et le dernier écho normalise forces et résilience. Le complément du second opérande est incorporé sans NOT supplémentaire. Le résultat est exact même à S=1.

## 2. Soustracteur et comparateur (D)

Pour deux bits x,y et emprunt entrant b, définir p=x XOR y, q=y XOR b.
    d=p XOR b,
    b'=y XOR H(q,p).
En booléen, b'=y XOR ((y XOR b) AND NOT(x XOR y))=Maj(NOT x,y,b). Vérification : si x=y, l'emprunt sortant vaut b ; si x≠y, il vaut y. Ainsi x−y−b=d−2b'. Chaque sortie est un code C, et p est partagé. H coûte quatre opérations, plus quatre XOR (p,q,d,b'), donc huit nœuds, profondeur 6. Comme pour l'additionneur compact, l'effacement de p se prépare en parallèle, ce qui donne au chaînage n bits une profondeur 5n+1 et un coût 8n (emprunt initial variable). Par induction arithmétique, le mot d vérifie D=(X−Y−b_0) mod 2^n et b_n=[X−Y−b_0<0]. Pour X<Y non signés, fixer b_0=0, ne conserver que b_n ; la suppression des n nœuds de somme donne au plus 7n opérations. La simplification de q_0=y_0 XOR 0 donne 7n−1 dans les circuits construits.

### 2.1. Emprunt préfixe

Poser p_i=x_i XOR y_i, P_i=NOT p_i, G_i=y_i AND NOT x_i. Alors b_(i+1)=G_i XOR(P_i AND b_i) : si x_i=y_i, P_i=1 et G_i=0 ; sinon P_i=0 et G_i=y_i. La composition des fonctions de transfert (P,G) est identique à celle de la retenue d'addition, donc associative :
    (P_l,G_l) ⋆ (P_h,G_h)=(P_l AND P_h, G_h XOR(P_h AND G_l)).
Incorporer l'emprunt initial dans G_0 via le soustracteur de §2, puis construire les préfixes Brent–Kung. Chaque cellule complète coûte au plus huit nœuds avec partage de l'effacement. Tous les emprunts, donc tous les bits de différence et le résultat de comparaison, sont disponibles en taille O(n), profondeur O(log n). Le comparateur seul n'a besoin que du dernier préfixe, ce qui autorise l'élagage du graphe. Ce résultat porte sur des entiers NON SIGNÉS ; l'interprétation signée en complément à deux et le drapeau de débordement signé ne sont pas traités dans ce lot.

## 3. Multiplication par produits partiels et conservation de la valeur (D)

Pour deux mots non signés de n bits, créer les n² produits partiels x_i AND y_j, de poids 2^(i+j), par le AND exact de la PR82. Le produit est la somme de ces termes. Trois rangées A,B,C de largeur 2n peuvent être remplacées par deux rangées D,E :
    D_i=A_i XOR B_i XOR C_i,
    E_(i+1)=Maj(A_i,B_i,C_i), E_0=0.
L'additionneur complet de la PR83 produit ces deux sorties en huit opérations. La somme des valeurs des deux nouvelles rangées égale la somme des trois anciennes modulo 2^(2n). La somme initiale étant X*Y<2^(2n), le résultat final modulo 2^(2n) est le produit entier exact, et les 2n bits sont restitués. Le remplacement des rangées ne nécessite aucune propagation horizontale de retenue dans une couche : la sortie de poids supérieur est une autre rangée, utilisée seulement à la couche suivante.

Trois circuits sont construits : addition successive des rangées (mul-row), compression parallèle gloutonne des triples dans chaque colonne (mul-csa), réduction par groupes de trois rangées (mul-tree). Le dernier est utilisé pour le résultat de profondeur logarithmique. Le glouton par colonnes testé a n−1 couches pour n=8,16,32,64, et ne justifie donc PAS une borne logarithmique. Cette limite a motivé la réduction par rangées.

### 3.1. Borne de taille et profondeur de la réduction par rangées

Partir de n rangées décalées, toutes de largeur 2n ; chaque couche de groupes disjoints de trois en laisse r'=2 floor(r/3)+(r mod 3) à partir de r>2. Comme r'−2≤(2/3)(r−2), le nombre de couches avant r≤2 est O(log n). Il y a au total n−2 réductions de trois rangées en deux pour n≥2 (chacune diminue le nombre de rangées de 1), chacune utilise au plus 2n additionneurs complets, soit 16n(n−2) opérations pour cette phase. Ajouter au plus 4n² opérations de produits partiels et O(n) pour l'addition finale Brent–Kung avec retenue initiale zéro. La taille est donc O(n²). Chaque couche a profondeur ≤6, et l'addition finale a profondeur O(log n), donc profondeur totale O(log n).

La borne grossière 20n²+44n est contrôlée dans le banc. Elle n'est ni optimale ni un comptage exact des nœuds. Pour n=1 le produit est un AND, et l'algorithme accepte une seule rangée. Les nœuds de compression en haut de la largeur qui ne contribuent pas aux sorties peuvent être éliminés.

Les topologies de compression à retenues sauvegardées et de préfixes sont classiques ; voir C. S. Wallace (1964), A Suggestion for a Fast Multiplier, IEEE Trans. Electron. Comput. EC-13(1), 14–17, DOI https://doi.org/10.1109/PGEC.1964.263830, et R. P. Brent, H. T. Kung (1982), A Regular Layout for Parallel Adders, DOI https://doi.org/10.1109/TC.1982.1675982. La contribution FEP est la réalisation des cellules sur le codage fermé, le partage des opérations et les certificats associés, non l'invention de ces familles de circuits.

## 4. Simplification et comptages

Le second compilateur applique les identités XOR(x,0)=x, XOR(x,x)=0, AND(x,0)=0, AND(x,1)=x, AND(x,x)=x et les analogues de H uniquement sur des fils GARANTIS codés C ; jamais aux états intermédiaires non normalisés. Les échos internes des portes sont donc distincts dans le compilateur de l'interface XOR simplifiée. Les trois multiplicateurs sont comparés avec les mêmes règles et le même élagage des sorties inutilisées. En particulier, le premier banc non simplifié n'est pas utilisé comme base d'une comparaison biaisée de coûts.

Comptages exacts (taille, profondeur) des DAG optimisés :
- 32 bits : soustraction compacte (256,161), préfixe (588,39) ; comparaison compacte (223,161), préfixe (425,26) ; multiplication par rangées successives (10975,375), compression colonnes (11342,225), arbre de rangées (12219,95).
- 64 bits : soustraction compacte (512,321), préfixe (1220,47) ; comparaison compacte (447,321), préfixe (870,30) ; multiplication rangées successives (44479,759), compression colonnes (45282,424), arbre de rangées (47861,115).
L'arbre de rangées à 64 bits comporte 10 couches de compression (contre 63 pour le glouton par colonnes) et le préfixe final. Le compteur compressors du JSON est le nombre de positions de compression AVANT l'élagage, y compris positions avec zéros constants ; ce n'est pas un nombre d'additionneurs complets effectivement exécutés. Les compteurs de nœuds A,E,T sont après simplification et marquage des ancêtres de sortie. Aucun rapport de profondeur n'est interprété comme un rapport de vitesse physique.

## 5. Encodage hybride : le motif transporte une garde (D)

Définir P_0=(ε,0,0,+1,()), P_1=(a^L,0,0,+1,(τ,...,τ)). L'écho est une conjonction fermée à coût un sur ce secteur : P_x⊗P_y=P_(x AND y), parce que les mots sont soit vides soit identiques, les forces sont τ et les polarités +1. Il existe des conversions universelles :
    P(x)=C_x ⊗ (C_x ⊖ J_1),
    C(P_x)=(P_x ⊕ J_1) ⊗ C_1.
Dans P(x), la polarité est toujours +1, le motif n'est présent que si x=1. Dans la conversion inverse, si x=0 l'assemblage initialise une polarité −1 ; si x=1 il est bloqué par opposition complète. Le dernier écho impose la polarité correcte, la résilience zéro et les forces τ. Chacune des conversions coûte deux opérations. Cette découverte ne constitue pas un nouveau théorème de complétude pour P seul ; la négation n'est pas réalisée par l'écho sur P.

### 5.1. Garde conjonctive sans conversions intermédiaires

Soit n≥2, une variable x libre et n−1 variables y_i, des bits t_i imposés et deux bits c,f. Poser d=f XOR t_1 XOR ... XOR t_(n−1). Construire
    Z=C_x ⊗ (C_(y_1) ⊖ J_(t_1)) ⊗ ... ⊗ (C_(y_(n−1)) ⊖ J_(t_(n−1))),
    G=(Z ⊕ J_(c XOR d)) ⊗ C_d.
Si tous les y_i=t_i, tous les motifs survivent, Z est le code de x XOR t_1 XOR ... XOR t_(n−1) ; l'assemblage conserve sa polarité et peut renforcer ses forces. L'écho final normalise et donne C_(x XOR f). Si un seul y_i diffère de t_i, le facteur correspondant devient vide, et le motif de Z est vide (intersection ordinale), résilience zéro. L'assemblage adopte la polarité de la constante, puis l'écho final donne C_c. Les phases restent nulles. L'argument ne requiert pas que l'assemblage soit neutre sur un code confirmé : la normalisation absorbe justement le renforcement. L'association des échos intermédiaires est libre dans ce secteur, car motif présence ET, forces uniformes τ, résilience nulle et polarité produit.

Ainsi G réalise x XOR f si toutes les gardes sont satisfaites et c sinon. Le coût est exactement 2n pour la formule donnée : n−1 effacements, n−1 échos de réduction, un assemblage, un écho terminal. Sa profondeur est au plus ceil(log2 n)+3 par équilibrage des échos (les effacements en parallèle). Pour AND_n : t_i=1, c=f=0. Pour OR_n : t_i=0, c=1, f=0. Des variantes à littéraux signés et des NAND/NOR sont immédiates. Pour un monôme de degré n>2, ce coût 2n améliore la composition standard de n−1 portes AND à quatre opérations, 4(n−1), sans changer l'encodage externe. À n=2 il retrouve la borne quatre de PR82 ; à n=1 une projection suffit. Aucun minimum universel 2n n'est revendiqué.

Un compilateur ANF peut donc remplacer chaque monôme de degré k≥2 par ce produit masqué à 2k opérations, garder les degrés 0 et 1 gratuits, et sommer t monômes par t−1 échos. Des optimisations par partage des gardes peuvent encore réduire le coût, mais elles ne sont pas chiffrées ici.

## 6. Qualification exécutée (V)

Trois bancs sont déposés et exécutés dans le moteur JavaScript disponible :
- verify_arithmetic_extension.js : six profils (L,K,S)=(1,2,1),(1,3,5),(2,5,16),(3,4,63),(6,8,1000),(8,13,3). Domaine exhaustif des opérandes jusqu'à 4 bits ; échantillons déterministes et cas limites au-delà ; comptages à 64 bits, calcul complet des produits jusqu'à 32 bits. 4620 soustractions, 2580 comparaisons, 4944 multiplications, 92124 états de sortie. 12282 produits de bits (toutes valeurs jusqu'à 10 bits) et conversions du secteur présence. Le moteur général de sélection par rangs est repris textuellement de la PR83 (blob 678e989916fa1dd1f01d5ae5edc86881b015b13e).
- verify_optimized_arithmetic.js : mêmes six profils, mêmes règles de dénombrement, sept circuits dont emprunts préfixes et multiplication arbre. 9240 soustractions, 5160 comparaisons, 7416 multiplications, 156048 états de sortie ; 3456 cas de grande largeur. Les 12282 contrôles des produits masqués, 24 conjonctions présence et 12 aller-retours sont également rejoués. Tous les états de sortie sont comparés sur les cinq composantes aux codes de l'arithmétique entière BigInt. Évaluation des multiplications jusqu'à 32 bits dans ce banc, graphes construits jusqu'à 64 bits. Ne pas additionner ces compteurs aux précédents comme s'il s'agissait d'expériences distinctes.
- countercheck_arithmetic_extension.js : même générateur de DAG optimisés, mais oracle indépendant du secteur uniforme, tuple (longueur,force,résilience,polarité), avec phase 0 et symbole unique invariants. Vérifie exactement les cinq composantes par cette représentation, pas uniquement la polarité. Six couples (L,S), largeurs 3,5,7,16,31,32,63,64, treize entrées déterministes par configuration et trois circuits (soustraction et comparaison préfixes, multiplication arbre), soit 1872 évaluations, 52962 états de sortie, dont 78 multiplications effectivement exécutées à 64 bits (128 bits de produit). En plus, 16320 contrôles exhaustifs de toutes les gardes t_i, constantes c,f et entrées jusqu'à cinq bits. Les algorithmes de génération du DAG sont partagés ; l'indépendance concerne l'évaluation du noyau, non la topologie. Les sorties sont confrontées à BigInt et aux tables booléennes analytiques.

Toutes les assertions des trois bancs ont réussi. Les résultats exacts sont dans results/annexe_circuits/arithmetic_extension.json, optimized_arithmetic.json, arithmetic_extension_countercheck.json. Reproduction : node verification/annexe_circuits/verify_arithmetic_extension.js ; node verification/annexe_circuits/verify_optimized_arithmetic.js ; node verification/annexe_circuits/countercheck_arithmetic_extension.js. Aucune exécution Rust/RemoteOps, aucune mesure matérielle déclarée pour ce lot.

## 7. Périmètre et suite

La PR83 a été constatée fusionnée. Le plafond de trois nouvelles PR FEP du 3 décembre est atteint (81,82,83) : ce développement est commité sur research/arithmetic-extension, sans nouvelle PR ni fusion. Les nouvelles portes sont externes au manuscrit, les lois restent identiques. La recherche d'antériorité des constructions FEP spécifiques n'est pas terminée. Restent notamment optimisation des systèmes (minima, partage inter-portes, synthèse automatique), arithmétique signée et division, comparaison d'encodages, contre-vérification native Rust et qualification distante. Le modèle étudié représente chaque bit par un état FEP ; il ne revendique pas d'ALU matérielle monolithique ni de performances physiques.
