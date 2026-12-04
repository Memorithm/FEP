# Piste 3 — Algèbre booléenne vectorielle fermée et déclenchement par sentinelle

3 décembre 2026. Suite d'ECHO_MULTICANAL.md et EXTENSION_ARITHMETIQUE.md. Référentiel FEP 6.0 Release 1.0, niveau 1, §§1–4, source immuable ea0f39f7e582f126d4e7230a8c987fccc951596e. Paramètres B≥2,L≥1,K≥2,S≥1 entiers, constantes de référence, τ=ceil(S/4). D = démonstration ; V = contrôle fini. Le manuscrit et les lois restent gelés. Coûts : opérations primitives du noyau ; constantes et copies gratuites, partage autorisé. Aucun coût physique mesuré.

## 1. Déclenchement sans perte des bits : sentinelle permanente (D)

Pour L≥2, fixer d=min(B,L−1) symboles distincts a_0,...,a_(d−1), et poser C(x)=(a_0 suivi des a_i tels que x_i=1 dans l'ordre des indices,0,0,+1,forces). La première occurrence, dite sentinelle, a force S ; chacune des occurrences optionnelles a force τ. Le symbole a_0 peut ainsi apparaître deux fois : l'appariement ordinal distingue la première occurrence permanente de la seconde optionnelle. La longueur maximale est 1+d≤L. L'encodage est injectif, même à S=1 où les forces de la sentinelle et des voies coïncident (elles restent distinguées par leur rang).

Fixer J=(a_0,S,0,+1,(S)), et U=C(1,...,1).
    Meet(X,Y)=X⊗Y.
    Join(X,Y)=U⊗(X⊕(Y⊕J)).
Le premier réalise AND composante par composante : l'appariement associe les premières occurrences et, seulement lorsque les deux bits de voie 0 valent 1, les secondes ; toutes les autres voies s'intersectent. La résilience reste zéro et les signes/phases fixes.

Pour Join, Y⊕J confirme exactement la sentinelle (première occurrence a_0), dont la force saturée reste S. Le décor des bits est inchangé. La résilience devient
    g=S−floor(S/(2L))≥τ.
En effet g≥ceil(S/2)≥ceil(S/4). Toutes les occurrences optionnelles de ce Y activé ont donc évidence τ lorsque assemblées dans X. L'évidence de la sentinelle vaut g ; celle-ci est confirmée, déjà saturée. Chaque voie commune est confirmée, les voies présentes seulement à droite deviennent candidates. Le pool contient exactement une sentinelle et l'union des voies ; sa taille est ≤L, aucune éviction. Les forces optionnelles sont ≥τ. La restitution peut ne pas respecter l'ordre canonique ; U est donc l'opérande GAUCHE de l'écho final, qui réordonne les symboles par le modèle, préserve la première/éventuelle seconde occurrence de a_0, ramène les forces à S ou τ selon la position et la résilience à zéro. Phase/polarité fixes. On obtient C(x OR y) exactement.

Le secteur constitue un treillis booléen de d voies pour ces deux opérations composées, avec AND à une opération et OR à trois. Elles ne donnent pas à elles seules la négation : les compositions avec constantes et projections sont monotones pour l'inclusion. L'identité de treillis ne signifie pas que l'assemblage brut est une union canonique ou associative en général.

## 2. Sentinelle temporaire et encodage sans occurrence permanente (D)

Poser maintenant P_w(x)=(mot ordonné des a_i tels que x_i=1,0,0,+1,forces τ), avec w≤min(B,L). Pour AND, P(x)⊗P(y)=P(x AND y). Si w≤min(B−1,L−1), réserver un symbole distinct e et une place libre dans tout état de code. Fixer J_e=(e,S,0,+1,(S)), M=P_w(1,...,1).
    Join(X,Y)=M⊗(X⊕(Y⊕J_e)).
Y⊕J_e ajoute e et donne la même résilience g≥τ, même lorsque Y est vide ; le signe/phase restent +1,0. Le deuxième assemblage réalise une union de supports, plus e, de longueur ≤w+1≤L. L'écho par M en premier opérande supprime e, restaure l'ordre et les forces τ, et remet la résilience à zéro. Donc OR est également fermé à coût trois dans ce secteur, sans sentinelle stockée en permanence. Les deux versions ont des bornes différentes en B : la version permanente partage le symbole de sa sentinelle avec une voie ; la version temporaire exige un symbole réservé distinct.

## 3. Complément vectoriel à largeur maximale (D)

Pour tout w≤min(B,L), y compris L=1 et w=L, utiliser P_w du §2 sans réserver de symbole. Pour chaque voie i, poser
    M_i=(a_i,0,0,+1,(τ)),
    J_i=(a_i,S,0,−1,(S)),
    R_i(X)=((M_i⊗X)⊕J_i)⊖J_i.
Si x_i=1, l'écho donne le singleton positif, l'assemblage opposé est inactif, puis l'effacement opposé supprime sa force τ : R_i est vide, résilience 0, signe positif. Si x_i=0, l'écho est vide, l'assemblage initialise le singleton négatif de force S et résilience g≥τ, et l'effacement aligné est inactif. R_i est alors un singleton négatif ACTIF. Les deux cas ont phase zéro.

Accumuler tous les R_i par assemblage, en partant de Z_0=(ε,0,0,−1,()). Un R_i vide est inactif, indépendamment de son signe. Un R_i non vide a le signe négatif commun, avec évidence min(g,S)=g≥τ, et un symbole inédit. Aucun conflit ni éviction : il existe au plus w≤L symboles. La résilience de l'accumulateur n'a pas à atteindre τ, car il est toujours résident, jamais entrée droite. Son signe reste négatif, même lorsque toutes les voies sont vides ; cet invariant dépend de l'initialisation explicite Z_0.

Pour le dernier écho, prendre comme opérande gauche M^- égal au mot complet des w voies, forces τ, phase zéro, signe négatif, résilience zéro. La sortie a le support complémentaire, forces τ, phase zéro, résilience zéro, signe positif. Ainsi
    NOT_w(X)=M^-⊗(((Z_0⊕R_0(X))⊕R_1(X))...⊕R_(w−1)(X))
réalise P_w(NOT x) exactement, en 4w+1 opérations (3 par voie, w assemblages, un écho final). Les R_i peuvent être calculés en parallèle, puis w assemblages séquentiels : profondeur au plus w+4. Les constantes sont toutes des états valides.

La négation vectorielle est donc disponible à pleine largeur. Par De Morgan,
    OR_w(X,Y)=NOT_w(NOT_w(X)⊗NOT_w(Y)).
C'est une construction à coût ≤12w+4, ne nécessitant aucun emplacement ni symbole supplémentaire. AND et NOT suffisent à la complétude fonctionnelle booléenne, voie par voie : toute même fonction booléenne f de plusieurs mots est réalisable indépendamment sur chacune des w coordonnées. Avec des constantes vectorielles spécifiques et des masques par AND, on peut aussi réaliser des fonctions différentes f_i des entrées DE LA MÊME voie : calculer chacune des f_i, masquer par le singleton de voie i, puis réunir les résultats avec OR. Il ne s'agit pas d'une preuve de permutation ou de transfert arbitraire entre voies ; ces opérations de routage restent à étudier. Les canaux de phase/polarité ne sont pas libres dans cette construction, car ils sont employés pour l'déclenchement et le complément. Aucun coût d'extraction des valeurs en bits matériels n'est inclus.

### 3.1. Variante équilibrée pour largeur avec place et symbole réservés

Pour w≤min(B−1,L−1), produire séparément
    Q_i=M^-⊗(Z_0⊕R_i(X)).
Ce code positif de résilience nulle contient la voie i si et seulement si x_i=0. L'assemblage avec Z_0 est nécessaire dans cette formule : sans lui, un R_i vide de signe positif donnerait un écho de signe négatif, rompant la fermeture des codes. Combiner les Q_i par le OR à trois opérations du §2 en arbre équilibré. Coût ≤5w+3(w−1)=8w−3 ; profondeur ≤5+3ceil(log2 w). Il s'agit d'une alternative asymptotiquement logarithmique en w, pas d'un gain de profondeur garanti pour chaque petite largeur. La variante séquentielle du §3 est plus compacte.

## 4. Profil officiel et limites (D)

B=36,L=6,K=8,S=1000, τ=250, g=917. Le secteur de la sentinelle permanente a 5 voies et 32 codes ; le secteur temporaire aussi. Sur l'encodage sans sentinelle à 5 voies, AND réalise cinq conjonctions en un écho, OR réalise cinq disjonctions en trois opérations, NOT réalise cinq compléments en 21 opérations. On obtient une algèbre booléenne vectorielle fermée (et non seulement une juxtaposition de canaux indépendants). À pleine largeur de six voies, AND coûte 1, NOT 25, OR par De Morgan ≤76. L'ancien secteur multicanal à six AND + deux XOR possède d'autres propriétés et un autre choix de codes ; on ne cumule pas gratuitement ces capacités avec le nouveau secteur.

Ces valeurs sont des coûts constructifs, pas des minima ; aucune mesure de vitesse physique, ni preuve de meilleure efficacité que le calcul SIMD existant. Les principes d'intersection, union et complément sont classiques ; la réalisation par les trois lois et l'utilisation de la résilience comme déclenchement transitoire sont les constructions spécifiques à FEP. La recherche d'antériorité n'est pas achevée.

## 5. Qualification V

verify_packed_lattice.js : oracle complet par tri, appariement séquentiel, LCS scalaire, score rationnel et effacement positionnel. Huit profils (2,2,2,1),(2,3,3,2),(3,3,5,3),(3,4,4,5),(4,2,3,16),(4,5,7,17),(6,7,8,63),(36,6,8,1000). 5480 paires exhaustives du secteur permanent (AND et OR), 132 déclenchements, 10960 absorptions, 10960 distributivités et 5480 associativités (troisième opérande échantillonné), 2156 paires exhaustives du secteur temporaire (OR, NAND, deux identités de De Morgan), 86 compléments avec involution et 172 compléments à pleine largeur. Tous les états de sortie sont comparés intégralement.

countercheck_packed_lattice.js : oracle indépendant avec appariement ordinal par rangs, sélection par comptage, réduction exacte à phase 0, et assertion que chaque assemblage ne requiert aucune éviction et que chaque écho a au moins un facteur de résilience zéro. 66 profils (B,L,S) incluant L=1 et S=1, ainsi que l'échelle 1000 ; 416 compléments à pleine largeur, 9792 paires pour AND et OR par De Morgan, 192 compléments équilibrés, 2432 paires de OR à sentinelle temporaire. Exhaustivité dans chaque secteur de bits testé, pas sur E entier. Premier essai de la variante équilibrée incorrect sur le signe du vide : l'écho direct par M^- d'un R_i vide positif donne un signe négatif. Correction : assemblage préalable dans Z_0 ; borne corrigée à 8w−3, profondeur 5+3ceil(log2 w). Rejeu final réussi ; les résultats du premier banc ne sont pas affectés.

Résultats : results/annexe_circuits/packed_lattice.json et packed_lattice_countercheck.json. Les deux vérificateurs sont inscrits dans ci/fep-replays.json (16 replays JS au total). Exécutions dans le moteur JavaScript disponible ; qualification Rust/RemoteOps et CI GitHub Actions non effectuées pour ce lot. La protection obligatoire fep-required-ci est configurée sur main (ruleset 28696735, intégration GitHub Actions 15368, sans bypass) et l'auto-merge du dépôt autorisé ; le workflow et les résultats sont encore sur research/arithmetic-extension. Les trois PR du 3 décembre sont déjà consommées ; aucune nouvelle PR ni fusion. La CI requise devra effectivement réussir sur la première PR avant toute fusion ; ne pas assimiler le réglage du dépôt à un certificat de CI. Le manuscrit et les lois restent inchangés.
