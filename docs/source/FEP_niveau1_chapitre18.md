# Chapitre 18 — Classification des monoïdes impairs par rang

Référentiel : ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1. Prolonge le chapitre 17 (PR #8). Aucune loi modifiée. Les résultats D ci-dessous sont analytiques ; les contrôles V sont finis. La nouveauté bibliographique absolue reste à établir.

## 18.1. Notations et conditions nécessaires (D)

Soit K=2μ+1≥5, C=Z/KZ et r le rang d'une transformation. Une transformation préservant l'ordre circulaire, de rang r≥2, possède r fibres non vides qui sont des intervalles circulaires. Son noyau est déterminé par l'ensemble D des coupures : i∈D si f(i)≠f(i+1). Son image est un ensemble I de r points. Fixés D et I, il y a exactement r bijections circulaires des blocs du noyau vers I. On appelle admissible tout sous-ensemble dont le complément contient deux points consécutifs (modulo K).

Pour tout mot non vide, le premier générateur fusionne {b−1,b,b+1}. Les coupures entre ces trois points demeurent absentes après composition ; D est donc admissible si r≥2. Le dernier générateur a pour image C privée des deux points consécutifs b+μ, b+μ+1 ; I est donc admissible. Ces deux conditions sont nécessaires.

## 18.2. Rang K−2 : toutes les configurations admissibles (D)

Notons J_b=Im T_b=C\{b+μ,b+μ+1}. Le générateur T_c préserve le rang de J_b si et seulement si ses deux points absents appartiennent à sa fibre triple {c−1,c,c+1}. Ceci équivaut à c=b+μ ou c=b+μ+1=b−μ (mod K). Dans ce cas T_c|J_b est une bijection vers J_c.

Comme gcd(μ,K)=1, les déplacements ±μ permettent de relier toutes les K images J_b, sans perte de rang. Fixons un premier générateur T_b. Pour chaque J_c, un mot de rang constant mène de J_b à J_c en préservant le noyau initial. Le théorème 17.2 fournit un groupe cyclique d'ordre K−2 sur l'image {2,...,K−1}. Par covariance, il fournit un tel groupe sur chaque J_c. En postcomposant par ses éléments, on réalise toutes les K−2 bijections circulaires entre les blocs du noyau initial et J_c.

On obtient donc exactement K²(K−2) transformations de rang K−2. En particulier, **toute transformation circulaire monotone de rang K−2 ayant une fibre triple et deux trous consécutifs dans son image est dans M_K.** Ce dernier fait autorise les opérations élémentaires de la section suivante.

## 18.3. Lemme de mobilité des trous (D)

Soit 2≤r≤K−2. Marquons les r points d'un ensemble admissible par des étiquettes distinctes disposées dans l'ordre circulaire ; les autres points sont des trous. Toute configuration admissible avec le même ordre circulaire des étiquettes est accessible par postcomposition avec des transformations de rang K−2, sans fusionner les points marqués.

Preuve. Une transformation du §18.2 contracte trois positions consécutives en une seule position, puis insère deux trous consécutifs à un emplacement arbitraire du cercle comprimé (de longueur K−2). Elle peut aussi fixer arbitrairement l'origine absolue de ce nouveau cercle : l'image J_c choisit l'emplacement des trous dans C et la bijection circulaire choisit l'alignement. Si le triplet contient au plus un point marqué, aucun point marqué n'est perdu.

Notons g_i le nombre de trous du i-ème intervalle entre points marqués successifs. Les g_i sont non négatifs et leur somme est K−r. Choisissons une paire de trous consécutifs et considérons-la comme réserve mobile. On peut déplacer cette réserve dans n'importe quel intervalle : contracter la paire et une position voisine (au plus un point marqué), puis insérer deux trous dans l'intervalle voulu. Les nombres de trous hors réserve ne changent pas.

Pour transférer un trou hors réserve d'un intervalle i à un intervalle voisin j, placer d'abord la réserve en j. Contracter le triplet constitué du point marqué commun aux deux intervalles, d'un trou de i et d'un trou de j. Insérer ensuite deux trous dans j. Le nombre de trous de i a diminué de un, celui de j augmenté de un ; j contient toujours une paire pouvant servir de réserve (il en contenait au moins deux avant la contraction). Hors réserve, c'est donc un transfert unitaire de i à j. Il fonctionne aussi si r=2, en choisissant la frontière commune appropriée.

Les transferts unitaires entre intervalles voisins permettent de transporter les K−r−2 trous hors réserve selon n'importe quelle distribution cible : déplacer successivement chaque excès vers un déficit le long du cycle. On déplace enfin la réserve dans l'intervalle cible. Les nombres de trous entre étiquettes sont alors ceux de la cible. Une dernière contraction-insertion de la réserve au même intervalle permet de choisir l'origine absolue et l'alignement des étiquettes, comme expliqué au début. Le résultat est exactement la configuration cible. Aucun déplacement n'a fusionné deux points marqués. □

## 18.4. Théorème 18.1 — Caractérisation complète (D)

Pour K impair≥5, les éléments de M_K sont exactement :
- l'identité ;
- les K constantes ;
- les transformations préservant l'ordre circulaire, de rang 2≤r≤K−2, dont l'ensemble de coupures et l'image sont admissibles.

Preuve. La nécessité est établie au §18.1. Les constantes sont obtenues par itération de T_b (pas d'antipode fixe en module impair). Pour une transformation cible f de rang r≥2 satisfaisant les deux conditions, choisissons trois positions consécutives dans l'un de ses blocs (existence par admissibilité des coupures). Appliquons le générateur qui les fusionne. Le noyau obtenu raffine celui de f.

Si le noyau courant diffère du noyau cible, deux blocs courants voisins appartiennent à un même bloc cible. Soit s le rang courant, supérieur à r. Par le lemme 18.3, nous pouvons déplacer leurs représentants dans l'image vers deux positions consécutives, immédiatement suivies d'au moins deux trous consécutifs : les autres représentants sont disposés sur les autres positions, ce qui est possible car s≤K−2. Nous pouvons le faire sans changer l'ordre circulaire des blocs ni le noyau. Appliquons le générateur dont la fibre triple comprend ces deux représentants et le premier trou. Il fusionne exactement ces deux blocs et conserve tous les autres. Le rang diminue de un et le noyau raffine toujours le noyau cible.

Répéter jusqu'au noyau cible (au plus K−2−r fusions). Le lemme 18.3 permet alors d'aligner les représentants, étiquetés par les blocs, sur les points cibles de l'image I, dans l'ordre circulaire spécifié par f. La transformation résultante est exactement f. □

## 18.5. Théorème 18.2 — Cardinal exact par rang (D)

Pour 2≤r≤K−2, posons A(K,r)=binom(K,r)−(K/r)binom(r,K−r), avec binom(r,h)=0 pour h>r. C'est le nombre de r-parties admissibles : le complément non admissible consiste en h=K−r trous isolés. Pour les compter, marquer un des r points présents (K choix de position), puis choisir h des r intervalles après les points présents (un trou au plus par intervalle). Chaque configuration est comptée r fois. Cela donne (K/r)binom(r,h).

Les choix indépendants de D et I sont donc au nombre de A(K,r)² et il existe r alignements circulaires pour chacun. Le théorème 18.1 assure que tous sont réalisés. Ainsi :

N(K,1)=K, N(K,r)=r A(K,r)² pour 2≤r≤K−2, N(K,K−1)=0, N(K,K)=1.

|M_K|=1+K+sum_{r=2}^{K−2} r A(K,r)².

La formule du total s'applique également à K=3 (somme vide). Le calcul exige seulement O(K) termes binomiaux en arithmétique exacte, et non une énumération des transformations.

## 18.6. Corollaire — Tous les ordres de groupes impairs (D)

Pour tout rang 2≤r≤K−2, chaque image admissible I porte un groupe local cyclique complet d'ordre r. Construire une partition du cycle en blocs contenant chacun exactement un point de I : prendre chaque point de I et les trous qui le suivent jusqu'au point suivant. Au moins un bloc contient trois positions consécutives, car I est admissible. L'application e qui renvoie chaque bloc sur son point de I est idempotente et satisfait le théorème 18.1. Toutes les r rotations des images des blocs sont également présentes ; elles forment un groupe de neutre e. Avec le théorème 17.1, les ordres possibles sont exactement 1,...,K−2 (le rang K ne donne que l'identité). Ceci ne signifie pas que tous les groupes sont maximaux.

## 18.7. Croissance asymptotique (D)

Pour K impair tendant vers l'infini, |M_K| ~ (K/2) binom(2K,K) ~ 4^K sqrt(K)/(2 sqrt(pi)). En effet, par symétrie et l'identité de Vandermonde, sum_{r=0}^K r binom(K,r)^2=(K/2)binom(2K,K). Les corrections A(K,r)=binom(K,r)−I(K,r) concernent les compléments sans voisins consécutifs. Le nombre total de ces compléments est au plus le nombre de parties indépendantes d'un chemin de longueur K, qui satisfait la récurrence a_k=a_(k−1)+a_(k−2) (selon que son dernier sommet est absent ou présent). Il est O(phi^K), phi=(1+sqrt(5))/2. La correction totale est donc O(K·2^K·phi^K), négligeable devant 4^K sqrt(K), car 2phi<4. Les termes extrêmes omis sont polynomiaux en K. La dernière équivalence résulte de Stirling.

Le nombre de bits nécessaire pour numéroter les éléments distincts est donc 2K+0,5 log_2 K+O(1). Cela concerne la cardinalité et non un algorithme optimal de composition. La représentation naïve par K images coûte O(K log K) bits ; une représentation par coupures, image et décalage coûte 2K+ceil(log_2 K)+O(1) bits, en utilisant des masques binaires et un indicateur pour les constantes et l'identité. Le coût temporel de composition sous forme compacte reste à étudier.

## 18.8. Contrôles et limites

Énumération indépendante de tous les éléments de M_K pour K=3,5,7,9 (182 013 transformations), vérification de chaque paire noyau-image et de sa multiplicité, 42 contrôles de dénombrement d'ensembles admissibles sur K=5..15. Aucun échec. La formule reproduit également la valeur historique de K=11 (3 403 379) donnée dans la note de la PR #7. Les valeurs au-delà sont des évaluations de la formule, non des énumérations.

Programme : verification/FEP_6.0_monoides/verify_odd_ranks.py. Sorties : results/FEP_6.0_monoides/verify_odd_ranks.txt.

La classification paire générale reste ouverte ; la mobilité des trous repose sur les transformations de rang maximal disponibles en module impair et ne se transpose pas directement. La théorie générale des transformations préservant l'orientation est classique. La nouveauté bibliographique de cette caractérisation pour M_K doit encore être étudiée. Le PDF cumulatif n'est pas modifié dans ce commit : source destinée au manuel unique.
