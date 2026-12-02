# Suite du manuel FEP 6.0 — Release 1.0, niveau 1

Document de composition en cours, 2 décembre 2026. Destiné au manuel unique, non à une publication scientifique autonome. Les chapitres 1–16 restent inchangés. Les chapitres 17–18 précèdent ce texte. Les numéros 19–21 ci-dessous sont provisoires jusqu'à harmonisation finale.

## Chapitre 19 — Dynamique des états complets

### 19.1. Cadre et conventions

Toutes les lois sont celles des §§1–4 du noyau historique. Alphabet ordonné fini de cardinal B≥2, capacité L≥1, module K≥2, échelle S≥1, paramètres entiers. Un état valide x=(m,r,θ,σ,h) possède un mot m de longueur au plus L, des forces h_i∈{1,…,S}, une résilience r∈{0,…,S}, une phase θ∈Z/KZ et une polarité σ∈{−1,+1}. Le profil de référence fixe B=36, L=6, K=8, S=1000. Les théorèmes suivants utilisent τ=⌈S/4⌉, renforcement ⌈e/4⌉, friction ⌊Sn/(2L)⌋ et coefficients de l'écho 1/5, 4/5, 1/10. Ils ne supposent pas un état saturé.

L'interférence est z=σ_aσ_b(K−2ρ), où ρ est la distance cyclique des phases. Les évidences brutes de b valent min(r_b,h_bj). Les évidences effectives sont les brutes si a est vide, sinon leur produit par (K+z)/(2K), arrondi par défaut. Les occurrences sous τ sont rejetées. Les confirmations exigent z>0 et respectent l'appariement ordinal ; le tri conserve les L plus fortes, résidentes prioritaires à égalité, puis indices d'origine. Le mot sortant conserve l'ordre résident suivi de l'ordre candidat. Le multiensemble V contient toutes les évidences confirmées, même si la résidente renforcée est ensuite évincée, et les candidates retenues. Pour n=|V|>0, la variation de résilience avant écrêtage est ⌊ΣV/n⌋−⌊Sn/(2L)⌋. Si V est vide, l'assemblage est l'identité. Le déplacement de phase et l'initialisation sont exactement ceux du §2 du noyau.

Pour l'écho, c désigne le nombre de paires ordinales et ℓ la longueur de la plus longue sous-suite commune (LCS). Le mot commun suit l'ordre résident. Q=(c+ℓ)/(|m_a|+|m_b|), avec Q=0 lorsque les deux mots sont vides ; A=1/5+(4/5+z/(10K))Q. La résilience est min(S,⌊r_a r_b A/S⌋), la phase s'additionne modulo K, la polarité se multiplie, les forces appariées prennent leur minimum.

Pour l'effacement, le préfixe entrant doit être non vide et présent comme préfixe résident, avec z<0. La perte de chaque occurrence appariée vaut min(h_ai,⌊min(r_b,h_bi)(−z)/K⌋), et la perte de résilience est la moyenne des pertes arrondie par défaut puis écrêtée. L'oubli F_d soustrait d entier ≥0 aux forces et à la résilience, supprime les occurrences nulles, conserve phase et polarité.

Convention éditoriale : D désigne une démonstration ; V un contrôle fini, qui ne constitue pas une preuve générale. Les résultats spécifiques aux lois FEP n'impliquent aucune revendication d'antériorité exclusive. Les bornes établies sont relatives aux hypothèses ci-dessus.

### 19.2. Convergence à entrée fixe (PR51, D)

Fixons b. Toute trajectoire de x↦x⊕b atteint un point fixe en au plus LS+⌊K/2⌋+S pas. La somme H des forces ne décroît pas : une candidate qui évince une résidente doit avoir une force strictement supérieure, à cause du départage. Une confirmation qui modifie une force l'augmente. La distance ρ à la phase de b ne croît pas. Le potentiel entier H+⌊K/2⌋−ρ croît strictement lors de chaque changement structurel ; il est borné par LS+⌊K/2⌋. L'initialisation d'un mot vide non trivial augmente H. Dès que la structure est stationnaire, elle le reste : le calcul des évidences et des sélections ne dépend pas de la résilience résidente. La variation de résilience est alors un entier constant, écrêté à [0,S], et converge en au plus S pas.

Pour x↦x⊖b, tout changement non trivial diminue H d'au moins une unité ; le point fixe est atteint en au plus LS pas. Ces deux résultats n'impliquent pas l'apériodicité du monoïde engendré par des entrées variables.

L'action F_d F_e=F_(d+e) est héritée du §4.2 (D), par composition des soustractions écrêtées. Précision de lecture du texte historique : une borne écrite ⌈S/d⌉ exige d>0 ; F_0 est l'identité. Il ne s'agit pas d'une modification du noyau.

### 19.3. Écho périodique à entrée fixe (PR52, D)

Soit d_b=ppcm(K/pgcd(K,θ_b), ord(σ_b)), avec pgcd(K,0)=K et ord(+1)=1, ord(−1)=2. Le décor devient stationnaire après un écho par idempotence de la troncature ordinale et du minimum. Au plateau, les facteurs λ_j=(r_b/S)A_j sont périodiques de période divisant d_b. Posons f_j(r)=min(S,⌊λ_j r⌋) et G=f_(d_b−1)∘…∘f_0.

G est croissante au sens large sur la chaîne finie 0,…,S. À partir de tout r, ses itérés sont monotones après comparaison de r et G(r), puis stationnaires en au plus S tours. La projection phase/polarité impose la période minimale d_b. Ainsi chaque trajectoire rejoint un cycle de période exactement d_b en au plus 1+Sd_b pas, ou Sd_b si le décor est déjà stationnaire. Un état est périodique si et seulement si son décor est stationnaire et G(r)=r. Le nombre de cycles est le nombre de ces états divisé par d_b. Les périodes réalisées lorsque b varie sont les diviseurs de ppcm(K,2), déjà obtenus sur les états vides de résilience nulle.

Si Λ=∏λ_j<1, tout retour positif décroît strictement, jusqu'à zéro. En particulier, r_b<10S/11 entraîne extinction en au plus S pas individuels puisque A≤11/10. Λ≥1 ne suffit pas à garantir une survie positive : les planchers et les saturations interviennent.

### 19.4. Survie sous polarité entrante négative (PR53, D)

Fixons σ_b=−1 et le décor stationnaire. Écrivons t=θ_b, g=pgcd(K,t), q=K/g, d=ppcm(q,2), x=(θ_a−t) mod K=a+lg, 0≤a<g, s=σ_a. Avec P(y)=K−2ρ(y,0), l'interférence au pas j est z_j=−s(−1)^j P(x+jt).

Sur un tour de d pas, la somme des z_j est nulle si q est impair ou divisible par 4 ; si q≡2 mod 4, elle vaut −s(−1)^l(2g−4a). Pour q impair, deux demi-tours de même phase ont des polarités opposées. Pour q divisible par 4, P(y+K/2)=K−P(y) et les signes se compensent. Pour q≡2 mod 4, la permutation des résidus par t/g préserve leur parité ; les deux segments affines de P donnent, par sommes alternées, le terme annoncé.

Pour q>1, une orbite de résilience positive exige q≡2 mod 4, une moyenne d'interférence strictement positive, r_b/S≥5q²/(5q²+1) et Q≥4q²/(4q²+1). En effet, Λ≥1 est nécessaire ; la moyenne arithmétique majore la moyenne géométrique des λ_j, et la moyenne de z/K est au plus 2/q². Lorsque la moyenne est nulle, Λ≥1 impose Q=1, r_b=S et des gains tous égaux à 1 ; une orbite de q>1 phases ne peut avoir toutes ses interférences nulles. Pour L≤6, deux mots différents donnent Q≤1−1/(2L)≤11/12<16/17, ce qui exclut leur survie. Il s'agit d'identité des mots non vides, pas nécessairement des forces.

Exception indispensable : si q=1, une survie positive existe exactement pour K pair, x=K/2, Q=1 et r_b=S. Les gains sont alors tous égaux à 1. Cette exception, présente dans la preuve de PR53, doit être conservée malgré le résumé abrégé de cette PR.

Pour f_j(r)=min(S,⌊n_j r/D_j⌋), l'inverse de seuil y≥1 est ⌈yD_j/n_j⌉, ou S+1 si n_j=0 ou le seuil dépasse S. Le composé inverse J s'obtient en ordre inverse des pas du tour, en conservant la sentinelle S+1. La suite t_0=1, t_(i+1)=J(t_i) est croissante, bornée par S+1, et se stabilise. Par induction t_i est le plus petit départ dont le i-ième retour demeure positif. Le bassin positif est donc [t_∞,S], vide lorsque t_∞=S+1. Le seuil t_∞ n'est pas nécessairement un point fixe de G. Chaque multiplicateur est croissant en r_b à décor fixé ; le bassin s'élargit avec r_b et le seuil critique peut être recherché par dichotomie.

Au profil officiel, Q=1 et σ_b=−1, les configurations non vides sont les suivantes (x est la phase relative ; les deux nombres sont r_b critique et seuil résident à cette valeur).

| t | x | s | r_b critique | seuil résident |
|---|---|---|---:|---:|
| 0 | 4 | ±1 | 1000 | 1 |
| 4 | 0 | −1 | 954 | 41 |
| 4 | 1 ou 7 | −1 | 977 | 20 |
| 4 | 3 ou 5 | +1 | 977 | 21 |
| 4 | 4 | +1 | 954 | 43 |

### 19.5. Qualification et portée

Contre-tests indépendants : 231 136 couples par opération binaire sur les profils (2,1,3,5), (2,2,2,2), (3,2,2,1) ; 22 878 sommes alternées ; 18 270 comparaisons de bassins ; 24 372 compositions d'oubli ; 201 440 départs scalaires supplémentaires, 22 736 contrôles de monotonie et 3 248 seuils par dichotomie. Les huit configurations officielles ont été retrouvées. Les grilles scalaires utilisent des fractions Q prescrites et ne prétendent pas que tous leurs gains sont réalisables sur des mots FEP.

Les méthodes de potentiel, chaîne finie, groupe cyclique et moyenne arithmétique-géométrique sont héritées. Les applications et bornes ci-dessus sont spécifiques aux lois FEP. Références classiques : Tarski (1955), Howie (1995), Brown (2000). Voir registre de relecture PR51–59 pour les références exactes et les hypothèses détaillées.

## Chapitre 20 — Fibres des opérations et perte d'information

### 20.1. Définition

Pour une application déterministe T:E→E, la fibre d'une sortie y est T^(-1)({y}). Le cardinal de E est N=2K(S+1)Σ_{j=0}^L(BS)^j. Le calcul d'une fibre d'une opération binaire suppose l'entrée droite connue. Il ne reconstitue pas l'histoire entière du système.

### 20.2. Oubli (PR54, D)

Soit D=min(d,S). L'image de F_d comprend exactement les états valides dont toutes les forces et la résilience sont au plus S−D. Pour y dans l'image, de longueur l et de résilience r, sa fibre a pour cardinal

c_r Σ_{j=0}^{L−l} binom(l+j,j)(BD)^j,

où c_r=D+1 si r=0, sinon 1. Hors de l'image la fibre est vide. En effet, chaque force survivante est relevée de D ; on insère j occurrences disparues dans l+j positions, chacune avec B symboles et D forces possibles. La résilience antérieure est unique si r>0, sinon comprise entre 0 et D.

Le cardinal de l'image vaut I_d=2K(S−D+1)Σ_{j=0}^L[B(S−D)]^j. Il décroît strictement jusqu'à S, puis reste 2K. La composition des oublis donne un emboîtement des noyaux d'équivalence ; la stricte agrégation avant S se voit sur des mots vides de résiliences d et d+1, mêmes phase et polarité. La capacité du canal déterministe est log₂ I_d ; on atteint cette valeur avec une loi uniforme sur un représentant de chaque fibre. Ce n'est pas une perte moyenne d'information.

Au profil officiel d=10, la fibre d'un état vide de résilience nulle et de phase/polarité fixées vaut exactement 24 011 303 762 005 571.

### 20.3. Effacement (PR54, D)

Fixons b=(v,r_b,θ_b,σ_b,h_b) et une sortie y de longueur l. La phase et la polarité du résident sont imposées. Posons q=|v| et calculons z avec ces coordonnées. Si q=0, z≥0, ou toutes les pertes potentielles c_j=⌊min(r_b,h_bj)(−z)/K⌋ sont nulles (dans le secteur z<0), l'application est l'identité.

Sinon, les résidents actifs commencent par v ; les résidents inactifs donnent exactement un antécédent si y ne commence pas par v. Pour les actifs, une DP C_j(k,s) compte, parmi les j premières occurrences du préfixe, k survivantes identiques aux k premières occurrences de y et une perte totale s. Initialiser C_0(0,0)=1. Pour la j-ième occurrence, soit sa force h∈[1,c_j], elle disparaît et ajoute h à s ; soit elle survit avec force de sortie h'_k et force initiale h'_k+c_j≤S, à condition que son symbole corresponde. Elle ajoute c_j à s. Le suffixe du résident est intact ; la longueur initiale q+l−k doit être ≤L.

Pour e entier ≥0, notons R(r,e)=min(e,S)+1 si r=0, 1 si r>0 et r+e≤S, sinon 0. Alors la fibre vaut

1_{y ne commence pas par v} + Σ_{k,s : q+l−k≤L} C_q(k,s) R(r_y,⌊s/q⌋).

Les deux secteurs sont disjoints ; la DP énumère sans double compte les préfixes et l'inverse scalaire compte les résiliences. Le compteur optimisé par sommes glissantes est une méthode de calcul, sans revendication de vitesse mesurée.

### 20.4. Écho (PR58, D)

Fixons b et y=(m,r,θ,σ,h). Le résident a phase θ−θ_b modulo K et polarité σσ_b. Pour chacune des c=|m| occurrences de sortie, l'appariement ordinal détermine une occurrence de b ; si elle manque ou si h_i>h_bj, la fibre est vide. Le facteur W des choix de forces appariées est le produit de 1 si h_i<h_bj, et S−h_bj+1 si égalité.

Soit H(l,ℓ) le nombre pondéré de mots résidents de longueur l dont le mot commun avec v est m et dont la LCS avec v a longueur ℓ, chaque mot ayant poids S^(l−c). Ce tableau se calcule par DP sur la longueur, le préfixe de m déjà produit et la ligne de LCS ; les comptes ordinaux déterminent si un symbole doit produire la prochaine occurrence de m. Chaque occurrence non appariée multiplie le poids par S. Les symboles absents de v peuvent être agrégés avec multiplicité B−|supp(v)|.

Pour chaque (l,ℓ), poser N'=r_b[2K(l+|v|)+(8K+z)(c+ℓ)] et D'=10KS(l+|v|), ou N'=r_b, D'=5S si les deux mots sont vides. P(r;N',D') compte les a∈[0,S] tels que min(S,⌊N'a/D'⌋)=r. Si N'=0, P=S+1 pour r=0, zéro sinon. Sinon P est le cardinal de l'intervalle entier de borne inférieure ⌈rD'/N'⌉ et de borne supérieure min(S,⌈(r+1)D'/N'⌉−1) pour r<S, S pour r=S.

La fibre exacte est WΣ_{l,ℓ} H(l,ℓ)P(r;N',D'). Les facteurs correspondent aux choix disjoints de mots, de forces et de résiliences, donc ne se recouvrent pas.

Pour m vide, la fibre devient P(r;r_b,5S)Σ_{l=0}^L[(B−|supp(v)|)S]^l. Si |m|=L, seul le mot résident m est possible et la fibre est W P. Le maximum global vaut N/(2K), atteint avec b vide de résilience nulle et sortie vide de résilience nulle : seules phase et polarité initiales sont alors fixées.

### 20.5. Assemblage (PR59, D)

Fixons b et y. Traiter séparément le résident vide : si aucune évidence n'est admise, l'état reste identique ; sinon le décor est exactement constitué des candidates admises et la phase/polarité devient celle de b. Dans ce dernier cas les 2K couples de phase/polarité initiaux sont possibles ; les résiliences se comptent par l'inverse du gain écrêté.

Pour un résident non vide, énumérer les phases initiales θ_y, θ_y±1, dédupliquées modulo K, avec polarité σ_y. Énumérer la longueur l≤L, le masque des k résidentes retenues et les symboles cachés. Les résidentes retenues portent les k premières occurrences de y ; un symbole caché absent de v se compte avec multiplicité B−|supp(v)|. Pour chaque squelette, les évidences, admissions, appariements, renforts c_i et forces des candidates sont calculables sans connaître les forces résidentes.

La condition |m_y|=min(L,l+nombre de candidates) est nécessaire. Les |m_y|−k candidates retenues sont les premières dans leur ordre de priorité ; remises dans l'ordre d'origine, elles doivent coïncider exactement avec le suffixe décoré de y. Pour une résidente retenue de force sortante H_i, les choix de force initiale sont : 1 si c_i<H_i<S, 0 si H_i<S et H_i≤c_i, min(S,c_i+1) si H_i=S.

Soit w la moins prioritaire des occurrences retenues. Chaque candidate rejetée doit être strictement après w. Pour chaque résidente rejetée i, sa force après renforcement doit être ≤M_i, où M_i=H_w−1 si w est une candidate ou une résidente d'indice supérieur à i, sinon M_i=H_w. Le nombre de choix initiaux vaut S si M_i≥S, sinon max(0,M_i−c_i).

Le multiensemble V contient toutes les confirmations, y compris les évincées, et les candidates retenues. Vérifier la phase sortante selon le noyau. Pour le gain entier g, défini en 19.1 et nul si V vide, l'inverse de r=min(S,max(0,a+g)) compte max(0,min(S,−g)+1) choix si r=0, max(0,S−max(0,S−g)+1) si r=S, et 1_{0≤r−g≤S} sinon.

La somme des produits des facteurs de choix sur les squelettes valides, augmentée du secteur vide, donne la fibre. Le masque et les départages sont déterminés par le résident initial ; aucun antécédent n'est compté deux fois. Une sortie vide ne peut provenir d'un résident non vide.

### 20.6. Contrôles et références

Les histogrammes complets de l'oracle indépendant ont été comparés à 4 092 fibres d'oubli et à 231 136 fibres pour chacune des opérations ⊖, ⊗, ⊕, y compris les fibres vides. Le calcul de référence de l'effacement donne 36 604 166 668 antécédents ; l'écho sur motif plein identique, forces saturées et interférence maximale, donne 91 antécédents pour r=1000 et un seul pour r=999 au profil officiel avec b saturé. Les exemples de PR58–59 sont conservés dans le registre d'audit et le JSON de résultats.

La notion de fibre, les dénombrements combinatoires, les préimages scalaires et l'information au sens de Shannon sont hérités ; les conditions d'appariement, les produits de choix et les frontières de sélection sont propres aux opérations FEP. La LCS est classique (Hirschberg, 1975 ; Allison et Dix, 1986). Aucun gain de complexité empirique n'est affirmé.

## Chapitre 21 — Quotient observationnel, consolidation et robustesse

### 21.1. Signature de l'entrée et horizon d'oubli (PR55, D)

U(b) est la suite ordonnée des paires (symbole,min(r_b,h_bi)) de valeur ≥τ, accompagnée de phase et polarité si elle n'est pas vide. Toutes les signatures vides forment une seule classe inactive. Deux entrées b,b' induisent la même translation droite x↦x⊕b si et seulement si U(b)=U(b').

Suffisance : la modulation est au plus 1, donc les évidences sous τ sont toujours rejetées. Toutes les étapes de l'assemblage dépendent seulement des évidences brutes restantes, de leur ordre et des coordonnées de phase/polarité. Nécessité : un résident vide restitue exactement ces évidences et, si actives, phase/polarité entrantes. Les signatures distinctes sont ainsi séparées.

Le nombre de signatures réalisables après oubli d est C_d=1+2KΣ_{l=1}^L[B max(0,S−τ+1−d)]^l. Toutes les combinaisons admises sont réalisables en choisissant la résilience maximale de l'image de F_d et les forces correspondantes.

Connaissant d, U(b) est récupérable à partir de F_d(b) pour tous b si et seulement si d<τ. En effet, pour d<τ les occurrences disparues étaient inactives ; si la résilience sortante est positive, relever de d la résilience et chaque force survivante restitue les évidences actives. Si elle est nulle, la signature initiale était inactive. Dès d≥τ, un mot vide et un mot d'une occurrence de force/résilience τ peuvent avoir la même image et des signatures différentes.

Localement, pour d≥τ et y dans l'image, la signature initiale est constante sur la fibre exactement si le mot est plein et la résilience positive. Dans ce cas tous les antécédents sont imposés. Sinon on peut, selon le cas, ajouter une occurrence disparue d'évidence τ ou varier la résilience initiale pour modifier l'activité de la signature.

Récupérabilité de la signature ne signifie pas égalité de comportement après oubli. Une évidence τ devenue τ−1 suffit à le constater. De plus, dès d=1, l'écho et l'effacement peuvent distinguer deux entrées que l'oubli identifie, avec des forces unitaires. Les témoins exacts figurent au registre d'audit. Aucun théorème de commutation générale n'est avancé.

Sous loi uniforme des états initiaux, l'entropie conditionnelle vaut Σ_y |F_d^(-1)(y)| log₂|F_d^(-1)(y)| / N, les fibres vides étant omises. Le taux de récupération unique est le nombre d'états à fibre singleton divisé par N. Au profil officiel :

| d | Entropie conditionnelle (bits) | Récupération unique (%) |
|---:|---:|---:|
| 10 | 0,701080 | 93,110835 |
| 100 | 9,128695 | 47,780581 |
| 500 | 50,562815 | 0,780448 |
| 1000 | 100,781522 | 0 |

### 21.2. Consolidation et oubli dans un secteur aligné (PR56, D)

Le mot non vide w est identique chez le résident et l'entrant, avec mêmes phase et polarité, et toutes les évidences e_j≥τ. Il n'y a pas de candidate ni d'éviction. Pour une force, le gain a_j=⌈e_j/4⌉ ; pour la résilience, a_r=⌊Σe_j/n⌋−⌊Sn/(2L)⌋. Après confirmation puis F_d, avec 0≤d≤S, chaque coordonnée obéit à x'=max(0,min(S−d,x+a−d)). Ce secteur à mot fixe ne doit pas être prolongé après disparition d'une occurrence.

Si toutes les coordonnées commencent à ≥τ, la protection indéfinie sous événement constant équivaut à S−d≥τ et à tous les gains ≥d. Un équilibre protégé strictement sans saturation existe exactement lorsque tous les gains valent d et S−d>τ. Les évidences doivent appartenir à [max(τ,4d−3),min(S,4d)] et leur moyenne entière valoir ⌊Sn/(2L)⌋+d ; une évidence uniforme suffit à réaliser tout cas admissible.

Au profil officiel, les seules durées d admissibles pour un équilibre strictement non saturé sont : n=3, d=84, e=334 ; n=4, d=111 ou 112, e=444 ou 445 ; n=5, d=139, e=555 ; n=6, d=167, e=667. Aucun cas pour n=1,2. Aucune durée n'est un multiple du pas usuel 10.

Pour un calendrier périodique de m événements, posons δ_i=a_i−d_i, P_i=Σ_{j≤i}δ_j, C_0=+∞, C_i=min(S−d_i,C_(i−1)+δ_i), R=max(τ,max_i(τ−P_i)). Tant que la protection est respectée, l'écrêtage inférieur n'intervient pas et x_i=min(C_i,x_0+P_i), par induction. La protection perpétuelle équivaut à tous les C_i≥τ, P_m≥0, R≤S, C_m≥R et x_0≥R. Le bilan négatif fait nécessairement décroître le départ par tours ; le bilan non négatif et C_m≥R maintiennent l'intervalle viable. Les points fixes du retour protégés sont [R,C_m] si P_m=0, le singleton C_m si P_m>0. Chaque coordonnée doit satisfaire ces conditions.

Un cycle protégé sans saturation supérieure, même pendant la confirmation, existe exactement lorsque P_m=0 et [R,U] non vide pour chaque coordonnée, où U=min(S−1,min_i(S−1−d_i−P_i)). Dans ce cas x_i=x_0+P_i.

Exemple officiel : mot 012, évidences 334, gains 84 sur les trois forces et la résilience, durées (80,80,80,90,90). En partant de 500 pour chaque coordonnée, les valeurs après oubli sont 504,508,512,506,500, et le maximum pendant confirmation vaut 596. Le domaine de départ protégé sans saturation est [250,903].

### 21.3. Rétention et admissibilité (PR57, D)

Pour une résidente i de force renforcée H_i, A_i compte les résidentes prioritaires devant elle (force supérieure ou égale avec indice inférieur), C_i les candidates strictement plus fortes. Elle est retenue si et seulement si A_i+C_i<L. Après F_d, elle est présente si H_i>d et admissible comme entrée face à un résident vide ou aligné si H_i≥τ+d et r_1≥τ+d, r_1 étant la résilience après assemblage.

Supposons un plafond E sur toutes les évidences brutes entrantes. Le minimum de résilience après assemblage est r si E<τ, sinon R_min=max(0,r+min(0,τ−⌊S/2⌋)). En effet, si une activité existe, sa moyenne est ≥τ et le nombre d'évidences comptées ≤L ; le minimum s'atteint par une entrée alignée pleine d'évidences τ, comprenant toutes les confirmations résidentes, ou par une entrée inactive lorsque le bilan minimal n'est pas négatif.

Sous l'hypothèse supplémentaire qu'un symbole de l'alphabet est absent du motif résident non vide, la rétention universelle sur ces entrées équivaut à E<τ ou h_i≥E. La suffisance vient de la priorité résidente ; la nécessité, lorsque E≥τ et h_i<E, vient de L copies du symbole absent, alignées et d'évidence E. La présence universelle après oubli exige en plus h_i>d. L'admissibilité universelle exige h_i≥τ+d et R_min≥τ+d. Sans symbole absent, la réciproque ne doit pas être affirmée. Ces résultats n'optimisent aucune politique d'oubli.

### 21.4. Qualification

Le contre-test de PR55 utilise les vecteurs exhaustifs de sorties de toutes les translations, les fibres de F_d et les exemples de référence. Les 437 322 calendriers/départs de PR56 sont testés pour chacun des critères de viabilité, de point fixe et de non-saturation, avec des gains scalaires abstraits ; le témoin officiel est simulé dans le noyau. Les tests de PR57 comparent 268 896 rangs d'occurrences et des minima calculés sur toutes les entrées admissibles des petits profils.

Les quotients d'applications, l'entropie conditionnelle, les récurrences min-plus et le classement par priorité sont classiques (Shannon, Baccelli et al., O'Neil et al., Einziger et al.). L'horizon τ−1, les conditions de protection et les bornes de rétention sont des résultats propres à FEP sous les hypothèses énoncées. Les références et les limites sont détaillées dans le registre PR51–59. La priorité bibliographique et la relecture externe ne sont pas établies.

## Traçabilité de composition

Sources PR51–59 : voir docs/consolidation/registre_relecture_PR51_59.md, les deux oracles Python de verification/consolidation et leurs résultats dans results/consolidation. Les chapitres 19–21 sont une première rédaction intégrée, à harmoniser avec les chapitres suivants. Le manuscrit final doit aussi intégrer les résultats retenus des PR22–50, sans les confondre avec les états complets. La PR29 reste expérimentale et hors noyau ; les PR62–80 sont archivées hors manuel. Aucune nouvelle piste de recherche n'est engagée.
