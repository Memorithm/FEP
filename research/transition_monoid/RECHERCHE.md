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


## 8. Réduction à l'alphabet binaire et amplification par mots décorés (D/V)

### 8.1. Transfert de mots saturés avec effacement complet

Cette construction améliore le §3 : elle ne nécessite pas que les mots sources et cibles soient de symboles disjoints. Pour chaque mot u de longueur L, chaque polarité s, et chaque phase t dans P, poser X_(u,t,s)=(u,S,t,s,(S,...,S)). Choisir P={0} pour tout K, ou P={0,K/2} si K est pair. Noter C l'ensemble des codes, de cardinal m=2|P|B^L. Pour a∈C, U_a est son état de polarité opposée, mêmes autres composantes. Pour a≠b, définir R_(a,b) comme le mot de trois opérations : effacement par U_a, assemblage par X_b, nouvel assemblage par X_b.

L'effacement agit uniquement sur X_a dans C : le préfixe de longueur L impose l'égalité du mot. À phase égale, seule la polarité opposée à U_a donne z=−K ; à la phase antipodale, si présente, z=0. L'effacement de X_a enlève toutes ses forces et S unités de résilience, laissant un état vide de résilience zéro. Le premier assemblage reconstruit exactement le décor de X_b avec sa phase/polarité, et donne une résilience g=S−floor(S/2). Le second confirme toutes les occurrences avec évidence S, préserve le décor et porte la résilience à min(S,2g)=S.

Sur chaque autre code, les deux assemblages ne changent aucune composante : à phase/polarité alignées, seules des confirmations saturées ou des candidates d'évidence S sont possibles ; les candidates ne peuvent évincer une résidente de force S. Les éventuelles confirmations ont toutes évidence S, donc un gain non négatif et résilience saturée conservée. À phase égale et polarité opposée, z=−K et rejet intégral ; à l'antipode z=0 et aucune candidate ne peut dépasser une résidente saturée. Dans tous les cas, la phase est inchangée. Ainsi R_(a,b) réalise exactement la fusion élémentaire X_a↦X_b et fixe les autres codes de C.

### 8.2. Nouveau théorème de non-résolubilité

Réserver un code auxiliaire ω. Trois transferts réalisent chaque transposition sur les m−1 autres codes, soit neuf opérations élémentaires. Le sous-monoïde des mots de transposition se restreint surjectivement à S_(m−1) ; le relèvement par idempotent de rang minimal du §4 donne un véritable groupe local ayant S_(m−1) comme quotient. Avec une fusion supplémentaire entre codes non auxiliaires, on obtient aussi T_(m−1) comme quotient du sous-monoïde préservant ce secteur, où T_n désigne le monoïde complet de transformations de n points. En particulier |M|≥(m−1)^(m−1).

Pour K pair, m=4B^L≥8, donc tous les profils admissibles sont non résolubles. Pour K impair, m=2B^L et la construction suffit dès B^L≥3. Le seul secteur non décidé par ce théorème est B=2,L=1,K impair (tous S≥1) ; aucune conclusion de résolubilité n'est tirée. L'ancienne condition B≥6 n'était que suffisante.

Au profil officiel (36,6,8,1000), m−1=8707129343 ; un groupe local a donc S_8707129343 comme quotient et son ordre est au moins (8707129343)!. Il ne s'agit pas d'un calcul de l'ordre exact. La borne du monoïde entier est (8707129343)^(8707129343). Ces bornes s'améliorent sans énumération de l'espace officiel.

### 8.3. Plongement exact du monoïde complet pour K=2 (D)

Pour K=2, les phases choisies couvrent toutes les phases du noyau ; C contient exactement les états à longueur L, forces S et résilience S. On peut construire dans M une projection explicite π sur C, sans supposer un idempotent abstrait.

Choisir un symbole a. Pour chacun des quatre couples phase/polarité, appliquer LS fois l'assemblage par le code de mot a^L et de ce couple. Si le résident est vide, le premier assemblage l'initialise et donne une masse H=LS. Sinon sa phase et sa polarité ne changent sous aucun de ces assemblages (K=2 : pas cyclique toujours nul). À son couple aligné, dès que H<LS, une application augmente H d'au moins une unité : si la longueur est <L, il existe au moins une candidate de force S et la sélection conserve une masse supérieure à celle des résidentes initiales ; si le motif est plein et une occurrence a est faible, la confirmation augmente sa force, et la sélection maximale ne peut annuler le gain total ; si toutes les occurrences a sont saturées mais une autre occurrence est faible, une candidate de force S la dépasse. H ne décroît sous aucun assemblage : les renforcements ne diminuent aucune force et la sélection des L meilleures a une masse au moins égale à celle du pool résident. Ainsi après les quatre blocs, H=LS pour tous les états, ce qui impose longueur L et toutes forces S.

À partir de ce moment le décor, la phase et la polarité sont fixés par toutes les entrées de C ; les confirmations éventuelles ont évidence S, gain non négatif, donc la résilience ne diminue pas. Appliquer maintenant deux fois chaque code de C. Le code identique au résident donne deux gains de S−floor(S/2) et sature sa résilience. Le résultat est dans C. Tous les états déjà dans C ont été fixés dès le début. La transformation π est donc un idempotent de rang m, réalisé par 4LS+2m assemblages (une borne constructive, pas une longueur minimale).

Fixer un auxiliaire ω et un code a≠ω. La composition e=π R_(ω,a) est une projection de rang n=m−1 sur D=C sans ω, et fixe D point par point. Pour tout mot W préservant D, la transformation e W e est entièrement déterminée par sa restriction à D ; en effet elle applique d'abord e. Les mots de transposition et de fusion permettent toutes les transformations de D. Les compositions e W e constituent donc un sous-monoïde local isomorphe à T_n, et ses unités forment un sous-groupe isomorphe à S_n. Contrairement au théorème général de §8.2, il s'agit ici d'un plongement exact, non d'un simple quotient. L'identité locale est e, distincte de l'identité globale. Ce sous-monoïde local n'est pas revendiqué maximal dans M.

### 8.4. Profil minimal et certificat exact (D/V)

Le profil B=2,L=1,K=2,S=1 minimise simultanément les paramètres admissibles, et le cardinal d'E vaut 2×2×2×(1+2)=24. Il contient huit codes (mot binaire, phase binaire, polarité binaire). Une projection encore plus courte suffit ici : assembler une fois chacun des huit codes (les huit états vides adoptent le premier code ; les non vides de résilience zéro sont confirmés par leur code identique). La projection a rang 8. En éliminant le dernier code par transfert vers le premier, on obtient e de rang 7. Le certificat produit p, q agissant comme une transposition et un cycle de longueur sept sur D. La fermeture de p,q avec identité locale e comporte 5040 transformations distinctes sur E entier et 5040 restrictions distinctes. Toutes ont rang 7 et identité bilatérale e. Les ordres des éléments sont 1:1,2:231,3:350,4:840,5:504,6:1470,7:720,10:504,12:420. Les 42 fusions élémentaires sur D ont aussi été vérifiées. Par §8.3 le monoïde contient une copie de T_7 (7^7=823543 éléments) et une copie de S_7 (5040 éléments). Le nombre 823543 est une cardinalité démontrée du sous-monoïde, pas le résultat d'une énumération de ses éléments ni la cardinalité du monoïde FEP entier.

La non-résolubilité et la NC¹-complétude du problème de mot, dans le sens précisé au §6, valent donc déjà pour ce profil minimal. Le lien classique à la complexité provient de Barrington–Thérien, non de la construction FEP (https://dblp.uni-trier.de/rec/journals/jacm/BarringtonT88.html). La complétude d'une opération booléenne isolée n'en découle pas.

### 8.5. Contrôles effectués et limites

Le nouveau vérificateur de mot général, sans import de l'ancien oracle, a exécuté 1 751 184 transferts sur 216 profils : (B,L)∈{(2,1),(2,2),(2,3),(3,1),(3,2),(4,1)}, K∈{2,3,4,5,8,9}, S∈{1,2,3,5,16,1000}, tous les transferts distincts et tous les codes de C dans chaque profil. Pour K=2, le calendrier de projection général a été testé sur tous les 1924 états de sept profils supplémentaires (voir JSON pour détail). Le certificat binaire a énuméré S_7 sur 24 états et vérifié les 42 fusions. Les quatre tableaux projection,e,p,q sont enregistrés avec 24 indices chacun. Toutes les assertions ont réussi dans le moteur JavaScript disponible. Les compteurs du précédent banc ne sont pas cumulés. La preuve universelle est donnée aux §§8.1–8.3 ; les essais finis ne la remplacent pas.

Reproduction : node verification/transition_monoid/verify_word_codes.js ; résultats : results/transition_monoid/word_codes.json. Aucun portage Rust ni rejeu RemoteOps effectué dans ce lot. Les cardinalités exactes du monoïde entier et ses groupes maximaux restent ouverts, ainsi que le secteur binaire de longueur un et module impair. La recherche d'antériorité spécifique n'est pas achevée. Aucun changement de loi ou de manuscrit, aucune nouvelle PR ni nouvelle piste.


## 9. Non-résolubilité universelle par codes au seuil d'admission (D/V)

### 9.1. Codes sélectifs à toutes les phases

Conserver les hypothèses du §1 et le profil de constantes de référence. Poser τ=ceil(S/4) et g=max(0,τ−floor(S/2)). Pour chaque symbole a, chaque phase t∈Z/KZ et chaque polarité s∈{−1,+1}, définir le code
    C_(a,t,s)=(a^L,g,t,s,(τ,...,τ)).
Le secteur C a exactement m=2BK codes. Les codes peuvent avoir r=0 : ce sont des états résidents valides, et ne doivent pas être confondus avec les entrées d'assemblage. Pour un code i=(a,t,s), définir deux entrées valides :
    U_i=(a^L,1,t,−s,(1,...,1)),
    J_i=(a^L,τ,t,s,(τ,...,τ)).
Définir D_i comme τ répétitions de l'effacement par U_i, et I_i comme un assemblage par J_i.

**Sélectivité de D_i.** Sur C_i, le préfixe correspond et l'interférence est −K. Chaque effacement retire exactement une unité à chacune des L forces positives, et une unité à la résilience, avant plancher. Après τ répétitions, le résultat est le motif vide de résilience zéro, conservant t,s, puisque 0≤g≤τ. Pour tout autre code, soit le mot ne correspond pas, soit z>−K. Dans ce dernier cas toute perte vaut zéro : floor((-z)/K)=0 lorsque −K<z<0. Si z≥0, l'effacement est inactif. D_i fixe donc tous les autres codes. Le seuil τ de l'assemblage n'interdit pas l'entrée d'effacement unitaire.

**Sélectivité de I_i.** Sur un état non vide, e=floor(τ(K+z)/(2K)). Comme τ est un entier positif, e≥τ équivaut exactement à z=K, c'est-à-dire à phase et polarité identiques. Tous les codes de phase/polarité différente sont donc fixés. Parmi les codes alignés, un symbole différent ne donne aucune confirmation : les L candidates ont force τ, à égalité avec les résidentes prioritaires, et sont toutes rejetées. Ainsi I_i fixe tous les codes sauf éventuellement C_i lui-même. Sur tout état vide de résilience zéro, I_i produit exactement C_i : toutes les évidences valent τ, le motif plein est initialisé, le gain avant clamp vaut τ−floor(S/2), et phase/polarité sont adoptées.

Ce dernier point distingue la construction des codes saturés du §8. Pour S>1, appliquer I_i à C_i peut augmenter les forces ; on ne suppose jamais cette opération identique au code cible occupé.

### 9.2. Transferts vers une place vacante, permutations et fusions

Pour i≠j, écrire V_(i,j)=D_i I_j (produits dans l'ordre d'exécution). Sur C sans C_j, cette transformation envoie C_i sur C_j et fixe tous les autres codes de son domaine. L'image est exactement C sans C_i. En particulier, si le code auxiliaire ω n'est pas occupé, le mot
    P_(i,j)=V_(i,ω) V_(j,i) V_(ω,j)
échange C_i et C_j sur D=C sans C_ω et fixe tous ses autres codes. Chaque transfert utilise τ effacements unitaires et un assemblage. Chaque transposition utilise 3(τ+1) opérations. La place cible est absente de l'image du secteur à chaque étape ; on ne présume donc pas que V_(i,j) réalise une fusion lorsque C_j est déjà occupé.

Pour une fusion totale, utiliser à la place
    R_(i,j)=D_i D_j I_j.
Les deux codes C_i,C_j deviennent des états vides de résilience nulle avant I_j ; D_j laisse le premier état vide intact. I_j les envoie tous deux sur C_j, et fixe chacun des autres codes de C. Le mot réalise ainsi une véritable fusion élémentaire sur tout C et possède 2τ+1 opérations. Il n'y a pas de confirmation sur la cible déjà occupée, puisqu'elle a été effacée avant reconstruction.

Les transpositions sur D engendrent S_n, n=2BK−1. Les transpositions et les fusions R_(i,j) avec i,j∈D engendrent toutes les transformations de D. La restriction des sous-monoïdes de mots correspondants fournit donc S_n et T_n comme quotients, respectivement. Par le relèvement de rang minimal du §4, le sous-monoïde de permutations possède un groupe effectif local dont S_n est un quotient. Il n'est pas nécessaire que le quotient soit un plongement, ni que les mots de transposition soient bijectifs sur E entier.

### 9.3. Théorème universel et bornes

Pour tous B≥2,L≥1,K≥2,S≥1 entiers avec les constantes du §1, on a n=2BK−1≥7. Donc S_n contient A_5, n'est pas résoluble, et le groupe local qui le surjecte ne l'est pas davantage. Le monoïde FEP contient ainsi un groupe non résoluble pour TOUS les profils entiers admissibles. En particulier le secteur précédemment ouvert B=2,L=1,K impair est résolu (K≥3, donc n≥11). Aucune hypothèse de grande échelle, de parité ou de grand alphabet n'est nécessaire.

La preuve utilise uniquement ⊕ et ⊖. Ni ⊗ ni F_d ne sont nécessaires à ce résultat. Elle ne modifie aucun paramètre ni aucune loi. Pour la borne de cardinal, on peut prendre le meilleur des deux secteurs construits :
    n=max(2BK, 2(1+[K pair])B^L)−1,
    |M|≥n^n, et l'ordre d'un groupe local est au moins n!.
Ces bornes ne constituent pas une classification des groupes maximaux. La borne précédente du profil officiel par mots saturés reste la plus forte de ces deux constructions.

La NC¹-complétude du problème d'évaluation des mots vaut maintenant sur chaque profil fixé, dans le sens précisé au §6. La réduction directe de Barrington utilise cinq codes, un auxiliaire et un nombre constant de transformations élémentaires par permutation puisque τ est fixé. Les preuves de groupe, de rang minimal et le résultat de complexité sont classiques ; l'encodage sélectif au seuil est la construction propre au noyau FEP. Références externes vérifiées : Barrington et Thérien (1987/1988), https://doi.org/10.1145/28395.28407 et https://dblp.uni-trier.de/rec/journals/jacm/BarringtonT88.html ; Beaudry et al. (1997), https://doi.org/10.1137/S0097539793249530. On ne déduit aucune séparation NC¹/ACC⁰ ni performance matérielle de la complétude, et la priorité bibliographique de cette construction particulière reste à établir.

### 9.4. Plongement à l'échelle unitaire S=1 pour tout K (D)

Lorsque S=1, τ=1 et g=1. On peut remplacer les mots constants a^L par tous les mots de longueur L. Les codes ont tous leurs forces et leur résilience égales à 1. La preuve de sélectivité reste valide : à alignement exact, même les confirmations d'occurrences communes ne modifient pas les forces déjà saturées et aucune candidate ne peut évincer une résidente. Les codes de tout autre couple phase/polarité rejettent l'entrée par quantification. Par conséquent I_j fixe désormais tous les codes, même C_j lui-même, et D_i I_j réalise une fusion totale sans effacer la cible. Le nombre de codes est m_1=2KB^L.

Soit π le mot consistant à assembler une fois chaque code de ce secteur. Tout motif non vide reste à sa phase/polarité : seules les entrées exactement alignées ont une évidence positive. Lors du passage d'une entrée de longueur L exactement alignée, tout motif de longueur inférieure à L atteint la longueur L, puisque le nombre de candidates est au moins L−|m|. Le gain est 1 pour tout n>0 (floor(n/(2L))=0), donc la résilience atteint 1 dès que le motif est complété. Pour un motif initialement plein de résilience zéro, le passage de son code identique donne les confirmations nécessaires pour atteindre 1, et son décor est déjà fixé par toutes les entrées. Un état initialement vide adopte le premier code et sa résilience devient 1. Ainsi π projette tout E sur les m_1 codes et fixe chacun d'eux ; c'est un idempotent explicite.

En choisissant un auxiliaire ω et une destination distincte a, l'idempotent e=π R_(ω,a) projette sur D de cardinal n_1=2KB^L−1. Les mots eWe qui réalisent toutes les transformations de D forment une copie exacte de T_(n_1) dans M (preuve du §8.3). Ils ont pour groupe d'unités local S_(n_1). Par exemple B=2,L=1,K=3,S=1 donne 36 états complets et un plongement de T_11, de cardinal 11^11=285311670611, avec groupe local S_11 d'ordre 11!=39916800. Le groupe de 39 916 800 éléments n'a pas été énuméré ; le plongement et son cardinal sont démontrés constructivement.

### 9.5. Certificats effectifs et contrôles finis (V)

Le premier banc, verify_threshold_codes.js, emploie les appariements séquentiels, le tri normatif et les opérations complètes. Domaine 147 profils : (B,L)∈{(2,1),(2,2),(3,1)}, K∈{2,3,4,5,7,9,13}, S∈{1,2,3,4,5,8,17}. Il vérifie 168 028 effacements unitaires sélectifs, 168 028 admissions sélectives, 8 079 302 transferts vers une cible absente et 3 879 904 applications de transpositions avec auxiliaire. En plus, 1452 transferts du profil B=2,L=1,K=3,S=1000. Tous les résultats concordent. Les compteurs décrivent des vérifications de mots sur codes, pas le nombre de transformations du monoïde entier.

Trois certificats sur E entier du secteur anciennement ouvert (B=2,L=1,K=3), avec cinq codes et un auxiliaire, donnent :
S=1 : 36 états, sous-monoïde de deux mots générateurs de 123 transformations, rang minimal 17, e=q^5, groupe local S_5 d'ordre 120.
S=2 : 90 états, sous-monoïde de 131 transformations, rang minimal 47, e=(q^2)^5, groupe local S_5 d'ordre 120.
S=5 : 396 états, sous-monoïde de 2206 transformations, rang minimal 149, e=(q^3)^5, groupe local S_5 d'ordre 120.
Dans chaque cas, les 120 restrictions sont distinctes et toutes les transformations sont de rang minimal, possèdent l'identité bilatérale e et restreignent des permutations de e(E). Le groupe est donc effectivement isomorphe à S_5. Les tableaux complets e,epe,eqe sont dans results/transition_monoid/threshold_codes.json, avec l'ordre d'énumération défini dans le vérificateur. Ces trois certificats ne donnent pas les groupes maximaux de M.

Second banc verify_threshold_fusions.js, implémentation indépendante par rangs ordinaux et comptage des concurrents sans tri : 896 928 vérifications des fusions totales sur 48 profils (mêmes trois couples B,L, K=2,3,5,8 et S=1,2,5,16). La projection à S=1 est contrôlée sur tous les 680 états de sept profils, pour les rangs respectifs 8,12,20,24,48,54,40. Les résultats vérifient l'image et le point fixe de chaque code, donc l'idempotence. Résultats : results/transition_monoid/threshold_fusions.json. Aucun échec. Les bancs ont été exécutés dans le moteur JavaScript disponible ; ils ne sont pas déclarés comme des exécutions Rust/GAP ou RemoteOps. Les résultats précédents ne sont pas additionnés en tant qu'échantillons indépendants.

### 9.6. État de la piste

La classification EXISTENTIELLE de non-résolubilité est universellement résolue pour les paramètres entiers admissibles du profil de constantes étudié. Cela ne signifie ni classification complète des groupes maximaux et des classes de Green, ni cardinal exact du monoïde complet. Les questions de qualification distante, portage Rust/GAP, antériorité et relecture restent ouvertes. Le manuscrit est gelé, les lois restent inchangées, aucune PR ouverte ni fusionnée. Le critère d'arrêt positif de la piste 2 est atteint ; ne pas engager la piste 3 sans sa note préalable validée par l'auteur.


## 10. Projection explicite à capacité unitaire pour toute échelle (D/V)

### 10.1. Normalisation sélective

Hypothèses : L=1, B≥2, K≥2, S≥1, constantes de référence du §1. Les codes C_i, entrées U_i et J_i sont ceux du §9, avec i=(a,t,s), τ=ceil(S/4), g=max(0,τ−floor(S/2)). Noter E_i l'effacement par U_i, I_i l'assemblage par J_i, avec ordre d'exécution de gauche à droite. Poser q=ceil((S−1)/τ).

Le bloc
    H_i = I_i E_i^S I_i (E_i^τ I_i)^q
fixe chaque code de C et envoie tout état soit sur lui-même, soit sur C_i.

Preuve. Un résident non vide de couple phase/polarité différent de celui de i est fixé par I_i : l'évidence est strictement sous τ. Il est également fixé par E_i car une perte unitaire exige exactement l'interférence −K, donc l'alignement avec i et le symbole a. Pour un résident aligné de symbole différent dont la force est ≥τ, les candidates de force τ ne peuvent l'évincer et E_i ne s'applique pas. Ces états restent donc inchangés durant le bloc. Dans les autres cas, l'état est vide, ou possède le symbole a et le couple aligné, ou possède un autre symbole aligné de force strictement inférieure à τ. Le premier I_i capture ces états : les vides adoptent le couple de i, les résidents du même symbole sont confirmés et ceux de force <τ avec symbole différent sont remplacés. Tous ont désormais motif a, phase t, polarité s, et force positive ≤S.

Les S effacements unitaires suivants suppriment la totalité de cette force h≥1 et réduisent la résilience à max(0,r−h)≤S−1. Le nouvel I_i initialise exactement le motif a de force τ et ajoute le gain brut G=τ−floor(S/2), avec clamp. Si S≥2, G≤0, donc la résilience demeure ≤S−1. Chaque cycle E_i^τ I_i suivant retire τ à la résilience avec plancher à zéro, puis ajoute un gain non positif. Les q cycles suffisent à atteindre zéro. Si S=1, q=0 et l'initialisation donne directement la résilience 1. Dans les deux cas, la résilience finale est g et la sortie est C_i. En particulier C_i est fixé par le bloc entier, et les autres codes, de force τ, sont fixés par les cas précédents. Cette démonstration concerne les états vides de toute résilience et de toute phase/polarité, pas seulement le secteur vide de résilience nulle.

### 10.2. Plongement exact et cardinalité

Composer les H_i pour tous les m=2BK codes, dans n'importe quel ordre fixé, et appeler π la transformation obtenue. Chaque bloc fixe C point par point ; tout état initialement vide est capturé par le premier bloc ; tout état non vide non capturé avant son propre bloc est capturé par celui de son symbole, phase et polarité. Ainsi π(E)=C et π|C=id. π est un idempotent explicite de rang m.

La longueur de ce mot de projection est au plus
    2BK [S+2+ceil((S−1)/τ)(τ+1)].
La borne compte les opérations du noyau, sans supprimer les éventuelles identités. Elle ne prétend pas être minimale.

Choisir un code auxiliaire ω et une destination distincte a. La fusion R_(ω,a)=D_ω D_a I_a du §9 fixe les autres codes et fusionne ω sur a. Alors e=π R_(ω,a) est un idempotent de rang n=2BK−1, d'image D=C sans C_ω. Les permutations et fusions du §9 réalisent toute application D→D. Pour chaque telle application f, choisir un mot W_f la réalisant sur D. La transformation e W_f e est déterminée par f et est indépendante du choix du mot, puisque e est appliqué en premier. La composition de deux de ces transformations correspond exactement à la composition de leurs restrictions. On obtient donc un sous-monoïde isomorphe à T_n, avec identité locale e et groupe d'unités S_n.

**Théorème : pour tout B≥2,K≥2,S≥1, T_(2BK−1) se plonge dans M_(B,1,K,S).** Le cardinal de ce sous-monoïde est exactement n^n, l'ordre de son groupe d'unités est exactement n!. Ce sont des cardinalités de sous-structures et non du monoïde entier. Ce résultat renforce le simple quotient du §9 ; il est valable notamment pour le secteur binaire de module impair à toute échelle.

### 10.3. Qualification finie

Banc verify_singleton_projection.js : oracle direct spécialisé à L=1 (confirmation, éviction et effacement sans liste de candidats). 84 profils B∈{2,3}, K∈{2,3,4,5,7,9}, S∈{1,2,3,4,5,8,17}. Les 140 040 états complets ont été parcourus. 4 459 424 contrôles des blocs individuels, y compris point fixe des codes ; 140 040 contrôles de projection et d'idempotence ; 2 282 588 applications de fusions locales ; 140 040 contrôles de l'identité locale sur états et images de fusion. Toutes les assertions ont réussi dans le moteur JavaScript disponible. Résultats : results/transition_monoid/singleton_projection.json. Ces domaines sont finis et ne remplacent pas la preuve. Par exemple B=2,L=1,K=3,S=17 : 3780 états, projection de rang 12, identité locale de rang 11, longueur d'un bloc 43. Le sous-monoïde T_11 possède donc 285311670611 éléments et son groupe S_11 en possède 39916800, sans énumération de ces deux structures.

Les preuves utilisent uniquement assemblage et effacement du noyau, et les notions classiques de rétraction et de monoïde de transformations. L'antériorité exclusive n'est pas revendiquée. Le cas général L>1,S>1,K>2 ne reçoit pas ici de projection sur tous les codes du §9 : le théorème de quotient et de groupe non résoluble demeure acquis, mais le plongement général correspondant reste à étudier. Manuscrit et lois inchangés.


## 11. Rétraction universelle et plongement exact à toute capacité (D/V)

### 11.1. Théorème de capture préservant les codes

Hypothèses générales du §1. C désigne les m=2BK codes constants au seuil du §9, avec mot a^L, force τ partout, résilience g=max(0,τ−floor(S/2)), phase t et polarité s. Pour i=(a,t,s), garder I_i (assemblage par J_i), mais introduire W_i, l'effacement par une entrée de longueur UN, symbole a, force et résilience 1, phase t, polarité −s. Poser q=ceil((S−1)/(Lτ)) et
    H_i = I_i W_i^(LS) I_i (W_i^(Lτ) I_i)^q.
Comme toujours, les opérations s'exécutent de gauche à droite.

Sur tout état constant non vide de symbole a, phase t et polarité s, le premier I_i confirme les occurrences présentes et complète le motif avec des occurrences de a si nécessaire. Toutes les forces restent positives et au plus S. W_i retire ensuite une unité de force à la première occurrence et une unité de résilience avant plancher, jusqu'à disparition ; lorsque la première est supprimée, il cible la suivante. Contrairement à un effacement par le mot a^L, il demeure applicable après chaque raccourcissement non vide. En LS répétitions le motif est complètement effacé et sa résilience est au plus S−1, puisqu'au moins une unité de force a été retirée. Le nouvel I_i initialise le motif plein de forces τ et ajoute G=τ−floor(S/2) avant clamp. Pour S≥2, G≤0 ; chaque cycle W_i^(Lτ) I_i enlève Lτ unités de résilience avant plancher, puis ajoute un gain non positif. Les q cycles ramènent la résilience à zéro. Pour S=1, q=0 et l'initialisation donne directement 1. La sortie est C_i. La même preuve s'applique à tout état initialement vide : le premier I_i lui donne le motif et les coordonnées de i, quelle que soit sa résilience.

H_i fixe C point par point : il normalise C_i sur lui-même ; pour un autre code aligné mais de symbole différent, I_i n'a que des candidates de force τ, toutes rejetées par priorité résidente, et W_i est inactif. Pour les autres couples phase/polarité, I_i rejette par sélectivité du seuil et W_i ne peut retirer une unité, puisque l'interférence n'atteint pas −K pour le signe requis. Aucune affirmation que H_i fixe tous les états hors C : des motifs courts ou mixtes peuvent être modifiés.

Si x a un motif mixte (au moins deux symboles distincts), choisir une entrée b de mot exactement celui de x, forces toutes S, résilience S, phase de x et polarité opposée. L'effacement x⊖b supprime toutes les occurrences. Il fixe chaque code de C car un mot mixte ne peut être préfixe d'un mot constant. Appliquer ensuite H_i pour un code i fixé arbitrairement : l'état devenu vide est capturé sur C_i, et chaque code est préservé. Ainsi, pour CHAQUE x∈E, il existe un mot A_x de transformations du noyau qui fixe C point par point et envoie x dans C. Pour un état déjà dans C, le mot vide suffit.

### 11.2. Construction finie d'une rétraction sur E entier (D)

Énumérer E dans un ordre déterminé, x_1,...,x_N. Commencer par π_0=id. Au rang j, calculer y=π_(j−1)(x_j). Si y∈C, poser π_j=π_(j−1) ; sinon poser π_j=π_(j−1) A_y. Cette procédure ne suppose pas de branchement dépendant d'un état lors de l'exécution du mot final : les choix sont effectués HORS LIGNE lors de sa construction à partir de la table des états. Chaque π_j fixe tous les codes, et chaque état déjà envoyé dans C reste à sa valeur précédente, puisque chaque mot de capture fixe C. Par induction, à la fin π_N(E)⊆C et π_N|C=id. L'égalité d'image π_N(E)=C et l'idempotence suivent. C'est donc une projection appartenant au monoïde FEP, et non une application externe supposée disponible.

Au plus N−m blocs non triviaux suffisent, chacun de longueur au plus LS+3+q(Lτ+1), où l'unité supplémentaire couvre l'effacement préalable d'un motif mixte. Cette borne est une construction finie, potentiellement prohibitive pour le profil officiel ; aucune efficacité de synthèse n'est revendiquée. Le §10 donne un mot beaucoup plus court pour L=1.

### 11.3. Théorème principal renforcé (D)

Prendre un auxiliaire ω dans C, une autre destination a, puis l'idempotent e=π_N R_(ω,a) où R_(ω,a) est la fusion du §9. Il a image D=C sans C_ω et fixe D. Les permutations et fusions sélectives du §9 réalisent toute application D→D. Comme au §10, les transformations e W_f e forment une copie exacte de T_n où n=2BK−1 ; leurs unités forment une copie exacte de S_n.

**Pour tous B≥2, L≥1, K≥2, S≥1, avec les constantes de référence, T_(2BK−1) se plonge dans M_(B,L,K,S).** Il s'agit d'un plongement effectif dans le monoïde des transformations de l'espace complet, pas seulement d'un quotient ou d'une action sur les codes. L'identité de cette copie est e, distincte de l'identité globale. Sa cardinalité est exactement n^n, l'ordre de son groupe est exactement n!, et n≥7. En particulier, A_5 se plonge effectivement dans le groupe local sur tous les profils admissibles.

Pour le profil officiel B=36,L=6,K=8,S=1000, cette construction garantit un plongement de T_575, avec sous-groupe S_575. La borne précédente par mots saturés du §8 reste plus grande en cardinalité (quotient S_8707129343), mais n'est pas revendiquée comme plongement pour ce profil. Les deux résultats ne doivent pas être confondus. Au profil B=2,L=2,K=3,S=3, par exemple, T_11 est plongé dans le monoïde sur 1032 états, avec groupe local S_11 d'ordre 39916800. On ne prétend pas avoir énuméré T_11 ni S_11.

### 11.4. Qualification bornée (V)

verify_general_projection.js, nouvel oracle de mots décorés, sélection normative par tri et effacement positionnel. Huit profils (B,L,K,S) : (2,1,3,5),(2,2,2,2),(2,2,3,2),(2,2,3,3),(2,2,5,5),(2,3,2,1),(2,3,3,2),(3,2,3,2). Les 11142 états complets ont été parcourus pour les captures individuelles, 3660 contrôles des codes sous les plans distincts, 180 blocs de la construction gloutonne avec 301992 applications sur états, 11142 contrôles finaux de rang, image et idempotence, et 16550 applications de fusions locales. Toutes les assertions ont réussi dans le moteur JavaScript disponible. Les rangs de projection sont 12,8,12,12,20,8,12,18 respectivement ; les rangs locaux sont inférieurs d'une unité. Pour (2,2,3,3), le certificat JSON contient le mot de capture de 24 blocs (270 opérations élémentaires), la projection sur les 1032 états et l'identité locale. Aucun cumul avec les compteurs du §10.

Le portage Rust autonome verify_singleton_projection.rs concerne §10, et a été déposé. Il n'a pas encore été compilé dans cet environnement (rustc absent) ; aucun PASS Rust n'est déclaré. La vérification native de §11 et le rejeu RemoteOps restent à effectuer. Le principe de capture et la projection finie sont démontrés ci-dessus ; les bancs ne remplacent pas la preuve. L'antériorité des constructions FEP n'est pas établie de façon exclusive. Le manuscrit et les lois restent inchangés.
