# Piste 3 — Routage intercanal, conversions et premiers mélanges transversaux

Référentiel FEP 6.0 Release 1.0, niveau 1, §§1–4, source immuable ea0f39f7e582f126d4e7230a8c987fccc951596e. Suite d'ALGEBRE_VECTORIELLE.md et ECHO_MULTICANAL.md. Hypothèses B≥2,L≥1,K≥2,S≥1 entiers, constantes de référence, τ=ceil(S/4). D = démonstration ; V = contrôle fini. Le mot « mélange » désigne ici une composition des mécanismes déjà démontrés, pas une opération primitive ou une extension du noyau. Aucun nouvel axiome ; manuscrit gelé.

## 1. Conventions

Fixer d=min(B,L) symboles distincts a_i, ordonnés. P(x) est le code de présence du §2 d'ALGEBRE_VECTORIELLE.md : mot des a_i présents selon x∈{0,1}^d, forces τ, résilience 0, phase 0, signe positif. Z^s est l'état vide de résilience et phase nulles, signe s. M_i^s est le singleton a_i de force τ, résilience et phase nulles, signe s. J_i^s est le singleton a_i de force et résilience S, phase 0, signe s. M est P(1,...,1). Un état actif A_i^s a mot a_i, force S, résilience g=S−floor(S/(2L))≥τ, phase 0, signe s. Tous ces états sont valides. Une opération primitive est un nœud de DAG ; constantes et copies gratuites. Les coûts sont constructifs et ne sont pas déclarés minimaux.

## 2. Routage sélectif et duplication (D)

### 2.1. Transfert direct avec garde de préfixe

Pour L≥2 et i≠j, écrire
    R_(i,j)(X)= M_j^+ ⊗ (((M_i^+ ⊗ X) ⊕ J_j^+) ⊖ J_j^-).
L'écho initial isole la voie i. Si x_i=0, l'assemblage initialise le singleton a_j, puis l'effacement opposé par J_j^- le supprime. Si x_i=1, le premier résident a_i est conservé et a_j est ajouté : il y a place pour deux occurrences. L'effacement est inactif car a_j n'est pas préfixe du mot a_i a_j. L'écho final isole a_j, ramène la force à τ et la résilience à zéro. Phase/polarité positives fixes, même pour la sortie vide. Ainsi R envoie le bit x_i dans la voie j et annule toutes les autres. Quatre opérations ; si i=j, un seul écho de masquage suffit. Ce procédé n'est pas revendiqué pour L=1, où la sélection pourrait évincer la source.

### 2.2. Routage universel avec intermédiaires actifs

Le procédé suivant fonctionne aussi pour L=1. Poser
    V_i(X)=((M_i^+⊗X)⊕J_i^-)⊖J_i^-.
Si x_i=0, V_i=A_i^- ; si x_i=1, V_i=Z^+. C'est exactement la discrimination de présence du complément précédent, avec une sortie brute encore active quand elle est non vide.

Puis poser
    Q_(i,j)(X)=(V_i(X)⊕J_j^+)⊖J_i^+.
Si x_i=0, le singleton négatif bloque l'assemblage positif, puis l'effacement opposé par J_i^+ supprime a_i. Si x_i=1, le vide adopte le singleton positif actif a_j, puis l'effacement aligné est inactif, y compris i=j. La sortie est donc A_j^+ exactement si x_i=1, sinon Z^-. Cinq opérations, dont les trois premières dépendent de i seulement et peuvent être partagées entre plusieurs destinations.

Une variante produit le bit inversé en trois opérations :
    N_(i,j)(X)=((M_i^-⊗X)⊕J_j^+)⊖J_i^+.
Si x_i=0, l'assemblage initialise A_j^+ ; si x_i=1, le singleton négatif a_i bloque l'assemblage puis disparaît sous effacement. Ainsi N vaut A_j^+ si x_i=0, Z^- sinon.

Soient des indices de source i_j et des inversions f_j∈{0,1}, fixés AVANT l'exécution. Pour chaque destination j, choisir Q_(i_j,j) si f_j=0, N_(i_j,j) sinon. Assembler ces états bruts dans un accumulateur initial Z^+ : un état vide est inactif, chaque singleton actif est de signe positif, évidence ≥τ, de symbole inédit (une destination n'est traitée qu'une fois). Le pool n'excède jamais d≤L. L'accumulateur conserve son signe même si tous les états sont vides ; sa résilience n'a pas à servir d'évidence. L'écho final avec M à gauche restaure l'ordre, les forces et la résilience zéro. La sortie est P(y) avec
    y_j=x_(i_j) XOR f_j.
Cette famille contient toutes les permutations, duplications, diffusions (broadcast) et inversions de voies. Elle ne modifie pas les lois d'assemblage ni l'identité des symboles : un symbole destination est introduit par assemblage conditionné par les états intermédiaires.

Pour p destinations directes, q inversées, p+q=d, et u sources distinctes des destinations directes, le coût avec partage des V_i est au plus 3u+3p+4q+1≤6d+1. Une diffusion complète d'un seul bit vers d voies directes coûte au plus 3d+4. Les constantes zéro et un peuvent aussi être injectées par un état brut vide ou actif. Il s'agit de compositions avec réutilisation de la variable X : ne pas confondre avec des mots de seules translations droites (monoïde de transition de la piste 2).

## 3. Conversions motif–polarité–phase (D)

### 3.1. Motif vers polarité d'un porteur non vide

Définir C_i(b)=M_i^((-1)^b), singleton toujours présent de force τ, résilience et phase nulles. Alors
    C_i(x_i) = ((M_i^+⊗P(x))⊕J_i^-)⊗M_i^-.
L'absence de a_i entraîne initialisation négative, et sa présence bloque l'assemblage opposé ; le dernier écho multiplie le signe par −1 et normalise le décor. Trois opérations donnent un code scalaire de polarité. Ce code a une seule occurrence : pour appliquer les portes scalaires de la PR82 dans cette variante, les constantes doivent être des singletons ; le gain d'initialisation est alors τ−floor(S/(2L)), mais le dernier écho remet la résilience à zéro. La preuve des portes reste valide car tout le secteur scalaire intermédiaire reste vide ou singleton et n'a jamais besoin de plus d'une place (cas de confirmation alignée, ou rejet opposé).

### 3.2. Polarité vers motif à destination choisie

À partir de C_i(b), effacer par J_i^+ (détruit exactement b=1), assembler J_j^- (initialise exactement lorsque l'état est vide, sinon blocage opposé), puis effacer par J_i^- (supprime exactement b=0). Le résultat est A_j^- si b=1 et Z^+ sinon. Assembler dans Z^- puis écho de M_j^- à gauche : P du singleton j présent ssi b=1, avec signe positif. Cinq opérations sur le porteur C_i(b), y compris L=1 et i=j. L'accumulateur vide négatif est indispensable pour normaliser le signe du vide.

### 3.3. Motif vers phase pour tout K entier admissible

Fixer u∈{1,...,K−1}. Après isolement M_i^+⊗P(x), assembler le singleton a_i de forces/résilience τ, signe positif, phase −u mod K. Si le singleton résident est présent, z<K car les phases diffèrent ; toute évidence est strictement sous τ et l'assemblage est rejeté. Si vide, initialisation en phase −u. Un écho avec M_i^+ modifié en phase u restaure résilience zéro et force τ et donne un singleton toujours présent, de phase 0 pour x_i=0 ou u pour x_i=1. Trois opérations, aucune hypothèse de parité.

Conversion inverse : effacer par un singleton de phase 0, signe négatif, force/résilience 1, τ fois. En phase 0, chaque perte vaut 1, donc le motif disparaît ; en phase u≠0, z>−K et le plancher donne une perte nulle, même si z<0. Puis effectuer la puissance d'écho K de l'état obtenu : le signe positif et la résilience nulle restent fixes, la présence est préservée par l'écho avec soi-même, la phase devient zéro. Cette puissance peut être calculée avec une chaîne d'addition, par exemple au plus floor(log2 K)+popcount(K)−1 échos (partage DAG). En fait l'ordre additif de u suffit. Au cas particulier K pair, u=K/2, z=0 hors phase cible : un effacement saturé suffit, suivi d'un seul auto-écho, soit deux opérations. Cette dernière optimisation découle directement des lois ; le banc rejoue aussi le procédé uniforme, pas une mesure de vitesse de cette optimisation.

## 4. Obstruction intrinsèque : congruence du vide (D)

Définir une relation d'équivalence sur l'espace complet E : deux états sont équivalents s'ils sont égaux, ou s'ils sont tous deux vides et ont la même résilience (phase et polarité arbitraires). Cette relation est une congruence pour ⊕, ⊗, ⊖ et chaque F_delta.

Preuve par compatibilité dans chaque argument :
- Si le résident vide est remplacé par un vide de même résilience, l'évidence brute et la sélection de l'assemblage sont indépendantes de son ancienne phase/polarité. Si aucune entrée n'est admise, le résultat reste un vide équivalent ; sinon le résultat adopte les coordonnées de l'entrée et est identique. Un vide comme entrée droite ne transmet aucune occurrence.
- Tout écho avec un vide a motif vide et Q=0, donc A=1/5, indépendamment de l'interférence. Sa résilience ne dépend que des deux résiliences ; sa phase/polarité peuvent différer mais sont précisément identifiées par la relation.
- L'effacement ne peut agir avec un motif vide en aucun des deux arguments : entrée vide interdite, préfixe non vide impossible sur un résident vide.
- L'oubli conserve le vide et agit sur sa résilience indépendamment de phase/polarité.
La compatibilité dans chacun des arguments donne la compatibilité simultanée par transitivité. Par induction sur toute formule, la substitution d'un vide par un vide de même résilience conserve la classe de sortie. Cela vaut aussi pour les DAG et pour toute constante valide.

Conséquence : aucune formule native ne peut convertir à elle seule une différence UNIQUEMENT de phase ou polarité entre vides de même résilience en une différence de motif, de forces ou de résilience. Si la sortie est non vide, elle est même strictement identique. La différence phase/polarité n'est pas déclarée détruite : les échos entre vides peuvent la transporter ; mais elle est indétectable par les autres composantes dans ce modèle sans branchement externe. Un porteur non vide, comme dans §3, permet d'éviter cette obstruction. Ce résultat porte sur le noyau entier, pas seulement sur les codes vectoriels.

## 5. Premier mélange transversal : transformations booléennes arbitraires du registre (D)

Les portes vectorielles de la recherche précédente opèrent voie par voie. Le routage permet maintenant de faire dépendre une voie de TOUTES les autres. Pour chaque i, construire B_i(X)=P(x_i,...,x_i) par diffusion. Pour toute application f:{0,1}^d→{0,1}^d, prendre les coefficients vectoriels a_m∈{0,1}^d de sa forme normale algébrique, obtenus par la transformée de Möbius sur le cube :
    f(x)=XOR_(m⊆{1,...,d}) (a_m AND (AND_(i∈m) B_i(x))).
Ici la multiplication du coefficient vectoriel par un bit diffusé signifie AND voie par voie. Le monôme vide est le coefficient constant. Les portes AND, NOT, OR de l'algèbre vectorielle précédente réalisent XOR par (X OR Y) AND NOT(X AND Y). Toutes les sous-expressions sont exactement des codes P, donc la composition est une formule/DAG natif évaluant P(f(x)). La table est compilée hors ligne ; aucune lecture externe de bits n'est nécessaire en cours d'évaluation. Le calcul des coefficients est classique ; la réalisation transversale du registre est la contribution FEP.

**Théorème : toute transformation booléenne du registre P de largeur d est réalisable par composition des lois FEP, avec constantes et réutilisation des entrées.** Plus généralement le même argument s'étend à plusieurs registres en diffusant les bits de chacun dans la largeur de sortie. Les restrictions à P des formules unaires P→P forment donc le monoïde complet de transformations T_(2^d), de cardinal (2^d)^(2^d). Il s'agit d'une structure de fonctions induites sur P, pas d'un plongement affirmé du T_(2^d) dans le monoïde entier des translations droites du §2 de la recherche précédente. Les formules peuvent répéter leur argument ; la longueur peut être exponentielle en d. Au profil officiel, d=6, donc toutes les transformations des 64 codes de présence, dont les 64! permutations, sont réalisables en ce sens. Le coût et l'optimalité d'une synthèse pratique à grande largeur restent ouverts.

Exemple transversal : y_j=x_j XOR (x_(j+1 mod d) AND NOT x_(j+2 mod d)). Deux gathers cycliques et des portes vectorielles suffisent à exprimer ce mélange. C'est un exemple de nouvelle fonction composée, pas une prétention d'invention de cette fonction booléenne abstraite.

## 6. Qualification V et état opérationnel

verify_channel_routing.js : oracle complet de tri, appariement ordinal, LCS et score rationnel ; 97 profils (B=2,3 ; L=1,2,3 ; K=2,3,5,8 ; S=1,2,5,17) et profil officiel. 3072 transferts directs, 4288 transferts négatifs, 4288 transferts positifs bruts normalisés, 33408 gathers signés (104576 voies de sortie), 1216 conversions présence–polarité, 4288 conversions polarité–présence, 5600 aller-retours phase pour tous les u non nuls testés, 4119184 contrôles de la congruence (les deux positions des opérations et l'oubli). Gathers exhaustifs pour d≤3, 40 choix déterministes par entrée au profil officiel. Pour la congruence, autres états exhaustifs sur les petits profils indiqués dans le JSON, échantillonnés ailleurs ; la preuve générale est analytique. Le compteur de congruence compte des assertions conjointes par position et non toutes les paires arbitraires d'états du noyau.

countercheck_transverse_maps.js : oracle indépendant par rangs, limité au secteur invariant de phase zéro, avec contrôle d'absence d'éviction et facteur de résilience nul pour tout écho. Cinq profils (B,L,S)=(2,1,1),(2,2,5),(3,3,1),(3,3,17),(36,6,1000). 532 tables de fonctions scalaires complètes jusqu'à 3 bits (diffusées sur les sorties), 4168 évaluations ; 50 applications vectorielles complètes (rotation, mélange non linéaire et 8 tables pseudo-aléatoires par profil), 860 évaluations. Toutes les valeurs des entrées de chaque table sont testées, y compris les 64 entrées de chacun des dix mélanges officiels. Premier essai de rédaction du banc : erreur de parenthèse dans la construction JS de la table cyclique, corrigée avant dépôt ; le banc final a effectivement été exécuté et toutes les assertions ont réussi. Résultats : results/boolean/channel_routing.json et transverse_maps.json. Les deux tests ont été ajoutés aux replays obligatoires de ci/fep-replays.json (18 JS au total). Ces résultats ne sont pas des exécutions Rust ou RemoteOps.

Le ruleset 28696735 et l'autorisation auto-merge sont actifs. Le quota de trois PR ouvertes aujourd'hui reste atteint, donc ce lot reste commité sur research/arithmetic-extension. La CI obligatoire n'a pas encore été exécutée sur cette branche ; aucune fusion ni qualification GitHub Actions déclarée. L'antériorité des constructions spécifiques reste à étudier, sans revendiquer l'originalité des objets classiques. Prochaine orientation : mélanger de façon contrôlée les canaux et les propriétés déjà démontrées (par exemple gardes de phase et dynamique de consolidation/oubli), étudier les invariants et les coûts. Ne pas modifier le manuscrit ni les lois sans décision explicite.
