# FEP — Modules non entiers : registre engendré et dynamique à pas unitaire

Référentiel de ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1.
Note de recherche non normative. D : preuve analytique ; V : vérification finie.
Axes supplémentaires : −1<K<1, K non entier ; voisinage de π. Les axes antérieurs restent actifs.

## 1. Choix de l'extension et obstruction à la finitude (D)

Le manuel 6.0, §§1.2–1.3 et 7.1, définit une phase dans Z/KZ et un pas unitaire. Pour un réel K non nul, poser M=|K|, conformément à l'extension signée déjà proposée. Z/KZ n'a pas son sens usuel si K n'est pas entier : KZ n'est alors pas un sous-groupe de Z.

On propose de conserver le pas de longueur 1, et de prendre le cercle R/MZ comme espace ambiant. Le registre minimal contenant 0 et fermé sous l'addition du pas est H_M={n+MZ : n entier}. Deux entiers n,m donnent la même phase si et seulement si n−m appartient à MZ.

* Si M=p/q, p,q entiers positifs premiers entre eux, alors H_M est isomorphe à Z/pZ : la classe de n s'encode par qn mod p, en unités de 1/q. En particulier, le nombre de phases est le numérateur réduit p, pas le dénominateur q.
* Si M est irrationnel, l'application n→n+MZ est injective, et H_M est un groupe dénombrable infini. Il est dense dans le cercle : par le principe des tiroirs, des multiples de 1 ont des différences non nulles modulo M arbitrairement proches de 0 ; les multiples de chacune de ces petites différences approchent tout point du cercle à cette précision.

Ainsi aucune phase finie conservant exactement l'identification modulo M et le pas unitaire ne représente un module irrationnel. La rationalité du module ne suffit pas à garantir une capacité uniforme : les numérateurs réduits sont non bornés dans tout intervalle ouvert positif.

Ces affirmations ne concernent pas une extension à pas renormalisé (par exemple M/N), qui serait un autre choix. Pour un module irrationnel fixé on peut conserver l'indice entier n symboliquement ; le calcul exact des décisions d'ordre requiert une représentation effective de M. Aucune implantation générale sur des réels arbitraires n'est affirmée.

## 2. Secteur saturé proposé (D)

Sur H_M, poser d_M(a,b)=min((a−b) mod M,(b−a) mod M), z=σ_aσ_b(M−2d_M). Définir u_M(d)=+1 si 0<2(d mod M)<M, −1 si M<2(d mod M)<2M, et 0 sinon. Conserver les rapports z/M et les planchers exacts dans les formules existantes, et réduire les phases modulo M.

Pour M rationnel, tous les tests et planchers peuvent être calculés en entiers en multipliant numérateurs et dénominateurs de phase par q. Pour M entier, cette extension est exactement la loi officielle. Pour un mot saturé et une polarité commune, la preuve du §7.1 reste valable : si z>0, toutes les évidences valent au moins floor(S/2), les forces et la résilience restent à S sous les hypothèses τ≤floor(S/2) et φ₀≤1/2 ; à l'antipode les candidates ne déplacent pas les résidentes. On obtient donc
f_M(a,b)=a+u_M(b−a) mod M.
Cette note étudie ce secteur uniquement ; elle ne qualifie pas encore toutes les opérations en module non entier.

## 3. Théorème de dynamique universelle à entrée fixe (D)

Fixer b et translater b vers 0. Soient δ=1 mod M et T(t)=f_M(t,0). La cible t=0 et l'antipode t=M/2 sont fixes lorsqu'ils appartiennent au registre considéré. Pour 0<t<M/2, T(t)=t−δ mod M ; pour M/2<t<M, T(t)=t+δ mod M.

Si 0<δ<M/2, posons s=δ. Dans la coordonnée signée x∈(−M/2,M/2), T(x)=x−s sign(x) pour x≠0. Tant que |x|≥s, la distance à 0 décroît de s ; à |x|=s on atteint 0. Sinon la trajectoire alterne exactement entre x et x−s sign(x), de signes opposés. L'antipode demeure un point fixe isolé (aucune autre phase n'y arrive). Le bassin de 0 est exactement {js : j entier, |js|<M/2} intersecté avec H_M.

Si M/2<δ<M, posons s=M−δ et centrons la coordonnée signée y sur l'antipode. En dehors de la cible et de l'antipode, la même règle y→y−s sign(y) est obtenue. La cible est fixe isolée, et l'antipode devient le centre attractif, s'il appartient au registre ; sinon aucune trajectoire non fixe ne peut l'atteindre. Les autres trajectoires entrent dans un cycle de longueur exactement 2, autour de l'antipode.

Les cas δ=0 et δ=M/2 correspondent sur H_M à un registre de taille 1 et 2 respectivement ; tous les points sont fixes. En dehors de ces cas, l'entrée dans la période se fait en au plus ceil(M/(2s)) pas. Aucune période supérieure à 2 n'est possible, même lorsque le registre est infini. Ce résultat porte sur le secteur saturé et une entrée droite fixe, non sur des entrées variables.

Pour M irrationnel, δ et s sont non nuls, l'antipode n'appartient pas à H_M (sinon M serait rationnel), et les intervalles ouverts de longueur s autour du centre contiennent une infinité de phases de H_M. Leurs paires sont des cycles de période 2. Ainsi, dans ce secteur, un registre dense infini peut néanmoins avoir des trajectoires toutes ultimement périodiques.

## 4. Classification exacte des cycles rationnels (D)

Soit M=p/q réduit, p≥3. Dans les unités entières 1/q, écrire d=q mod p, h=min(d,p−d), A=[p pair] et N=1+2 floor((p−1)/(2h)). Comme gcd(p,q)=1, 0<d<p et 2d≠p.

| Régime | Bassin de 0 | Bassin de l'antipode (0 si absent) | Nombre de cycles distincts de période 2 |
|---|---:|---:|---:|
| 2d<p | N | A | h−1 |
| 2d>p | 1 | A N | h−1+[p impair] |

Preuve : il y a exactement N points de la grille qui sont des multiples entiers de h à distance strictement inférieure à p/2 d'un centre entier. Lorsque le centre antipodal est demi-entier (p impair), il est absent, et n'a donc aucun bassin fixe. Chaque cycle de période 2 a exactement un représentant dans la demi-fenêtre positive ouverte (0,h) autour du centre : son partenaire est ce représentant moins h. La grille de cette fenêtre contient h−1 points lorsque le centre est entier, h lorsque le centre est demi-entier. Ceci donne les deux formules. Pour p=1,2 les cycles de longueur 2 sont absents et chaque phase est fixe.

Exemples : M=3/7 a p=3,d=1, aucune période 2 et les trois phases atteignent la cible. M=3/5 a p=3,d=2, une période 2 et une cible isolée. Les deux modules ont le même nombre de phases, mais des dynamiques différentes.

## 5. Sous l'unité : alternance exacte des régimes (D)

Pour 0<M<1 et m=floor(1/M), dans l'intervalle ouvert 1/(m+1)<M<1/m, δ=1−mM. Par conséquent :
* si 1/(m+1)<M<2/(2m+1), alors δ>M/2 : déplacement effectif vers l'antipode ;
* si 2/(2m+1)<M<1/m, alors δ<M/2 : déplacement effectif vers la cible.

Les frontières M=1/m et M=2/(2m+1) ont respectivement 1 et 2 phases dans H_M. Les deux régimes alternent donc une infinité de fois au voisinage de 0. L'extension entière K=0 définie dans la note des modules signés est une convention distincte : ce résultat ne lui attribue aucune continuité dynamique. Les modules négatifs héritent des mêmes bandes par M=|K|.

## 6. Voisinage de π : témoin universel d'un cycle non trivial (D)

Pour tout réel 3<M<4, δ=1<M/2. Les deux phases x=M−3 et y=M−4 (représentants signés) sont dans H_M, puisqu'elles sont les classes de −3 et −4. On a 0<x<1, −1<y<0 et |x|,|y|<M/2. Ainsi T(x)=y et T(y)=x.

En particulier, à M=π, le cycle (π−3, π−4) est exact ; aucune approximation flottante de π n'est nécessaire. Le même témoin existe pour 22/7, 333/106, 355/113 et tout module dans (3,4). Ce n'est donc pas une singularité propre à π. Pour M=π, le bassin de la cible dans H_M contient exactement les trois phases 0,1,−1, l'antipode est absent, et les autres phases aboutissent à des cycles de longueur 2. En M=3 et M=4, les mêmes expressions ne constituent plus ce cycle ; les modules entiers retrouvent le §7.4.

## 7. Contre-vérification de la PR #61 (travail parallèle)

La [note de la PR #61](FEP_niveau1_modules_non_entiers_pas_unite.md), fusionnée pendant la préparation de cette note, établit indépendamment les mêmes périodes et dénombrements rationnels sur le cercle complet. Les formules de la section 4 coïncident (h−1+[p impair]=p−d−[p pair] dans le second régime). Il ne s'agit pas de revendiquer une seconde découverte de ces résultats.

Les compléments propres à cette rédaction sont la preuve de densité du registre minimal, la taille exacte des deux bassins fixes, leur isolement dans le régime opposé, les bandes explicites sous l'unité, le témoin symbolique (π−3, π−4) dans H_π avec le bassin {0,±1}, et le prolongement de la preuve de fermeture du secteur saturé. Le vérificateur JavaScript parcourt également 2805 profils réduits p<q, non couverts par la grille principale q≤p du vérificateur Python de la PR #61. Les deux vérificateurs sont complémentaires ; leur exécution sur un même runner reste ouverte.

## 8. Qualification et suite

Vérificateur exact de la grille rationnelle : énumération des orbites jusqu'à répétition, comparaison séparée des nombres de points fixes, tailles des bassins, périodes, nombre de cycles et borne de transitoire. Tous les couples réduits 1≤p,q≤96, plus les témoins 3<p/q<4 pour q≤96 et les trois approximants cités. Résultat :
- 5611 profils rationnels, dont 2805 sous l'unité ;
- 269575 orbites initiales, 1037327 transitions calculées ;
- 2805 témoins rationnels dans (3,4), plus 3 approximants ;
- toutes les assertions réussies dans le moteur JavaScript de qualification.

Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_noninteger_fixed_step.js`.

Sources internes : [manuel 6.0](FEP_6.0_manuel.src.html), §§1–2, 7.1 et 7.4 ; [extension signée](FEP_niveau1_modules_signes_et_limite.md). Le manuel PDF normatif et les lois officielles ne changent pas. La qualification distante et la relecture indépendante restent à réaliser. Pas de revendication d'antériorité bibliographique.

Suite : classification de l'antiassociativité et des spectres en fonction de d/p, comparaison avec une extension à pas plafonné ou renormalisé, étude de la stabilité exacte des décisions de friction et d'écho autour de π. Cette note n'épuise pas l'axe des modules réels.
