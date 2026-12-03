# Piste 3 — Inhibition collective et dénombrement exact des bassins

4 décembre 2026. Suite de BASSINS_INHIBITION_MUTUELLE.md et MEMOIRE_RETROACTION.md. Référentiel FEP 6.0 Release 1.0, niveau 1, §§2–4, blob normatif ea0f39f7e582f126d4e7230a8c987fccc951596e. Manuscrit et lois gelés. D = démonstration ; V = contrôle fini. Le lot est isolé sur une branche descendante de la PR84 afin de ne pas interrompre sa CI.

## 1. Carte collective (D)

Choisir w symboles distincts, 2≤w≤min(B,L), dans un ordre canonique. Le registre X(h) encode h∈{0,...,S}^w par le support des forces positives, phase zéro, polarité positive et résilience nulle. Poser g=S−floor(S/(2L)), c=ceil(g/4), et supposer 0<d<c, θ>d, θ+c−1≤S. Noter H_i=[h_i≥θ], A=AND_i NOT H_i, B=NOT(AND_i H_i). La commande de renforcement de la voie i est
    b_i=A OR (H_i AND B).
Si toutes les voies sont basses, toutes reçoivent une impulsion ; si toutes sont hautes, aucune ; sinon seules les hautes reçoivent une impulsion. Cette règle COÏNCIDE avec l'inhibition mutuelle précédente pour w=2. Pour w>2, c'est une généralisation choisie : ce n'est pas la règle différente « renforcer i seulement si tous ses voisins sont bas », ni un théorème sur tous les graphes d'inhibition.

La construction de MEMOIRE_RETROACTION.md §3 compile les seuils en codes scalaires et b_i par AND/OR/NOT natifs. Elle convertit les résultats en impulsions actives sur les destinations, à partir de la même copie de l'état initial, assemble puis applique F_d et un écho de normalisation. Elle réalise exactement
    h'_i=F(h_i,b_i),
    F(h,0)=max(0,h−d),
    F(h,1)=max(0,min(S,h+c)−d) si h>0,
    F(0,1)=max(0,g−d).
Les contrôles ne sont pas recalculés pendant les assemblages. Il n'y a pas de test externe des forces pendant l'exécution du circuit. La règle booléenne est une composition de lois existantes, non une nouvelle primitive. Les constantes, la réutilisation et les copies sont autorisées. Les canaux de phase/polarité/résilience sont fixés sur les codes externes.

## 2. Classification de tous les attracteurs (D)

Poser r=gcd(c,d), q=c/r, p=d/r, ℓ=θ−d, I=[ℓ,ℓ+c−1]. Dès qu'un état possède un ensemble non vide et propre J de voies hautes, J est invariant : chaque voie de J reste au moins θ et converge vers S−d ; les autres décroissent vers zéro. Il existe donc un point fixe pour chaque sous-ensemble non vide et propre J, soit 2^w−2 points fixes. Le symbole B de la section 1 désigne ici un résultat logique et ne doit pas être confondu avec la taille de l'alphabet.

Tant qu'aucune séparation n'intervient, toutes les voies ont la même catégorie et suivent la même carte scalaire négative N(h)=F(h,[h<θ]). La convergence scalaire vers I a été démontrée dans MEMOIRE_RETROACTION.md. Dès que toutes sont dans I, écrire h_i=ℓ+rj_i+e_i, 0≤j_i<q, 0≤e_i<r. La rotation commune (j_i,e_i)→(j_i−p mod q,e_i) conserve les restes. La catégorie basse est j_i<p. Si tous les j_i sont égaux, les catégories restent identiques, et chaque choix de w restes définit un cycle distinct de période minimale q. Si deux j_i diffèrent, le mot circulaire indicateur du bloc [0,p−1] ne peut être invariant par leur décalage non nul (il possède une seule entrée dans le bloc). Une séparation intervient donc en au plus q observations, suivie d'un point fixe.

Théorème : exactement 2^w−2 points fixes et r^w cycles non triviaux de période q ; les cycles contiennent q r^w=c r^(w−1) états. Toutes les conditions initiales convergent vers ces attracteurs. Aucun autre cycle n'est possible par la dichotomie précédente. Le résultat ne décrit pas l'espace complet E, ni toutes les cartes définissables par FEP. Il concerne cette carte fixe, sur ce secteur, avec les hypothèses indiquées. Pour r=1 et θ≤g−c, une paire de forces distinctes ne peut fusionner tant que leurs catégories coïncident (preuve du secteur à deux voies applicable composante par composante). Le bassin cyclique est alors exactement la diagonale, de cardinal S+1.

## 3. Dénombrement exact sans parcours cartésien (D)

Pour chaque force initiale h∈{0,...,S}, construire son itinéraire scalaire W(h), mot binaire des catégories successives de N. Choisir un entier T tel que N^T(h)∈I pour toutes les forces ; il existe par convergence sur l'ensemble fini. Enregistrer exactement T+q catégories (indices 0,...,T+q−1). Deux mots ainsi obtenus sont égaux si et seulement si les itinéraires infinis sont égaux : après T les catégories sont q-périodiques. Cette construction utilise S+1 trajectoires scalaires, et non (S+1)^w états.

Construire un arbre de préfixes des mots, avec multiplicité n(v) égale au nombre de forces ayant le préfixe v. Pour une feuille f, les w forces choisies parmi ses n(f) forces ont des itinéraires égaux ; elles ne se séparent jamais. Le bassin cyclique total vaut
    C_w=Σ_feuilles f n(f)^w.
Pour un ensemble fixé J de k voies hautes (1≤k<w), la première séparation au préfixe v arrive exactement lorsque les forces de J appartiennent à son fils 1 et les autres à son fils 0. Le nombre de conditions initiales de ce bassin fixe vaut
    A_w(k)=Σ_noeuds v n(v1)^k n(v0)^(w−k),
avec n absent = 0. La formule dénombre chaque vecteur une seule fois car le premier préfixe où les itinéraires divergent est unique. Avant cette divergence, la carte collective suit les mêmes trajectoires scalaires ; à la divergence elle entre dans la région invariante J. Le choix de J n'influence le compte que par k, mais A_w(k) et A_w(w−k) ne sont pas nécessairement égaux. Le total vérifié est
    (S+1)^w = C_w + Σ_(k=1..w−1) binom(w,k) A_w(k).
Ces formules sont exactes pour les tailles de bassins des points fixes et le bassin cyclique RÉUNI ; elles ne donnent pas ici chaque bassin de cycle individuellement. Les calculs utilisent des entiers BigInt, sans approximation numérique.

## 4. Profil officiel (D/V)

B=36,L=6,K=8,S=1000 ; g=917,c=230 ; θ=500. À largeur w=6, le secteur contient exactement 1001^6=1006015020015006001 états de forces (pas le cardinal de E). Les calculs par itinéraires donnent :

| d | r | Points fixes | Cycles | Période | États périodiques non fixes | Bassin cyclique total |
|---:|---:|---:|---:|---:|---:|---:|
| 7 | 1 | 62 | 1 | 230 | 230 | 1001 |
| 10 | 10 | 62 | 1000000 | 23 | 23000000 | 99531443 |

Pour d=10, les 102 feuilles de l'arbre d'itinéraires ont les multiplicités : deux feuilles de taille 1, une de taille 9 et 99 de taille 10. D'où C_6=2+9^6+99×10^6=99531443. Pour d=7, les 1001 feuilles ont taille 1. Les bassins fixes sont calculés dans le JSON pour chaque cardinalité k ; par exemple un ensemble fixé de deux voies hautes a, à d=10, un bassin de 15984134792180221 états. Il y a binom(6,2)=15 ensembles de ce type. La modification de d de 7 à 10 produit 1000062 attracteurs au lieu de 63 dans cette carte. Ce n'est pas une énumération physique ou une simulation exhaustive de 10^18 états : le compte découle du théorème et d'un dénombrement de 1001 itinéraires scalaires. Les paramètres et la règle choisie sont déterministes ; aucune interprétation en secondes ou performance matérielle.

## 5. Qualification V

verify_collective_basins.js : 158 graphes fonctionnels exhaustifs, 6712913 conditions initiales, 2108 attracteurs, 4087 états sur cycles non triviaux. Comparaison exacte de 1514 comptes de bassins ou agrégats, et 6712913 comparaisons de la destination de chaque condition initiale par premier préfixe divergent. Les cas exhaustifs incluent deux cartes officielles à deux voies, et les petits profils à trois ou quatre voies ; les profils officiels à trois/six voies ne sont comptés que par itinéraires. L'algorithme de graphe et l'algorithme de préfixes utilisent la même récurrence scalaire, mais des méthodes distinctes de dénombrement. Le second script réalise directement les opérations natives.

countercheck_collective_basins.js : oracle complet repris de verify_feedback_memory.js ; six profils, 122983 pas comparés aux états FEP attendus, dont 118098 conditions initiales avec vérification exhaustive d'un pas sur quatre petits profils. 164 vérifications de points fixes, 84 cycles complètement parcourus (1742 pas), 192 trajectoires transitoires échantillonnées. Au profil officiel à six voies d=10, 64 représentants de cycles sont échantillonnés de façon déterministe ; le million de cycles n'est pas rejoué intégralement. Le contrôle de minimalité porte sur chaque cycle parcouru. Les deux bancs ont été exécutés, toutes assertions réussies. Résultats : results/boolean/collective_basins.json et collective_basins_countercheck.json. Ajout au manifeste de CI de cette branche (29 certificats JS, plus Python/Rust). Aucun run GitHub Actions ni RemoteOps de ce lot n'est encore qualifié. La PR84 conserve son ancien commit et sa CI indépendante. Ne pas fusionner cette branche avant sa propre CI obligatoire. Aucune revendication d'antériorité des constructions classiques de rotations, graphes ou arbres de préfixes ; l'apport examiné est leur réalisation et combinaison exactes avec le noyau FEP. Aucun changement de loi ou de manuscrit.

## 6. Suite

Examiner les graphes d'inhibition partielle (anneaux, chaînes, réseaux orientés) et les modes synchronisés par groupes. La classification de cette règle collective ne doit pas être extrapolée à ces cartes différentes. Rechercher ensuite des compositions de contrôle qui sélectionnent ou modifient un attracteur sans perdre l'information des autres voies.
