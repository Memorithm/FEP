# Piste 3 — Capture de phase, bassins et oscillations forcées persistantes

Date : 3 décembre 2026. Suite de PHASE_CONSOLIDATION_OUBLI.md. Référentiel FEP 6.0 Release 1.0, niveau 1, §§2–4, source normative docs/source/FEP_6.0_manuel.src.html, blob ea0f39f7e582f126d4e7230a8c987fccc951596e. D = démonstration ; V = contrôle fini. Paramètres B≥2,L≥1,K≥2,S≥1 entiers, constantes de référence. Manuscrit et lois gelés. Aucun opérateur supplémentaire. Les impulsions constituent des entrées constantes des opérations originales, et les temps sont des nombres entiers d'applications, non des durées physiques.

## 1. Rayon exact de capture (D)

Considérer un motif plein uniforme a^L, force commune h>0, résilience r, phase t, polarité s. Une impulsion est une entrée de même mot et même polarité, phase u, force et résilience w∈[1,S]. Une impulsion inactive w=0 est équivalente ici à l'absence d'entrée. Noter τ=ceil(S/4), H=floor(S/2), ρ=d_K(t,u). L'évidence est
    e=floor(w(K−ρ)/K).
Si ρ<K/2, z=K−2ρ>0 : si e≥τ, toutes les occurrences sont confirmées, les forces deviennent min(S,h+ceil(e/4)), r devient clamp(r+e−H), et la phase avance d'une unité vers u lorsque ρ>0. Sinon la transformation est l'identité. À l'antipode (K pair, ρ=K/2), z=0 : aucune confirmation, aucun déplacement. Des candidates uniformes peuvent remplacer toutes les résidentes seulement si e≥τ et e>h ; sinon rejet. Le motif reste plein et uniforme. Les formules de déplacement ne dépendent donc ni de h ni de r sur ce secteur non vide.

Le rayon de déplacement exact est
    R(w)=0 si w<τ,
    R(w)=min(floor((K−1)/2),floor(K(w−τ)/w)) sinon.
En effet e≥τ équivaut à w(K−ρ)≥Kτ ; le terme floor((K−1)/2) exclut exactement le cas antipodal. Pour une impulsion fixe, une phase de distance 1≤ρ≤R(w) avance d'une unité par impulsion, et atteint u après exactement ρ impulsions si le motif survit. Au-delà du rayon, la phase est immobile jusqu'à une éventuelle extinction. L'adresse u est fixe pour la dynamique de phase. Pour R=0, toutes les phases sont fixes. Sans oubli, le bassin de capture de u compte exactement 2R+1 phases. Ce rayon est un rayon de déplacement, non un rayon d'admission général (l'antipode peut admettre sans déplacement).

## 2. Capture avant extinction sous oubli (D)

Après chaque impulsion, appliquer F_d. Supposer initialement 1≤ρ≤R(w). Sur la trajectoire théorique de capture, les distances successives sont ρ,ρ−1,...,1. Les incréments de confirmation c_i=ceil(floor(w(K−ρ+i−1)/K)/4), i=1,...,ρ, sont non décroissants. Tant que le motif survit, les récurrences exactes sont
    h_i=max(0,min(S,h_(i−1)+c_i)−d),
    r_i=max(0,clamp(r_(i−1)+e_i−H)−d).
On arrête à la première extinction ; aucune réinitialisation ne doit être comptée comme capture.

Pour d<S, poser
    D=Σ_(i=1..ρ) max(0,d−c_i),
    D_1=Σ_(i=2..ρ) max(0,d−c_i).
Alors la capture avec motif encore non vide est possible exactement si
    h_0>D et S−d>D_1.
Pour d≥S elle est impossible. Preuve : avant la première extinction, écrire a_i=c_i−d et C=S−d>0. Le calcul sans plancher zéro donne
    h_n=min(h_0+Σ_(i=1..n) a_i, min_(1≤j≤n)(C+Σ_(i=j+1..n) a_i)).
Cette identité résulte par induction de h_i=min(C,h_(i−1)+a_i). Tous les h_n (1≤n≤ρ) sont strictement positifs si et seulement si chaque terme de chaque minimum est positif. Comme a_i est non décroissant, la perte maximale des sommes préfixes est D ; la perte maximale des sous-intervalles après une saturation est D_1 (le cas j=1 suivi du préfixe négatif maximal). Les deux inégalités en découlent, et justifient a posteriori le calcul sans plancher avant capture. L'égalité à zéro correspond à l'extinction, d'où les inégalités strictes. Pour ρ=0, la phase est déjà capturée ; cette condition de transit n'est pas nécessaire. Après capture, la persistance sous impulsion fixe est obtenue si d≤ceil(w/4) et d<S, par la loi périodique antérieure. La seule arrivée à u n'est donc pas une garantie de persistance ultérieure.

## 3. Deux impulsions périodiques : impossibilité d'un cycle stroboscopique non trivial (D)

Sur le secteur de motif survivant, noter f_(u,R)(t) la carte de phase qui déplace t d'une unité vers u si 1≤d_K(t,u)≤R, et le laisse fixe sinon. Toutes les impulsions considérées ont la même polarité que le motif, lequel reste uniforme. Chaque carte possède un relèvement entier F de degré 1, F(t+K)=F(t)+K, monotone non décroissant : la variation du déplacement entre deux entiers adjacents ne peut faire diminuer F, car le passage de +1 à −1 à travers la cible comporte nécessairement la cible de déplacement nul ; aux frontières du rayon les sauts sont de taille au plus 1 dans le sens décroissant. La composition de relèvements monotones de degré 1 conserve ces propriétés.

Lemme : si une telle composition g possède un point fixe p modulo K, toute orbite de g converge vers un point fixe en au plus K−1 applications. En effet, pour son relèvement G, G(p)=p+mK. Soustraire mK donne un relèvement monotone de la même carte fixant p et p+K. Tout entier de cet intervalle est envoyé dans l'intervalle. Son orbite est monotone après le premier pas (par monotonie du relèvement) et se stabilise ; au plus K−1 pas stricts depuis un entier intérieur. Les extrémités représentent le même point modulo K. Ce lemme concerne la phase, pas nécessairement la force ou la résilience.

Pour deux impulsions, g=f_(v,Q)∘f_(u,R) possède toujours un point fixe. Si R=0, la première carte est l'identité, et la seconde fixe v. Sinon, évaluer la seconde carte sur u : si elle laisse u fixe, u est fixe pour g. Si elle envoie u vers son voisin t, la première carte envoie t à u puisque R≥1, puis la seconde le renvoie à t. Le point t est donc fixe. Ainsi, tant que le motif reste non vide, deux impulsions périodiques ne peuvent engendrer de cycle de phase de période supérieure à un cycle complet d'entrée. Une oscillation entre les deux impulsions reste possible. L'argument ne couvre ni les extinctions et réinitialisations ni un cycle de force à phase stroboscopiquement fixe.

## 4. Contre-exemple à quatre impulsions : oscillation persistante (D/V)

La propriété précédente ne s'étend pas à un nombre arbitraire d'impulsions périodiques.

### 4.1. Petit profil

K=5, S=16, τ=4, w=8, d=1, cibles répétées [0,3,2,1], polarité commune positive. R=2, donc toute phase distincte de la cible est admise et se déplace. Toutes les évidences valent au moins 4 et au plus 8=H. Si h=15 et r=0, chaque confirmation suivie de F_1 conserve h=15,r=0. La carte stroboscopique sur les phases 0,1,2,3,4 vaut [2,2,1,1,2]. Elle possède l'unique cycle 1↔2, de période deux, et toutes les phases y entrent après au plus un cycle d'entrée. L'état complet revient exactement après huit impulsions depuis t=1,h=15,r=0. Aucune extinction, réinitialisation ou changement de polarité. Ceci est valable pour tout L≥1 et B≥2.

### 4.2. Profil officiel : période cinq et retour exact après vingt impulsions

B=36,L=6,K=8,S=1000, τ=250, H=500. Prendre w=500,d=1, cibles répétées [0,2,4,6], polarité positive. R=3. La carte stroboscopique sur 0,...,7 est
    [2,2,4,4,5,6,7,2].
Elle possède l'unique cycle (2,4,5,6,7), de période CINQ cycles d'entrée ; toutes les phases entrent dans ce cycle après au plus un cycle d'entrée. Les huit phases de départ ont été vérifiées sur le motif plein de force 999.

Pour l'orbite complète exacte, partir de t=2,h=998,r=0. Une distance non antipodale donne e≥312, donc la confirmation suivie de F_1 ramène h à 999 depuis 998 ou 999. Toutes les évidences e≤500=H maintiennent r=0. À l'antipode, z=0,e=250 : les candidates sont rejetées contre le motif de force 999, qui devient de force 998 après F_1. Le cycle explicitement calculé ne comporte pas deux antipodes consécutifs ; ainsi h reste dans {998,999}. Après chacun des cinq cycles d'entrée, les couples (phase,force) sont
    (4,999), (5,999), (6,999), (7,999), (2,998).
Les cinq composantes de l'état initial sont restaurées, exactement après vingt impulsions. Le premier essai du certificat partait de h=999 : il revenait en phase 2 mais force 998, et a été rejeté par l'assertion de retour complet. L'état périodique correct a h=998 au début du cycle. Deux retours complets consécutifs ont été contrôlés après correction.

Les impulsions sont imposées périodiquement de l'extérieur. Ce résultat est un régime oscillatoire FORCÉ du système FEP, pas un oscillateur autonome en absence d'entrée, ni une oscillation physique mesurée. Il ne prouve pas que quatre impulsions soient le minimum universel pour un cycle stroboscopique non trivial : le cas de deux est résolu, celui de trois impulsions de rayons arbitraires reste ouvert.

## 5. Contrôles V

verify_phase_attractors.js : oracle des opérations de mots décorés repris de verify_packed_lattice.js. 216 profils (L=1,3,6 ; K=2,3,4,5,7,8,12,13 ; S=1,2,3,4,5,8,17,63,1000), B sans effet dans ce secteur monocolore. 57996 contrôles du déplacement exact, 16200 vérifications des relèvements, 75498 cas de capture avec oubli et 138954 applications jusqu'à capture ou première extinction ; 42462 captures survivantes, 33036 extinctions avant capture survivante. Les petites échelles utilisent toutes les évidences et délais, les autres des valeurs frontières ; les forces initiales sont sélectionnées. Tous les états complets des trajectoires de capture sont comparés aux récurrences.

Recherche finie séparée sur les cartes abstraites : 23685 cartes à deux impulsions pour K=2..24, toutes combinaisons de rayons admissibles, toutes distances orientées entre cibles et toutes les phases initiales (461993 orbites) ; toutes convergent vers un point fixe. 9587 cartes à trois impulsions de rayon commun pour K=2..16, 125987 orbites, toutes convergentes. La seconde recherche ne constitue pas une preuve universelle à trois impulsions. La durée transitoire maximale observée dans ces deux recherches est 11 cycles d'entrée. Le lemme analytique et la preuve pour deux impulsions ne dépendent pas de ces bornes.

Contre-exemples complets : 84 applications au petit profil pour L=1,2,6 ; 72 applications au profil officiel, dont 40 sur l'orbite périodique et 32 pour vérifier la carte depuis toutes les phases. Toutes les assertions du rejeu final ont réussi. Résultat results/annexe_circuits/phase_attractors.json. Reproduction : node verification/annexe_circuits/verify_phase_attractors.js. Le certificat est ajouté à ci/fep-replays.json (21 certificats JS, en plus de Python/Rust). Exécution dans le moteur JavaScript disponible, pas d'exécution GitHub Actions, Rust ou RemoteOps pour ce nouveau lot. Les protections de main et l'autorisation auto-merge restent actives ; les trois PR du 3 décembre étant consommées, les travaux demeurent sur research/arithmetic-extension. Aucune fusion nouvelle déclarée.

## 6. Suite scientifique

Caractériser les nombres de rotation des cartes de phase périodiques, les conditions d'existence des orbites sans extinction sous des amplitudes et délais variables, puis croiser ces régimes avec les circuits de routage et de logique. Comparer les transitoires de phase et les cycles des forces/résilience séparément. La recherche d'antériorité des constructions FEP spécifiques reste à effectuer ; la théorie abstraite des cartes monotones et des systèmes forcés n'est pas revendiquée comme nouvelle. Les équations et le manuscrit demeurent inchangés.
