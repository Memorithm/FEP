# Piste 3 — Calcul booléen natif à encodage fixe

Statut : D (démonstrations), V (contrôles finis exacts). Développement après validation de l'orientation de piste 3 par la poursuite demandée. Lois FEP 6.0 Release 1.0, niveau 1, inchangées ; manuscrit gelé. Référentiel normatif : blob ea0f39f7e582f126d4e7230a8c987fccc951596e, docs/source/FEP_6.0_manuel.src.html, §§1–4. Aucune dépendance à la construction de groupes de la piste 2 : les deux résultats sont distincts.

## 1. Objectif et modèle de calcul

Paramètres B≥2,L≥1,K≥2,S≥1 entiers, constantes de référence τ=ceil(S/4), diviseur de renforcement 4, friction floor(Sn/(2L)), coefficients de l'écho 1/5,4/5,1/10. Une formule FEP est un arbre dont les feuilles sont des entrées variables codées ou des états constants valides, dont les nœuds sont les opérations du noyau ⊕, ⊖, ⊗ et éventuellement F_d à d fixé. Chaque nœud compte pour une opération, une feuille pour zéro. Les variables peuvent être répétées. La profondeur compte les opérations du chemin le plus long. Un circuit avec partage de sous-expressions est un autre modèle : les minima de formules ne constituent pas automatiquement des minima de circuits. Les constantes, le stockage, la copie et le décodage ne sont pas inclus dans le coût ; aucune mesure matérielle de latence ou d'énergie n'est revendiquée.

La fermeture booléenne exige l'égalité EXACTE des cinq composantes du résultat avec l'un des deux états de code, pas seulement la polarité. Les états intermédiaires peuvent sortir du secteur booléen. La construction n'est pas un programme de permutations conditionnées par des bits externes : les variables sont effectivement les opérandes des lois. Aucun branchement conditionnel, lecture de polarité ou appel à un décodeur externe n'est nécessaire pendant l'évaluation.

## 2. Encodage et XOR natif (D)

Fixer un symbole a et le mot M=a^L. Pour b∈{0,1}, définir
    C_b=(M,0,0,(-1)^b,(τ,...,τ)),
    J_b=(M,τ,0,(-1)^b,(τ,...,τ)).
Les C_b sont les deux états booléens ; les J_b sont des constantes auxiliaires à évidence active. Les deux familles sont valides, y compris S=1. Les C_b ont résilience nulle, ce qui empêche leur emploi direct comme entrée active d'assemblage ou d'effacement, mais pas leur emploi en écho.

Pour tout x,y∈{0,1}, l'appariement d'écho des deux mots identiques est complet, toutes les forces minimales valent τ, la résilience reste zéro, la phase est zéro et les polarités se multiplient. Donc :
    C_x ⊗ C_y = C_(x XOR y)
    C_x ⊗ C_1 = C_(NOT x).
Ces identités sont exactes pour tous paramètres admissibles. Une opération suffit pour chacune et est nécessaire (une formule à zéro opération ne peut être que constante ou projection). XNOR s'obtient avec deux échos. Un seul nœud ne peut donner XNOR sur cet encodage : les opérations ⊕ et ⊖ à entrée de résilience nulle renvoient le résident, et l'écho donne XOR, pas son complément.

## 3. Template universel des huit fonctions binaires non affines (D)

Écrire XOR pour l'opération booléenne, distincte du signe ⊕ d'assemblage. Choisir trois bits b,c,d. La formule
    G_(b,c,d)(X,Y) =
       ((X ⊗ (Y ⊖ J_(1-b))) ⊕ J_(c XOR d)) ⊗ C_d
emploie exactement quatre opérations : effacement, écho, assemblage, écho.

Preuve :
- Pour Y=C_b, l'effacement par J_(1-b) a z=−K et enlève exactement τ à chaque force ; le motif devient vide, résilience nulle, phase zéro et polarité préservée. Pour Y=C_(1-b), z=K et l'effacement est inactif.
- Si Y est effacé, l'écho avec X donne le motif vide de résilience nulle. L'assemblage suivant initialise M à forces τ, phase zéro, polarité (-1)^(c XOR d) ; sa résilience est max(0,τ−floor(S/2)). Le dernier écho avec C_d donne exactement C_c.
- Si Y n'est pas effacé, le premier écho vaut C_(x XOR y). L'assemblage par J_(c XOR d) est rejeté intégralement si les polarités sont opposées ; sinon il confirme toutes les occurrences. Les forces peuvent augmenter, mais restent ≥τ, le motif et la phase et la polarité sont conservés. Le dernier écho impose toutes les forces à τ et la résilience à zéro, tout en multipliant la polarité par (-1)^d. Il rend exactement C_(x XOR y XOR d).

Ainsi
    G_(b,c,d)(C_x,C_y)=C_c si y=b,
                         C_(x XOR y XOR d) sinon.
La normalisation finale est indispensable dans la preuve : les confirmations peuvent modifier les forces, et S=1 peut produire une résilience non nulle à l'initialisation. On ne se contente pas de vérifier la polarité.

Toute fonction binaire non affine possède une décomposition ANF sur F_2 de la forme f(x,y)=α0 XOR α1*x XOR α2*y XOR x*y. Sur y=α1, sa dérivée discrète en x vaut zéro, donc elle est constante ; sur y=1−α1, elle vaut un, donc f=x XOR f(0,1−α1). Choisir b=α1, c=f(0,b), d=f(0,1−b) XOR (1−b). Le template réalise exactement f. Réciproquement les huit choix de (b,c,d) réalisent huit fonctions non affines distinctes. En particulier :
    AND  = G_(0,0,1)
    NAND = G_(0,1,0)
    OR   = G_(1,1,0)
    NOR  = G_(1,0,1).
Les quatre autres fonctions non affines (deux implications et deux non-implications) sont obtenues par les choix restants. Toutes les fonctions binaires sont donc réalisables avec au plus quatre opérations FEP, sur le même encodage et sans nouvelle loi. Les huit fonctions affines sont constantes, projections, leurs négations, XOR, XNOR, avec coûts 0,1 ou 2.

## 4. Complétude fonctionnelle et compilateur ANF (D/V)

La forme normale algébrique (ANF) d'une fonction de n bits est une somme XOR de monômes de variables distinctes, avec coefficients dans F_2. Cette représentation et sa complétude sont classiques : C. Carlet, Boolean Functions for Cryptography and Coding Theory, Cambridge University Press, 2021, section 2.2 (https://www.math.univ-paris13.fr/~carlet/book-fcts-Bool-vect-crypt-codes.pdf) ; la source est utilisée pour le contexte ANF, pas comme preuve d'antériorité FEP.

Pour compiler une table de vérité, appliquer la transformée de Möbius sur le cube booléen, puis réaliser chaque monôme par des AND et les sommes par XOR sur le codage C. En effet, pour m∈{0,1}^n et a_m coefficient de monôme, la transformée inverse sur F_2 satisfait f(m)=XOR_(j⊆m) a_j ; la transformée est son propre inverse. Les constantes C_0,C_1 représentent les monômes de degré zéro. Tous les sous-résultats de portes sont des codes valides par §§2–3 ; la composition donne l'égalité complète avec C_(f(x)).

**Théorème : le noyau FEP est fonctionnellement complet sur un encodage booléen commun, pour tous les profils admissibles entiers du profil de constantes de référence.** Cela ne prétend pas que chaque opération isolée soit complète, ni que tout calcul ait un coût polynomial en n (une table de vérité peut avoir une taille exponentielle). La construction est indépendante des groupes locaux et de Barrington.

Borne constructive de taille : pour t≥1 monômes non nuls de degrés k_i, compter 4 Σ_i max(0,k_i−1) + (t−1) opérations ; si la fonction est nulle, C_0 seul suffit. Un monôme peut être calculé avec des AND équilibrés. Ces bornes ne constituent pas une optimisation globale de circuits.

## 5. Parité et majorité (D)

La parité de n≥1 bits est le produit d'échos des n états codés. Chaque association est valable sur C car l'écho y agit exactement comme XOR. Taille n−1, profondeur séquentielle n−1, ou profondeur équilibrée ceil(log2 n). Dans le modèle de formules ou circuits à portes d'arité au plus deux, la parité dépend des n variables, donc nécessite au moins n−1 portes binaires et profondeur au moins ceil(log2 n) ; la borne de taille suit en considérant le sous-graphe connexe des ancêtres de la sortie (n sources variables, b portes binaires, u unaires, au moins n+b+u−1 arêtes et au plus 2b+u). Les constantes ne réduisent pas cette borne. Les deux bornes sont atteintes par l'écho.

Pour trois bits :
    maj(x,y,z)=x XOR ((x XOR y) AND (x XOR z)).
Si y=z=x, les deux différences sont nulles ; si y=z=1−x elles valent un et inversent x ; si y≠z au moins l'une est nulle et la majorité vaut x. Cette formule requiert trois XOR et un AND, donc 7 opérations FEP, profondeur 6 avec le template AND. Une autre formule :
    maj(x,y,z)=(x AND y) XOR ((x XOR y) AND z)
requiert 10 opérations, mais profondeur 5 en exécutant les branches en parallèle (la seconde porte AND masque z en parallèle avec x XOR y). Il s'agit de deux bornes constructives, pas d'une preuve de minimalité pour la majorité.

## 6. Minima exacts des 16 fonctions binaires sur le profil minimal (D/V)

Profil B=2,L=1,K=2,S=1, 24 états. Encodage C du §2. Grammaire de formules : toutes les constantes valides (24), x,y, toutes opérations ⊕,⊖,⊗, et F_1. F_0 est l'identité, F_d=F_1 pour d≥1 à S=1 ; elles ne peuvent améliorer un coût minimal. Énumérer par nombre de nœuds, mémoriser le vecteur de quatre états de sortie (00,01,10,11), et ne conserver que sa première occurrence. Justification : remplacer un sous-terme par un autre de même vecteur ne change aucune valeur de toute composition, et une formule minimale ne contient pas de sous-terme non minimal pour son vecteur. L'induction sur les coûts donne donc une énumération exhaustive des vecteurs de coût minimal ≤4, et leurs témoins. Les résultats sont des minima dans la grammaire spécifiée, pas des minima sur tous les encodages ou tous les profils.

Couche 0 : 26 vecteurs distincts.
Couche 1 : 23 nouveaux vecteurs.
Couche 2 : 115 nouveaux vecteurs.
Couche 3 : 759 nouveaux vecteurs.
Couche 4 : 2643 nouveaux vecteurs.
160340 applications de nœuds (y compris F_1). Les 16 cibles sont toutes atteintes. Par masque de vérité 0..15 (bit j de masque = sortie pour j=2x+y), les minima sont
    [0,4,4,1,4,1,1,4,4,2,0,4,0,4,4,0].
Les huit fonctions non affines nécessitent exactement 4 opérations sur ce profil dans ce modèle. NOT et XOR : 1 ; XNOR : 2 ; constantes/projections : 0. La borne universelle de quatre opérations est donc optimale comme borne uniforme sur les profils pour cet encodage et cette grammaire. Le minimum pour un profil arbitraire, un autre encodage ou un circuit DAG n'est pas déduit.

Le vérificateur de synthèse JavaScript utilise des tables sur l'espace complet et conserve un témoin par vecteur. Un second oracle Python, écrit séparément avec tuples d'états, opérations littérales, ensembles et produit cartésien, a été exécuté dans le conteneur local et reproduit exactement les cinq couches, les 160340 applications et les 16 coûts. Ni import de l'ancien oracle ni appel au moteur FEP JavaScript dans ce second calcul.

## 7. Qualification effectivement réalisée

verify_native_gates.js : 240 profils B=2, L∈{1,2,3,6,8}, K∈{2,3,4,5,8,13}, S∈{1,2,3,4,5,16,63,1000}. Tous les résultats sont comparés sur les cinq composantes. Les lois sur le secteur d'un symbole ne dépendent pas du nombre de symboles inutilisés ; le profil L=6,K=8,S=1000 est inclus, et la preuve générale couvre B=36. Ce n'est pas une énumération de l'alphabet officiel ou de tout son espace d'états.
- 480 NOT, 5760 contrôles des six portes binaires nommées.
- 7680 contrôles du template des huit fonctions non affines, 15360 évaluations des 16 ANF binaires.
- 1920 contrôles de chacune des deux formules de majorité (7 et 10 opérations).
- 244800 évaluations de parité sur tous les mots de bits de longueur 1..8, en deux associations séquentielle et équilibrée.
- 24576 évaluations des 256 fonctions ternaires par transformée de Möbius, sur 12 profils L=1,6 ; K=2,3,8 ; S=1,1000.
Le premier prototype avait NAND/OR à quatre opérations pour S≥2 et cinq pour S=1, avec AND par NOT. La synthèse a conduit au template uniforme de quatre et à la majorité de sept opérations. Le prototype est supersédé ; les résultats des différents rejeux ne sont pas cumulés. Les assertions du dernier rejeu ont toutes réussi.

Reproduction depuis la racine du dépôt :
    node verification/boolean/verify_native_gates.js
    node verification/boolean/synthesize_minimal_profile.js
    python3 verification/boolean/countercheck_minimal_profile.py
Résultats : results/boolean/native_gates.json et results/boolean/minimal_formula_search.json. Comparer les JSON sémantiquement (mise en forme et ordre de clés non contractuels). Les exécutions JS ont eu lieu dans le moteur disponible, et le contre-test Python dans le conteneur local. Aucune compilation Rust ni qualification RemoteOps de ce lot n'est déclarée. La branche de la piste 2 (PR81) reste distincte et non qualifiée par CI. L'objectif de complétude est établi par une construction démontrée ; restent optimisation des portes, étude des minima sur d'autres profils et encodages, contre-vérification native, antériorité spécifique et relecture. Aucune mesure de performance physique. Les lois, le manuscrit et les projets externes restent inchangés.
