# Piste 2 — Groupes non résolubles dans le monoïde du noyau complet

2 décembre 2026. Auteur du référentiel : ZEKRITI TAREK. Piste autorisée après note préalable. Lois FEP 6.0 Release 1.0 inchangées ; manuscrit gelé. D = démonstration ; V = contrôle fini ; la qualification distante et la relecture restent séparées.

## 1. Hypothèses et conventions

B≥2,L≥1,K≥2,S≥1 entiers, alphabet fini Σ de taille B. Constantes de référence τ=ceil(S/4), diviseur de renforcement 4, friction floor(Sn/(2L)), coefficients d'écho 1/5,4/5,1/10. États (m,r,t,s,h) conformément aux §§1–4 du noyau. Source immuable : blob ea0f39f7e582f126d4e7230a8c987fccc951596e de docs/source/FEP_6.0_manuel.src.html (https://github.com/Memorithm/FEP/blob/main/docs/source/FEP_6.0_manuel.src.html). Monoïde M engendré par les translations droites x↦x⊕b, x↦x⊗b, x↦x⊖b et F_d (d entier ≥0). Toutes les transformations sont totales sur le même espace fini E. Écrire les produits dans l'ordre d'exécution de gauche à droite. Une identité locale de groupe peut être un idempotent différent de l'identité de E.

## 2. Unités globales et groupe local vide (D)

Tout générateur non identité est non injectif. Pour l'assemblage actif, si une évidence brute d'entrée atteint τ, deux résidents vides de même résilience mais de phases/polarités distinctes donnent la même initialisation, donc collision. Sinon la translation est l'identité. Pour l'effacement, une entrée non vide de résilience positive efface complètement un résident de même mot, forces toutes 1, résilience nulle et interférence −K. Le résident vide correspondant donne la même sortie. Les autres effacements sont identités. F_d est non injectif pour d>0 (forces 1 et motif vide, résilience nulle). Pour l'écho, choisir un symbole dont la multiplicité q dans b est <L (il en existe car B≥2 et |b|≤L). Deux motifs résidents constitués de q et q+1 occurrences de ce symbole, forces 1, résilience nulle, même phase et polarité, donnent le même écho. Le rang d'un produit de transformations d'un ensemble fini ne dépasse le rang d'aucun facteur. Le groupe des unités globales de M est donc trivial.

Cependant F_S est un idempotent projetant sur les 2K états vides de résilience nulle, avec phase et polarité intactes. Sur ce secteur, les échos translatent la phase et multiplient la polarité. Les transformations F_S suivi de l'écho d'une entrée de phase t et polarité s forment un groupe local isomorphe à C_K×C_2, identité F_S. Le monoïde complet n'est donc jamais apériodique.

## 3. Théorème des transferts saturés (D)

Pour tout symbole a, définir le code
    X_a=(a^L,S,0,+1,(S,...,S)).
Définir l'entrée d'effacement
    U_a=(a^L,1,0,−1,(1,...,1)).
Pour a≠b, la transformation
    R_(a,b)(x)=(x⊖U_a)⊕X_b
agit sur les B codes par X_a↦X_b et X_j↦X_j pour j≠a.

Preuve :
- À X_a, l'interférence avec U_a vaut −K, le préfixe est le mot entier, toutes les pertes valent 1. Les forces et la résilience deviennent S−1. Pour S=1 le motif devient vide, sinon il reste a^L.
- L'entrée X_b est alignée et son évidence vaut S à chacune de ses L occurrences. Si S>1, les L candidates de force S, d'un symbole différent, battent strictement les L résidentes de force S−1. Si S=1, l'initialisation retient toutes les candidates et adopte phase 0, polarité +1. Dans les deux cas, le gain de résilience vaut S−floor(S/2)≥1, ce qui ramène la résilience à S. La sortie est exactement X_b.
- Pour j≠a, l'effacement est inactif car le préfixe a^L ne correspond pas. Si j=b, les confirmations ne modifient pas les forces déjà saturées ; le gain est positif, la résilience reste S. Si j≠b, toutes les candidates sont rejetées par priorité résidente à égalité de force S. L'assemblage est l'identité.

Aucune hypothèse supplémentaire sur K, L ou S. Les codes sont de vrais états du noyau, et toutes les entrées sont valides. Une occurrence de force 1 en entrée d'effacement est permise même si elle est sous le seuil d'admission de l'assemblage : ce seuil ne s'applique pas à l'effacement.

## 4. Permutations explicites et théorème de non-résolubilité (D)

Fixer un symbole auxiliaire ω. Sur les n=B−1 codes distincts de X_ω, la composition de trois transferts
    P_(a,b)=R_(a,ω) R_(b,a) R_(ω,b)
échange X_a et X_b, fixe les autres codes de ce secteur. Chaque transposition est un mot de six opérations élémentaires du noyau (trois effacements et trois assemblages). Le code auxiliaire sert seulement au cours de l'exécution ; le mot complet préserve le secteur de n codes. Toutes les transpositions engendrent S_n. En particulier, une transposition et un cycle de longueur n suffisent.

Soit T le sous-monoïde de M engendré par les mots de transposition. La restriction au secteur distingué donne un homomorphisme surjectif φ:T→S_n. Pour ne pas confondre un groupe quotient et un sous-groupe effectif, voici une preuve directe de relèvement.

Choisir f∈T de rang minimal m. Une puissance e=f^k est idempotente (finitude) ; son rang est m car la composition ne peut augmenter le rang et aucune transformation de T n'a un rang inférieur à m. φ(e) est un idempotent d'un groupe, donc l'identité. Dans le monoïde local eTe, toute transformation a son image dans e(E) et un rang exactement m ; sa restriction à e(E) est donc une permutation. Cette restriction est fidèle car e est appliqué en premier. eTe est un monoïde fini de permutations, donc un groupe. φ(ete)=φ(t) pour tout t∈T : le groupe eTe admet S_n comme quotient.

Si B≥6, n≥5 et S_n n'est pas résoluble (il contient A_5). Tout quotient d'un groupe résoluble est résoluble. Le groupe effectif eTe est donc non résoluble. M contient ainsi un groupe non résoluble pour TOUS les profils entiers admissibles de B≥6. Il n'est pas nécessaire de calculer tout M, ni d'exhiber un plongement de S_n dans M pour établir ce résultat. S_n est un quotient d'un groupe local ; un isomorphisme ou un plongement de S_n dans M n'est pas affirmé en général.

Pour B=36,L=6,K=8,S=1000, on obtient un groupe local ayant S_35 comme quotient, donc d'ordre au moins 35! = 10333147966386144929666651337523200000000. En ajoutant au sous-monoïde des permutations une fusion élémentaire R_(a,b) entre deux codes non auxiliaires, les restrictions engendrent aussi le monoïde complet des transformations de n points : toute transformation f est une fusion des fibres vers des représentants distincts, suivie d'une permutation envoyant ces représentants sur leurs images voulues. Donc |M|≥n^n, soit 35^35=1102507499354148695951786433413508348166942596435546875 au profil officiel. Cette borne ne donne ni l'ordre exact de M ni la totalité de ses groupes maximaux. Pour B≤5, la question de non-résolubilité générale reste ouverte.

## 5. Certificat explicite de groupe S_5 et A_5 sur 156 états (D/V)

Profil B=6,L=1,K=2,S=2 ; N=2K(S+1)(1+BS)=156. Codes numérotés 0..5 ; 5 auxiliaire. Prendre p=P_(0,1), q=P_(0,1) P_(0,2) P_(0,3) P_(0,4). Sur les cinq codes distingués, p=(0 1), q=(0 1 2 3 4). Calcul direct de toutes les transformations du sous-monoïde <p,q> sur E entier : 123 transformations, rang minimal 118. L'idempotent e=q^5 est de rang 118. Les deux transformations epe, eqe engendrent un groupe de 120 éléments, identité e. Les restrictions aux cinq codes sont toutes distinctes (120), ce qui démontre que ce groupe est isomorphe à S_5. La série dérivée calculée est 120,60,60 : le premier groupe dérivé est A_5, parfait, non trivial. Historiques des ordres des éléments : 1:1, 2:25, 3:20, 4:30, 5:24, 6:20. Ce certificat énumère 14 400 produits du groupe, vérifie les inverses, l'identité, les commutateurs et le groupe dérivé. Les tableaux de e, epe, eqe (156 valeurs chacun, indices zéro) sont inclus dans le JSON. Il ne s'agit pas de l'énumération du monoïde complet des générateurs FEP, ni de la classification de tous ses groupes maximaux.

## 6. Conséquence de complexité (D, dans le modèle spécifié)

Pour un profil fixé B≥6, le problème d'évaluation d'un mot de transformations du monoïde fini M appartient à NC¹ : la multiplication de deux éléments d'un monoïde fixé peut être réalisée par une table finie et un arbre binaire équilibré donne une profondeur logarithmique. Le groupe non résoluble établi ci-dessus implique la NC¹-difficulté au sens du théorème de Barrington et de son extension aux monoïdes finis. En particulier, une construction directe de programme de permutations de largeur cinq est possible : encoder les cinq états, réaliser chaque permutation requise par un nombre constant de transpositions FEP et évaluer le mot d'opérations. Les mots peuvent être complétés par l'identité pour obtenir des blocs de longueur constante. La lecture de l'état final distingue identité et cycle non trivial de Barrington sur un code fixé. Le problème de décision ainsi obtenu est NC¹-complet sous les réductions AC⁰ usuelles du problème de mot (avec conventions d'uniformité explicitées si on étudie un modèle uniforme particulier). La longueur du programme est variable mais les paramètres FEP sont fixés. Cette conclusion ne démontre ni NC¹≠ACC⁰, ni une vitesse supérieure à des architectures existantes, ni la complétude fonctionnelle d'une seule opération sur un encodage binaire fixe. Cette dernière question appartient à la piste 3, non engagée ici.

Références : D. A. Barrington (1989), Bounded-Width Polynomial-Size Branching Programs Recognize Exactly Those Languages in NC¹, DOI 10.1016/0022-0000(89)90037-8 ; D. A. Barrington et D. Thérien (1988), Finite Monoids and the Fine Structure of NC¹, JACM 35(4), 941–952, notice https://dblp.uni-trier.de/rec/journals/jacm/BarringtonT88.html ; version STOC 1987 DOI 10.1145/28395.28407. M. Beaudry, P. McKenzie, P. Péladeau, D. Thérien (1997), Finite Monoids: From Word to Circuit Evaluation, DOI 10.1137/S0097539793249530. Les résultats classiques sur groupes et complexité ne sont pas revendiqués comme nouveaux ; la construction explicite des transferts par les lois FEP est la contribution spécifique. Antériorité exclusive non établie.

## 7. Qualification effectivement exécutée

Deux calculs indépendants du certificat de §5 : le premier spécialisé L=1, le second sur un oracle de mot décoré général, appariement séquentiel et sélection répétée du plus grand jeton (sans import du premier code). Concordance de 123 transformations, rang 118, ordre 120 et restriction fidèle. Le second contrôle également le groupe dérivé A_5 et les 14 400 produits de groupe.

Banc des transferts saturés : 704 profils B=6, L=1..8, K=2..12, S∈{1,2,3,4,5,16,63,1000}, 126 720 évaluations (30 transferts, 6 codes par profil). Profil officiel B=36,L=6,K=8,S=1000 : 45 360 évaluations (36×35×36) sur les états de code, pas sur tout E. Toutes les assertions ont réussi. L'échelle S=1 et la disparition totale intermédiaire sont incluses. Le résultat universel D repose sur §3–4, pas sur ce domaine V.

Reproduction : node verification/transition_monoid/verify_symmetric_group.js ; certificat : results/transition_monoid/symmetric_group.json. Les deux exécutions ont utilisé le moteur JavaScript disponible, pas un compilateur Rust ni un runner RemoteOps. Le choix de JavaScript, plutôt que le moteur Rust initialement annoncé, a permis de produire un certificat immédiat ; le portage et la qualification indépendante Rust/GAP restent à faire. La totalité de M, les petits alphabets B=2..5, les classes de Green et les groupes maximaux hors des sous-monoïdes construits restent ouverts. La condition d'arrêt positive de la piste 2 (existence d'un groupe non résoluble) est atteinte mathématiquement ; la clôture formelle attend relecture et qualification. Aucune PR ouverte (quota quotidien dépassé par les anciennes recherches), aucune modification du manuscrit ou des lois, aucune nouvelle piste engagée.
