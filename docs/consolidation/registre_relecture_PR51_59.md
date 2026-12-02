# FEP — Registre de consolidation scientifique PR51–59

**02/12/2026 — Travail de relecture, non destiné à constituer un second manuel.**

Auteur du référentiel : ZEKRITI TAREK. Périmètre : noyau FEP 6.0 Release 1.0, niveau 1, paramètres entiers. Référence normative : `docs/source/FEP_6.0_manuel.src.html`, blob `ea0f39f7e582f126d4e7230a8c987fccc951596e`, lue au commit `4a7509d60eab3658ef5fae7c01585968519bae3c` (fusion PR59). Le PDF historique de 32 pages reste inchangé. Aucun changement de loi, aucune nouvelle recherche des sept pistes. Ce registre est une première passe de relecture interne, pas une certification par un mathématicien tiers.

## Méthode et conventions

- **Hérité** : principe général classique (ordre fini, comptage combinatoire, LCS, information, etc.). **Propre à FEP** : conclusion sur les lois spécifiques de ce référentiel ; cela n'établit pas une priorité bibliographique.
- D : démonstration analytique publiée dans la source ; DA : réduction finie démontrée et certificat exhaustif ; V : contre-test sur domaine fini ; C : conjecture. Le statut D d'origine n'est pas requalifié automatiquement par des tests. Aucune nouvelle revendication DA.
- Hypothèses communes H : alphabet fini ordonné B≥2, capacité L≥1, K≥2, S≥1, tous entiers ; états valides avec motif de longueur ≤L, forces entières dans 1..S, résilience 0..S, phase modulo K, polarité ±1 ; seuil τ=ceil(S/4), renforcement ceil(e/4), friction floor(Sn/(2L)), coefficients de l'écho (1/5,4/5,1/10) ; règles ordinales, tri et départages du manuel. L'oubli est de durée entière non négative. Toute exception ou restriction à H est indiquée ci-dessous.
- Les neuf sources exactes ont été lues, leurs fichiers et leurs vérificateurs originaux identifiés. Le code `contre_test_independant.py` est une réimplémentation autonome des §§1–4, avec des entiers Python et fractions exactes, sans import des noyaux ni vérificateurs du dépôt. Les calculs de logarithmes du tableau d'entropie sont les seules approximations numériques pertinentes à ces contrôles. Les LCS sont calculées par intersection de sous-suites, plutôt que par l'algorithme de bit-masques ou les lignes DP historiques. Les fibres sont confrontées aux histogrammes d'images complets de l'oracle : énumération de préfixes pour l'effacement, énumération de mots et comptage scalaire pour l'écho, masques et choix de forces directs pour l'assemblage. Il s'agit d'une indépendance de code, pas d'une revue externe indépendante.
- Profils entièrement énumérés (B,L,K,S) : (2,1,3,5) : 396 états ; (2,2,2,2) : 252 états ; (3,2,2,1) : 104 états. Soit 231 136 couples par opération binaire ; les assertions peuvent se recouvrir. Le banc scalaire et certains exemples officiels sont ajoutés séparément. 4 699 041 assertions, zéro échec. Les domaines hors banc ne sont pas déclarés exhaustivement vérifiés.

## Qualification par énoncé

### PR51 — Laboratoire des états complets et convergence

Source : [PR51](https://github.com/Memorithm/FEP/pull/51), `docs/source/FEP_niveau1_laboratoire_etats_complets.md`, blob `3b4d7f9e539b69d3bc8dd4812b716dedda1a385b`.

| Énoncé | Statut / provenance | Hypothèses spécifiques, relecture | Contre-test réalisé |
|---|---|---|---|
| Fermeture des opérations, graphe fonctionnel et fibres | Hérité pour le graphe fonctionnel ; fermeture FEP, V dans PR51 | H, b fixé pour chaque translation. Un état peut avoir r=0 et conserver un motif. | 693 408 contrôles de fermeture (trois lois) ; histogrammes complets des fibres dans PR54/58/59. |
| Convergence de ⊕ en ≤LS+floor(K/2)+S pas | Propre à FEP, D + V | H et entrée droite b fixe ; H(x)=somme des forces non décroissante ; remplacement strict à cause de la priorité résidente ; distance cyclique à b non croissante. Si le potentiel n'augmente pas, motif décoré et phase sont stationnaires ; la polarité reste fixe, sauf initialisation accompagnée d'une augmentation de H. Le gain de résilience devient constant ; le clamp atteint un point fixe. | 231 136 potentiels et 231 136 trajectoires jusqu'au cycle. Aucun cycle >1 ni dépassement de la borne. |
| Convergence de ⊖ en ≤LS pas | Propre à FEP, D + V | H et b fixe ; perte non nulle implique baisse stricte de la somme des forces ; absence de perte implique identité. | 231 136 descentes et autant de trajectoires. |
| Action F_d F_e=F_(d+e) | Hérité dans le manuel §4.2 (D) ; application FEP | d,e entiers ≥0 ; soustraction écrêtée et suppression, phase/polarité conservées. | Les fibres et images successives ont été contrôlées dans PR54 ; test exhaustif explicite de la composition à ajouter au lot. |

Positionnement : graphes fonctionnels, potentiel entier borné et point fixe d'une application monotone sur chaîne finie sont des méthodes classiques (Tarski [R1] pour le cadre plus général des points fixes). La borne LS+floor(K/2)+S dépend de la sélection, des confirmations, de la phase et de la friction FEP. Ni généralisation aux entrées variables ni apériodicité du monoïde complet : ces conclusions ne suivent pas de la PR51.

### PR52 — Écho à entrée fixe

Source : [PR52](https://github.com/Memorithm/FEP/pull/52), `docs/source/FEP_niveau1_echo_retour_scalaire.md`, blob `f038e693ab0d4c5a4bfd04d206f7487edc66ffeb`.

| Énoncé | Statut / provenance | Hypothèses spécifiques, relecture | Contre-test réalisé |
|---|---|---|---|
| Mot décoré stationnaire après un écho | Hérité du théorème 8.1 du manuel (D), application FEP | H ; b fixe ; troncature par rang ordinal, forces min ; le mot commun suit l'ordre résident, pas nécessairement celui de l'entrant. | 231 136 trajectoires et critères de cycle, dont 72 928 cas de plateau initial. |
| Période minimale d=lcm(K/gcd(K,θ_b),ord(σ_b)) et transitoire ≤1+Sd (≤Sd si plateau initial) | Propre à FEP, D + V ; ordre d'élément du groupe et monotonie hérités | H ; b fixe ; gcd(K,0)=K ; après stabilisation décorée le retour scalaire sur un tour est monotone sur 0..S. Sa projection phase/polarité impose la période d ; un cycle de résilience de période supplémentaire est impossible. | 231 136 périodes minimales et bornes transitoires ; 72 928 bornes de plateau initial. |
| Critère de cycle : décor stationnaire et G(r)=r ; nombre de cycles = nombre d'états périodiques / d | Propre à FEP, D + V | H ; b fixe, G calculé avec le vrai décor et la position de phase/polarité. | 231 136 critères comparés aux périodes des trajectoires. |
| Extinction si produit des multiplicateurs <1 ; condition uniforme r_b<10S/11 | Propre à FEP, D + V | H ; b fixe. Les planchers et saturations ne peuvent augmenter le produit réel ; condition stricte. Λ≥1 n'est pas suffisante. | 178 424 cas de condition uniforme ; vérification supplémentaire des bassins en PR53. |
| Périodes réalisées = diviseurs de lcm(K,2) | Hérité pour les ordres dans le groupe ; conclusion FEP D | H ; b variable ; état vide à résilience nulle fournit un témoin. | Les entrées de tous les profils ont été parcourues ; classement analytique par groupe. |

Positionnement : bande régulière à gauche (Howie [R2], Brown [R3]), groupes cycliques et itération monotone (Tarski [R1]) sont hérités. L'expression de la période et le couplage aux scores FEP sont spécifiques au référentiel. Ne pas confondre cycle d'état avec survie d'une résilience positive. La source documente deux erreurs du vérificateur initial (ordre du mot commun et choix d'un témoin antipodal) déjà corrigées dans PR52 ; aucune réintroduction silencieuse.

### PR53 — Survie de l'écho sous polarité négative

Source : [PR53](https://github.com/Memorithm/FEP/pull/53), `docs/source/FEP_niveau1_echo_polarite_survie.md`, blob `5f0ed5491a72999a516f646d3469f8ef560e9973`.

| Énoncé | Statut / provenance | Hypothèses spécifiques, relecture | Contre-test réalisé |
|---|---|---|---|
| Somme alternée des interférences | Propre à FEP, D + V | H ; polarité entrante −1, t=θ_b, g=gcd(K,t), q=K/g, d=lcm(q,2), x=θ_a−t mod K et s=σ_a. Si q≡2 mod4, x=a+lg, somme =−s(−1)^l(2g−4a) ; zéro sinon. Preuve par symétrie du profil triangulaire et permutation des indices de parité. | 22 878 orbites, K=2..32 ; calcul direct par mises à jour phase/polarité. |
| Sélection des cycles positifs et conditions nécessaires | Propre à FEP, D + V ; AM-GM héritée | H ; décor déjà stationnaire et b négatif fixe. q>1 : q≡2 mod4, moyenne z positive, r_b/S≥5q²/(5q²+1), Q≥4q²/(4q²+1). Exception q=1 : antipode, K pair, Q=1, r_b=S ; toutes résiliences positives conservées. Pour L≤6, identité des mots non vides nécessaire (pas des forces). | 18 270 retours scalaires sur K=2..8, S=8, fractions Q prescrites ; 16 cas de survie contrôlés, tous compatibles. Huit configurations officielles exactes réobtenues pour Q=1. |
| Bassin positif : J inverse des seuils, itération à partir de 1 | Propre à FEP, D + V ; préimage monotone héritée | H ; gains rationnels non négatifs et r∈0..S, sentinelle S+1 ; composé inverse en ordre opposé. y_{n+1}=J(y_n) croît jusqu'à un point fixe de seuil ; n'est pas nécessairement un point fixe de G. | 18 270 comparaisons entre l'inverse des seuils et le suivi direct de tous les départs. |
| Monotonie du bassin en r_b ; dichotomie du seuil critique | Propre à FEP, D + V | H ; décor/phase/polarité fixés ; chaque multiplicateur est monotone en r_b. | Tableau officiel réobtenu par recherche et vérification des retours scalaires ; complément exhaustif explicite des seuils en r_b sur petits profils souhaitable. |
| Valeurs au profil officiel K8/S1000/L6 | V, calcul exact | Q=1, b négatif, phase t=0 ou 4. | Les huit entrées (t,x,s) et les couples (r_b critique, seuil résident) correspondent exactement à la table publiée ; voir JSON. |

Positionnement : AM-GM, périodicité d'un groupe cyclique et inverse généralisé d'une application monotone sont des outils hérités. Les seuils et l'alternance de l'interférence triangulaire sont des applications spécifiques aux coefficients FEP. Aucune preuve d'antériorité exclusive. **Réserve de rédaction :** le résumé de la PR53 dit « sauf q=2 mod4 » ; conserver explicitement l'exception q=1 de la note scientifique, et ne jamais oublier la restriction à une polarité entrante négative. Il s'agit d'une imprécision du résumé, non d'une réfutation du théorème détaillé.

### PR54 — Fibres d'oubli et d'effacement

Source : [PR54](https://github.com/Memorithm/FEP/pull/54), `docs/source/FEP_niveau1_fibres_oubli_effacement.md`, blob `9b04fd3cb52329e4b1de14d685b8948c82eee0e1`.

| Énoncé | Statut / provenance | Hypothèses spécifiques, relecture | Contre-test réalisé |
|---|---|---|---|
| Image exacte de F_d ; fibre c_r Σ_{j=0}^{L-l} binom(l+j,j)(BD)^j | Propre à FEP, D + V ; comptage de positions hérité | H ; d≥0, D=min(d,S) ; sortie valide, longueur l, forces/résilience ≤S−D. c_r=D+1 si r=0, 1 sinon ; fibre vide hors image. Forces survivantes relevées de D, occurrences disparues choisies indépendamment. | 4 092 fibres, 14 cardinaux d'image, fibre vide de référence d=10. |
| I_d=2K(S−D+1) Σ_{j=0}^L[B(S−D)]^j, images strictement décroissantes jusqu'à S ; partitions agrégées | Propre à FEP, D + V ; partitions et action héritées | H, d≥0, strict pour d<S ; après S seule phase/polarité subsiste. | 14 images, 8 décroissances strictes. Composition de F_d et partition stricte à contrôler explicitement dans le complément. |
| Capacité log₂ I_d ; non assimilable à perte moyenne | Hérité (information [R4]), spécialisation FEP D | Canal déterministe fini ; maximisation sur les distributions d'entrée ; une distribution uniforme des représentants réalise la borne. | Recoupements des cardinalités ; entropies de PR55. |
| Fibres de ⊖ par DP des préfixes actifs, pertes et résilience écrêtée | Propre à FEP, D + V ; comptage de préimages et DP hérités | H ; entrée b et sortie y connues ; phase/polarité résidentes imposées, préfixe entrant non vide et z<0, au moins une perte potentielle positive. Préfixes inactifs et actifs disjoints ; survie/disparition des occurrences et suffixe intact ; borne de capacité ; inverse de r'=max(0,r-floor(perte/q)). Secteur inactif : identité. | 231 136 fibres (y compris les fibres vides), énumération indépendante de préfixes, sans DP d'origine. Exemple officiel de 36 604 166 668 antécédents vérifié par convolution explicite. |

Positionnement : la notion de fibre d'une application finie et le calcul combinatoire par choix de positions sont classiques ; l'entropie et le logarithme du nombre d'états sont hérités de Shannon [R4]. La formule de fibre et l'inversion du préfixe décoré avec perte ciblée concernent les lois FEP. Ne pas revendiquer l'invention de la DP. La complexité arithmétique annoncée du compteur optimisé (sommes glissantes) n'est pas une accélération mesurée et n'a pas été benchmarkée ici.

### PR55 — Quotient observationnel et horizon d'oubli

Source : [PR55](https://github.com/Memorithm/FEP/pull/55), `docs/source/FEP_niveau1_oubli_utilite_assemblage.md`, blob `f70bd5fd406d359e3b75dfb2f7ef80e28ed1b241`.

| Énoncé | Statut / provenance | Hypothèses spécifiques, relecture | Contre-test réalisé |
|---|---|---|---|
| Équivalence de toutes les translations droites de ⊕ ssi U(b)=U(b') | Propre à FEP, D + V ; noyau d'une application hérité | H, toutes les entrées résidentes valides. U conserve les (symboles, min(r,h)) d'évidence ≥τ, leur ordre relatif, phase/polarité si non vide ; une seule classe inactive. Résident vide sépare les signatures distinctes. | Calcul des vecteurs de sorties sur tous les résidents ; 573 égalités de signature et 573 réciproques. |
| C_d=1+2K Σ_{l=1}^L [B max(0,S−τ+1−d)]^l | Propre à FEP, D + V | H, d≥0 ; toutes les signatures réalisables dans l'image de F_d. | 3 cardinaux initiaux, 14 cardinaux après oubli. |
| ker F_d ⊆ ker U ssi d<τ ; critère local si d≥τ : motif plein et résilience positive | Propre à FEP, D + V | H, d connu. Pour d<τ, toute occurrence disparue était sous le seuil ; si résilience positive, relever r et les forces ; si r=0, signature inactive. Dès τ, état vide et symbole de force/résilience τ se confondent. Pour y∈image et d≥τ, ajout d'un disparu ou variation de r antérieur montre la non-unicité hors du cas plein/r>0. | 1 400 contrôles de fibres observationnelles, 1 022 reconstructions exactes. |
| Récupérabilité ≠ invariance effective ; contre-exemples pour écho/effacement dès d=1 | Propre à FEP, D + V | H ; exemples au profil officiel, entrée connue ou comparée. | Témoins directs des deux opérations vérifiés. |
| Entropie conditionnelle sous loi uniforme et taux de récupération unique | Méthode héritée [R4] ; valeurs FEP V | Uniformité sur tous les états initiaux, non sur les sorties. | Les quatre couples d'entropie et taux du profil officiel d=10,100,500,1000 sont recoupés ; JSON. |

Positionnement : quotient par égalité des transformations et information conditionnelle sont classiques. Le seuil τ−1, la signature ordonnée et la séparation par résident vide sont des résultats propres à FEP ; aucune affirmation de nouveauté bibliographique universelle. Ne pas les présenter comme un commutateur de F_d et ⊕ : c'est une question future non étudiée ici.

### PR56 — Équilibre consolidation–oubli

Source : [PR56](https://github.com/Memorithm/FEP/pull/56), `docs/source/FEP_niveau1_consolidation_oubli_equilibre.md`, blob `3ce7f8b57d8d4e6f2735a2cfc52d4187d9013894`.

| Énoncé | Statut / provenance | Hypothèses spécifiques, relecture | Contre-test réalisé |
|---|---|---|---|
| Réduction scalaire x↦max(0,min(S−d,x+a−d)) | Propre à FEP, D + V | H ; motif w non vide, identique résident/entrant, même phase et polarité, chaque évidence e_j≥τ ; pas de candidate/éviction, d∈0..S. Force : a=ceil(e_j/4) ; résilience : a=floor(moyenne e)−floor(Sn/(2L)). La formule à motif fixe ne doit pas être prolongée après disparition d'une occurrence. | Témoin complet reproduit ; grilles de calendriers scalaires, coordonnées traitées séparément. |
| Intervalle constant : protection indéfinie et équilibre strictement non saturé | Propre à FEP, D + V | H + secteur aligné ci-dessus ; toutes coordonnées initiales ≥τ. Protection ssi S−d≥τ et tous gains ≥d ; équilibre sans saturation ssi gains=d et S−d>τ. | Énumération indépendante des évidences uniformes au profil officiel : calendriers des six longueurs exacts. |
| Période de gains/durées : enveloppe min-plus x_i=min(C_i,x_0+P_i) ; viabilité et points fixes | Hérité pour la composition min-plus [R5] ; application FEP D + V | H + secteur aligné ; événements prescrits, gains/durées entiers, P_i sommes des bilans, C_i enveloppes de plafond. Protection de toutes les coordonnées ≥τ, P_m≥0, tous C_i≥τ, R≤S et C_m≥R, départ ≥R. Points fixes [R,C_m] si bilan nul, C_m si positif. | 437 322 départs/calendriers à trois événements pour chacun des critères viabilité et point fixe. Le banc scalaire inclut des gains abstraits non réalisables en FEP, comme test du lemme. |
| Cycles protégés strictement sans saturation : P_m=0, intervalle [R,U] non vide | Propre à FEP, D + V ; récurrence affine plafonnée héritée | Conditions précédentes ; même pendant confirmation aucune valeur ne doit atteindre S ; U=min(S−1,min_i(S−1−d_i−P_i)). | 437 322 critères de non-saturation confrontés à la simulation directe ; cycle officiel 500→504→508→512→506→500 et pic 596. |

Positionnement : les récurrences min/max-plus des systèmes d'événements discrets sont classiques, cf. Baccelli et al. [R5]. Le calcul des gains d'évidence et de friction et l'interprétation de la protection du motif sont spécifiques à FEP. Pas de conclusion sur entrées aléatoires, modifications de motif, optimalité d'une politique d'oubli, ni sur les interactions générales prévues après consolidation.

### PR57 — Robustesse des occurrences

Source : [PR57](https://github.com/Memorithm/FEP/pull/57), `docs/source/FEP_niveau1_robustesse_occurrences.md`, blob `2bf72465aa1b32b207303a71b8342d2aaf727998`.

| Énoncé | Statut / provenance | Hypothèses spécifiques, relecture | Contre-test réalisé |
|---|---|---|---|
| Rang exact résidente A_i+C_i<L | Propre à FEP, D + V ; sélection par priorité héritée | H ; résident non vide, occurrence i identifiée par sa position, tri des forces renforcées puis résidente avant candidate et ordre d'origine. | 268 896 contrôles de rang sur les sorties directes. |
| Minimum de résilience sous plafond brut E | Propre à FEP, D + V | H ; résident non vide ; E entier 0..S, min(r_b,h_bj)≤E pour chaque occurrence. E<τ : identité ; sinon R_min=max(0,r+min(0,τ−floor(S/2))). Atteint par entrée vide ou entrée alignée de L évidences τ dont le préfixe confirme les résidentes. | 3 072 minima, toutes entrées de chaque petit profil examinées sous plafond. |
| Garantie universelle de rétention ssi E<τ ou h_i≥E | Propre à FEP, D + V | H ; résident non vide, au moins un symbole absent ; même plafond brut E. Nécessité : L copies alignées d'un symbole absent, force E. | 3 216 conditions universelles, cas où un symbole absent existe. |
| Présence et admissibilité après F_d | Propre à FEP, D + V | H + hypothèses précédentes ; présence : garantie et h_i>d ; admissibilité seulement face à résident vide ou aligné : garantie, h_i≥τ+d, R_min≥τ+d. | 19 008 présences, 19 008 admissions après oubli ; les deux exemples officiels de friction et d'éviction concordent. |

Positionnement : admission et remplacement par score/fréquence d'accès ont des antécédents établis (LRU-K [R6], TinyLFU [R7]) ; la règle de classement par force est un mécanisme classique de priorité. La force d'occurrence, la modulation par interférence de phase, les confirmations ordinales et la friction globale sont la combinaison propre au référentiel FEP. Pas d'identification à LFU, ni de supériorité mesurée. Maintenir les distinctions entre éviction, suppression par oubli et perte d'admissibilité. Sans symbole absent, le « si et seulement si » du pire cas de rétention ne doit pas être utilisé.

### PR58 — Fibres de l'écho

Source : [PR58](https://github.com/Memorithm/FEP/pull/58), `docs/source/FEP_niveau1_fibres_echo.md`, blob `5e5fbba09a3632af12268ba4ae786d9ae908476b`.

| Énoncé | Statut / provenance | Hypothèses spécifiques, relecture | Contre-test réalisé |
|---|---|---|---|
| Phase et polarité inversibles ; nombre de forces antérieures W | Propre à FEP, D + V ; inversion de groupe et minimum hérités | H, entrée b et sortie y connues ; rangs d'occurrences dans b déterminés par le mot commun m ; force de sortie ≤force entrante, sinon fibre vide. | 231 136 fibres complètes, incluant la comparaison des restrictions. |
| Inverse scalaire P(r_y;N,D), saturation et zéro | Hérité pour inversion du plancher, D ; paramètres FEP | H, N≥0, D>0 ; N=0 traité séparément ; 0≤r_y≤S ; dénominateur 5S si deux mots vides ; intervalle à borne supérieure ouverte avant arrondi, saturation à S. | Même banc des 231 136 fibres, et exemples à r_y=999/1000. |
| Histogramme pondéré H(l,ell), DP comprimée LCS et appariement ordinal ; fibre W Σ H·P | Propre à FEP, D + V ; LCS et DP héritées | H ; entrée b connue, motif/forces de sortie compatibles ; états agrégés par longueur, index de motif commun et ligne LCS ; force libre des non-appariées ; agrégation des symboles absents justifiée. | Énumération directe indépendante de tous les mots possibles sur trois profils, LCS par sous-suites plutôt que DP, puis comparaison de 231 136 fibres. |
| Cas fermé motif vide/plein, maximum global | Propre à FEP, D + V | H ; motif vide : aucun symbole entrant présent, gain 1/5 ; plein : mot résident imposé ; maximum atteint pour entrée vide r_b=0. | Maximum, deux cas vides/un symbole, deux sorties motif plein et exemple répété de référence recoupés. |

Positionnement : LCS et ses algorithmes (Hirschberg [R8], Allison & Dix [R9]) sont hérités. Le comptage des préimages du score FEP et du décor ordinal est spécifique à ses lois. Ne pas confondre la complexité d'une DP comprimée avec une borne polynomiale en L. L'inversion suppose l'entrée droite connue, pas la connaissance de la seule sortie.

### PR59 — Fibres d'assemblage

Source : [PR59](https://github.com/Memorithm/FEP/pull/59), `docs/source/FEP_niveau1_fibres_assemblage.md`, blob `72b338de9898c6c085e1c5067018fb91d1f08b93`.

| Énoncé | Statut / provenance | Hypothèses spécifiques, relecture | Contre-test réalisé |
|---|---|---|---|
| Séparation cas résident vide/non vide et phases possibles | Propre à FEP, D + V | H, b,y connus ; initialisation si résident vide et au moins une preuve admise, 2K origines possibles ; sinon identité. Résident non vide conserve polarité, sa phase préimage est t,t±1 dédupliqués modulo K. | 231 136 fibres, dont K=2 et des sorties vides. |
| Squelettes, masque de résidentes, frontière de sélection | Propre à FEP, D + V ; tri et masques hérités | H ; restitution résidentes puis candidates par ordre initial ; candidats retenus par leur priorité propre ; cardinal min(L,pool), indices d'origine conservés. Squelette : longueur, phase, mot, masque ; symbole absent de b interchangeable uniquement aux positions non retenues ; égalités départagées en faveur des résidentes. | Contre-compteur indépendant : énumération des mots non décorés, combinaisons de sous-ensembles retenus, essais directs des forces compatibles et de l'ordre total ; 231 136 fibres. |
| Facteurs de forces et inverse de résilience P(r,g) ; somme pondérée | Propre à FEP, D + V ; clamp et comptage produit hérités | H ; forces retenues imposées, gain de confirmation fixé par rang ; forces non retenues indépendamment contraintes par la dernière occurrence sélectionnée. V contient aussi les confirmations de résidentes évincées ; n=0 entraîne identité. | Même comparaison exhaustive avec les histogrammes directs. Trois grandes fibres non vides du profil officiel recoupées à l'aide d'un compteur ciblé ; cas vide inaccessible pour b plein à évidence S par la preuve. |

Positionnement : le classement à capacité bornée et la priorité de rétention sont classiques (comparaison avec [R6–R7]). L'exacte inversion de l'assemblage FEP, incluant les confirmations évincées, le déplacement de phase et la friction, concerne la loi particulière de ce référentiel. Aucun gain de complexité ni originalité bibliographique générale n'est démontré.

## Points de vigilance et anomalies à conserver

1. **Manuel historique §4.2 :** la phrase « sans renforcement tout motif est vide après ceil(S/d) pas » doit explicitement être restreinte à d>0 ; F_0 est l'identité. Le noyau 1–16 demeure inchangé sur décision de l'auteur : signaler cette précision dans le chapitre de consolidation, ne pas éditer silencieusement le texte historique.
2. **PR53 :** le résumé de PR est plus large que le théorème détaillé. L'exception q=1 à l'antipode avec polarité entrante négative, r_b=S et Q=1 doit figurer dans le nouveau chapitre.
3. **PR52 :** deux erreurs de vérificateur d'origine déjà déclarées corrigées dans sa note ; rappeler leur nature et conserver la LCS réelle. Ne pas attribuer une validation tierce aux anciens certificats.
4. **PR51–59 :** aucune contradiction mathématique détectée sur les domaines testés ni dans cette première lecture des arguments. Ce constat est borné. Les détails d'implémentation optimisée, la qualification sur un runner distant, l'examen d'antériorité complet et les cas périphériques mentionnés dans le registre restent à traiter. Les sources conservent leurs statuts scientifiques d'origine ; aucune promotion DA et aucune priorité bibliographique nouvelle.
5. **Architecture éditoriale :** les précédents générateurs documentaires ajoutaient les textes intégraux des notes et les synthèses A/B. Ce n'est pas encore le manuel harmonisé demandé. Il faut remplacer la duplication par des chapitres rédigés, avec traçabilité source→énoncé, contrôler les PR22–50 et chapitres 17–18, puis qualifier un seul PDF et mettre le manifeste au statut relu. Aucun PDF prétendument définitif n'est produit dans ce lot.

## Références classiques repérées et vérifiées

[R1] A. Tarski, « A lattice-theoretical fixpoint theorem and its applications », *Pacific Journal of Mathematics* 5 (1955), 285–309. [Archive de la revue](https://msp.org/pjm/1955/5-2/pjm-v5-n2-p.pdf). Le principe d'itération monotone sur une chaîne finie utilisé ici est élémentaire ; cet ouvrage situe le cadre général, non la formule FEP.

[R2] J. M. Howie, *Fundamentals of Semigroup Theory*, Oxford University Press (1995). [Notice éditeur](https://academic.oup.com/book/53985). Cadre des semigroupes, bandes et morphismes.

[R3] K. S. Brown, « Semigroups, Rings, and Markov Chains », *Journal of Theoretical Probability* 13 (2000), 871–938. [Prépublication originale](https://arxiv.org/abs/math/0006145). Bandes régulières à gauche ; cette référence ne prouve pas une propriété de FEP.

[R4] C. E. Shannon, « A Mathematical Theory of Communication », *Bell System Technical Journal* 27 (1948), 379–423, 623–656. [DOI première partie](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x). Logarithme du cardinal, entropie et distributions, distinction de l'information moyenne et de la capacité.

[R5] F. Baccelli, G. Cohen, G. J. Olsder, J.-P. Quadrat, *Synchronization and Linearity: An Algebra for Discrete Event Systems*, Wiley (1992). [Notice institutionnelle TU Delft](https://repository.tudelft.nl/record/uuid%3A1add64d4-0dfc-4b5d-9db0-2d4be33dfeb3). Cadre des systèmes d'événements discrets et algèbres min/max-plus ; le secteur aligné de FEP est une application, pas une nouvelle théorie min-plus.

[R6] E. O'Neil, P. O'Neil, G. Weikum, « The LRU-K page replacement algorithm for database disk buffering », SIGMOD (1993). [DOI](https://doi.org/10.1145/170035.170081). Antécédent de politiques de remplacement de cache, pas une équivalence avec l'assemblage FEP.

[R7] G. Einziger, R. Friedman, B. Manes, « TinyLFU: A Highly Efficient Cache Admission Policy », *ACM Transactions on Storage* (2017). [Copie du texte de publication](https://dgraph.io/blog/refs/TinyLFU%20-%20A%20Highly%20Efficient%20Cache%20Admission%20Policy.pdf). Admission par fréquence estimée et comparaison à un candidat à évincer. Comparaison conceptuelle seulement.

[R8] D. S. Hirschberg, « A linear space algorithm for computing maximal common subsequences », *Communications of the ACM* 18(6) (1975), 341–343. [Notice DBLP](https://dblp.org/rec/journals/cacm/Hirschberg75.html).

[R9] L. Allison, T. I. Dix, « A bit-string longest-common-subsequence algorithm », *Information Processing Letters* 23 (1986), 305–310. [DOI](https://doi.org/10.1016/0020-0190(86)90091-8), [page des auteurs](https://www.cantab.net/users/mmlist/ll/Publications/1986IPL/).

Ces références constituent un premier positionnement, pas une recherche d'antériorité exhaustive. Les travaux anciens sont cités pour leur antériorité et leur caractère fondateur. La bibliographie définitive devra également comparer les mémoires associatives et les structures de monoïdes pertinentes à chaque résultat effectivement retenu.

## Exécution et intégration

Exécuter `python3 contre_test_independant.py` (bibliothèque standard, sans dépendance au dépôt). Le résultat JSON et le journal inclus sont ceux de l'exécution locale réellement effectuée. Le code n'a pas été rejoué sur le runner RemoteOps. Aucune PR ouverte par ce lot. La qualification de la branche de consolidation et le passage au statut relu restent des étapes à accomplir.

## Complément du 2 décembre 2026 — transfert et clôture des deux lacunes de banc

Les contrôles supplémentaires ont été exécutés localement avec un graphe scalaire direct, sans la récurrence inverse d'origine : 24 372 compositions F_d F_e, 201 440 départs de survie, 22 736 contrôles de monotonie en r_b, 3 248 comparaisons de dichotomie et balayage. Total : 251 796 contrôles complémentaires, tous réussis. Les deux lacunes de banc identifiées pour PR51 et PR53 sont ainsi couvertes sur ces domaines finis ; aucune extension de preuve n'est revendiquée.

Reproductibilité depuis la racine du dépôt :

    python3 verification/consolidation/contre_test_independant.py
    python3 verification/consolidation/contre_test_complement.py

Comparer les JSON produits aux résultats archivés dans results/consolidation/resultats_contre_tests_PR51_59.json et results/consolidation/resultats_complement_PR51_53.json. Les empreintes Git des deux scripts et des résultats sont identiques aux fichiers locaux exécutés. Le nombre de contrôles historiques du premier banc reste 4 699 041 ; les contrôles complémentaires sont comptés séparément. La qualification RemoteOps et la relecture externe restent à réaliser.

La rédaction intégrée provisoire est dans docs/source/FEP_manuel_chapitres_19_et_suivants.md ; elle ne remplace pas encore le PDF normatif.
