# Piste 3 — Rétention conditionnée par le calcul et rétroactions natives

Référentiel FEP 6.0 Release 1.0, niveau 1, §§2–4, source normative docs/source/FEP_6.0_manuel.src.html, blob ea0f39f7e582f126d4e7230a8c987fccc951596e. Suite de ROUTAGE_TRANSVERSAL.md et COMPTEUR_PHASE_RETENTION_MULTIPLEXEE.md. Hypothèses B≥2,L≥1,K≥2,S≥1 entiers, constantes de référence. D = démonstration ; V = contrôle fini. Le manuscrit et les lois restent gelés. Les contrôles et les impulsions sont des compositions de lois, pas des primitives supplémentaires. Une dynamique autonome au sens mathématique d'itération d'une carte fixe requiert toujours une application des opérations : aucune oscillation physique spontanée ni dépense énergétique n'est affirmée.

## 1. Secteur de forces et seuil natif (D)

Fixer w≤min(B,L) symboles distincts a_i dans un ordre canonique. Pour h∈{0,...,S}^w, noter X(h) le mot des symboles de force h_i>0 avec ces forces, résilience 0, phase 0, polarité positive. Le zéro d'une force est représenté par l'absence de son symbole. Noter Z^s le vide de résilience et phase nulles, signe s ; M_i^s le singleton a_i de force 1, résilience et phase nulles, signe s ; J_i^s le singleton a_i de force/résilience S, phase 0, signe s. Poser
    τ=ceil(S/4),
    g=S−floor(S/(2L)),
    c=ceil(g/4).
On a g≥τ. Le code actif A_i^s est le singleton a_i de force S, résilience g, phase 0, signe s : il résulte de l'assemblage de J_i^s dans un état vide de résilience 0.

Pour un seuil θ∈[1,S], l'expression I_i^s(X)=M_i^s⊗F_(θ−1)(X) donne M_i^s si h_i≥θ, sinon Z^s. Le test utilise l'oubli sur une COPIE de X et ne modifie pas le état résident. Les fonctions sont évaluées sur le même état initial, sans branchement conditionnel sur ses composantes.

## 2. Conversion d'un seuil en impulsion active (D)

L'impulsion de seuil bas, vers une destination j quelconque, est
    Q_low(X;i,j,θ)=(I_i^−(X)⊕J_j^+)⊖J_i^+.
Si h_i<θ, le premier état est vide : l'assemblage initialise A_j^+, l'effacement aligné est inactif. Si h_i≥θ, le singleton négatif bloque l'assemblage opposé ; l'effacement par J_i^+ supprime le singleton. Le résultat est donc A_j^+ si et seulement si h_i<θ, sinon un vide inactif. Quatre opérations y compris le seuil par oubli et écho.

Pour le seuil haut, poser V=(I_i^+(X)⊕J_i^−)⊖J_i^−, puis
    Q_high(X;i,j,θ)=(V⊕J_j^+)⊖J_i^+.
V est A_i^− exactement si h_i<θ, vide positif sinon. Le dernier couple d'opérations donne A_j^+ exactement si h_i≥θ, vide inactif sinon. Six opérations. Ces constructions fonctionnent pour i=j, L=1 et S=1. Les états vides intermédiaires peuvent porter des signes différents ; leur contribution comme entrée d'assemblage est toujours nulle.

## 3. Rafraîchissement gouverné par une fonction booléenne quelconque (D)

Les seuils peuvent être croisés par un calcul booléen, et non uniquement routés. Fixer un porteur a_0, C_b=M_0^((-1)^b), de force 1, résilience et phase nulles. Pour chaque seuil i, appliquer Q_high(X;i,0,θ_i), assembler sa sortie dans Z^+, assembler J_0^−, puis faire écho avec C_1. Le résultat vaut exactement C_(h_i≥θ_i). En effet, une impulsion active produit le singleton positif, qui bloque J_0^− ; en l'absence d'impulsion le vide adopte le singleton négatif. L'écho terminal restaure force 1, résilience 0 et le signe voulu. Coût neuf opérations par seuil dans cette construction, constantes et copies gratuites.

Sur les C_b, XOR vaut l'écho, NOT l'écho par C_1. La porte AND de la recherche booléenne initiale fonctionne aussi à force de code 1 : choisir J'_1 de singleton a_0, force et résilience τ, phase 0, signe négatif ; calculer
    AND(U,V)=((U⊗(V⊖J'_1))⊕J'_1)⊗C_1.
L'effacement élimine la force 1 si V=C_0, et est inactif si V=C_1. L'assemblage initialise un vide ou confirme un singleton aligné, le dernier écho normalise la force à 1 et la résilience à 0. Le tableau de vérité est celui de AND. La preuve ne suppose pas que τ soit égal à 1. Toute fonction booléenne f_j des seuils est donc compilable sous forme normale algébrique (ANF), avec XOR et AND natifs et constantes C_0,C_1. La compilation de la table est réalisée hors ligne ; l'évaluation de la formule ne consulte pas la valeur d'un bit.

Pour convertir le code C_b issu du calcul en une impulsion de destination j, prendre
    Q(C_b;j)=(((C_b⊗C_1)⊖J_0^−)⊕J_j^+)⊖J_0^+.
Si b=1, la négation donne un porteur positif, effacé par J_0^−, puis le vide est initialisé par J_j^+ ; l'effacement aligné ne change rien. Si b=0, le porteur négatif bloque l'assemblage et est éliminé par J_0^+. La sortie est A_j^+ si b=1, vide sinon. Coût quatre opérations. Cette composition est distincte du décodage par une condition externe.

Calculer toutes les impulsions Q_j à partir d'une même copie du résident X(h), puis les assembler dans X dans un ordre fixé, une fois au plus par destination. Appliquer F_d, puis un écho avec le masque complet M de tous les a_i, forces S, résilience et phase 0, signe positif (M à gauche pour restaurer l'ordre canonique). Chaque impulsion active est alignée, de force S, évidence g≥τ ; une voie existante est confirmée, une voie absente devient candidate. Aucun autre symbole n'est introduit et il y a au plus w≤L symboles : aucune éviction. Le résident reste de signe positif et phase zéro, même initialement vide. L'écho final normalise seulement l'ordre et la résilience, préserve les forces. L'ordre des assemblages n'altère pas les forces finales, puisque chaque destination est traitée au plus une fois. Les éventuels gains différents de résilience sont éliminés par l'écho.

Il en résulte le théorème suivant : pour tout ensemble de fonctions booléennes f_j, le noyau réalise la carte simultanée de forces
    b_j=f_j([h_0≥θ_0],...,[h_(w−1)≥θ_(w−1)]),
    h'_j=max(0,R(h_j,b_j)−d),
où
    R(h,0)=h,
    R(h,1)=min(S,h+c) si h>0,
    R(0,1)=g.
Les b_j sont une écriture mathématique des contrôles compilés, PAS des booléens calculés par un branchement externe. Toutes les composantes d'état sont exactement X(h'). Le théorème couvre des gardes arbitraires des seuils choisis, non des fonctions arbitraires de forces sans encodage supplémentaire. Il s'agit d'une carte fixe, évaluée de façon répétée sans calendrier variable.

## 4. Rétroaction positive : séparation des bassins (D)

Pour une seule voie, utiliser b=[h≥θ]. Si 1≤d≤c, d<S et 1≤θ≤S−d :
- en dessous du seuil, aucune impulsion n'est émise. La force décroît jusqu'à zéro, qui reste fixe ;
- au-dessus ou au seuil, la force après la transition reste au moins θ : h'=min(S−d,h+c−d).
Si c>d, le bassin haut converge en temps fini vers S−d. Il existe exactement deux points fixes sur cette carte scalaire, 0 et S−d ; les bassins sont respectivement {0,...,θ−1} et {θ,...,S}. Si c=d, le secteur haut possède plusieurs points fixes (θ,...,S−d), et toute force initiale haute est ramenée à min(h,S−d) au premier pas. Ne pas revendiquer exactement deux attracteurs dans ce cas limite.

La carte utilise directement Q_high, un assemblage dans le résident, F_d, un écho de normalisation : neuf opérations. C'est une rétention bistable au sens discret pour c>d. Aucune rétention physique ou robustesse à du bruit aléatoire n'est établie.

## 5. Rétroaction négative : oscillateur de force à période exacte (D)

Prendre b=[h<θ]. Supposer
    0<d<c, θ>d, θ+c−1≤S.
Sur I=[θ−d, θ+c−d−1]∩Z (c valeurs positives), aucun renforcement n'est saturé : quand h<θ, h+c≤θ+c−1≤S. Le résultat vaut h+c−d sous le seuil, h−d sinon. Après translation x=h−(θ−d), la carte est
    x'=(x−d) mod c.
En effet x<d correspond exactement à h<θ ; les deux branches coïncident avec la réduction de x−d modulo c. L'intervalle est invariant, et les orbites ont période minimale q=c/gcd(c,d). Il y a gcd(c,d) cycles disjoints, chacun de longueur q. Sur ces cycles le motif ne disparaît jamais, la phase est zéro, le signe positif et la résilience zéro ; il s'agit d'une véritable période de l'état COMPLET, portée uniquement par la force. Le même circuit est évalué à chaque itération. Aucun changement de phase ou d'impulsion externe selon le numéro de l'itération.

En outre tout h initial dans {0,...,S} rejoint I. Si h=0, la garde basse émet une impulsion et h'=g−d>0, puisque d<c≤g. Pour 0<h<θ−d, la force augmente de c−d>0, sans saturation, et sa première valeur atteignant I ne peut dépasser la borne haute. Pour h>θ+c−d−1, la force diminue de d ; sa première valeur rejoignant I ne peut franchir sa borne basse (la longueur de l'intervalle est c>d). Une fois dans I, l'orbite y reste. Cette propriété inclut une possible réinitialisation depuis zéro, mais aucune extinction sur le cycle. En dehors de ces hypothèses, aucune classification exhaustive n'est revendiquée.

La carte avec garde basse directe utilise sept opérations par pas (oubli de test, écho de test, assemblage et effacement de garde, assemblage résident, oubli résident, écho de normalisation).

Au profil officiel B=36,L=6,K=8,S=1000, g=917,c=230. Pour θ=500,d=7, I=[493,722], gcd(230,7)=1. Il existe un unique cycle attractif de 230 états, de bassin égal aux 1001 forces initiales possibles dans le secteur à une voie. La trajectoire commence 493→716→709→702→695→688→681… et revient exactement à 493 après 230 itérations. Toutes les autres composantes restent identiques. Une période supérieure au nombre K=8 de phases est donc possible sans utiliser le canal de phase : elle provient de la rétroaction entre seuil, renforcement, saturation et oubli. Il ne faut pas la comparer en secondes à l'compteur de phase de phase, ni en déduire une oscillation physique spontanée.

## 6. Croisement de deux voies : couplage soustractif croisé (D)

Prendre deux voies, b_0=[h_1<θ], b_1=[h_0<θ], toutes deux calculées sur le résident initial. Sous 0<d<c, θ≤S−d, les régions h_0≥θ>h_1 et h_1≥θ>h_0 sont invariantes : la voie haute reçoit un renforcement, la voie basse aucun. La haute converge vers S−d, la basse vers zéro. Ainsi (S−d,0) et (0,S−d) sont deux attracteurs fixes distincts du même circuit. Les deux régions constituent des sous-ensembles garantis de leurs bassins, pas une classification des régions où les deux voies sont hautes ou basses. La diagonale h_0=h_1 est invariante par symétrie ; sa dynamique est exactement celle de la rétroaction négative du §5. Sous les hypothèses additionnelles de ce paragraphe, elle porte donc également un régime périodique. Il s'agit de coexistence de plusieurs régimes dans une même carte de transition, non d'une preuve de chaos. Au profil officiel, d=1 et θ=250 donnent les points fixes (999,0),(0,999), et sur la diagonale un cycle de période 230 (car les conditions du §5 sont satisfaites et gcd(c,1)=1). Ce dernier corollaire est analytique ; le banc principal vérifie les attracteurs fixes, pas cette diagonale complète comme trajectoire à deux voies.

## 7. Qualification et état opérationnel (V)

verify_feedback_retention.js : oracle complet par tri, LCS, appariement ordinal, effacement positionnel, repris de verify_clocked_retention.js ; huit profils (B,L,K,S)=(2,1,2,1),(2,1,3,5),(2,2,2,2),(2,2,5,8),(3,3,3,17),(3,3,8,63),(6,6,5,128),(36,6,8,1000). 6858 contrôles des impulsions de seuil et du convertisseur de contrôle, avec seuils/forces frontières ; le code de polarité issu de chaque seuil est également comparé intégralement. 592 tables booléennes (toutes fonctions jusqu'à trois entrées, 20 tables déterministes par profil à six entrées), 6800 évaluations de contrôle, 1024 mises à jour arbitraires simultanées, 3072 voies comparées ; 264 cas de rétroaction positive avec 4053 étapes, 579 cas de cycles négatifs avec 17982 étapes et période minimale contrôlée ; 30 cas d'couplage soustractif croisé, 652 étapes. Le tracé officiel de 230 itérations est calculé séparément, sans le cumuler avec les compteurs précédents. Égalité intégrale des états complets pour les mises à jour et les codes booléens ; les impulsions inactives sont contrôlées par vacuité du motif, sans exiger une polarité vide spécifique.

countercheck_feedback_retention.js : oracle scalaire distinct, 39 profils (L,S), toutes les forces initiales 0..S pour les seuils/délais retenus. 969 cartes négatives, 67872 conditions initiales, 2191 cycles disjoints, 7820613 étapes de convergence et parcours périodique ; 228 cartes positives, 35157 conditions initiales ; 11 cartes d'couplage soustractif croisé à petite échelle, 2108 conditions initiales dans les régions d'exclusion. Au profil officiel, l'unicité du cycle à 230 états et le bassin de taille 1001 sont vérifiés exhaustivement sur le secteur scalaire. Le second oracle vérifie les récurrences, pas les opérations générales du noyau ; le premier vérifie leurs réalisations effectives. Toutes les assertions ont réussi lors des exécutions JS. Résultats : results/annexe_circuits/feedback_retention.json et feedback_retention_countercheck.json. Les deux scripts sont enregistrés dans ci/fep-replays.json (25 certificats JS, en plus de Python/Rust). Aucun run GitHub Actions ni qualification Rust/RemoteOps effectué pour ce lot.

Ruleset obligatoire 28696735 et auto-merge du dépôt actifs. Les trois PR du 3 décembre sont déjà consommées ; les travaux restent sur research/arithmetic-extension, aucune nouvelle PR ni fusion. La CI requise devra réellement réussir avant fusion. Les notions de rétroaction, bistabilité, rotation modulaire et couplage soustractif croisé sont classiques ; l'apport étudié est leur réalisation exacte par les lois FEP existantes. L'antériorité spécifique et les performances matérielles ne sont pas établies. Aucune modification du manuscrit ou des lois fondamentales.

## 8. Suite proposée

Étudier les cycles couplés dans les régions symétriques et asymétriques, la composition de plusieurs gardes de force et de phase et les automates qui modifient leur propre calendrier de rafraîchissement. Distinguer les attracteurs, les basculements, les limites d'encodage et la sensibilité aux perturbations finies. Il s'agit de questions ouvertes, non de résultats acquis.
