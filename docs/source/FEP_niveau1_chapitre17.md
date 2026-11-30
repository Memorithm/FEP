# Chapitre 17 — Monoïdes de transition, groupes cycliques et complexité algébrique

Auteur du référentiel : ZEKRITI TAREK. FEP 6.0, release 1.0, niveau 1.
Le noyau est inchangé. Résultats D : preuves analytiques ; V : contrôles finis.
Source de départ : PR #7 et note docs/FEP_monoides_et_attention.md.
La nouveauté bibliographique des théorèmes appliqués à FEP reste à établir.

## 17.1. Du secteur saturé au monoïde

Sur C_K = Z/KZ, écrivons T_b(x) = x + u_K(b−x) (mod K), avec u_K défini au §1.3. Pour un mot w = b_0 … b_(N−1), T_w = T_(b_(N−1)) ∘ … ∘ T_(b_0). Le mot vide représente id. Le monoïde M_K est l'ensemble des T_w. Son opération est la composition, associative bien que f_K ne le soit généralement pas.

Le rang d'une transformation g est |Im g|. Par sous-groupe de M_K, on entend aussi les groupes locaux dont le neutre e est un idempotent, éventuellement différent du neutre du monoïde. Cette convention est indispensable pour la classification.

## 17.2. Théorème 17.1 — Tous les groupes locaux sont cycliques (D)

Pour K ≥ 3, chaque T_b admet le relèvement entier F_b(x) = x + u_K(b−x), avec F_b(x+K) = F_b(x)+K. Le pas est périodique ; ses seules diminutions lorsque x croît sont de −1 (au voisinage de b). Donc F_b(x+1)−F_b(x) ≥ 0. Pour K=2 le pas est identiquement nul. Les relèvements monotones de degré 1 sont fermés par composition. Toute transformation de M_K préserve donc faiblement l'ordre circulaire.

Soit G un groupe local de neutre e et I=Im e. Les relations g=eg=ge montrent que g envoie I dans I, que g y est inversible (son inverse local restreint à I fournit l'inverse), et que g est déterminée par cette restriction : g(x)=g(e(x)). L'action sur I est donc fidèle.

Une permutation préservant l'ordre circulaire sur r points est une rotation du cycle de ces r points : le rang de l'image du premier point détermine toutes les images. Pour r=1 ou 2 le résultat reste vrai directement. Ainsi G s'injecte dans Z/rZ ; il est cyclique et |G| divise r. C'est l'application à M_K d'un argument classique sur les transformations préservant l'orientation.

## 17.3. Rang des générateurs

Pour K≥3, T_b fusionne exactement le triplet {b−1,b,b+1} en b ; les autres fibres non vides sont des singletons. Cela se lit directement dans les deux arcs qui mènent à b, où le pas est constant. Pour K=3 le triplet est le cycle entier.

Chaque T_b a donc rang K−2, et tout mot non vide a rang ≤ K−2. Le seul élément de rang K est id. En particulier, tout groupe local non trivial a ordre ≤ K−2 (théorème 17.1).

## 17.4. Théorème 17.2 — Maximum exact pour K impair (D)

Pour K=2μ+1≥5, considérons w_K=(jμ mod K)_(j=0,…,K−1). Si x_j est l'état après j lettres, posons y_j=x_j−jμ mod K. Par covariance, y_(j+1)=Q(y_j) avec Q(x)=T_0(x)−μ mod K. Puisque Kμ=0 mod K, T_(w_K)=Q^K.

Pour les représentants 0,…,2μ, T_0(0)=0, T_0(x)=x−1 si 1≤x≤μ, et T_0(x)=x+1 mod K si μ+1≤x≤2μ.

Soit I={2,…,2μ} et r=2μ−1. La restriction Q|I s'écrit :
- Q(x)=x+μ si 2≤x≤μ ;
- Q(x)=x−μ+1 si μ+1≤x≤2μ.

C'est exactement la rotation de μ positions sur le cycle ordonné I. De plus Q(0)=Q(1)=μ+1=Q(2μ). En particulier Im Q=I.

Comme Kμ≡2μ≡1 (mod r), Q^K|I est la rotation d'une position. En notant g=T_(w_K), on obtient explicitement g(0)=g(1)=2, g(x)=x+1 pour 2≤x<2μ, et g(2μ)=2.

La transformation g^r est l'identité sur I et envoie C_K sur I, donc est idempotente. Les r puissances g,g²,…,g^r sont distinctes et forment un groupe local de neutre g^r : g^(r+1)=g car Im g=I. Ce groupe est isomorphe à Z/rZ.

Avec la majoration de rang du §17.3, on conclut :

**Pour tout K impair ≥5, max {|G| : G groupe local de M_K}=K−2.**

Par conjugaison avec les rotations du cycle (qui renomme les générateurs), on obtient un groupe de cet ordre sur chaque image de rang maximal. Le caractère non apériodique pour tout K impair≥5 est donc démontré.

## 17.5. Théorème 17.3 — Obstruction de rang maximal pour K pair (D)

Soit K=2μ≥6. L'image I_b de T_b est le cycle privé des deux points b+μ−1 et b+μ+1. En effet, sur chacun des deux arcs ouverts entre b et son antipode, T_b avance vers b ; b et b+μ sont fixes.

Pour préserver le rang K−2 après T_b, un générateur T_c doit être injectif sur I_b. Sa seule fibre non singleton est {c−1,c,c+1}. Les deux points absents de I_b doivent donc appartenir à ce triplet. Pour K≥6, le seul triplet de trois points consécutifs contenant b+μ−1 et b+μ+1 est celui centré en b+μ. Ainsi c=b+μ.

La restriction T_(b+μ): I_b → I_(b+μ) est une bijection. Son inverse est T_b|I_(b+μ) : aux deux points b et b+μ les deux pas sont nuls, ailleurs les déplacements vers les deux antipodes sont opposés. Par conséquent T_b ∘ T_(b+μ) est l'identité sur I_b.

Tout mot de rang K−2 doit donc alterner deux lettres antipodales. Les mots de longueur impaire donnent T_b ; ceux de longueur paire donnent T_(b+μ)∘T_b. Ces 2K transformations sont distinctes : les K premiers centres donnent K noyaux différents (la fibre triple), et pour chaque noyau les deux images sont différentes.

Un groupe local de rang K−2 a nécessairement pour image un I_b. Chaque élément non vide de ce groupe agit sur cette image par un parcours alterné qui doit revenir à I_b. Les allers-retours sont l'identité sur I_b, donc, par fidélité de la restriction, le groupe est trivial.

**Pour tout K pair ≥6, max {|G| : G groupe local de M_K} ≤ K−3.**

On a également exactement 2K éléments de rang K−2 dans M_K. La borne K−3 n'est pas revendiquée comme optimale pour tous K pairs.

## 17.6. Petits modules et résultats numériques pairs

Pour K=2, tous les générateurs sont id, d'où |M_2|=1.
Pour K=3, T_b est la constante b : |M_3|=4.
Pour K=4, T_b a image {b,b+2} et fixe ces deux points. Sur cette image un générateur de même parité est l'identité ; un générateur de parité opposée est constant. Le monoïde contient id, les quatre générateurs distincts et les quatre constantes, soit 9 éléments. Tous leurs cycles sont des points fixes. Les trois monoïdes sont apériodiques.

Les résultats finis de la PR #7 donnent, pour K pair, les ordres maximaux suivants (V, pas de formule générale) :

| K | 6 | 8 | 10 | 12 | 14 | 16 | 18 | 20 | 22 |
|---|---|---|---|---|---|---|---|---|---|
| ordre maximal | 3 | 5 | 7 | 8 | 9 | 11 | 14 | 15 | 17 |

Ils respectent la borne 17.3. Ils ne démontrent ni la non-apériodicité pour tous les modules pairs ≥6 ni une classification exacte de leurs groupes.

## 17.7. Calcul exact et parallèle

Le calcul des groupes peut se réduire aux graphes des sous-ensembles de rang r : les sommets sont les r-parties du cycle, les arêtes I→T_b(I) étant admises lorsque T_b est injective sur I. L'étiquette d'une arête est le décalage de la bijection entre les deux listes circulaires ordonnées, modulo r. Les poids des parcours s'additionnent. Un circuit produit donc une permutation circulaire sur I ; réciproquement tout groupe local agissant sur I donne des circuits de ce graphe. Un mot qui permute I possède une puissance idempotente et un groupe de puissances périodiques dont l'ordre est un multiple de celui de la permutation sur I. En maximisant sur tous r, le maximum des ordres de circuits est donc exactement le maximum des ordres des groupes locaux. Dans une composante fortement connexe, les poids des circuits engendrent un sous-groupe de Z/rZ, calculable par le PGCD des écarts de potentiels des arêtes. C'est le principe du programme maxgroup.py de la PR #7.

Pour un mot de N lettres, on peut composer les tables de K entiers dans un arbre équilibré. Le travail est O(KN), la profondeur O(log N) pour K fixé et un parallélisme suffisant ; le résultat est exactement le pli à gauche. Un scan associatif fournit aussi tous les préfixes. Ce résultat ne rend pas f_K associative et ne fournit pas de représentation compacte des transformations du noyau complet.

## 17.8. Qualification et programme de recherche

Contrôle indépendant : verification/FEP_6.0_monoides/verify_ch17.py ; sorties : results/FEP_6.0_monoides/verify_ch17.txt. 149 modules impairs de 5 à 301 ; 88 540 couples image-générateur sur K pairs de 6 à 80 ; vérification des trois petits monoïdes ; aucune assertion échouée. Les preuves universelles ci-dessus ne dépendent pas de ces bornes numériques.

Priorités : classification des ordres des groupes locaux pour K pair, cardinal exact du monoïde par rang, représentation compacte des transformations, puis décomposition de Krohn–Rhodes. La comparaison aux benchmarks de suivi d'état est une application distincte ; aucune supériorité neuronale n'est établie et aucune intégration externe n'est engagée.

Référentiel : ZEKRITI TAREK, FEP 6.0, §§1.3, 5.2, 7.1. Données et construction du mot impair : PR #7, https://github.com/Memorithm/FEP/pull/7. La théorie générale des transformations préservant l'orientation n'est pas une invention de FEP.
