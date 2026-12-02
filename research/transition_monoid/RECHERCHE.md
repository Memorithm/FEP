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
