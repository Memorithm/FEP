# FEP — Sélection arithmétique des cycles de résilience sous polarité négative

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0, niveau 1. Source normative : manuel 6.0, §§2.1,3.1,8.1 ; [retour scalaire](FEP_niveau1_echo_retour_scalaire.md), PR52. Coefficients du profil de référence, paramètres entiers admissibles. Étude de l'écho individuel à entrée droite fixe, sans interaction avec les autres opérations. Aucune loi modifiée.

## 1. Somme exacte de l'interférence alternée (D)

Fixer une entrée b de polarité -1, phase t=theta_b. Écrire g=gcd(K,t), q=K/g, d=lcm(q,2), et x=theta_a-t mod K (représentant dans 0..K-1). La polarité initiale est s=sigma_a. Après stabilisation du mot décoré, l'interférence au pas j est

z_j=-s (-1)^j F(x+jt), F(y)=K-2 d_K(y,0).

Les résultats valent pour tout point de départ de la dynamique stationnaire. Si q est impair, les positions j et j+q ont la même phase et des signes opposés, donc sum z_j=0. Si q est divisible par 4, la translation de q/2 pas déplace la phase de K/2 et conserve le signe alterné. Or F(y+K/2)=K-F(y). En groupant les deux demi-orbites, la somme alternée est donc K sum_{j<q/2} (-1)^j=0.

Il reste q=2h avec h impair. Écrire x=a+lg, 0<=a<g, 0<=l<q. Le pas t/g est impair et premier à q ; sa permutation des indices conserve la parité, à un décalage l près. D'où

sum_{j=0}^{q-1} z_j = -s (-1)^l sum_{i=0}^{q-1} (-1)^i F(a+ig).

Pour i<h, F(a+ig)=K-2a-2ig ; pour i>=h, F(a+ig)=2a+2ig-K. Dans la première moitié, sum(-1)^i=1 et sum i(-1)^i=(h-1)/2 ; dans la seconde moitié, les signes sont opposés à ceux de la première. La somme complète vaut 2g-4a. Ainsi

sum z_j = -s (-1)^l (2g-4a) si q=2 mod 4, et 0 sinon.

En particulier |mean(z_j)/K|<=2/q² dans le cas q=2 mod 4. La formule est exacte pour tout K entier>=2, y compris les petites tailles et t=0. Elle est une propriété de l'interférence triangulaire officielle, non une nouvelle règle de phase.

## 2. Sélection des cycles positifs (D)

Pour le motif stationnaire w et le motif entrant v, Q=(|w|+LCS(w,v))/(|w|+|v|) si le dénominateur est positif, zéro sinon. Le score de référence est A_j=1/5+(4/5+z_j/(10K))Q. Les gains sont lambda_j=(r_b/S) A_j. Une résilience positive périodique exige Lambda=prod lambda_j>=1 (PR52). L'inégalité arithmético-géométrique donne

Lambda^(1/d) <= (r_b/S) [1/5+(4/5+mean(z_j)/(10K))Q].

Si mean(z_j)=0, le membre droit est <=1. L'égalité nécessaire à un cycle positif impose r_b=S, Q=1 et tous les lambda_j=1 ; ceci impose z_j=0 pour tout j. Pour q>1, les phases distinctes de l'orbite ne peuvent toutes être l'unique antipode de la phase entrante (pour K impair cet antipode n'existe même pas). Ainsi aucun cycle positif lorsque q>1 est impair ou divisible par 4. Pour q=1, la phase est stationnaire, donc t=0, et il existe un cycle positif exactement si K est pair, x=K/2, Q=1 et r_b=S. Sous ces conditions, les deux gains valent 1, toute résilience positive est conservée et seule la polarité alterne. L'égalité Q=1 exige des motifs non vides et identiques, car c et LCS sont bornés par min des longueurs et la LCS atteint la longueur commune seulement si les mots coïncident.

Pour q=2 mod 4, une moyenne non positive exclut également toute persistance positive (q>1). Une moyenne positive est donc nécessaire. Le majorant du §1 donne de plus

r_b/S >= 5q²/(5q²+1)
et
Q >= 4q²/(4q²+1).

La première découle de Q<=1 ; la seconde de r_b<=S. Ces bornes sont nécessaires, pas suffisantes : produits réels, arrondis et saturations peuvent encore éteindre la résilience.

Pour L<=6, si les mots stationnaire et entrant sont différents, Q<=1-1/(2L)<=11/12<16/17<=4q²/(4q²+1). Donc **pour L<=6, toute persistance positive sous polarité négative exige l'identité des deux mots non vides après stabilisation**, y compris q=1 par le cas d'égalité ci-dessus. Il ne s'agit pas d'une identité des forces ni des mots avant le premier écho.

## 3. Seuil exact de survie et calcul inverse (D)

Le retour G=f_(d-1)∘...∘f_0 de la PR52 agit sur la chaîne entière 0..S, avec f_j(r)=min(S,floor(n_j r/D_j)), n_j>=0 et D_j>0. Pour un seuil y dans 1..S, f_j(r)>=y équivaut exactement à r>=ceil(y D_j/n_j) si n_j>0 ; si n_j=0 ou le seuil calculé dépasse S, aucun état admis ne satisfait l'inégalité. Utiliser alors la sentinelle S+1. En composant ces fonctions seuil en ordre inverse, on obtient J(y), tel que

G(r)>=y si et seulement si r>=J(y).

Étendre J(S+1)=S+1. J est croissante ; J(1)>=1 car G(0)=0. La suite t_0=1, t_(n+1)=J(t_n) est non décroissante et atteint un point fixe en au plus S itérations strictes. Par induction G^n(r)>=1 équivaut à r>=t_n. Si t_infty=S+1, toute résilience finit à zéro. Sinon les résiliences initiales r>=t_infty restent positives pour toujours et convergent vers un cycle positif (PR52) ; toutes les résiliences r<t_infty finissent à zéro. C'est une caractérisation exacte de tout le bassin positif, non seulement des états périodiques. Le seuil n'est pas nécessairement lui-même un point fixe de G : G(t_infty)>=t_infty suffit. Le seuil porte sur un motif déjà stationnaire et une position de l'orbite ; pour une entrée initiale quelconque, appliquer d'abord l'écho une fois, puis utiliser le seuil correspondant.

Quand r_b augmente, chaque f_j et G augmentent au sens large. Le bassin positif ne peut donc que s'agrandir. L'existence d'un cycle positif est une propriété monotone de r_b sur 0..S, ce qui autorise une recherche dichotomique du plus petit r_b admissible. Le noyau fournit les deux méthodes : seuil de survie par retour inverse et seuil critique de r_b. Complexité du seuil par inverse : au plus S itérations de d opérations entières ; la dichotomie demande O(log(S+1)) appels à ce calcul. Aucune accélération temporelle mesurée n'est revendiquée. Le gain est la description simultanée de tous les états du bassin sans suivre S trajectoires séparées. La méthode de seuil s'applique à tout retour de cette forme, quelle que soit la polarité ; le générateur de gains publié dans ce lot est spécialisé à sigma_b=-1.

## 4. Profil de référence : K=8, S=1000, L=6 (D+V)

Par le §2, seuls t=0 et t=4 peuvent permettre un cycle positif sous polarité négative. Le cas stationnaire exige x=4 et r_b=1000. Pour t=4 et mots stationnaires identiques non vides (Q=1), le calcul inverse exact fournit :

| t | x=theta_a-t mod8 | s | r_b critique | seuil résident à r_b critique |
|---:|---:|---:|---:|---:|
| 0 | 4 | ±1 | 1000 | 1 |
| 4 | 0 | -1 | 954 | 41 |
| 4 | 1,7 | -1 | 977 | 20 |
| 4 | 3,5 | +1 | 977 | 21 |
| 4 | 4 | +1 | 954 | 43 |

Toutes les autres combinaisons (t,x,s) sont exclues par le §2, ou par le seuil exact calculé. En particulier x=2,6 pour t=4 donne une moyenne nulle, et des gains distincts de 1. Les huit cas individuels admissibles ont été contrôlés par la loi complète de l'écho avec un symbole commun et forces 1000, sur le seuil et son prédécesseur. La différence entre seuils résidents à deux positions d'une orbite provient de l'ordre des planchers et saturations ; elle n'est pas une différence de seuil critique entrant.

## 5. Qualification et limites

Le noyau réutilisable research/full_state/echo_survival_core.cjs expose la formule alternée, les gains rationnels, le retour direct, son inverse de seuil, le bassin positif et la dichotomie de r_b. Les coefficients sont calculés par BigInt (les paramètres et états sont de petits entiers du laboratoire). Le vérificateur a réellement exécuté :
- 178878 orbites alternées pour K=2..64, 10374156 termes d'interférence ;
- 70092 calculs de seuil comparés à la convergence exhaustive des états scalaires, et autant de contrôles de monotonie en r_b ;
- 560736 contrôles d'inverse par recherche directe de préimage et 630828 évaluations de retour sur la grille scalaire (K=2..12, S=8, six fractions de recouvrement) ;
- vérification de la dichotomie contre balayage exhaustif de r_b ; huit exemples positifs du profil K8/S1000 et leur frontière par l'opération complète.

La grille des recouvrements comprend des fractions admissibles pour de petits mots ; elle est un contrôle des applications scalaires, pas une énumération de tous les états décorés. Toutes les assertions ont réussi. L'universalité des restrictions découle de la somme alternée, de l'AM-GM et de la preuve de seuil, non des tailles vérifiées. Les résultats restent à relire indépendamment et à situer dans la littérature. Aucun changement de noyau ni des checkpoints du laboratoire. Le calcul spécialisé n'est pas encore planifié comme tâche RemoteOps distincte ; il est utilisable par le laboratoire. PDF unique inchangé, pas d'application IA. Le choix de se concentrer sur la polarité négative est une décision de méthode : elle donne un critère structurel fort avec une preuve courte ; l'exploration exhaustive de tous les profils n'est pas poursuivie pour elle-même.

Reproduction : `node research/full_state/verify_echo_survival.cjs`. Résultats : results/full_state/echo_survival.json.
