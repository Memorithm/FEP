# FEP — Extension expérimentale, hors manuel

**Statut : extension expérimentale, hors manuel. Axe arrêté sur décision de l'auteur le 2 décembre 2026.** Ce regroupement archivistique ne constitue ni une nouvelle recherche ni une validation des énoncés. Aucun résultat de cette branche ne modifie les lois du noyau FEP 6.0 Release 1.0. Les statuts D/DA/V/C des textes reproduits sont historiques et non des certifications nouvelles. Les PR66–67 concernent l'édition et non une contribution arithmétique autonome. Les notes reproduites proviennent des versions finales sur main après PR79, incluant la mention de réfutation de PR78, et de la tête non fusionnée de PR80 pour la dernière note. Les références relatives renvoient à leur contexte source d'origine ; les liens immuables sous chaque titre permettent de retrouver les sources, figures et certificats associés. L'historique original est conservé.

## Archive des résultats

---

## PR62 — Texte source archivé

[PR62](https://github.com/Memorithm/FEP/pull/62) · [source immuable](https://github.com/Memorithm/FEP/blob/c68f0a0e4b6aad1f67a9e6293a0cc4e41d026aaa/docs/source/FEP_niveau1_modules_non_entiers_pas_unitaire.md) · blob `bcf1e26a832a541be53f2a82bb213815a321b187`.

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

---

## PR63 — Texte source archivé

[PR63](https://github.com/Memorithm/FEP/pull/63) · [source immuable](https://github.com/Memorithm/FEP/blob/c68f0a0e4b6aad1f67a9e6293a0cc4e41d026aaa/docs/source/FEP_niveau1_spectre_modules_non_entiers.md) · blob `01820d0fd2a24735b6918b7c1edbdfa6d9ce66a9`.

# FEP — Spectre fonctionnel des modules non entiers et classification affine ternaire

Référentiel ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1.
Extension expérimentale des PR #61–62, indépendante du PDF normatif. D : démonstration ; V : contrôle fini.

## 1. Coordonnées et domaine

Pour M=|K|>0, retenir le pas unitaire et le registre minimal H_M=Z mod M des notes précédentes. Poser α=frac(1/M). Dans les coordonnées d'indice entier, un élément i représente i mod M. Pour M irrationnel, cet encodage est injectif. Pour M=p/q réduit, i appartient à Z/pZ et α=(q mod p)/p. La loi saturée devient

    F(i,j)=i+ε((j−i)α mod 1),

où ε(t)=+1 pour 0<t<1/2, −1 pour 1/2<t<1, 0 pour t=0 ou 1/2. L'addition est dans Z ou Z/pZ selon le cas. La loi est idempotente et covariante par translation et réflexion. Ne pas confondre indice entier et coordonnée physique canonique.

On suppose dans les sections 2–3 que α≠0,1/2, ce qui exclut exactement p=1,2 dans le cas rationnel. Un pas +1 ou −1 est toujours réalisable en prenant le second indice voisin approprié. En particulier, F(0,±1)=±ε(α), et la translation gauche L_0 permute les deux indices ±1 lorsque p≥3 ou M irrationnel. La preuve vaut dans le secteur saturé de PR62, et n'est pas une nouvelle loi du noyau.

## 2. Théorème de la signature des préfixes (D)

Tout arbre binaire T sur n feuilles possède une décomposition unique le long de sa branche gauche :

    T=(((x_1 ⋆ R_1) ⋆ R_2) ... ⋆ R_k).

Les R_j sont les sous-arbres droits consécutifs, et leurs dernières feuilles forment la suite strictement croissante E(T)=(e_1,...,e_k=n), avec e_1≥2. Pour i de 1 à n, poser c_T(i)=#{j:e_j>i}.

Fixer les i premières feuilles à l'indice 0 et laisser les autres libres. L'ensemble exact des sorties est

    {−c_T(i), −c_T(i)+1, ..., c_T(i)}

dans Z si M irrationnel, et sa réduction modulo p si M=p/q. Ceci vaut même si l'intervalle se replie dans le cas fini.

Preuve. Les blocs R_j entièrement contenus dans le préfixe valent 0, par idempotence. Chaque bloc suivant contribue au plus un pas de ±1 ou 0 : aucune sortie ne peut s'échapper de l'intervalle annoncé. Si le premier bloc non fixé est partiellement libre, sa dernière feuille est libre. En fixant toutes ses autres feuilles à 0, sa valeur est L_0^d(b), où d est la profondeur de sa dernière feuille et b la valeur choisie pour celle-ci. Pour b∈{−1,0,1}, L_0 permute ±1 et fixe 0. L'assemblage externe F(0,L_0^d(b)) réalise donc les trois pas. Si le bloc est entièrement libre, choisir toutes ses feuilles égales à l'indice qui réalise le pas voulu. La même technique s'applique à tous les blocs suivants, quel que soit l'indice courant. Toute somme de c_T(i) pas dans {−1,0,1} est ainsi atteinte. Cela démontre l'égalité.

Conséquence : sur le registre irrationnel, ou si p≥2n−1, les sorties de l'intervalle ne s'identifient pas entre elles. Le cardinal exact du spectre sous préfixe fixé vaut 2c_T(i)+1. Pour tout p≥3, le cardinal vaut min(p,2c_T(i)+1). Dans le régime sans repliement, les sauts de la suite c_T(i) déterminent entièrement les frontières E(T) : e est une frontière exactement si c_T(e−1)−c_T(e)=1. Cette signature conditionnelle ne se confond pas avec le spectre ponctuel d'une entrée unique ni avec une interrogation efficace de toutes les sorties.

## 3. Dissociativité complète de tous les modules irrationnels (D)

Théorème. Pour tout K irrationnel et toute arité n≥2,

    s_n(F)=C_(n−1)=binom(2n−2,n−1)/n.

Le même résultat vaut pour tout rationnel |K|=p/q réduit lorsque p≥max(4,2n−1). L'arité n=2 est triviale pour toute loi.

Lemme de séparation des translations pour p≥4 ou le registre irrationnel :

* Si x≠y, il existe a tel que F(a,x)≠F(a,y). Prendre a=x, sauf si y est antipodal à x. Dans ce dernier cas (nécessairement p pair), prendre a=x+1 : il n'est ni x ni y et les deux directions sont opposées, donc a+1 et a−1 sont distincts.
* Si x≠y, il existe b tel que F(x,b)≠F(y,b). Sinon, les choix b=x et b=y imposent que x,y soient voisins par le pas et que F(y,x)=x et F(x,y)=y. Après réflexion et translation, y=x+1, et α<1/2. Le choix b=x−1 donne F(x,b)=x−1, tandis que F(y,b) appartient à {x,x+1,x+2}. Ces ensembles sont disjoints pour p≥4 et sur Z : contradiction.

Preuve du théorème par induction sur n. Deux arbres distincts T,U dont les frontières E diffèrent possèdent un indice i tel que c_T(i)≠c_U(i). La section 2 donne des images différentes sous le même préfixe fixé, donc les fonctions ne peuvent être égales. Une entrée séparatrice concrète s'obtient en imposant le pas +1 à chaque bloc de l'arbre qui possède le plus grand c. Sa valeur c ne peut appartenir à l'intervalle de l'autre arbre.

Si les frontières sont identiques, les blocs homologues occupent les mêmes intervalles ; au moins deux de ces blocs sont des arbres distincts. L'hypothèse d'induction fournit une entrée séparatrice de leurs sorties x,y (la borne sur p reste vraie pour une arité plus petite). Fixer toutes les feuilles précédentes à une constante a qui sépare F(a,x) et F(a,y) ; leur évaluation antérieure vaut a. Pour chaque bloc suivant, choisir ses feuilles égales à un b qui préserve la distinction, par le second point du lemme. La distinction se propage jusqu'à la racine. Cela sépare toute paire d'arbres et conclut.

Pour les rationnels p≥4, la séparation gauche montre aussi que s_n est non décroissant : prolonger chacun des arbres de taille n en lui ajoutant la même feuille à droite ; toute distinction antérieure peut être préservée par un choix de la nouvelle feuille. La preuve fournit une borne inférieure C_(m−1) pour n≥m=min(n,floor((p+1)/2)), et les résultats antérieurs donnent la borne supérieure de Catalan. Aucun algorithme polynomial de reconstruction par interrogations n'est affirmé ici : calculer toute une image conditionnelle peut être coûteux.

## 4. Régimes rationnels classifiés à toute arité (D)

Si 0<α<1/4, les indices {0,1,2} sont un sous-magma, avec exactement la table ternaire de la PR16 pour K≥5 : deux pas dans la même direction n'atteignent pas l'antipode. Le résultat de dissociativité complète de cette PR s'applique sans dépendre de p ni de n. Pour α=1/4, on retrouve la table du module 4. Ces cas complètent la borne p≥2n−1.

Pour p=4 et α=3/4, la loi conserve la parité du second indice. Si les deux indices ont même parité, elle retourne le premier ; sinon elle retourne le second augmenté de 2 modulo 4. Pour une affectation fixée des parités des feuilles, toute évaluation choisit donc exactement la même feuille que la loi α=1/4, mais peut basculer son bit fort un certain nombre de fois. Ce nombre modulo 2 dépend seulement des parités et de l'arbre, non des bits forts des feuilles. La PR16 donne la dissociativité complète de la loi α=1/4. Comme cette loi retourne la feuille choisie sans modification, deux arbres distincts ont nécessairement des sélecteurs de feuilles différents pour une certaine affectation des parités. Sous α=3/4, faire varier le bit fort d'une seule de ces deux feuilles sépare alors les arbres (au moins un des deux choix). Ainsi les deux modules à quatre phases sont complètement dissociatifs.

Pour p=1,2, la loi est la projection gauche (triviale si p=1). Pour p=3 et α=1/3, la loi est la projection droite. Ces trois cas ont s_n=1.

## 5. Exception affine à trois phases : spectre exact (D)

Pour p=3 et α=2/3, la loi devient

    F(x,y)=−x−y mod 3.

En effet, elle conserve une valeur commune et renvoie le troisième élément si les entrées diffèrent. Par induction sur l'arbre, son évaluation est la forme linéaire sur F_3

    v_T(x_1,...,x_n)=Σ_i (−1)^(d_i) x_i,

où d_i est la profondeur de la feuille i. Les fonctions sont distinctes exactement lorsque leurs mots de signes (+,−) diffèrent.

Théorème. Pour n≥2,

    s_n(F)=floor(2^n/3).

Preuve combinatoire. Les mots réalisables sont exactement les mots de longueur n de somme des signes congrue à 1 modulo 3 qui contiennent deux signes adjacents égaux. Le mot initial est + ; développer une feuille remplace un signe s par deux signes −s. La somme est donc invariante modulo 3, et tout arbre de taille ≥2 contient une paire de feuilles sœurs, donc une paire adjacente égale. Réciproquement, contracter une paire égale s,s en −s. La somme modulo 3 reste inchangée. À n=2, le seul mot admissible est −− et se contracte en +. Pour n≥3 impair, toute contraction produit un mot pair de somme 1, qui ne peut être alternant (un mot alternant de longueur paire a somme 0). Pour n≥4 pair, une contraction qui produit un mot non alternant permet l'induction. Si une contraction produit le mot alternant A, de longueur impaire et de somme 1, A commence et finit par +. Le mot original est obtenu en développant une lettre de A. Si cette lettre est intérieure, ses deux voisins sont opposés à elle : le développement crée une plage de quatre signes identiques ; contracter les deux premiers laisse encore une paire égale. Si elle est à une extrémité, le développement crée trois signes identiques au bord, suivis (ou précédés) d'un signe opposé ; contracter les deux signes de la plage les plus éloignés de cette extrémité crée une paire égale avec le voisin extérieur. Dans tous les cas on dispose d'une contraction qui préserve la non-alternance. L'induction construit l'arbre. Le cas n=1 se réduit au mot +.

Soit A_n le nombre de mots dont la somme est 1 modulo 3. Par symétrie, autant de mots ont somme −1. En ajoutant un signe, A_(n+1)=2^n−A_n et A_1=1, d'où A_n=(2^n−(−1)^n)/3. Pour n pair, aucun mot alternant n'est admissible ; pour n impair≥3, exactement un l'est. On obtient floor(2^n/3).

La première identité non triviale apparaît à n=5 :
    
    a ⋆ ((b ⋆ (c ⋆ d)) ⋆ e) = ((a ⋆ b) ⋆ c) ⋆ (d ⋆ e).

Les deux membres ont le mot de signes −−+++ ; ils sont distincts syntaxiquement mais représentent la même forme linéaire. Les premières valeurs de s_n pour n=2..12 sont 1,2,5,10,21,42,85,170,341,682,1365. Cette exception n'est pas associative : s_3=2, mais elle n'est pas complètement dissociative non plus. Le résultat concerne le secteur de phase ; l'identité à cinq feuilles ne doit pas être transférée sans preuve à l'assemblage complet.

## 6. Conséquences au voisinage de π et sous l'unité (D)

En particulier K=π a s_n=C_(n−1) pour toute arité. La preuve est universelle pour les irrationnels, ne repose pas sur une approximation de π et n'est pas un effet particulier de π.

Pour toute arité n fixée, il existe un voisinage ouvert de π dans lequel s_n=C_(n−1) pour tous les modules. En effet, dans (3,4), seuls un nombre fini de rationnels réduits p/q ont p<2n−1 (q<p/3). Ils sont tous à distance non nulle de π ; choisir un voisinage contenu dans (3,4) et évitant cet ensemble fini. Tous les autres rationnels et tous les irrationnels satisfont le théorème. On ne prétend pas disposer d'un voisinage commun valable pour toutes les arités.

Les approximants 22/7, 333/106, 355/113 sont donc certifiés complètement séparateurs jusqu'aux arités 11, 167, 178 respectivement, sans conclusion générale au-delà de ces bornes. Ces bornes sont analytiques, non des énumérations à ces arités.

Sous l'unité, tout module irrationnel conserve le maximum de Catalan. En revanche, les modules 3/q réduits avec q≡2 mod 3 ont exactement le spectre affine ci-dessus ; 3/q avec q≡1 mod 3 ont s_n=1. Les deux familles s'accumulent à zéro. Le contraste entre ces trois comportements constitue une dépendance arithmétique, non une nouvelle singularité propre à π. Le signe de K ne change pas la convention retenue.

Par fermeture du secteur saturé (PR62), la maximalité fonctionnelle entraîne également la maximalité de l'assemblage complet pour les modules où cette extension est définie et les conditions du §7.1 satisfaites ; la note ne qualifie pas les autres opérations en module réel. Un secteur ayant une identité n'implique pas que cette identité soit satisfaite par l'assemblage complet.

## 7. Qualification (V)

Le vérificateur construit les témoins à partir de la décomposition des arbres, puis réévalue indépendamment les deux arbres avec la loi directe. La qualification de π utilise l'encadrement strict 333/106<π<355/113, certifié par l'identité de Machin et les bornes alternées d'arctangente en rationnels BigInt ; chaque décision de demi-tour doit être constante entre les deux bornes. Aucun signe n'est déterminé par une approximation flottante de π. Les petits quotients dans le vérificateur sont des opérations sur des entiers JS exactement représentables ; la preuve générale ne dépend pas de leurs limites.

Exécution JavaScript réelle :
- 174 profils rationnels, 1 302 224 paires d'arbres séparées par construction (arités 2..7, p≥2n−1).
- 101 415 paires d'arbres séparées pour π (arités 2..8).
- 888 images de préfixe contrôlées exhaustivement, 150 394 entrées évaluées par la loi directe.
- 82 500 arbres d'arités 1..12 examinés pour les mots de signes ternaires, comparés à l'énumération indépendante des mots admissibles.
- 6 917 arbres d'arités 2..10 et 5 840 804 affectations de parités examinés pour les sélecteurs à quatre phases.
- Toutes les assertions ont réussi.

Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_noninteger_spectrum.js`. Résultats bruts dans results/FEP_6.0_niveau1_voies/verify_noninteger_spectrum.txt.

Sources internes : [extension à pas unité](FEP_niveau1_modules_non_entiers_pas_unite.md), [bassins et registre minimal](FEP_niveau1_modules_non_entiers_pas_unitaire.md), [dissociativité entière](FEP_niveau1_antiassociativite_universelle.md). Contexte classique : Braitt, Hobby, Silberger, *Completely dissociative groupoids*, Mathematica Bohemica 137(1), 79–97, 2012 (https://arxiv.org/abs/1111.4665). L'antériorité des résultats propres à FEP et du spectre affine n'est pas établie.

Restent ouverts : rationnels p≥5 avec α>1/4 et arités au-delà de la borne sans repliement (sauf cas déjà classifiés), spectres ponctuels, comparaison avec le pas écrêté, décisions exactes de friction/écho, relecture indépendante, exécution distante. Le noyau officiel, les checkpoints et le PDF normatif ne sont pas modifiés.

---

## PR64 — Texte source archivé

[PR64](https://github.com/Memorithm/FEP/pull/64) · [source immuable](https://github.com/Memorithm/FEP/blob/c68f0a0e4b6aad1f67a9e6293a0cc4e41d026aaa/docs/source/FEP_niveau1_rigidite_modules_reels.md) · blob `b91d6262b9f3223515ae3453f1db03293a36ebba`.

# FEP — Rigidité des modules réels, copies réciproques de π et frontières rationnelles

Référentiel ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1.
Recherche sur l'extension expérimentale à pas unitaire des PR #61–63. D = démonstration ; V = contrôle fini. Le noyau officiel et les autres axes restent inchangés.

## 1. Paramètre intrinsèque du registre engendré (D)

Pour K réel non nul, poser M=|K|, α=frac(1/M)∈[0,1). Le registre minimal H_M=Z mod M s'encode par les indices entiers i, représentant i mod M. Le quotient d'indices est I_α=Z si α est irrationnel et Z/pZ si α=r/p réduit ; pour α=0, p=1. La phase physique normalisée de i vaut frac(iα).

La loi de phase saturée, dans les indices, est

    F_α(i,j)=i+u_α(j−i),
    u_α(d)=ε(frac(dα)),

où ε(t)=+1 pour 0<t<1/2, −1 pour 1/2<t<1, 0 aux deux frontières. Pour α=0 et α=1/2, F est la projection gauche. Pour les autres α, les trois valeurs de u sont réalisées, et l'image de chaque translation gauche L_i est exactement {i−1,i,i+1}.

Deux modules M,M' vérifiant frac(1/M)=frac(1/M') définissent donc la même table dans les indices, finie ou infinie. Cette égalité ne compare pas les longueurs physiques non normalisées.

## 2. Calibration exacte du paramètre par les changements de direction (D)

Supposons α≠0,1/2. Posons s=u_α(1)∈{−1,+1} et β=min(α,1−α)∈(0,1/2). Pour k entier positif ou nul, définissons le signe corrigé

    w_k = s u_α(k), si u_α(k)≠0 ;
          +1, si k représente 0 ;
          −1, sinon (antipode).

Il est déterminable à partir de la seule loi, après le choix d'un indice voisin comme +1. En effet, sur un registre fini de p phases, k représente zéro si p divise k ; sur un registre infini, seulement si k=0. L'autre zéro possible de u est l'antipode. Le sens de l'indexation peut être inversé sans changer la suite u : la réflexion inverse simultanément les arguments et les résultats des déplacements.

On a exactement w_k=(−1)^floor(2kβ), y compris aux frontières par la correction ci-dessus. Comme 0<2β<1, deux planchers consécutifs diffèrent de 0 ou 1. Si C_N compte les changements de signe entre w_0,w_1,...,w_N,

    C_N=floor(2Nβ),
    C_N/(2N) ≤ β < (C_N+1)/(2N).

Ceci résulte du télescopage des différences de planchers, sans hypothèse d'équidistribution. La limite C_N/(2N) est β et le signe s indique si α=β ou α=1−β. Le paramètre α est donc identifiable à partir de la suite des directions.

Dans le cas rationnel α=r/p réduit, C_p=2 min(r,p−r). Une seule traversée de p indices et la valeur de s suffisent à reconstruire exactement r. Dans le cas irrationnel, les N premières directions donnent une enceinte rationnelle de largeur 1/(2N), pas une identification finie exacte d'un réel quelconque.

## 3. Théorème de rigidité : isomorphismes et morphismes surjectifs (D)

Pour deux paramètres α,α', un isomorphisme des magmas de phase existe si et seulement si α=α'. Plus fortement, tout morphisme surjectif vers un registre de phase non trivial de cette famille est un isomorphisme.

Preuve. Les registres de taille 1 et 2 sont des projections gauches ; un registre non dégénéré a chaque translation gauche de cardinal image 3. Si la cible possède deux éléments, un morphisme vérifie h(F(i,j))=h(i), donc h(i+1)=h(i) pour tout i dès que la source est non dégénérée. Il est constant et ne peut être surjectif. Les petites sources ne peuvent atteindre une cible plus grande ; le cas de deux éléments des deux côtés est trivial.

Supposons donc les deux registres non dégénérés. Pour tout morphisme surjectif h, la surjectivité donne

    h({i−1,i,i+1})={h(i)−1,h(i),h(i)+1}.

Les trois images sont distinctes. En particulier, h(i+1)−h(i) est +1 ou −1. Le signe ne peut changer au pas suivant, sinon h(i+2)=h(i), en contradiction avec les trois images distinctes autour de i+1. Sur les indices, h est donc nécessairement de la forme h(i)=c+ηi, η∈{−1,+1}, avec réduction modulo la taille de la cible si celle-ci est finie. Pour une source finie, la taille p' de la cible divise p ; une source finie ne peut atteindre une cible infinie.

Translations et réflexions étant des automorphismes, normaliser h par c=0,η=1. La condition de morphisme exige alors

    u_α(d) ≡ u_α'(d) dans le registre cible, pour tout d.

Les trois valeurs −1,0,+1 sont distinctes dans ce registre. Si la cible est finie de taille p' et que la source est infinie, d=p' donne u_α'(d)=0 mais u_α(d)≠0, impossible car α est irrationnel. Si la source finie a p>p', le même choix exige que p' soit antipodal dans la source : nécessairement p=2p'. Comme le numérateur réduit r de α est impair, u_α(1+p')=−u_α(1), tandis que u_α'(1+p')=u_α'(1)≠0, contradiction. Il reste les deux registres infinis ou les deux registres finis de même taille ; les suites u coïncident et la section 2 impose α=α'. Réciproquement, l'égalité des paramètres donne l'identité comme isomorphisme.

Conséquences : le groupe d'automorphismes de la phase est exactement constitué des i↦c±i. Pour p≥3, c'est le groupe diédral d'ordre 2p (y compris p=3) ; pour le registre infini, c'est le groupe diédral infini. Pour p=2 le groupe est S₂ et pour p=1 il est trivial. Aucun quotient surjectif non trivial de cette famille n'est propre. Attention : les congruences dont les quotients ne sont pas dans cette famille et les morphismes non surjectifs ne sont pas classifiés ici.

## 4. Une infinité de copies exactes de π sous 1 (D)

Le paramètre de π est α_π=1/π. Tous les modules positifs de même phase intrinsèque sont exactement

    M_j = 1/(j+1/π) = π/(1+jπ), j entier ≥0.

Leurs opposés donnent les mêmes magmas. Pour j≥1, 0<M_j<1, et M_j→0. Ils sont irrationnels (si M_j était rationnel, π=M_j/(1−j M_j) le serait). Le théorème de rigidité exclut tout autre module de la même famille comme isomorphe à π. Ces copies conservent notamment les spectres fonctionnels et ponctuels, tous les cycles et toutes les identités de phase. Elles n'identifient pas π au cercle physique d'un autre rayon.

Plus généralement, la classe positive de tout α∈(0,1) est {1/(j+α):j≥0}. Pour α=0, prendre j≥1. Tout module non nul a donc des copies arbitrairement proches de zéro ; pour un α rationnel r/p réduit, cela redonne les modules p/(r+jp). Cette récurrence ne signifie pas que les limites à K=0 existent.

Au niveau complet, adopter explicitement l'extension des chapitres 2–4 définie par les rapports normalisés z/M et les mêmes planchers mathématiques. Pour deux modules de même α, l'application phase i mod M ↦ i mod M', avec identité sur motif, forces, résilience et polarité, est alors un isomorphisme simultané pour l'assemblage, l'écho, l'effacement, l'oubli et la conjugaison. Elle se prolonge au couplage et aux projections. Preuve : le rapport de distance d_M/M vaut min(frac((i−j)α),1−frac((i−j)α)) et est identique des deux côtés ; tous les seuils, scores et pas sont donc identiques ; l'addition et la négation de phases sont également préservées. Les formules se ferment sur le registre engendré. Les autres paramètres B,L,S,τ,φ₀,varrho,ω_i sont maintenus égaux.

Ce résultat est une qualification analytique de cette extension, pas une modification normative du référentiel. Il ne concerne pas la distance physique non normalisée ni les extensions optionnelles qui utilisent directement M. Il ne prétend pas classifier les isomorphismes arbitraires de l'état complet qui mélangeraient les registres.

## 5. Frontières rationnelles du noyau complet : stabilité locale finie (D)

On conserve le profil de coefficients FEP-6.0-ref, avec S,L entiers positifs (les autres paramètres restent fixés). Soit un calcul fini composé de n feuilles d'états, dont les indices de phase initiaux satisfont |i|≤H, H entier non négatif. Les opérations sont assemblage, écho, effacement, oubli, conjugaison ; les couplages suivis d'une projection se ramènent à ces opérations. Utiliser des indices relevés dans Z même aux paramètres rationnels, sans réduction canonique après chaque opération. Les résultats représentent les classes exactes de phase ; un relèvement n'est pas nécessairement canonique ni unique.

L'écho additionne les indices ; l'assemblage ajoute au plus une unité à l'indice résident, ou prend celui de l'entrée lors d'une initialisation ; l'effacement et l'oubli conservent l'indice, la conjugaison l'oppose. Par induction sur le terme, tout indice intermédiaire a valeur absolue au plus nH+n−1. Posons D=max(1,2(nH+n−1)), de sorte que toutes les différences d'indices ont magnitude ≤D.

Définissons Q=4 S² L D. L'ensemble rationnel fini des fractions réduites a/b∈[0,1], b≤Q, contient **toutes les frontières possibles des décisions discrètes** dans ce calcul, pour toutes ses entrées respectant les bornes précédentes. Plus précisément, sur tout intervalle ouvert entre deux de ces fractions consécutives, le résultat relevé (indice entier, motif, forces, résilience, polarité) est constant à entrées et arbre fixés.

Preuve. Pour une différence d≠0, les ruptures de frac(dα) et de la distance normalisée δ=min(frac(dα),1−frac(dα)) sont aux points où dα est entier ou demi-entier, de dénominateur réduit ≤2|d|. Sur chaque intervalle ainsi obtenu, δ=a±dα, avec a entier. Le rapport d'interférence γ=z/M=σ_aσ_b(1−2δ) est donc affine de pente entière ±2d. Son signe ne change qu'aux mêmes frontières. Pour d=0 toutes ces expressions sont constantes.

Pour une occurrence d'évidence brute v=min(r_b,h_bj), l'évidence e=floor(v(1+γ)/2) est le plancher d'une expression à pente entière de magnitude v|d|. Ses franchissements d'entiers ont un dénominateur réduit ≤v|d| : la constante affine est entière car γ a une constante entière impaire. L'initialisation vide est indépendante de α. Pour l'effacement, la perte avant minimum est floor(v max(0,−γ)), à pente de magnitude ≤2v|d| et constante entière, donc les seuils ont dénominateur ≤2S D.

Pour l'écho avec N=|u|+|v|>0, C=c+ell≤N≤2L et R=r_a r_b≤S², le scalaire avant plancher est

    R (2N+(8+γ)C)/(10 S N).

Sur un intervalle géométrique il s'écrit (A+Bα)/(10 S N), avec A,B entiers, |B|=2R C |d|≤4 S² L D. Lorsqu'il franchit un entier, α=(10 S N k−A)/B, donc le dénominateur réduit ne dépasse pas Q. Si B=0 il est constant, y compris au seuil exact. Le cas N=0 est indépendant de la phase.

Ces ruptures couvrent toutes les décisions : seuil d'admission, confirmation, sélection et départages, renforcement, restitution, friction et moyennes ne dépendent ensuite que des quantités entières déjà fixées. Saturer ou prendre un minimum avec une force entière ne crée aucune nouvelle rupture. Une fois les résultats des sous-termes fixés dans l'intervalle, le même argument s'applique au nœud suivant. L'induction prouve la proposition.

Ce résultat est une borne suffisante, potentiellement très surestimée ; les fractions de dénominateur ≤Q ne sont pas toutes des transitions effectives. Aux frontières rationnelles, les décisions exactes peuvent différer et doivent être calculées explicitement. Les sorties physiques et les scores non arrondis ne sont pas en général constants sur les cellules. Pour les rationnels dans une cellule, l'identification de classes n'affecte pas les comparaisons entre indices relevés d'écart ≤D : une identification non triviale exigerait un dénominateur ≤D, exclu dans la cellule.

Conséquences : tout α irrationnel possède un voisinage où un calcul fini borné est exactement stable au niveau des registres discrets relevés. Pour un α irrationnel calculable, on dispose d'un procédé d'évaluation exacte : raffiner son enceinte rationnelle jusqu'à pouvoir isoler le côté de chaque seuil rationnel rencontré ; une égalité possible quand le coefficient de α est nul se décide arithmétiquement. Cette procédure termine sur tout calcul fini, mais n'a pas de borne uniforme de précision sur tous les irrationnels. Un réel arbitraire non calculable n'est pas un format d'entrée algorithmique.

En particulier π n'a pas de singularité de seuil propre sur un calcul fini de ce profil. Les modules M_j ci-dessus ont exactement la même coordonnée α ; ils ne sont pas seulement stables dans un voisinage, mais identiques pour tous les calculs décrits. L'étude des limites en arité et en résolution S demeure distincte.

## 6. Qualification (V)

Vérificateur JavaScript exécuté :
- 1258 profils rationnels non dégénérés, 108128 préfixes de calibration et 7830744 comparaisons de tables avec les copies réciproques.
- 197120 comparaisons de scalaires (évidence, perte avant minimum, résilience d'écho) pour des représentants physiques distincts, y compris les deux polarités et des valeurs proches des seuils.
- 392836 applications entre petits registres énumérées exhaustivement (tailles ≤6) : 106 morphismes surjectifs, dont 94 à cible non triviale, tous conformes à la classification.
- 6608 candidats de revêtement cyclique de tailles ≤32 contrôlés.
- 10000 préfixes de calibration de π, avec encadrement strict certifié par l'identité de Machin et les bornes alternées d'arctangente en rationnels BigInt. Aucun appel à une valeur flottante de π. C_10=6, C_100=63, C_1000=636, C_10000=6366.
- 12020 cellules de Farey pour S=1..3, L=1..2, D=1..2 ; 12436820 comparaisons de vecteurs de décisions entre deux points rationnels intérieurs par cellule.
- Toutes les assertions ont réussi.

Les tests scalaires ne constituent pas une énumération de toutes les transformations d'états complets ; leur extension aux termes complets repose sur la preuve de la section 5. Les entiers JS des tests finis sont dans leur plage exacte ; les bornes de π sont calculées en BigInt.

Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_noninteger_module_rigidity.js`.

Sources internes : [manuel 6.0](FEP_6.0_manuel.src.html), §§1–4 et 7.1 ; [registres et bassins](FEP_niveau1_modules_non_entiers_pas_unitaire.md), [spectres](FEP_niveau1_spectre_modules_non_entiers.md). Pas de revendication d'antériorité bibliographique.

Restent ouverts : classification fonctionnelle rationnelle hors des régimes de la PR63, spectres ponctuels des irrationnels, congruences hors famille, recherche des frontières effectives (plutôt que la grille suffisante), évaluation physique via RemoteOps, relecture indépendante. Aucun changement du PDF, du noyau officiel ni des checkpoints.

---

## PR65 — Texte source archivé

[PR65](https://github.com/Memorithm/FEP/pull/65) · [source immuable](https://github.com/Memorithm/FEP/blob/c68f0a0e4b6aad1f67a9e6293a0cc4e41d026aaa/docs/source/FEP_niveau1_congruences_modules_reels.md) · blob `750224c5db9368b24e0ca171edac18b382fa2994`.

# FEP — Simplicité des phases réelles et sous-magmas du régime répulsif

Référentiel ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1.
Extension expérimentale à pas unitaire, dans la continuité des PR61–64.
D : démonstration ; V : contrôle fini. Le PDF normatif et le noyau officiel ne sont pas modifiés par cette note.

## 1. Domaine

Poser M=|K|, α=frac(1/M). Dans les indices du registre engendré, F(i,j)=i+u(j−i), où u(d) est le signe de la direction du plus court arc de frac(dα) : +1 sur (0,1/2), −1 sur (1/2,1), 0 aux frontières. Les indices sont dans Z pour α irrationnel et Z/pZ pour α=q/p réduit. Par covariance, la translation et la réflexion sont des automorphismes. Les cas α=0 et α=1/2 sont des projections gauches de taille 1 et 2.

## 2. Classification intégrale des congruences (D)

Une congruence est une relation d'équivalence compatible avec F dans les deux arguments. Pour tous les registres irrationnels et tous les registres rationnels de taille p≥5, la phase est simple : seules l'égalité et la relation universelle sont des congruences.

Preuve. Supposons x~y distincts. Si u(y−x)≠0, la translation gauche F(x,·) donne x~x±1. Sinon y est l'antipode de x, possible seulement en taille paire ; appliquer F(x+1,·) à x et y donne deux sorties distantes de 2 car les directions sont opposées. Pour p≥6, une différence 2 n'est ni nulle ni antipodale ; le premier argument produit donc encore une paire adjacente. Le cas irrationnel ne possède aucun antipode dans le registre.

Il reste à montrer que toute paire adjacente équivalente engendre la relation universelle. Par translation et réflexion, prendre 0~1.

* Régime répulsif u(1)=−1 : F(0,0)=0~F(1,0)=2 ; F(0,1)=−1~F(1,1)=1. Par transitivité −1~0~1~2. Le même raisonnement s'applique à chaque paire adjacente atteinte et se propage à tout le registre.
* Régime attractif u(1)=+1 : si un b vérifie u(b)=u(b−1)=+1, on obtient F(0,b)=1~F(1,b)=2. Par réflexion autour de 1/2, on obtient aussi −1~0 ; la propagation est complète.
* Si α est irrationnel et attractif, la densité de frac(bα) fournit b dans la fenêtre α<frac(bα)<1/2, donc ce témoin existe.
* Si α=q/p réduit, attractif, q+1≤floor((p−1)/2) fournit un b tel que bq≡q+1 mod p, donc le même témoin. Le seul cas restant est q=floor((p−1)/2). Pour p≥5 et gcd(p,q)=1, on a u(2)=−1 et u(3)=+1 (directement par réduction de 2q et 3q modulo p ; le cas p=6 n'est pas copremier). Alors F(0,−1)=−1~F(1,−1)=2. Appliquer F(−1,·) donne −1~0 car F(−1,2)=0. Réflexion autour de 1/2 : 1~2. On peut à nouveau propager.

Cela prouve la simplicité sans limiter la taille ni supposer que le quotient appartienne à la famille FEP. Le résultat renforce donc la rigidité des seuls morphismes surjectifs de la PR64.

### Petits registres (D)

p=1 : une congruence. p=2 : deux congruences. p=3, q=1 : projection droite, toutes les cinq partitions sont compatibles. p=3, q=2 : phase affine −x−y ; le raisonnement répulsif sur une paire adjacente entraîne la relation universelle, donc deux congruences.

p=4, q=1 ou 3 : exactement cinq congruences : égalité, fusion de {0,2} seule, fusion de {1,3} seule, fusion des deux paires (parité), relation universelle. La compatibilité des deux fusions simples découle de la table : pour q=1, F conserve le premier indice si les parités sont égales, et retourne le second sinon ; pour q=3, même règle, mais le second est augmenté de 2 modulo 4 quand les parités diffèrent. Si une paire adjacente est fusionnée, la relation est universelle par l'argument répulsif (q=3), ou par 0~1 entraînant 0~2 via F(·,2), et 3~1 via F(·,3) (q=1).

Le quotient par la fusion des deux paires est une projection droite à deux éléments, et non la phase FEP à deux éléments (projection gauche). Les quotients par une seule paire ont trois éléments. En étiquetant A={0,2}, B={1}, C={3}, leurs tables sont :

q=1 :
| ⋆ | A | B | C |
|---|---|---|---|
| A | A | B | C |
| B | A | B | B |
| C | A | C | C |

q=3 :
| ⋆ | A | B | C |
|---|---|---|---|
| A | A | C | B |
| B | A | B | B |
| C | A | C | C |

Ces quotients ne font pas partie de la famille de phases cycliques à trois éléments : leurs translations gauches n'ont pas toutes la même taille d'image.

## 3. Sous-magmas du régime répulsif (D)

Supposons 1/2<α<1. Les seuls sous-magmas non vides sont :
- les singletons ;
- les paires antipodales, pour p pair ;
- le registre entier.

En effet, un sous-magma contenant une paire distincte non antipodale contient une paire adjacente, puisque F(x,y)=x±1. Or, si x et x+1 y appartiennent, F(x,x+1)=x−1 et F(x+1,x)=x+2. Par induction tous les indices appartiennent au sous-magma, même dans le registre infini. Si toutes les paires distinctes sont antipodales, le sous-magma a au plus deux éléments ; les paires antipodales sont effectivement fermées. Le résultat exclut en particulier toute méthode de dissociativité fondée sur un sous-magma ternaire propre dans ce régime, sauf le registre de taille 3 lui-même.

Pour les irrationnels répulsifs, la phase est donc simultanément simple, complètement dissociative (PR63) et sans sous-magma propre non trivial. Pour les irrationnels attractifs, tout sous-magma contenant deux phases distinctes contient au moins deux indices voisins ; des paires voisines sont fermées, mais la classification générale des sous-magmas attractifs n'est pas démontrée ici.

## 4. Conséquences pour π et le régime sous 1

La phase de π est simple, de même que celle de chaque copie π/(1+jπ), j≥1. Le résultat porte sur toutes les congruences de phase, pas seulement celles compatibles avec la structure cyclique. Il s'ensuit qu'aucune compression exacte de la phase de π vers un magma fini non trivial n'est possible par morphisme. Cela ne contredit pas les approximations rationnelles ou la stabilité des calculs bornés de la PR64 : ces dernières ne sont pas des quotients homomorphes globaux.

Sous 1, les modules 3/q avec q≡1 mod 3 sont exceptionnellement non simples (projection droite), tandis que q≡2 mod 3 donne la phase affine simple, mais non complètement dissociative. Les exceptions p=4 sont également non simples, malgré leur dissociativité complète. Ainsi simplicité, associativité et dissociativité sont des propriétés distinctes.

## 5. Qualification (V)

Exécution du vérificateur JavaScript avec arithmétique entière exacte sur le domaine testé :
- 1258 profils copremiers 3≤p≤64 ;
- 26620 congruences principales engendrées par chaque paire (0,d), 1≤d≤floor(p/2) ;
- 130157418 compatibilités de translations contrôlées dans l'algorithme de fermeture ;
- 582 témoins de propagation ordinaire et 45 cas arithmétiques exceptionnels attractifs ;
- 121337 sous-ensembles non vides testés dans les profils répulsifs p≤14 ;
- 22476 partitions énumérées sur p≤8 ;
- deux tables de quotients de taille 3 vérifiées pour toutes les paires.

Toutes les assertions ont réussi. L'énumération finie ne remplace pas la preuve universelle. Reproduction : node verification/FEP_6.0_niveau1_voies/verify_real_phase_congruences.js.

Sources internes : [spectre des modules non entiers](FEP_niveau1_spectre_modules_non_entiers.md), [rigidité des modules réels](FEP_niveau1_rigidite_modules_reels.md), [manuel 6.0](FEP_6.0_manuel.src.html). Relecture indépendante, recherche d'antériorité, qualification distante et intégration éditoriale au manuel restent nécessaires. Le programme des modules rationnels et les axes F₂, structures ternaires, factorielles, et états complets restent actifs.

---

## PR68 — Texte source archivé

[PR68](https://github.com/Memorithm/FEP/pull/68) · [source immuable](https://github.com/Memorithm/FEP/blob/c68f0a0e4b6aad1f67a9e6293a0cc4e41d026aaa/docs/source/FEP_niveau1_sous_magmas_modules_reels.md) · blob `3a9a0b286aefe4400745256f4b97f35f0b39001f`.

# FEP — Classification des sous-magmas attractifs et rang de génération

Référentiel : ZEKRITI TAREK. Extension expérimentale à pas unitaire, dans la continuité des PR61–65. D : démonstration ; V : vérification finie. Le noyau normatif est inchangé.

## 1. Notations (D)

M=|K|>0, α=frac(1/M). Le registre minimal est I=Z si α est irrationnel, et I=Z/pZ si α=q/p est réduit. Dans ces indices, F(x,y)=x+u(y−x), avec u(d)=ε(frac(dα)), ε=+1 sur (0,1/2), −1 sur (1/2,1), 0 aux frontières. La valeur de u est impaire. Les cas α=0 et α=1/2 sont des projections gauches de taille 1 et 2 : toute partie non vide est fermée.

Pour 0<α<1/2, poser h=floor(1/(2α))+1. Alors u(d)≥0 pour 1≤d<h et u(h)=−1, puisque 1/2<hα≤1/2+α<1. Un intervalle d'indices de longueur l désigne l indices consécutifs (cycliques dans le cas fini). Il ne s'agit pas d'un arc physique dans l'ordre des phases normalisées.

## 2. Théorème de classification (D)

En régime attractif, les seuls sous-magmas non vides sont :
- les intervalles d'indices de longueur 1 à h ;
- les paires antipodales, si p est pair ;
- le registre entier.

Preuve. Un intervalle de longueur ≤h est fermé : pour x<y dans son relèvement, u(y−x) est 0 ou +1 ; les deux produits restent dans l'intervalle. Une paire antipodale est fermée car u=0. Si un sous-magma contient un intervalle de longueur ≥h+1, appliquer F à son extrémité gauche et à l'indice situé h positions à droite donne le voisin extérieur gauche ; symétriquement l'extrémité droite produit son voisin extérieur droit. En répétant, tout le registre est engendré. Dans le cas fini on s'arrête dès que le cycle est couvert.

Tout sous-magma propre se décompose donc en composantes maximales d'indices consécutifs de longueur ≤h. Dans Z, elles sont toutes finies par la borne précédente. Soient a et b les extrémités gauches de deux composantes distinctes. Ni a−1 ni b−1 n'appartiennent au sous-magma ; F(a,b) et F(b,a) imposent simultanément u(b−a)≥0 et u(a−b)≥0, donc u(b−a)=0. Pour a≠b, cela exige un antipode, impossible dans le registre irrationnel et possible uniquement pour p pair avec b=a+p/2. Il ne peut donc y avoir plus de deux composantes. Si l'une contient au moins deux indices, par exemple b,b+1, alors u(b+1−a)=−u(1)=−1, donc F(a,b+1)=a−1, contradiction. La seule possibilité disjointe est ainsi une paire antipodale. Cela achève la preuve.

En régime répulsif, la PR65 donne la même liste avec h=1 : un singleton, une paire antipodale ou le registre entier. En effet toute paire non antipodale produit une paire voisine, et une telle paire s'étend des deux côtés.

## 3. Dénombrements et fermeture à deux générateurs (D)

Pour p≥3, poser h=floor(p/(2q))+1 si 2q<p, h=1 si 2q>p. Le nombre de sous-magmas non vides est exactement

    N(p,q)=1+p h+[p pair] p/2.

En effet h<p, chaque longueur d'intervalle donne p ensembles distincts ; les p/2 paires antipodales sont disjointes de cette famille et le registre entier ajoute un élément. Pour p=1,2 il y a respectivement 1 et 3 sous-magmas non vides.

Pour deux indices distincts x,y, soit d leur distance cyclique dans l'ordre des indices (min(|x−y|,p−|x−y|) après réduction), ou |x−y| dans Z. Leur fermeture est :
- la paire elle-même si elle est antipodale ;
- l'intervalle court de longueur d+1 si d<h et si la paire n'est pas antipodale ;
- le registre entier sinon.

Preuve : dans le deuxième cas, u(k)=+1 pour 1≤k≤d (le seul zéro positif possible est l'antipode exclu) ; depuis l'extrémité gauche, les produits successifs avec la droite créent tous les indices intermédiaires. Dans le dernier cas, aucune des parties propres classifiées ne contient simultanément les deux indices. En régime répulsif, h=1, donc tout couple non antipodal engendre le registre.

Le nombre de paires non ordonnées qui engendrent le registre fini est

    G(p,q)=p((p−1)/2 − min(h−1,floor((p−1)/2))) − [p pair] p/2.

L'expression est entière : les classes de distances strictement inférieures à p/2 ont chacune p paires, et l'antipode en a p/2. Les deux catégories de paires non génératrices ne se recouvrent pas.

Pour un ensemble arbitraire, sa fermeture est l'intersection des sous-magmas de la liste qui le contiennent. En particulier, dans le registre irrationnel attractif, un ensemble non vide borné engendre l'intervalle entre ses indices extrêmes si leur écart est <h, et tout I sinon ; tout ensemble non borné engendre I.

## 4. Rang de génération minimal (D)

Le rang est la taille minimale d'un ensemble générateur non vide. Pour p=1,2 il vaut p. Pour un registre irrationnel il vaut 2 (choisir deux indices à distance h en régime attractif, deux voisins en régime répulsif). Pour p≥3 :

    rang=2 si 2q>p ou q≥2 ;
    rang=3 si q=1 et p≠4 ;
    rang=4 si (p,q)=(4,1).

Ici q est le numérateur réduit de α, et non le dénominateur d'un représentant quelconque de M.

Preuve : le régime répulsif possède un couple voisin générateur. Dans le régime attractif q≥2, p≥5 et h≤floor((p−1)/2), donc un couple de distance h est non antipodal et générateur. Pour q=1, h=floor(p/2)+1 : tout couple est contenu dans un intervalle propre ou constitue une paire antipodale. Pour p impair ≥3 et p pair ≥6, les trois indices 0,floor(p/3),floor(2p/3) ont des lacunes circulaires successives de longueur au plus ceil(p/3). Cette borne est strictement inférieure à p−h+1 (directement pour p=3,5,6 ; puis par les inégalités entières). Pour être contenu dans un intervalle de longueur h, un ensemble doit avoir une lacune circulaire ≥p−h+1 ; nos trois indices n'en ont pas, donc ils engendrent I. Pour p=4 et q=1, tout triplet est un intervalle de longueur 3=h : seul l'ensemble complet engendre le registre.

## 5. Conséquences pour π et les modules sous l'unité (D)

À M=π, α=1/π appartient à (1/4,1/3), donc h=2. Les seuls sous-magmas propres non vides sont les singletons et les paires d'indices voisins. Ainsi {0,1} est fermé (projection droite), tandis que {0,2} engendre tout H_π, ensemble infini dénombrable dense dans R/πZ. Le même résultat vaut pour tout M irrationnel de (3,4) et pour les copies M_j=π/(1+jπ), j≥1, ainsi que leurs opposés.

Pour M<1, α=frac(1/M) peut parcourir toutes les valeurs de [0,1). Les fenêtres attractives où h=m≥2 sont 1/(2m)<α≤1/(2(m−1)), avec α<1/2. À la borne haute, un antipode peut exister. Le régime répulsif a h=1. Les projections dégénérées α=0,1/2 sont séparées. Toute taille maximale finie d'intervalle propre h≥2 est donc réalisable pour des modules irrationnels arbitrairement proches de zéro. Les distances physiques ne sont pas les distances d'indices.

Exemple de propagation à π : u(2)=−1. En partant de {0,2}, les produits F(0,2)=−1 et F(2,0)=3 donnent deux voisins extérieurs. Puis F(−1,0)=0 et F(0,2)=−1 restent connus, tandis que F(−1,2)=−2 (u(3)=−1) et F(3,0)=4. La fermeture est néanmoins certifiée par le théorème ci-dessus, pas par quelques itérations.

![Fermeture synchrone à π](../figures/FEP_generation_pi.svg)

Figure — Itérations synchrones depuis {0,2} : t=1 {−1,0,2,3} ; t=2 {−2,−1,0,2,3,4} ; t=3 [−3,5] ; t=4 [−4,6] ; t=5 [−5,7]. Les signes de direction de cette figure sont stables sur l'encadrement rationnel 333/106 < π < 355/113 ; il ne s'agit pas d'une preuve par simulation de la fermeture infinie.

### Loi exacte de croissance synchrone (D)

Pour tout α∈(1/4,1/3), dans le registre d'indices Z, poser S_0={0,2} et S_(t+1)=S_t ∪ {F(x,y):x,y∈S_t}. Les signes u(1)=+1, u(2)=u(3)=−1 et u(4)=+1 suffisent. À t=1, on obtient {−1,0,2,3} ; à t=2, {−2,−1,0,2,3,4}. Le trou 1 est rempli à t=3 par F(0,4)=1, et les extrémités −3 et 5 sont produites par F(−2,0) et F(4,2). Ainsi S_3=[−3,5]. Une fois cet intervalle complet, chaque itération peut gagner au plus un indice à chaque extrémité et gagne effectivement les deux, par les paires d'écart 2. Par induction :

    S_t=[−t,t+2], |S_t|=2t+3, pour t≥3.

Le résultat est exact à π et dans tout le voisinage irrationnel 3<M<4. Dans un registre rationnel dont α appartient à cette fenêtre, la même formule s'applique à l'image modulo p du relèvement sur Z ; elle implique saturation du registre au plus à t=max(3,ceil((p−3)/2)). En effet la réduction modulo p est un homomorphisme pour cette valeur rationnelle de α et commute avec la fermeture synchrone. La preuve ne suppose pas de discrétisation numérique de π.

## 6. Qualification et limites

Vérificateur JavaScript exact (arithmétique entière, masques BigInt) : 1 258 profils copremiers 3≤p≤64 ; 242 674 sous-ensembles non vides p≤14 ; 52 806 fermetures de couples (0,d) ; 159 069 intervalles candidats ; 9 234 fermetures de sous-ensembles p≤10 ; 1 258 rangs (1 196 de rang 2, 61 de rang 3, 1 de rang 4). Toutes les assertions ont réussi. En complément, 32 itérations synchrones à π et 47 877 produits ont été contrôlés par les bornes rationnelles 113/355 < 1/π < 106/333 ; les signes sont séparés par des comparaisons de petits entiers exacts. L'irrationnel est couvert par la preuve, non par une énumération finie.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_real_phase_submagmas.js.

Source de la loi et du cas répulsif : [PR65](https://github.com/Memorithm/FEP/pull/65) ; [rigidité des modules réels](FEP_niveau1_rigidite_modules_reels.md). La classification est celle de la phase saturée sur le registre minimal, pas des sous-algèbres d'états complets. Relecture indépendante, antériorité bibliographique, qualification distante et rendu du manuel illustré restent à établir.

---

## PR69 — Texte source archivé

[PR69](https://github.com/Memorithm/FEP/pull/69) · [source immuable](https://github.com/Memorithm/FEP/blob/c68f0a0e4b6aad1f67a9e6293a0cc4e41d026aaa/docs/source/FEP_niveau1_croissance_synchrone_modules_reels.md) · blob `7533c2c43f41c00f07416b46da4ab6119f177b3f`.

# FEP — Loi exacte de croissance synchrone et récurrence des couples

Référentiel ZEKRITI TAREK. Extension expérimentale à pas unitaire, prolongeant PR68. D : démonstration ; V : vérification finie. Le noyau normatif est inchangé.

## 1. Cadre

M=|K|>0, α=frac(1/M), u(d)=ε(frac(dα)), ε=+1 sur (0,1/2), −1 sur (1/2,1), 0 aux frontières. La loi relevée sur Z est F(x,y)=x+u(y−x). Le registre minimal est Z pour α irrationnel ; pour α=q/p réduit, le registre minimal est Z/pZ et la réduction modulo p commute avec F et avec chaque étape de fermeture. Les résultats sur Z ne sont donc pas des cardinalités du registre fini après repliement.

Poser S_0={0,d}, d entier positif, et S_(t+1)=S_t ∪ F(S_t,S_t). Le temps est le nombre de rondes synchrones ; toutes les nouvelles valeurs d'une ronde ne sont utilisables qu'à la ronde suivante.

## 2. Récurrence exacte à deux intervalles (D)

Pour tout α et d, S_t est invariant par réflexion x↦d−x. Avant la jonction des deux composantes, il s'écrit

    S_t=[a,b] ∪ [d−b,d−a], a≤0≤b, 2b<d−1,

avec a=b=0 initialement. Les intervalles désignent ici des ensembles d'indices entiers.

Noter ℓ=b−a+1. Posons trois prédicats :
- N : il existe j dans [1,ℓ−1] tel que u(j)=−1 ;
- E : il existe j dans [d−a−b,d−2a] tel que u(j)=−1 ;
- I : il existe j dans [d−2b,d−a−b] tel que u(j)=+1.

La ronde suivante a les extrémités

    a'=a−1_(N ou E),  b'=b+1_(N ou I).

Preuve : tout produit est à distance au plus 1 de son premier argument. Seuls les deux voisins extérieurs de chaque composante peuvent être ajoutés. À l'extrémité gauche a, la condition de déplacement vers a−1 est exactement l'existence d'une direction négative, interne ou issue de la composante droite ; c'est N ou E. À l'extrémité b, la condition de déplacement vers b+1 est N (par imparité de u) ou I. La réflexion donne les deux autres voisins. Cette argumentation inclut le cas où les deux nouveaux voisins intérieurs coïncident et ferme la récurrence par induction. Lorsque 2b'≥d−1, l'ensemble est l'intervalle [a',d−a'].

Après jonction, avec longueur L=d−2a+1, l'intervalle reste inchangé s'il n'existe aucun j∈[1,L−1] avec u(j)=−1 ; sinon a diminue de 1 et les deux extrémités gagnent exactement un indice par ronde. Aucun trou intérieur ne peut apparaître.

## 3. Temps de jonction : borne générale irrationnelle (D)

En régime attractif poser h=floor(1/(2α))+1 ; en régime répulsif poser h=1. On a u(h)=−1 et u(j)=+1 pour 1≤j<h dans le cas irrationnel attractif.

Si d<h, la fermeture est l'intervalle [0,d], atteint exactement à floor(d/2) rondes : les deux extrémités intérieures progressent à chaque ronde, sans expansion extérieure. Si d≥h, PR68 montre que le couple engendre Z. Tant qu'il reste deux composantes, chaque ronde accroît la taille de chacune d'au moins une unité : sinon la symétrie rend l'ensemble stationnaire, ce qui contredirait la classification des sous-magmas propres. Après au plus h rondes non jointes, chaque composante possède au moins h+1 indices. Le prédicat N est alors vrai et les deux fronts intérieurs avancent à chaque ronde jusqu'à la jonction. Il faut au total au plus floor(d/2) avances intérieures. Donc

    τ(d) ≤ h+floor(d/2).

Une fois joint, l'intervalle contient [0,d] et s'étend de deux indices exactement à chaque ronde. Pour d=1 la jonction est déjà réalisée à t=0. Cette borne est suffisante, non prétendue optimale pour d arbitraire. Dans le régime répulsif tout couple distinct est générateur.

## 4. Couple générateur de distance minimale : formule fermée (D)

Supposons 0<α<1/2 et 1/α non entier. Cette hypothèse comprend les irrationnels et les rationnels réduits α=q/p avec q≥2. Partir de d=h. Définir

    r=floor(1/α)+1, k=r−h,
    e=1 si r=2h−1 et 2(3h−2)α≤3, sinon e=0,
    τ=k+floor(h/2).

On a r∈{2h−1,2h}. La loi exacte est

    a_t=−t+e·1_(t>k), b_t=max(0,t−k),
    S_t=[a_t,b_t] ∪ [h−b_t,h−a_t]    si t<τ,
    S_t=[−t+e,h+t−e]                 si t≥τ.

La valeur e indique une unique ronde sans progression extérieure. Elle ne modifie pas τ pour h,r fixés.

Preuve. Comme 1/α est non entier, u(j)=−1 pour h≤j<r et u(r)=+1. En effet h est le premier entier strictement au-delà de 1/(2α), et r le premier strictement au-delà de 1/α ; rα<1+α<3/2. Pour t<k, l'hypothèse a=−t,b=0 donne ℓ=t+1≤h. Le prédicat interne N est faux, I est faux car les distances intérieures [h,h+t] sont négatives, E est vrai car h+t<r. Ainsi a décroît, b reste nul, jusqu'à t=k inclus.

À t=k, I est vrai car r=h+k. Si r=2h, alors k=h, N est vrai : les deux fronts avancent. Si r=2h−1, alors k=h−1 et N est faux ; E examine [r,3h−2]. Sur cette fenêtre, 1<jα<2, et la première direction négative après r apparaît exactement lorsque (3h−2)α>3/2. À égalité la direction vaut zéro, donc E reste faux. Cela donne précisément e. Après cette ronde, si les deux composantes sont encore disjointes, leur longueur est au moins h+1, même avec e=1. Dès lors N reste vrai et les deux fronts progressent jusqu'à la jonction.

La jonction est équivalente à 2b≥h−1, soit b≥floor(h/2). Elle a donc lieu exactement à τ. À la jonction la longueur est au moins h+1 ; elle croît ensuite de 2 par ronde selon le §2. Cela achève la preuve.

## 5. Diagramme des régimes (D)

Pour chaque h≥2, la bande attractive 1/(2h)<α<1/(2h−2), hors les α=1/n, se décompose en trois sous-régimes :

| Fenêtre de α | k | e |
|---|---:|---:|
| 1/(2h)<α<1/(2h−1) | h | 0 |
| 1/(2h−1)<α≤3/(2(3h−2)) | h−1 | 1 |
| 3/(2(3h−2))<α<1/(2h−2) | h−1 | 0 |

Les extrémités α=1/n ne relèvent pas de ce théorème ; le registre fini correspondant exige une analyse distincte. À la frontière intermédiaire, le signe nul est explicitement traité. Pour t≥τ, le cardinal relevé est exactement 2t+h+1−2e. Le taux asymptotique est universel (2), mais la durée transitoire et l'extension finale présentent des discontinuités rationnelles. Pour les modules signés, α dépend de |K| ; les copies réciproques de PR64 héritent du même comportement.

À π, α=1/π, h=2, r=4, k=2, e=0, τ=3, en accord avec PR68. Les irrationnels de (3,4) donnent ce même régime. Pour h=2, la transition suivante apparaît à α=1/3, puis α=3/8 : dans (1/3,3/8], τ=2 et e=1, alors que dans (3/8,1/2), τ=2 et e=0. La borne 3/8 est incluse dans le régime avec retard extérieur.

![Trois régimes de croissance](../figures/FEP_croissance_synchrone.svg)

Figure : comparaison de trois valeurs rationnelles de α sur le relèvement entier. À α=2/7, τ=3,e=0 ; à α=4/11, τ=2,e=1 ; à α=2/5, τ=2,e=0. Les classes du registre fini sont les images de ces indices modulo p, et peuvent coïncider.

## 6. Vérification exacte (V)

Le vérificateur JS utilise uniquement des résidus entiers pour les directions. Il compare la formule fermée à l'énumération de tous les produits, et compare indépendamment le relèvement au calcul direct modulo p. Sur 1 423 profils copremiers 5≤p≤100, 2≤q<p/2 : 12 502 rondes, 3 953 491 produits du relèvement, 12 502 comparaisons de projections, 239 profils e=1, 880 profils r=2h−1 et 543 profils r=2h ; τ maximal observé 37. Le contrôle distinct de la récurrence générale couvre 322 profils 3≤p≤32, toutes les distances initiales 1..20, soit 6 440 couples, 83 720 rondes et 27 176 751 produits. Toutes les assertions ont réussi lors de l'exécution dans le moteur JavaScript. Les tests ne sont pas une preuve par simulation des énoncés irrationnels.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_synchronous_phase_growth.js

Sources internes : [PR68](https://github.com/Memorithm/FEP/pull/68), [classification des sous-magmas](FEP_niveau1_sous_magmas_modules_reels.md), [rigidité](FEP_niveau1_rigidite_modules_reels.md). Les énoncés portent exclusivement sur la phase à pas unitaire et la fermeture synchrone ; aucune généralisation aux états complets ou à un autre pas n'est établie. Relecture indépendante, antériorité bibliographique et rejeu distant restent ouverts.

---

## PR70 — Texte source archivé

[PR70](https://github.com/Memorithm/FEP/pull/70) · [source immuable](https://github.com/Memorithm/FEP/blob/c68f0a0e4b6aad1f67a9e6293a0cc4e41d026aaa/docs/source/FEP_niveau1_saturation_singularites_reciproques.md) · blob `197a281c34ddaaa36745d8fd1d9eae59e5e9b3e7`.

# FEP — Temps de saturation rationnelle et singularités réciproques près de zéro

Référentiel ZEKRITI TAREK. Extension expérimentale à pas unitaire, dans la continuité des PR64, PR68 et PR69. D : démonstration ; V : vérification finie. Le noyau normatif est inchangé.

## 1. Cadre et simplification exacte (D)

M=|K|>0, α=frac(1/M). On étudie 0<α<1/2 et 1/α non entier, c'est-à-dire tous les irrationnels attractifs et les rationnels réduits α=q/p avec q≥2. On part du couple minimal générateur {0,h}, où h=floor(1/(2α))+1. Sur le relèvement entier, S_(t+1)=S_t ∪ F(S_t,S_t), F(x,y)=x+ε(frac((y−x)α)). Le temps de jonction τ de PR69 est r−h+floor(h/2), avec r=floor(1/α)+1. Poser n=floor(1/α). Puisque h=floor(n/2)+1, la réduction selon n modulo 4 donne :

| n | τ |
|---|---|
| 4j | 3j |
| 4j+1 | 3j+1 |
| 4j+2 | 3j+2 |
| 4j+3 | 3j+3 |

Ainsi τ=ceil(3n/4) exactement. En particulier

    3/(4α)−3/4 < τ < 3/(4α)+1,
    lim_(α→0+) ατ=3/4.

Les limites sont prises dans le domaine du théorème ; elles ne s'étendent pas aux modules de projection dégénérés.

## 2. Saturation exacte du registre fini (D)

Pour α=q/p réduit, 2≤q<p/2, reprendre h, r, k=r−h et e∈{0,1} de PR69, avec e=1 si r=2h−1 et 2(3h−2)q≤3p, sinon e=0. Poser a_t=−t+e·1_(t>k), b_t=max(0,t−k). Pour t<τ, les deux intervalles relevés sont [a_t,b_t] et [h−b_t,h−a_t]. Leur longueur commune est ℓ=b_t−a_t+1 et l'écart de leurs origines est D=h−a_t−b_t. On a ℓ<D et 0<D≤r<p. En effet 2b_t<h−1 avant la jonction et D≤h+k=r≤floor(p/2)+1<p.

Après réduction modulo p et translation de l'origine, les deux arcs sont [0,ℓ−1] et [D,D+ℓ−1] modulo p. Seul le second peut franchir p et chevaucher le premier. Le chevauchement est exactement max(0,ℓ−(p−D)). Il reste toujours le trou [ℓ,D−1], non vide. Le cardinal exact du registre engendré après t rondes est donc

    C_t=2ℓ−max(0,ℓ−(p−D))               si t<τ,
    C_t=min(p,2t+h+1−2e)                si t≥τ.

La seconde formule suit de l'intervalle continu [−t+e,h+t−e] de PR69. La couverture complète du cycle est impossible avant τ, même lorsque les deux arcs se chevauchent à travers l'origine. On obtient le premier temps de saturation exact :

    T_sat=max(τ,ceil((p−h−1+2e)/2)).

Ce temps dépend du numérateur p du module M=p/(mp+q), pas uniquement de α en tant que valeur approchée. Les cas α=1/p (rang minimal 3 ou 4), α=0 et α=1/2 sont exclus. Le résultat ne signifie pas que les termes de hauteur t sans union cumulative ont la même cardinalité.

Exemples pour h=2 : α=2/7 donne τ=3, e=0, T_sat=3 ; α=4/11 donne τ=2, e=1, T_sat=5 ; α=2/5 donne τ=2, e=0, T_sat=2. Pour α=113/355 (M=355/113), τ=3, e=0, T_sat=176. Pour K=π, le registre n'est jamais couvert en un temps fini.

## 3. Cellules réciproques et singularités (D)

Pour chaque entier N≥1, la cellule 1/(N+1)<M<1/N s'écrit M=1/(N+α), 0<α<1. Dans sa portion attractive α<1/2, le temps τ tend vers l'infini quand M approche 1/N par valeurs inférieures, hors les valeurs exclues. Si δ=1/N−M, alors α=Nδ/M, donc

    lim_(M→(1/N)^−) δ τ = 3/(4N²).

Le point M=1/N lui-même est un registre à une phase (projection gauche), et non un processus de génération lente. La divergence concerne des modules voisins dont la distance minimale génératrice h augmente. Elle n'affirme pas qu'une paire fixe de deux indices voit son temps diverger : cette paire peut devenir confinée lorsque h>d.

La limite M→0 n'impose aucune limite à τ. Pour tout α_0 irrationnel attractif fixé, M_N=1/(N+α_0) tend vers zéro avec un τ constant, par les isomorphismes de PR64. À l'inverse, prendre α_N=1/(A_N+√2), A_N entier≥1. Alors M_N=1/(N+α_N) et τ_N=ceil(3(A_N+1)/4). En choisissant librement A_N, le temps peut croître arbitrairement vite par rapport à N, donc il n'existe pas de borne universelle dépendant seulement de la cellule N. Toutes les valeurs entières τ≥2 sont réalisables dans chaque cellule par un choix irrationnel de α. Les mêmes résultats valent pour K=−M. Le cas K=0 n'est pas assimilé à ces limites.

## 4. Distribution géométrique des temps (D)

On introduit une mesure d'étude explicite, non une fréquence physique : M uniforme pour la mesure de Lebesgue sur une cellule réciproque, conditionnellement à son régime attractif. Les paramètres rationnels exclus forment un ensemble de mesure nulle.

Pour un entier T≥2, poser L_T=floor(4(T−1)/3)+1. Comme τ=ceil(3floor(1/α)/4), la condition τ≥T est équivalente à α<1/L_T dans le domaine du théorème. Sous α uniforme sur (0,1/2), sa probabilité est 2/L_T.

Sous M uniforme sur C_N=(1/(N+1),1/N), la longueur correspondant à 0<α<x est 1/N−1/(N+x)=x/[N(N+x)]. La longueur de C_N est 1/[N(N+1)]. Ainsi la fonction de répartition de α est

    P_N(α<x)=(N+1)x/(N+x),   0≤x≤1.

La masse attractive vaut (N+1)/(2N+1). Conditionnellement à l'attraction, la queue exacte est

    P_N(τ≥T | attractif)=(2N+1)/(N L_T+1).

À N fixé, cette quantité est asymptotiquement 3(2N+1)/(4NT) ; la somme des queues diverge. L'espérance de τ est donc infinie sous cette mesure, bien que chaque module admissible ait un temps fini. L'espérance tronquée E[min(τ,B)] est égale à 3(2N+1)/(4N) log B+O_N(1) lorsque B→∞, par comparaison de la somme des queues à la série harmonique.

Pour M uniforme sur (0,1/N), les cellules C_m, m≥N, forment une partition à des points près. La répartition globale est une moyenne pondérée des répartitions de cellules. Comme 0≤P_m(α<x)−x=x(1−x)/(m+x)≤1/(4N), α converge en loi vers l'uniforme (0,1) quand N→∞, avec borne uniforme explicite sur les fonctions de répartition. Conditionnellement à l'attraction, on a

    2/L_T ≤ P(τ≥T | attractif, 0<M<1/N) ≤ (2N+1)/(N L_T+1).

En particulier la queue limite est 2/L_T ~ 3/(2T) et l'espérance est infinie dans tout voisinage (0,1/N). L'infinité de la moyenne ne résulte ni d'une simulation ni d'une hypothèse de chaos. Elle est une conséquence de la géométrie des cellules réciproques et de la loi de jonction de PR69.

![Temps transitoires et cellules réciproques](../figures/FEP_singularites_reciproques.svg)

Figure : escaliers exacts de τ pour α non réciproque entier, et queue conditionnelle de la mesure uniforme en M pour N=1, N=4 et la limite N→∞. Le graphe représente des valeurs mathématiques, pas des données physiques. Les valeurs exclues aux points α=1/n ne sont pas interpolées.

## 5. Vérification exacte (V)

Le vérificateur JS confronte les cardinalités et premiers temps de saturation à l'énumération directe de tous les produits modulo p : 2 384 profils copremiers 5≤p≤128 et 2≤q<p/2, 98 543 rondes, 334 211 169 produits, 12 167 états pré-jonction non saturés, 63 profils saturant à la jonction, 402 profils avec e=1. Les seuils de queue sont vérifiés sur 2 724 points rationnels admissibles (171 612 comparaisons), et 3 968 bornes de masse de cellule. Toutes les assertions ont réussi dans le moteur JavaScript ; les preuves analytiques ne dépendent pas de ces bornes d'énumération.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_zero_limit_saturation.js

Sources internes : [PR69](https://github.com/Memorithm/FEP/pull/69), [PR68](https://github.com/Memorithm/FEP/pull/68), [PR64](https://github.com/Memorithm/FEP/pull/64). Portée : phase saturée, pas unitaire et fermeture synchrone cumulative. La mesure uniforme est un choix mathématique explicite. Relecture indépendante, antériorité bibliographique et qualification distante restent ouvertes. Les lois normatives et les autres axes de recherche demeurent inchangés.

---

## PR71 — Texte source archivé

[PR71](https://github.com/Memorithm/FEP/pull/71) · [source immuable](https://github.com/Memorithm/FEP/blob/c68f0a0e4b6aad1f67a9e6293a0cc4e41d026aaa/docs/source/FEP_niveau1_statistiques_delais_rationnels.md) · blob `934721d99fe03646b3066eef70d91b0eec6721f6`.

# FEP — Arithmétique des délais dans les registres rationnels

Référentiel ZEKRITI TAREK. Extension expérimentale à pas unitaire, dans la continuité des PR68–70. D : démonstration ; V : vérification finie. Le noyau normatif est inchangé.

## 1. Cadre et saturation à la jonction (D)

Étudier les fractions réduites α=q/p, 2≤q<p/2. Le module M=p/(mp+q), m entier non négatif, possède p phases et le même α pour tout m. Pour m≥1, M<1. L'opposé K=−M conserve les résultats. On part du couple minimal {0,h}, n=floor(p/q), h=floor(n/2)+1, r=n+1, τ=ceil(3n/4). Le paramètre e∈{0,1} est celui de PR69. Le temps de saturation T_sat de PR70 vaut max(τ,ceil((p−h−1+2e)/2)).

Théorème : T_sat=τ si et seulement si q=2 ou (p,q)=(7,3).

Preuve : la longueur de l'intervalle relevé à la jonction est
    L=2τ+h+1−2e=2n+3−(h mod 2)−2e.
La condition de saturation est p≤L. Pour q=2, p=2n+1 et e=0 : si n impair, r=2h, sinon n=2j, p=4j+1 et 2(3h−2)q=12j+4>3p=12j+3. Donc L≥2n+2>p.
Pour q≥3, p≥qn+1≥3n+1. Si n≥3, 3n+1>2n+3≥L. Si n=2, L≤7, d'où seul p=7,q=3 est possible. Il donne h=2,e=0,τ=2,L=7. Cela clôt la classification.

## 2. Ensemble de profils bornés (D)

Soit P≥5 entier. Choisir uniformément une fraction réduite du domaine
    A_P={(p,q): p≤P, 2≤q<p/2, gcd(p,q)=1}.
C'est une mesure de comptage sur les profils de phase, distincte de la mesure de Lebesgue en M utilisée dans PR70. Elle ne pondère pas les copies réciproques. On note E_P et Pr_P les moyennes et probabilités de comptage.

Le cardinal est
    |A_P|=(1/2) Σ_(p=3)^P φ(p) − (P−2),
où φ est l'indicatrice d'Euler. Pour p≥3, la symétrie q↦p−q partage les φ(p) résidus inversibles en deux moitiés strictes ; retirer q=1 donne la formule. On a
    |A_P|=3P²/(2π²)+O(P log P).

Plus généralement, pour 0<x≤1/2, compter les profils q/p<x. Introduire la fonction de Möbius μ et utiliser 1_(gcd(p,q)=1)=Σ_(d|p,d|q) μ(d). Sans retirer q=1, le comptage devient Σ_(d≤P) μ(d) Σ_(a≤P/d)(ceil(xa)−1). La somme intérieure vaut x(P/d)²/2+O(P/d), uniformément en x. La série Σ μ(d)/d²=1/ζ(2)=6/π² suit du produit eulérien absolument convergent. Le remplacement de la somme tronquée par cette série coûte O(P), et les erreurs intérieures totalisent O(P log P). Retirer q=1 coûte O(P). Ainsi le comptage est 3xP²/π²+O(P log P) uniformément en x, d'où la convergence en loi de α vers l'uniforme (0,1/2), avec erreur uniforme O(log P/P).

## 3. Queue exacte et coupure maximale (D)

Pour T≥2 entier, L_T=floor(4(T−1)/3)+1. La condition τ≥T est équivalente à p>L_T q (l'égalité est exclue puisque q≥2 et gcd(p,q)=1). Le nombre exact de profils au-dessus du seuil est
    A_P(T)=Σ_(q=2)^floor((P−1)/L_T) Σ_(d|q) μ(d)(floor(P/d)−L_T q/d).
C'est le comptage des p multiples de d dans (L_T q,P]. Pour T=2, il redonne |A_P|.

Par le §2,
    Pr_P(τ≥T)=2/L_T+O(log P/P),
uniformément en T≥2. L'erreur relative tend vers zéro si T=o(P/log P). La distribution limite est identique à la limite géométrique de PR70, mais le mécanisme de sélection est ici le comptage de fractions primitives.

Le délai maximal exact vaut
    τ_max(P)=ceil(3 floor((P−1)/2)/4).
Le plus grand p impair ≤P, associé à q=2, atteint n=floor((P−1)/2). Aucun profil q≥2 ne dépasse ce n (si P est pair, q=2 ne permet pas p=P, et q≥3 implique n≤floor(P/3)). Le maximum est donc obtenu, sans affirmer l'unicité de tous les profils maximisants.

Le nombre de profils saturant à la jonction est floor((P−1)/2)−1+[P≥7], par le §1. Leur proportion tend vers zéro.

## 4. Moyenne et moments (D)

Noter W_P=Σ_((p,q)∈A_P) p/q. Pour q fixé, Σ_(p≤P,gcd(p,q)=1) p=P²φ(q)/(2q)+O(P d(q)), où d(q) est le nombre de diviseurs. Cette formule découle de l'inclusion-exclusion et de la somme des multiples de chaque diviseur. Retirer p≤2q coûte au plus O(q²) avant division par q. En sommant pour 2≤q≤P/2 :
    W_P=(P²/2) Σ_(2≤q≤P/2) φ(q)/q² + O(P²+P log² P).
On utilise Σ_(q≤X) d(q)/q=O(log² X), par la somme double sur les factorisations q=ab. Or φ(q)/q=Σ_(d|q) μ(d)/d, donc
    Σ_(q≤X) φ(q)/q²=Σ_(d≤X) μ(d)/d² H_floor(X/d)
                          =(6/π²) log X+O(1).
Ici H_j=Σ_(i=1)^j 1/i, H_j=log j+O(1), et la convergence de Σ log(d)/d² justifie l'erreur bornée. Diviser par |A_P| donne E_P[p/q]=2 log P+O(1). Comme τ=3p/(4q)+O(1) et h=p/(2q)+O(1) uniformément :
    E_P[τ]=(3/2) log P+O(1),
    E_P[h]=log P+O(1).

De même T_sat=p/2−p/(4q)+O(1), uniformément. En effet le terme ceil((p−h−1+2e)/2) a cette forme ; le terme τ ne peut le dépasser que de O(1), car p/2−p/(4q)−3p/(4q)=p(q−2)/(2q)≥0. Par conséquent
    E_P[p/2−T_sat]=(1/2) log P+O(1).

Pour tout exposant réel s>1, les moments admettent une autre échelle :
    lim_(P→∞) E_P[τ^s]/P^(s−1)
       = (3/4)^s · 2π²/[3(s+1)] · (ζ(s)/ζ(s+1)−1).

Preuve : pour q fixé, les p copremiers ont densité φ(q)/q ; par somme de Riemann sur les classes résiduelles et τ=3p/(4q)+O(1), on obtient
    lim_(P→∞) P^(-s−1) Σ_(2q<p≤P,gcd(p,q)=1) τ^s
       =(3/4)^s φ(q)/[(s+1)q^(s+1)].
La somme normalisée pour chaque q est dominée par C_s/q^s indépendamment de P, puisque τ≤p/q sur ce domaine. La série Σ q^(−s) converge, ce qui autorise la limite dans la somme sur q. Enfin Σ_(q≥1) φ(q)/q^(s+1)=ζ(s)/ζ(s+1) découle de l'identité de Möbius précédente, par convergence absolue. Retirer q=1 et diviser par le cardinal asymptotique donne la formule.

En particulier E_P[τ²]/P→π²/8 · (ζ(2)/ζ(3)−1), et Var_P(τ)/P a la même limite, puisque (log P)²/P→0. La moyenne croît logarithmiquement, mais les moments d'ordre supérieur sont dominés par les profils de petit q et grand p. Ce n'est pas une affirmation de chaos.

## 5. Vérification exacte (V)

Énumération directe des 158 459 profils de A_1024. Les formules de PR69–70 servent ici de base : ce contrôle ne rejoue pas chaque produit FEP sur tous ces profils. Il compare le comptage des seuils par Möbius à l'histogramme direct, les deux premiers moments à leurs sommes de queues, la classification de la saturation à la formule exacte, les cardinaux totients et le maximum. Résultat : 511 profils saturent à la jonction, dont 510 avec q=2 et l'exception (7,3) ; 762 seuils, 1 022 cardinaux totients, 1 020 maxima. À P=1024, Στ=1 269 409, Στ²=73 945 763, τ_max=384. Toutes les assertions ont réussi dans le moteur JavaScript. Les limites asymptotiques résultent des preuves, non de l'extrapolation des mesures finies.

![Comptage des délais rationnels](../figures/FEP_statistiques_delais_rationnels.svg)

Figure : moyenne et maximum des délais calculés sur A_P pour P=16,32,64,128,256,512,1024 ; comparaison avec la pente asymptotique (3/2) log P. Les valeurs sont des comptages exacts, la représentation graphique arrondit les coordonnées seulement.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_rational_delay_statistics.js

Sources internes : [PR69](https://github.com/Memorithm/FEP/pull/69), [PR70](https://github.com/Memorithm/FEP/pull/70), [PR68](https://github.com/Memorithm/FEP/pull/68). Les identités arithmétiques classiques utilisées ci-dessus sont justifiées dans le texte ; aucune revendication de priorité bibliographique. Portée : phase saturée, pas unitaire, fermeture synchrone et domaine q≥2. Relecture indépendante et rejeu distant restent ouverts.

---

## PR72 — Texte source archivé

[PR72](https://github.com/Memorithm/FEP/pull/72) · [source immuable](https://github.com/Memorithm/FEP/blob/c68f0a0e4b6aad1f67a9e6293a0cc4e41d026aaa/docs/source/FEP_niveau1_loi_delais_extremes.md) · blob `6d4081e458d91c69bc80e41df96c74d8bcb45482`.

# FEP — Loi des délais extrêmes et transition d'échelles

Référentiel ZEKRITI TAREK. Extension expérimentale à pas unitaire, dans la continuité des PR68–71. D : démonstration ; V : vérification finie. Le noyau normatif est inchangé.

## 1. Cadre

Pour P≥5, A_P={(p,q): p≤P, 2≤q<p/2, pgcd(p,q)=1}, muni de la mesure de comptage uniforme de PR71. Le registre de phase de paramètre α=q/p comporte p indices ; les modules M=p/(mp+q), m≥0 entier, et leurs opposés ont les mêmes lois. On conserve le couple minimal générateur {0,h}, avec n=⌊p/q⌋, h=⌊n/2⌋+1, τ=⌈3n/4⌉. Les résultats de PR70–71 donnent

    τ = 3p/(4q)+O(1),
    T_sat = (2q−1)p/(4q)+O(1),
    |A_P| = c P²+O(P log P), c=3/(2π²).

Les deux erreurs sur les temps sont uniformément bornées. L'objectif est de préciser la queue sur l'échelle τ≈xP, qui ne se déduit pas de l'approximation uniforme de PR71 seule.

## 2. Théorème des événements extrêmes (D)

Pour tout réel x>0, définir (z)_+=max(z,0), et

    H(x) = (2π²/3) Σ_(q≥2) (φ(q)/q) (1−4qx/3)_+.

La somme est finie pour tout x>0. Alors

    lim_(P→∞) P Pr_P(τ/P≥x) = H(x).

La convergence est uniforme sur x≥ε>0, avec erreur O_ε(log P/P).

Preuve : poser T=⌈xP⌉ et L=⌊4(T−1)/3⌋+1. Pour P assez grand (T≥2), la condition τ≥T est p>Lq (PR71). L=4xP/3+O(1), plus précisément |L−4xP/3|≤2. Pour q fixé, le nombre B(P,q,x) des p admissibles est exactement

    B(P,q,x)=Σ_(d|q) μ(d) max(0,⌊P/d⌋−Lq/d).

Lq/d est entier ; si Lq≥P, chaque terme est nul. L≥2 garantit p>2q. Avec D(q) le nombre de diviseurs de q, l'inclusion-exclusion et l'erreur de plancher donnent

    |B(P,q,x)−P φ(q)/q·(1−4qx/3)_+| ≤ D(q)+2φ(q).

En effet, le comptage des multiples diffère de la longueur réelle divisée par d de moins de 1 ; la perturbation du seuil Lq par 4xPq/3 change cette longueur d'au plus 2q, et la densité primitive est φ(q)/q. Ces bornes restent valables lorsque la longueur positive s'annule.

Pour x≥ε et P assez grand, les deux expressions sont nulles pour q>Q_ε, avec Q_ε entier indépendant de P (par exemple Q_ε=⌈3/(2ε)⌉). La somme des erreurs est donc O_ε(1). Diviser par |A_P| et multiplier par P donne la conclusion.

H est une fonction de queue renormalisée, pas la queue d'une probabilité normalisée sur (0,∞). En effet H diverge à l'origine. Elle est continue, décroissante et affine par morceaux, avec ruptures de pente aux points x=3/(4q), q≥2. Elle est nulle pour x≥3/8. La densité de la mesure limite sur x>0, hors de ces points, vaut

    −H'(x)=(8π²/9) Σ_(2≤q<3/(4x)) φ(q).

Il n'y a pas d'atome aux ruptures de pente. Pour x=3/8, la queue renormalisée tend vers zéro même si un nombre borné de profils franchit le seuil pour certains P.

## 3. Sélection arithmétique et géométrie jointe (D)

Pour x∈(0,3/8), conditionnellement à τ/P≥x, le numérateur réduit q possède la loi limite

    w_q(x)= [(φ(q)/q)(1−4qx/3)_+] / Σ_(j≥2) [(φ(j)/j)(1−4jx/3)_+].

Pour une valeur q de poids positif, y=p/P converge conditionnellement en loi vers l'uniforme sur [4qx/3,1]. Preuve : compter les p primitifs dans (Lq,bP] pour b≤1 par la même inversion de Möbius, puis diviser par B(P,q,x) ; la densité φ(q)/q s'annule au quotient. Aux bornes de support, les contributions O(1) sont négligeables devant le total asymptotiquement proportionnel à P.

Le couple des temps normalisés (τ/P,T_sat/P) converge conditionnellement vers le mélange des segments paramétrés par

    (u,v)=(3y/(4q),(2q−1)y/(4q)), y∈[4qx/3,1].

Ainsi chaque q possède une pente exacte dans la limite :

    v/u=(2q−1)/3.

Pour 1/4≤x<3/8, seul q=2 a un poids limite non nul ; la pente vaut 1. À x=1/4, q=3 peut encore donner des profils finis, mais leur nombre reste borné. Pour x strictement supérieur à 1/4, q=2 est même la seule possibilité pour P suffisamment grand, par τ≤3p/(4q)+1. Pour x∈(3/16,1/4), les poids positifs sont q=2,3, et ainsi de suite.

Sur la bande extrême 1/4≤x≤3/8, H(x)=π²/3·(1−8x/3). Le rapport de saturation devient donc asymptotiquement 1 dans cette bande. Ce résultat explique la sélection des petits numérateurs q par les événements extrêmes. Il n'est pas une loi sur des modules choisis selon Lebesgue.

## 4. Transition d'échelles (D)

Poser Q=3/(4x). Pour x→0+, la somme peut être réécrite en fonction de Q :

    H(x)=(2π²/3) [Σ_(2≤q≤Q) φ(q)/q − (1/Q)Σ_(2≤q≤Q) φ(q)].

L'identité φ(q)/q=Σ_(d|q) μ(d)/d donne, par sommation et erreur de plancher,

    Σ_(q≤Q) φ(q)/q = 6Q/π²+O(log(2Q)),
    Σ_(q≤Q) φ(q) = 3Q²/π²+O(Q log(2Q)).

Ces estimations découlent directement de Σ μ(d)/d²=6/π² ; la seconde emploie Σ_(j≤Q/d) j. Le retrait de q=1 ne change que des termes bornés. Ainsi

    H(x)=3/(2x)+O(log(2+1/x)).

Pour T entier avec T→∞ et T/P→0, poser x=T/P. La borne du §2 peut être sommée avec Q'=O(P/T), car L≥4T/3−4/3 et les deux queues sont nulles au-delà de Q'. Comme D(q)≤q et φ(q)≤q, l'erreur totale de comptage est O((P/T)²). Il en résulte

    Pr_P(τ≥T)
      = 3/(2T) · [1+O(1/T+(T/P)log(2P/T)+log(P)/P)].

En particulier T Pr_P(τ≥T)→3/2 pour toute suite T→∞, T=o(P). Ce résultat couvre toute l'échelle intermédiaire, au-delà de T=o(P/log P) obtenu par l'erreur absolue de PR71. Il relie quantitativement la queue limite des délais ordinaires à celle des événements extrêmes.

## 5. Raccord aux séries de Dirichlet (D)

Pour s>1, la transformée de Mellin de la queue extrême est convergente et vaut

    ∫_0^∞ s x^(s−1) H(x) dx
     = (3/4)^s · 2π²/[3(s+1)] · (ζ(s)/ζ(s+1)−1).

Preuve : échanger la somme positive et l'intégrale. Chaque terme a pour support [0,3/(4q)] et son intégrale pondérée est (3/(4q))^s/(s+1). Appliquer ensuite Σ φ(q)/q^(s+1)=ζ(s)/ζ(s+1) et retirer q=1. Le résultat retrouve exactement la constante des moments de PR71. Pour s≤1 et s>0 l'intégrale diverge à l'origine, par H(x)~3/(2x). Cette divergence concerne la mesure extrême renormalisée, pas les moments de la probabilité ordinaire à P fixé.

![Loi extrême et rayons de saturation](../figures/FEP_loi_delais_extremes.svg)

Figure : H(x) sur [1/16,3/8], ruptures aux points 3/(4q), et segments du mélange conditionnel pour x=1/8. Les lignes sont calculées à partir des expressions exactes, non ajustées à des observations.

## 6. Vérification exacte (V)

Pour P=128,256,512,1024,2048, le vérificateur énumère 845 723 profils cumulés, dont 635 746 à P=2048 (les coupures imbriquées répètent certains profils). Il utilise les formules certifiées de PR69–70 ; il ne recalcule pas tous les produits FEP à cette échelle. Il vérifie 300 seuils (grilles rationnelles de dénominateurs 8,16,32,64), 1 234 fibres de q et leur borne d'erreur entière, ainsi que 845 723 bornes sur les rapports des temps. Les comparaisons de la borne par fibre sont faites après multiplication par 3Bq pour x=A/B ; aucun test flottant de convergence n'est substitué à la preuve. À P=2048 et x=5/16, les 171 profils extrêmes sont tous de numérateur q=2 ; à x=1/4, 342 ont q=2 et 2 ont q=3. Toutes les assertions ont réussi dans le moteur JavaScript.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_extreme_delay_law.js

Sources internes : [PR69](https://github.com/Memorithm/FEP/pull/69), [PR70](https://github.com/Memorithm/FEP/pull/70), [PR71](https://github.com/Memorithm/FEP/pull/71). Les identités arithmétiques classiques sont rappelées et justifiées dans le texte ; aucune revendication de priorité bibliographique. Portée : phase saturée, fermeture cumulative synchrone et domaine q≥2. Relecture indépendante et rejeu distant requis. Le manuel normatif et les autres axes de recherche demeurent inchangés.

---

## PR73 — Texte source archivé

[PR73](https://github.com/Memorithm/FEP/pull/73) · [source immuable](https://github.com/Memorithm/FEP/blob/c68f0a0e4b6aad1f67a9e6293a0cc4e41d026aaa/docs/source/FEP_niveau1_reconstruction_arithmetique_delais.md) · blob `62fd422332704c960a59a9ed65f02ce2a5f52b2c`.

# FEP — Reconstruction arithmétique par la courbure des délais

Référentiel ZEKRITI TAREK. Extension expérimentale à pas unitaire, dans la continuité des PR68–72. D : démonstration ; V : vérification finie. Le noyau normatif est inchangé.

## 1. Cadre et spectre de courbure (D)

Reprendre la mesure uniforme sur A_P={(p,q): p≤P, 2≤q<p/2, pgcd(p,q)=1} et le couple minimal générateur {0,h}. PR72 établit, pour x>0,

    H(x)=lim_(P→∞) P Pr_P(τ/P≥x)
        = C Σ_(q≥2) (φ(q)/q) (1−qx/a)_+,

où C=2π²/3 et a=3/4. La somme est localement finie sur (0,∞). Cette fonction est convexe, affine entre ses ruptures, nulle pour x≥3/8. Sa dérivée seconde au sens des distributions sur (0,∞) est la mesure positive localement finie

    H'' = (8π²/9) Σ_(q≥2) φ(q) δ_(a/q).

En effet, chaque rampe a une dérivée constante −Cφ(q)/a à gauche de a/q et nulle à droite. Les autres rampes sont affines au voisinage de ce point. On retrouve donc exactement chaque poids par le saut de pente :

    φ(q)=(9/(8π²)) [H'_+(a/q)−H'_−(a/q)].

Le spectre de courbure désigne ici cette mesure atomique, et non le spectre d'un opérateur linéaire associé au magma. Il est distinct de la mesure de délais de PR72, dont la densité −H' n'a pas d'atomes à ces ruptures.

## 2. Inversion discrète, sans dérivées (D)

Changer de variable t=a/x>0 et poser

    G(t)=t H(a/t)/C=Σ_(q≥2) (φ(q)/q)(t−q)_+.

À chaque entier n≥2, les termes d'indice q<n sont affines sur [n−1,n+1] (y compris les extrémités), les termes q>n sont nuls sur cet intervalle et le terme q=n donne une différence seconde de φ(n)/n. Ainsi

    φ(n)=n [G(n+1)−2G(n)+G(n−1)].

Cette formule utilise trois valeurs de H seulement, à x=a/(n−1), a/n, a/(n+1). Elle permet de retrouver tous les totients jusqu'à N à partir des N+1 valeurs G(1),...,G(N+1) (les deux premières sont nulles).

En posant φ(1)=1, les valeurs reconstruites fournissent le critère n premier si et seulement si φ(n)=n−1, n≥2. L'identité φ(n)/n=Σ_(d|n) μ(d)/d donne ensuite la reconstruction triangulaire

    μ(1)=1,
    μ(n)=φ(n)−Σ_(d|n,d<n) (n/d) μ(d).

Elle ne requiert pas la factorisation préalable de n ; l'énumération des diviseurs suffit. Il ne s'agit pas d'une nouvelle méthode de primalité ou de factorisation dont la complexité serait meilleure que les méthodes classiques.

## 3. Stabilité quantitative (D)

Si les trois valeurs observées de H diffèrent de leurs valeurs exactes d'au plus ε en valeur absolue, alors l'erreur sur la reconstruction de φ(n) est bornée par

    (n/C)[(n+1)+2n+(n−1)] ε = 4n²ε/C.

Par intégralité, arrondir à l'entier le plus proche restitue φ(n) exactement dès que

    ε < C/(8n²)=π²/(12n²).

Une erreur uniforme ε<π²/(12N²) sur toutes les valeurs échantillonnées suffit à reconstruire φ et μ jusqu'à N. La borne est suffisante ; aucune optimalité minimax n'est affirmée. Le contrôle porte sur les valeurs absolues de H, non sur une courbe arbitrairement renormalisée. Aucune hypothèse de bruit indépendant ou de distribution statistique du bruit n'est utilisée.

## 4. Inversion par observations finies (D)

Le recours à une limite P→∞ n'est pas nécessaire pour une reconstruction exacte. Pour un seuil entier T≥2, poser L=⌊4(T−1)/3⌋+1. Les L admissibles sont les entiers ≥2 qui ne sont pas divisibles par 4. Pour une coupure P, définir le compte brut

    B_L(P)=#{(p,q)∈A_P : τ≥T}
          =#{(p,q): q≥2, Lq<p≤P, pgcd(p,q)=1}.

Pour P<5 le compte est vide par convention. PR71 donne, par Möbius,

    B_L(P)=Σ_(q≥2) Σ_(d|q) μ(d) max(0,⌊P/d⌋−Lq/d).

La somme est finie. Pour n≥2 fixer le même L aux trois coupures et poser

    D_L(n)=B_L((n+1)L)−2B_L(nL)+B_L((n−1)L).

Alors

    |D_L(n)−L φ(n)/n|≤E(n),
    E(n)=Σ_(2≤q≤n) Σ_(d|q,d>1) |μ(d)|.

Preuve : q>n ne contribue à aucun des trois comptes. Pour q<n, les trois termes sont actifs ou nuls exactement à la borne P=Lq ; la partie −Lq/d s'annule dans la différence seconde. La différence seconde de ⌊jL/d⌋ à j=n appartient à {−1,0,1}, car les deux accroissements successifs appartiennent à {⌊L/d⌋,⌈L/d⌉}. Pour d=1 elle vaut zéro. Pour q=n, seul le compte supérieur est non nul : sa contribution est Σ_(d|n) μ(d)⌊L/d⌋, puisque d|n. Elle diffère de L φ(n)/n d'au plus Σ_(d|n,d>1)|μ(d)|. Additionner les erreurs donne la borne.

En conséquence, si L>2nE(n), on a

    φ(n)=arrondi(n D_L(n)/L).

Pour éviter une sélection circulaire de L à partir de μ encore inconnu, utiliser

    E(n)≤E_0(n)=Σ_(d=2)^n ⌊n/d⌋ ≤ n log n.

Il suffit donc de choisir, sans connaître φ ni μ,

    L=4⌈n E_0(n)/2⌉+1,
    T=3(L−1)/4+1.

On a L≡1 mod 4, L>2nE_0(n), et le seuil T est admissible. Les trois comptes sont observables à des coupures de taille au plus (n+1)L=O(n³ log n). Cette borne concerne la taille maximale des registres considérés, non le coût en opérations d'une énumération brute des profils. Le calcul du certificat à grande coupure utilise l'inclusion-exclusion, ce qui vérifie le théorème de reconstruction mais ne constitue pas un oracle expérimental indépendant ni un algorithme de calcul de totients plus rapide.

## 5. Transformée complexe et pôle dominant (D)

Pour s complexe, Re(s)>1, la transformée M(s)=∫_0^(3/8) s x^(s−1) H(x) dx est absolument convergente et holomorphe. La sommation de PR72 s'étend à ce domaine par convergence absolue :

    M(s)=C a^s/(s+1) · (ζ(s)/ζ(s+1)−1).

La puissance a^s est définie par exp(s log a), a positif. La série de Dirichlet intervenant dans la transformée de la mesure H'' est

    ∫_(0,∞) x^(s+1) dH''(x)
       = (C/a) a^(s+1) Σ_(q≥2) φ(q)/q^(s+1)
       = (s+1) M(s).

L'intégrale converge absolument pour Re(s)>1. Elle fournit une autre représentation des mêmes coefficients, et non une information indépendante du spectre atomique.

PR72 donne H(x)=3/(2x)+O(log(2+1/x)) lorsque x→0+. Poser b=3/8 et

    R(s)=∫_0^b s x^(s−1) [H(x)−3/(2x)] dx.

L'intégrale est holomorphe pour Re(s)>0, par domination uniforme sur les compacts par des fonctions de la forme x^(σ−1) log(2+1/x), σ>0. Ainsi

    M(s)=R(s)+(3/2) s b^(s−1)/(s−1)

prolonge méromorphiquement M à Re(s)>0, avec un unique pôle simple en s=1 de résidu 3/2. Le rapport zêta possède le même prolongement dans ce domaine : pour Re(s)>0, ζ(s)=s/(s−1)−s∫_1^∞ {t}t^(−s−1)dt, obtenu par sommation partielle pour Re(s)>1 puis prolongement ; ζ(s+1) ne s'annule pas car son produit eulérien converge absolument pour Re(s)>0. L'identité des deux expressions résulte de l'unicité du prolongement analytique.

Le résultat caractérise le pôle de croissance de la statistique FEP. Il ne déduit aucune propriété nouvelle des zéros non triviaux de ζ, ne prolonge pas l'analyse à Re(s)≤0 et ne revendique aucun résultat sur l'hypothèse de Riemann.

![Courbure et reconstruction arithmétique](../figures/FEP_reconstruction_arithmetique_delais.svg)

Figure : fonction G sur les premiers entiers et poids φ(n) reconstruits ; la seconde différence isolant φ(5)/5 est mise en évidence. Les coordonnées sont calculées à partir de la formule exacte.

## 6. Vérification exacte (V)

Pour n=2..512 : 511 différences secondes de G (fractions représentées par des BigInt sur dénominateur commun), 511 tests de primalité indépendants par divisions, 511 reconstructions de μ, 511 reconstructions finies avec E(n), 511 avec E_0(n) indépendant des fonctions arithmétiques à reconstruire, et 4 599 contrôles de la borne pour neuf petits seuils. Le plus grand P requis par le calendrier E_0 est 1 454 064 129 ; ces grands comptes sont calculés par inclusion-exclusion, non par énumération de milliards de registres. Un banc séparé confronte le compte de Möbius à l'énumération primitive directe pour P≤96 : 1 104 comptes et 500 064 visites de profils (avec répétitions entre seuils et coupures). Toutes les assertions ont réussi dans le moteur JavaScript. Les résultats complexes et asymptotiques sont des démonstrations analytiques, pas des tests numériques de zéros.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_inverse_arithmetic_curvature.js

Sources internes : [PR71](https://github.com/Memorithm/FEP/pull/71), [PR72](https://github.com/Memorithm/FEP/pull/72). Identités classiques justifiées dans le texte ; priorité bibliographique non établie. Portée : phase saturée, fermeture cumulative synchrone et domaine q≥2. Relecture indépendante et rejeu distant requis. Le manuel normatif et les autres axes de recherche demeurent inchangés.

---

## PR74 — Texte source archivé

[PR74](https://github.com/Memorithm/FEP/pull/74) · [source immuable](https://github.com/Memorithm/FEP/blob/c68f0a0e4b6aad1f67a9e6293a0cc4e41d026aaa/docs/source/FEP_niveau1_inversion_multiplicative_delais.md) · blob `2d2200b61dc7ad64078a3c77bdf08f1848d23732`.

# FEP — Inversion multiplicative à seuil fixe et signature modulo 3

Référentiel ZEKRITI TAREK. Extension expérimentale à pas unitaire, dans la continuité des PR68–73. D : démonstration ; V : vérification finie. Le noyau normatif est inchangé.

## 1. Comptages observables et correction du bord (D)

Sur le domaine rationnel attractif α=q/p réduit, 2≤q<p/2, le temps de jonction du couple minimal est τ=ceil(3 floor(p/q)/4). Pour un seuil T≥2 entier, L=floor(4(T−1)/3)+1 ; les L admissibles sont les entiers ≥2 non divisibles par 4. PR71–73 définissent B_L(P)=#{(p,q): q≥2, Lq<p≤P, pgcd(p,q)=1}. Pour P<5 ce compte est nul.

Pour exploiter la dilatation des couples primitifs, réintroduire le bord q=1 par correction connue, et non par application abusive de la formule de τ à q=1 :

    C_L(P)=B_L(P)+(P−L)_+,
    a_L(p)=C_L(p)−C_L(p−1),
    b_L(p)=floor((p−1)/L), p≥1.

Le nombre a_L(p) compte tous les entiers q≥1 tels que Lq<p et pgcd(p,q)=1 ; b_L(p) compte les mêmes q sans condition de coprimalité. Le terme q=1 est artificiellement ajouté pour la démonstration et ne prétend pas mesurer un délai de ce profil exclu.

## 2. Inversion exacte à seuil fixe (D)

Chaque couple entier (p,q) se décompose de manière unique en d fois un couple primitif, d=pgcd(p,q). L'inégalité Lq<p est homogène, donc

    b_L(p)=Σ_(d|p) a_L(p/d),
    a_L=μ*b_L,

où * est la convolution de Dirichlet. La seconde identité suit de μ*1=δ_1. En particulier, b_L(j)=0 pour 1≤j≤L, et b_L(L+1)=1.

Pour n≥1, poser p=(L+1)n. Dans a_L(p)=Σ_(d|p) μ(d)b_L(p/d), les termes d>n sont nuls, celui d=n vaut μ(n), les autres ont d<n. On obtient exactement

    μ(n)=a_L((L+1)n)−Σ_(d|(L+1)n,d<n) μ(d) floor((((L+1)n)/d−1)/L).

Cette récurrence triangulaire part d'un tableau vide. La seule donnée arithmétique nécessaire pour choisir les observations est n (et L fixé). Le coefficient de l'inconnue vaut toujours 1. On en déduit φ(n)=Σ_(d|n) μ(d)n/d.

En particulier L=3 correspond à T=3. Pour reconstruire μ et φ jusqu'à N, deux comptes bruts consécutifs B_3(4n), B_3(4n−1) par entier n suffisent : a_3(4n)=B_3(4n)−B_3(4n−1)+1. Le plus grand registre demandé possède 4N phases, contre une borne suffisante O(N³ log N) dans le calendrier de PR73. Les mesures sont entières, sans limite ni arrondi d'une différence de grandes valeurs asymptotiques. Une erreur absolue strictement inférieure à 1/2 sur chaque compte brut permet de restituer ces comptes par arrondi préalable. Aucune stabilité sous erreur entière arbitraire n'est démontrée.

Une version cumulative utilise un seul compte par entier. Poser

    F_L(X)=Σ_(p≤X) b_L(p)=mX−L m(m+1)/2,
    m=floor((X−1)/L), X≥1 ; F_L(0)=0.

En sommant la convolution, C_L(P)=Σ_(d≤P) μ(d) F_L(floor(P/d)). Comme F_L(j)=0 pour j≤L et F_L(L+1)=1,

    μ(n)=C_L((L+1)n)−Σ_(d=1)^(n−1) μ(d) F_L(floor((L+1)n/d)).

Cette version demande N comptes cumulés à coupures (L+1),2(L+1),...,N(L+1), mais comporte une somme plus longue. Les deux inversions sont prouvées pour tout L admissible fixé. L=2, T=2, est un cas plus élémentaire déjà accessible par PR71 : B_2(p)−B_2(p−1)=φ(p)/2−1 pour p≥3. Il permet de lire directement les totients jusqu'à N, puis μ par inversion. Le résultat nouveau ici est la reconstruction à un seuil fixe strictement supérieur à 2, où cette lecture immédiate n'est plus disponible. Ni l'économie de taille de coupure, ni le nombre de lectures n'établissent un gain en temps total de calcul par rapport aux méthodes classiques. Le coût d'une observation brute doit être inclus dans toute comparaison.

## 3. Signature multiplicative du seuil T=3 (D)

Définir le caractère réel modulo 3 par χ(n)=0 si 3|n, +1 si n≡1 mod 3, −1 si n≡2 mod 3. La fonction est complètement multiplicative. Pour p≥1, notons r(p) le représentant de p modulo 3 dans {1,2,3}. On a

    r(p)=(3−χ(p))/2+(3/2)1_(3|p),
    b_3(p)=(p−r(p))/3.

Convoluer avec μ, en utilisant μ*id=φ, μ*1=δ_1, et μ*1_(3|·)=δ_3 (car 1_(3|·)=1*δ_3). Il en résulte l'identité exacte

    6a_3(p)=2φ(p)+(μ*χ)(p)−3δ_1(p)−3δ_3(p).

Pour p>3, définir la signature J(p)=6[B_3(p)−B_3(p−1)+1]−2φ(p). On obtient J(p)=(μ*χ)(p). Cette signature est une différence arithmétique signée ; elle ne correspond pas à un nouveau produit FEP.

La convolution μ*χ est multiplicative : pour des arguments premiers entre eux, chaque diviseur du produit se décompose de manière unique en un diviseur de chaque facteur, et les deux fonctions sont multiplicatives. Sur une puissance première ℓ^k, k≥1,

    (μ*χ)(ℓ^k)=χ(ℓ)^(k−1)(χ(ℓ)−1),

avec le terme χ(ℓ)^0=1 même pour ℓ=3. Donc J(p)=0 pour p>3 si et seulement si p contient un facteur premier ℓ≡1 mod 3, ou si 9|p.

Dans les autres cas, écrire p=3^e ∏_(ℓ≡2 mod 3) ℓ^(k_ℓ), e∈{0,1}, et ω_2 le nombre de ces facteurs premiers distincts. Alors

    J(p)=(-1)^(e+Σ k_ℓ) 2^ω_2.

En particulier, lorsque la signature est non nulle, son amplitude restitue ω_2, et son signe restitue la parité du nombre de facteurs premiers comptés avec multiplicité. La signature n'identifie pas tous les facteurs ; elle ne distingue pas les deux causes de nullité et elle ne constitue pas un algorithme de factorisation. Exemples : J(5)=−2, J(7)=0, J(9)=0, J(10)=4, J(15)=2, J(25)=2. Les registres peuvent être représentés par M=p/(mp+q), m≥1, sous l'unité, ou leurs opposés ; les comptages portent sur les profils distincts, pas sur leurs copies.

## 4. Série de Dirichlet (D)

Pour s complexe de partie réelle >2, la série A_L(s)=Σ_(p≥1) a_L(p)/p^s converge absolument puisque 0≤a_L(p)≤p. L'identité de convolution donne

    A_L(s)=Σ_(p≥1) floor((p−1)/L)/p^s / ζ(s).

Le caractère χ donne L(s,χ)=Σ_(n≥1) χ(n)/n^s absolument convergente pour Re(s)>1. Par produit absolument convergent des séries de Dirichlet,

    Σ_(p≥1) (μ*χ)(p)/p^s = L(s,χ)/ζ(s), Re(s)>1.

En particulier, pour Re(s)>2,
    6 A_3(s)=2ζ(s−1)/ζ(s)+L(s,χ)/ζ(s)−3−3·3^(−s).

La série de la signature limitée aux p>3 se déduit en retranchant les coefficients de p≤3 de μ*χ. Cette identité relie le comptage à seuil fixe aux caractères de Dirichlet, en plus de la zêta obtenue pour la statistique extrême. Elle n'établit aucune propriété nouvelle des zéros de ces fonctions.

![Inversion à seuil fixe et signature modulo 3](../figures/FEP_inversion_multiplicative.svg)

Figure : calendrier de reconstruction à L=3, et valeurs de J(p) calculées pour 4≤p≤30. Les nombres négatifs et positifs représentent une signature arithmétique, non une polarité physique.

## 5. Vérification exacte (V)

Pour huit seuils L=2,3,5,6,7,9,13,17, les observations de lignes sont calculées directement par pgcd, puis les récurrences reconstruisent μ jusqu'à N=2048 sans utiliser μ ni φ de référence comme entrée. 16 384 reconstructions de μ et 16 384 de φ sont comparées à des cribles indépendants. La version cumulative est testée jusqu'à n=128 pour les huit seuils (1 024 reconstructions), avec 4 096 autres comptages directs vérifiant la convolution. Au total 20 964 946 visites de couples candidats par pgcd, avec répétitions ; le plus grand p parmi les huit seuils est 36 864, et 8 192 pour L=3. Sur p≤65 536, les identités de signature sont contrôlées par convolution, et la règle multiplicative comparée à une factorisation indépendante par divisions : 65 536 identités et 65 536 contrôles de facteurs, 45 706 zéros et 19 830 valeurs non nulles de μ*χ (p=1,2,3 inclus). Toutes les assertions ont réussi dans le moteur JavaScript. Le banc de signatures ne rejoue pas tous les produits FEP ; il s'appuie sur le comptage précédemment établi.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_fixed_delay_multiplicative.js

Sources internes : [PR71](https://github.com/Memorithm/FEP/pull/71), [PR72](https://github.com/Memorithm/FEP/pull/72), [PR73](https://github.com/Memorithm/FEP/pull/73). Les identités classiques de convolution sont rappelées et démontrées dans le texte ; priorité bibliographique non établie. Portée : phase saturée, pas unitaire, fermeture cumulative synchrone et domaine q≥2, avec correction formelle q=1. Relecture indépendante et rejeu distant requis. Le noyau normatif et les autres axes de recherche demeurent inchangés.

---

## PR75 — Texte source archivé

[PR75](https://github.com/Memorithm/FEP/pull/75) · [source immuable](https://github.com/Memorithm/FEP/blob/c68f0a0e4b6aad1f67a9e6293a0cc4e41d026aaa/docs/source/FEP_niveau1_projections_caracteres_dirichlet.md) · blob `09eeab98af1fb54e35882aa597cc4a8eb97733ec`.

# FEP — Projections cyclotomiques des comptages et caractères de Dirichlet

Référentiel ZEKRITI TAREK. Extension expérimentale à pas unitaire, dans la continuité des PR64 et PR68–74. D : démonstration ; V : vérification finie. Le noyau normatif est inchangé.

## 1. Seuils rationnels intrinsèques (D)

Sur un registre attractif α=q/p réduit, 2≤q<p/2, la PR64 définit la suite corrigée w_i=(-1)^floor(2iα), avec correction des zéros (égalité et antipode). Le nombre de changements C_m entre w_0 et w_m vaut floor(2mα). Pour un entier m≥3 et 1≤j<m/2 :

    α<j/m  si et seulement si  C_m<2j.

L'égalité est exclue exactement, sans erreur flottante. Ainsi m observations successives de directions suffisent pour toutes les coupures j/m à ce dénominateur. On introduit le comptage de ligne A_(m,j)(p) des profils q≥2 vérifiant m q<j p, puis la correction du bord q=1 :

    a_(m,j)(p)=A_(m,j)(p)+1_(jp>m).

Le terme ajouté est purement arithmétique. Le comptage corrigé vaut #{q≥1: mq<jp, pgcd(p,q)=1}. Pour j/m<1/2, seules des phases attractives sont nécessaires ; on ne suppose pas que ces seuils correspondent tous à des délais τ.

En particulier, les seuils entiers L multiples de 4 qui manquaient dans la loi de τ sont observables par h=floor(p/(2q))+1 : pour L=4v, α<1/L équivaut à h≥2v+1 sur q≥2, car l'égalité p=Lq est impossible en fraction réduite avec q≥2. Cela résout notamment l'accès à L=4. La calibration C_m offre une autre méthode, incluant la frontière exacte pour q=1 si elle est considérée séparément.

## 2. Convolution du résidu et symétrie (D)

Fixer m≥3. Pour chaque j∈U_m=(Z/mZ)^×, représenté dans {1,...,m−1}, définir formellement a_(m,j) par le même comptage primitif, même si j>m/2. Posons r_m(v)=1+((v−1) mod m), le représentant dans {1,...,m}. Alors

    b_(m,j)(p)=floor((jp−1)/m)=(jp−r_m(jp))/m,
    a_(m,j)=μ*b_(m,j),
    R_j(p)=j φ(p)−m a_(m,j)(p)=(μ*r_m(j·))(p).

La convolution provient de la décomposition unique par le pgcd. Puisque j est inversible, r_m(jv)+r_m(−jv)=m(1+1_(m|v)). En convoluant avec μ :

    R_j(p)+R_(m−j)(p)=m(δ_1(p)+δ_m(p)).

Ici δ_d(p)=1 si p=d, 0 sinon. Les observations dans la moitié attractive j<m/2, plus φ (accessible à L=2), déterminent donc la totalité des R_j, sans observer les profils répulsifs. Les valeurs à p=1 et p=m sont des corrections exactes, non des termes négligeables.

## 3. Projection générale sur un caractère (D)

Pour un caractère χ de Dirichlet modulo m, prolongé par zéro hors des unités, poser

    c_(m,χ)=(1/φ(m)) Σ_(j∈U_m) j conjugue(χ(j)),
    W_χ(p)=(1/φ(m)) Σ_(j∈U_m) conjugue(χ(j)) R_j(p).

La somme est une projection de Fourier finie sur le groupe multiplicatif, pas un spectre d'opérateur d'état FEP. Le théorème suivant vaut pour tout entier m≥3, que U_m soit cyclique ou non.

Pour chaque diviseur k de m tel que χ se factorise par U_k (réduction des unités), noter χ_k le caractère induit sur U_k, prolongé par zéro hors des unités ; pour k=1, χ_1=1 partout et c_(1,χ_1)=1. Alors

    W_χ = Σ_(k|m, χ descend à k) (m/k) c_(k,χ_k) · δ_(m/k) * (μ*χ_k).

Preuve : par linéarité, W_χ=μ*f_χ, où f_χ(v)=(1/φ(m)) Σ conjugue(χ(j)) r_m(jv). Soit g=pgcd(v,m), k=m/g et v'=v/g, unité modulo k. On a r_m(jv)=g r_k(jv'). La réduction U_m→U_k est surjective : on peut relever une unité modulo k en évitant les facteurs premiers de m absents de k par le théorème chinois des restes. Toutes les fibres sont des classes du noyau, de même cardinal. Si χ n'est pas trivial sur ce noyau, la somme de ses valeurs sur chaque fibre est nulle (multiplier par un élément où χ≠1). Sinon χ descend à k et la moyenne sur les unités de m devient celle sur U_k. Le changement de variable jv' donne f_χ(v)=g c_(k,χ_k) χ_k(v'). Avec l'extension par zéro, ce terme est précisément g c_(k,χ_k) (δ_g*χ_k)(v), porté par pgcd(v,m)=g. Addition puis convolution avec μ donnent la formule.

Pour χ primitif modulo m, seul k=m est admissible, d'où

    W_χ = c_(m,χ) (μ*χ).

Pour un caractère pair non principal, χ(−1)=+1 et Σ conj(χ(j))=0. La symétrie de §2 impose W_χ=0 identiquement, même pour les caractères imprimitifs. Cela ne signifie pas que les caractères pairs sont inaccessibles à toute observation FEP : l'annulation est une obstruction spécifique à ces projections linéaires des résidus de coupure.

Pour χ primitif impair, c_(m,χ)≠0. Ce dernier fait est une conséquence classique, extérieure à la FEP : L(0,conj χ)=−(1/m)Σ j conj χ(j), et l'équation fonctionnelle à s=1 relie cette valeur à L(1,χ) avec facteur non nul (somme de Gauss de module sqrt(m) et χ(−1)=−1). Le théorème de non-annulation L(1,χ)≠0 conclut. Référence : NIST DLMF §25.15, équations 25.15.5, 25.15.9 et 25.15.10 (Apostol, 1976) ; module de la somme de Gauss primitive, §27.10. Ces résultats classiques ne sont pas revendiqués comme découvertes.

Ainsi tout caractère primitif impair possède une signature exactement isolable :

    J_χ(p)=W_χ(p)/c_(m,χ)=(μ*χ)(p).

Pour les caractères impairs non primitifs, la décomposition en secteurs de pgcd ci-dessus décrit les contributions ; on peut isoler le caractère primitif de leur conducteur en changeant le dénominateur des observations. On ne suppose pas que le coefficient c_(m,χ) d'un caractère induit soit toujours non nul.

Pour un nombre premier ℓ et k≥1, la signature primitive vérifie

    J_χ(ℓ^k)=χ(ℓ)^(k−1)(χ(ℓ)−1).

Elle est multiplicative, avec convention 0^0=1. Sa nullité détecte exactement un facteur premier ℓ où χ(ℓ)=1, ou une puissance ℓ² divisant p avec ℓ|m. Lorsque χ est complexe la signature est complexe ; il ne s'agit pas de polarités de l'état FEP. Pour Re(s)>1, la série de Dirichlet de J_χ vaut L(s,χ)/ζ(s), par convergence absolue.

## 4. Cas explicites et rang (D)

Modulo 3 : le caractère réel impair de PR74 donne J=6a_(3,1)−2φ pour p>3.

Modulo 4 : χ_4(1)=1, χ_4(3)=−1. Le coefficient normalisé c vaut −1, et

    J_4(p)=4a_(4,1)(p)−φ(p)+2δ_1(p)+2δ_4(p).

Pour p>4, J_4 est nul si et seulement si p contient un premier congru à 1 mod 4 ou si 4|p. Sinon p=2^e ∏_(ℓ≡3 mod 4) ℓ^k, e∈{0,1}, et J_4=(-1)^(e+Σk) 2^ω, où ω compte les premiers distincts congrus à 3 mod 4.

Modulo 5 : choisir χ(2)=i (racine primitive quatrième), donc χ(1)=1, χ(3)=−i, χ(4)=−1. Le coefficient non normalisé Σ j conj χ(j)=−3+i. Pour p>5,

    J_χ(p)=2(R_1(p)−i R_2(p))/(−3+i).

L'autre caractère impair est le conjugué ; le caractère quadratique est pair et son canal s'annule.

Modulo 7 : le caractère quadratique est impair, avec valeurs χ(1)=χ(2)=1, χ(3)=−1 et coefficient non normalisé −7. Pour p>7,

    J_χ(p)=−2(R_1(p)+R_2(p)−R_3(p))/7.

Pour tout m premier impair, tous les caractères non principaux sont primitifs. Les φ(m)/2 caractères impairs ont des coefficients non nuls, et les (φ(m)/2−1) caractères pairs non principaux sont annulés. En termes de Fourier sur U_m, les translations multiplicatives de la fonction centrée j−m/2 engendrent exactement le sous-espace impair, de dimension (m−1)/2 sur C : les coefficients impairs sont non nuls, les autres sont nuls par symétrie, et l'orthogonalité des caractères permet d'isoler chaque composante. Ce rang est celui de la famille de résidus centrés, pas une affirmation de dimension du magma.

![Canaux de caractères et seuils rationnels](../figures/FEP_projections_caracteres.svg)

Figure : observation des seuils unitaires de la moitié attractive et projections modulo 3, 4, 5, 7 ; les canaux pairs non principaux s'annulent dans cette projection.

## 5. Vérification exacte (V)

Le vérificateur utilise les modules arithmétiques m=3,4,5,7,9,11,13,17,19,23,25,27,29,31 (groupes d'unités cycliques dans ce banc), p≤256. Il calcule les directions corrigées par résidus entiers et confronte les coupures aux comptages directs par pgcd, avec bord q=1 traité par correction. Puis il représente chaque caractère par un polynôme en racine primitive d'ordre φ(m), réduit exactement modulo le polynôme cyclotomique, sans trigonométrie flottante. Résultats : 2 223 979 visites de directions, 967 381 contrôles de coupures, 9 973 contrôles de la coupure 1/4 (égalité autorisée uniquement dans le contrôle de h pour q=1) ; 46 080 identités de projection, 43 776 identités primitives, 21 248 annulations paires, 46 080 identités de décomposition par pgcd, 246 825 contributions de secteurs et 23 296 contrôles par factorisation. Tous les coefficients primitifs impairs du banc sont non nuls, et toutes les assertions ont réussi. Les groupes non cycliques sont couverts par la démonstration, pas par ce banc. Les comptages réutilisent la calibration des directions ; ils ne constituent pas une énumération de tous les produits ou états complets FEP.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_dirichlet_character_projections.js

Sources internes : [PR64](https://github.com/Memorithm/FEP/pull/64), [PR68](https://github.com/Memorithm/FEP/pull/68), [PR74](https://github.com/Memorithm/FEP/pull/74). Sources classiques : NIST Digital Library of Mathematical Functions, [§25.15](https://dlmf.nist.gov/25.15), [§27.8](https://dlmf.nist.gov/27.8), [§27.10](https://dlmf.nist.gov/27.10), consultées le 2 décembre 2026 ; T. M. Apostol, Introduction to Analytic Number Theory, 1976. La nouveauté revendiquée dans cette branche est l'articulation des observables FEP avec ces identités, non les propriétés classiques des caractères. Priorité bibliographique et relecture indépendante non établies ; rejeu distant requis. Le noyau normatif et les autres axes de recherche demeurent inchangés.

---

## PR76 — Texte source archivé

[PR76](https://github.com/Memorithm/FEP/pull/76) · [source immuable](https://github.com/Memorithm/FEP/blob/c68f0a0e4b6aad1f67a9e6293a0cc4e41d026aaa/docs/source/FEP_niveau1_observables_quadratiques_caracteres.md) · blob `79ad64b466bed999478e517db799f348400f422d`.

# FEP — Observables quadratiques et restitution des caractères pairs

Référentiel ZEKRITI TAREK. Extension expérimentale à pas unitaire, dans la continuité des PR64 et PR68–75. D : démonstration ; V : vérification finie. Le noyau normatif est inchangé.

## 1. Comptage pondéré intrinsèque (D)

Conserver α=q/p réduit, le domaine attractif 2≤q<p/2 et les coupures α<j/m déterminées par C_m<2j (PR64, PR75), avec m≥3 et j unité modulo m dans {1,...,m−1}. Pour j<m/2, observer le nombre de profils admis et la somme de leurs numérateurs q. Ajouter formellement au nombre et à la somme le terme 1_(jp>m), qui représente le bord q=1 exclu de la dynamique du couple minimal.

Les observables corrigées sont
    a_j(p)=Σ_(q≥1,mq<jp,pgcd(q,p)=1) 1,
    v_j(p)=Σ_(q≥1,mq<jp,pgcd(q,p)=1) q.

Pour j>m/2, ces expressions sont des prolongements arithmétiques, non des observations de délais répulsifs. Le poids q peut être obtenu exactement par la calibration du paramètre rationnel sur un registre de p phases (PR64 : C_p=2q sur le domaine attractif). Il ne s'agit pas de mesurer une amplitude physique. Les mêmes profils existent sous l'unité par les copies M=p/(Np+q), N entier positif, et pour K négatif par |K|.

## 2. Extraction exacte du noyau quadratique (D)

Écrire id(n)=n, ν(n)=n μ(n), * la convolution de Dirichlet, δ_1 son unité. Poser b_j(p)=floor((jp−1)/m), r=r_m(jp)∈{1,...,m} avec jp=mb_j+r. Définir K_m(v)=r_m(v)(r_m(v)−m), également égal à r_0(r_0−m) pour le résidu r_0∈{0,...,m−1}.

La décomposition unique par le pgcd donne b_j=1*a_j. Pour le comptage pondéré, le poids d'un couple dilaté par d est multiplié par d, d'où
    b_j(b_j+1)/2=id*v_j,
    v_j=ν*[b_j(b_j+1)/2].
Ici le produit b_j(b_j+1) est ponctuel. On a ν*id=δ_1. En outre ν*(id·b_j)=id·a_j et ν*id²=id·φ (le point et le carré sont ponctuels).

La combinaison
    Q_j(p)=2m² v_j(p)−2mj p a_j(p)+j² p φ(p)−mj δ_1(p)
vérifie exactement
    Q_j=ν*K_m(j·).

Preuve : développer 2m²·b_j(b_j+1)/2−2mj p b_j+j²p²−mjp = r²−mr, puis convoluer avec ν. Il faut conserver la correction δ_1, notamment aux petites tailles.

K_m(−v)=K_m(v), y compris v divisible par m. Par conséquent Q_(m−j)=Q_j pour tout p. Seules les coupures de la moitié attractive doivent être observées. Cette symétrie est celle du noyau quadratique, et non le carré du résidu R_j de PR75 : en général Q_j≠R_j².

## 3. Décomposition générale et restitution (D)

Pour χ caractère modulo m, U_m le groupe des unités, poser
    d_(m,χ)=φ(m)^(-1) Σ_(j∈U_m) conj(χ(j)) K_m(j),
    V_χ=φ(m)^(-1) Σ_(j∈U_m) conj(χ(j)) Q_j.

Pour chaque diviseur k de m auquel χ descend, définir χ_k sur U_k, prolongé par zéro hors des unités (χ_1=1 partout), et d_(k,χ_k) par la même formule, avec K_1=0. Alors
    V_χ=Σ_(k|m, χ descend à k) (m/k)² d_(k,χ_k) δ_(m/k)*(ν*χ_k).

Preuve : pour v, g=pgcd(v,m), k=m/g et v'=v/g, K_m(jv)=g² K_k(jv'). Le morphisme de réduction U_m→U_k est surjectif (PR75). La moyenne pondérée par conj χ s'annule sur les fibres si χ n'est pas trivial sur le noyau ; sinon elle vaut g² d_(k,χ_k)χ_k(v'). Le prolongement par zéro réalise précisément le secteur pgcd(v,m)=g. Convoluer par ν donne la formule. Aucune hypothèse de cyclicité de U_m n'est nécessaire.

Si χ est primitif, seul k=m subsiste :
    V_χ=d_(m,χ) (ν*χ).

Si χ est impair, V_χ=0 par symétrie Q_j=Q_(m−j), pour tout caractère impair, primitif ou non.

Si χ est primitif pair modulo m≥3, il est non principal et d_(m,χ)≠0. En effet K_m(j)=m²[B_2(j/m)−1/6], avec B_2(x)=x²−x+1/6. La constante disparaît par orthogonalité. La série de Fourier absolument convergente de B_2 (NIST DLMF 24.8.1 et 24.8.3), puis la formule de Gauss primitive (27.10.9–11), donnent
    d_(m,χ)=m² G(1,conj χ) L(2,χ)/(π² φ(m)).
Le facteur 2 entre la somme sur les fréquences positives et négatives vient de χ(−1)=1. La somme de Gauss a module sqrt(m), et le produit eulérien absolument convergent de L(2,χ) ne s'annule pas (25.15.2). Cela démontre la non-annulation générale, indépendamment du banc fini.

La signature quadratique normalisée S_χ=V_χ/d_(m,χ)=ν*χ est multiplicative, avec
    S_χ(ℓ^e)=χ(ℓ)^(e−1)(χ(ℓ)−ℓ)
pour ℓ premier et e≥1 (0^0=1). Pour ℓ unité, χ(ℓ) est de module 1 et ne peut égaler ℓ. Pour ℓ|m, le facteur vaut −ℓ si e=1 et 0 sinon. Ainsi S_χ(p)=0 si et seulement si ℓ²|p pour au moins un premier ℓ|m.

Il est possible de retrouver le même invariant J_χ=μ*χ que dans PR75, puisque
    J_χ=φ*S_χ
par φ=μ*id et id*ν=δ_1. Cette dernière convolution porte sur les tailles divisant p, non sur un seul registre. Le noyau quadratique n'est donc pas une nouvelle loi de composition FEP.

Pour Re(s)>2, Σ S_χ(n)n^(−s)=L(s,χ)/ζ(s−1), par convergence absolue. La restitution J_χ redonne L(s,χ)/ζ(s) dans Re(s)>1.

## 4. Complétude des deux canaux (D)

PR75 isole tout caractère primitif impair, avec le noyau linéaire. Le présent théorème isole tout caractère primitif pair de conducteur m≥3, avec le noyau quadratique. Les deux familles ensemble accèdent donc à tous les caractères primitifs non principaux de tout conducteur m≥3, indépendamment de la parité. Pour un caractère imprimitif, on peut passer à son conducteur primitif ; la décomposition sectorielle décrit les observables à module m. Ce résultat ne prétend pas que chaque coefficient imprimitif au module m est non nul.

Pour m premier impair, tous les caractères non principaux sont primitifs. Le noyau linéaire centré engendre par translations multiplicatives le sous-espace impair de dimension (m−1)/2. Le noyau quadratique, après retrait de sa moyenne sur U_m, engendre de même le sous-espace pair de moyenne nulle de dimension (m−3)/2. En effet la transformée de Fourier finie diagonalise les translations et ses coefficients sur les caractères correspondants sont tous non nuls. Les deux espaces sont complémentaires ; leur somme est tout l'espace des fonctions sur U_m de moyenne nulle, de dimension m−2. Ajouter la constante restitue la dimension m−1. Il s'agit du rang de fonctions observables sur U_m, non de la dimension du registre de phase.

Exemples :
- m=5, caractère quadratique χ_5(1)=χ_5(4)=1, χ_5(2)=χ_5(3)=−1. Le coefficient d vaut 1. S_χ=(Q_1−Q_2)/2.
- m=8, caractère pair primitif χ_8(1)=χ_8(7)=1, χ_8(3)=χ_8(5)=−1. Le coefficient d vaut 4. S_χ=(Q_1−Q_3)/8. Ce groupe d'unités est non cyclique.

La non-annulation et les formules de Gauss sont des théorèmes classiques ; la contribution étudiée ici est leur réalisation à partir d'observables FEP pondérées. Il n'y a pas de revendication sur les zéros non triviaux, sur une méthode accélérée de factorisation, ni sur une supériorité algorithmique.

![Complémentarité linéaire et quadratique](../figures/FEP_observables_quadratiques.svg)

Figure : noyaux sur les unités modulo 5, puis dimensions des deux canaux non principaux pour plusieurs premiers impairs. Les poids sont des valeurs arithmétiques exactes.

## 5. Vérification exacte (V)

Le banc couvre tous les modules arithmétiques m de 3 à 32, p≤192, soit 30 modules dont dix groupes d'unités non cycliques. Il construit les caractères par extensions successives depuis des sous-groupes, vérifie les tables multiplicatives et les représente par des polynômes à coefficients entiers réduits modulo Φ_(φ(m)). Le calcul des a_j et v_j est direct par pgcd, puis comparé à la convolution pondérée. Les caractères sont testés par le critère de descente aux diviseurs.

Résultats : 322 caractères (principaux inclus), 99 primitifs pairs et 105 primitifs impairs ; 2 950 395 visites de couples candidats avec répétitions ; 30 912 identités de comptage pondéré et autant de réflexions ; 61 824 projections et 297 063 contributions de secteurs ; 39 168 projections primitives, 30 912 annulations impaires, 19 008 restitutions de J_χ par convolution avec φ, et 100 072 contrôles de multiplicativité des caractères. Les 99 coefficients primitifs pairs sont non nuls ; les coefficients primitifs impairs du noyau quadratique sont nuls. Toutes les assertions ont réussi dans le moteur JavaScript. Le banc porte sur les comptages issus des coupures établies et leurs convolutions, non sur tous les états complets FEP.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_quadratic_character_observables.js

Sources internes : [PR64](https://github.com/Memorithm/FEP/pull/64), [PR74](https://github.com/Memorithm/FEP/pull/74), [PR75](https://github.com/Memorithm/FEP/pull/75). Sources classiques vérifiées le 2 décembre 2026 : NIST DLMF [24.8.1](https://dlmf.nist.gov/24.8.E1), [24.8.3](https://dlmf.nist.gov/24.8.E3), [27.10.9–11](https://dlmf.nist.gov/27.10), [25.15.2](https://dlmf.nist.gov/25.15.E2) ; T. M. Apostol, Introduction to Analytic Number Theory, 1976. Priorité bibliographique de l'articulation FEP et relecture indépendante non établies. Rejeu distant requis. Le noyau normatif et les autres axes demeurent inchangés.

---

## PR77 — Texte source archivé

[PR77](https://github.com/Memorithm/FEP/pull/77) · [source immuable](https://github.com/Memorithm/FEP/blob/c68f0a0e4b6aad1f67a9e6293a0cc4e41d026aaa/docs/source/FEP_niveau1_hierarchie_observables_bernoulli.md) · blob `c83fd8571f8fe7f4a3652c621fad4443c8e0896c`.

# FEP — Hiérarchie des observables de Bernoulli et signatures pondérées

Référentiel ZEKRITI TAREK. Extension expérimentale à pas unitaire, prolongeant PR64, PR74–76. D : démonstration ; V : vérification finie. Le noyau normatif est inchangé.

## 1. Moments et extraction à tout degré (D)

Conserver le paramètre attractif α=q/p réduit, 2≤q<p/2. Pour m≥3 et j unité modulo m, 1≤j<m/2, la calibration C_m=floor(2mα) observe exactement la coupure mq<jp par C_m<2j. Le poids q est accessible par C_p=2q. Introduire les moments corrigés

    A_l(p;m,j)=Σ_(q≥1,mq<jp,pgcd(q,p)=1) q^l, l≥0.

Le bord q=1 ajoute 1_(jp>m) à chaque moment, sans lui attribuer le délai du couple minimal. Les coupures j>m/2 sont des prolongements arithmétiques. Les modules K=±p/(Np+q), N entier≥1, sont sous l'unité et conservent les mêmes profils (PR64).

Pour n≥2, poser r=n−1, ν_r(d)=d^r μ(d), b=floor((jp−1)/m), r_m(v) le résidu dans {1,...,m}, et B_n le polynôme de Bernoulli usuel (B_1(x)=x−1/2). Définir les fonctions P_(n,m)(v)=m^n B_n(v/m) et K_(n,m)(v)=P_(n,m)(r_m(v)). Pour n≥2, B_n(0)=B_n(1), de sorte que le représentant zéro donne la même valeur à l'origine.

L'identité B_n(x+1)−B_n(x)=n x^(n−1), sommée b fois, donne exactement

    P_(n,m)(jp)−K_(n,m)(jp)
      = n m Σ_(q=1)^b (jp−mq)^r.

Convoluer par ν_r dans la variable p. Un couple non primitif de pgcd d se dilate par d à partir d'un couple primitif ; le terme (jp−mq)^r est homogène de degré r. La somme non primitive est donc id^r * la somme primitive, et ν_r*id^r=δ_1. On obtient l'observable

    Q_(n,j)(p)=(ν_r*P_(n,m)(j·))(p)
      −nm Σ_(l=0)^r binom(r,l)(jp)^(r−l)(−m)^l A_l(p;m,j)
      =(ν_r*K_(n,m)(j·))(p).

Le premier terme est un étalonnage polynomial explicite. En écrivant B_n(x)=Σ_(k=0)^n binom(n,k) B_(n−k) x^k, il est égal à

    Σ_(k=0)^n binom(n,k) B_(n−k) m^(n−k) j^k p^k Σ_(d|p) μ(d)d^(r−k).

Le terme k=n utilise p^(n−1)φ(p). Les autres termes ne demandent que des sommes de diviseurs pondérées ; μ est reconstructible par les comptages de PR74, ou φ à L=2 puis inversion. Aucun caractère à restituer n'est fourni à l'étalonnage. On ne prétend pas disposer d'un oracle indépendant de l'arithmétique.

La symétrie B_n(1−x)=(−1)^n B_n(x) donne Q_(n,m−j)=(−1)^n Q_(n,j), y compris aux résidus nuls (pour n impair≥3, B_n(0)=0). Seules les coupures attractives sont nécessaires. Le degré 1 exige une convention d'extrémité et les corrections δ de PR75 : il n'est pas assimilé à cette symétrie sans correction.

Au degré 2, Q_(2,j) est exactement l'observable Q_j de PR76 augmentée de (m²/6)ν_1*1, terme indépendant de j. La projection sur un caractère non principal élimine ce terme. Il ne faut donc pas identifier les deux noyaux sans cette correction.

## 2. Décomposition par caractère (D)

Pour χ modulo m, U_m le groupe des unités, poser

    c_(n,m,χ)=φ(m)^(-1) Σ_(j∈U_m) conj(χ(j)) K_(n,m)(j),
    V_(n,χ)=φ(m)^(-1) Σ_(j∈U_m) conj(χ(j)) Q_(n,j).

Pour chaque diviseur k de m auquel χ descend, noter χ_k son caractère induit sur U_k, prolongé par zéro ailleurs (χ_1=1 partout). Alors

    V_(n,χ)=Σ_(k|m, χ descend à k) (m/k)^n c_(n,k,χ_k) δ_(m/k)*(ν_r*χ_k).

Preuve : sur le secteur g=pgcd(v,m), k=m/g, v'=v/g, le noyau K_(n,m)(jv)=g^n K_(n,k)(jv'). Les fibres du morphisme surjectif U_m→U_k ont toutes même cardinal. L'orthogonalité sur son noyau annule la projection si χ n'y est pas trivial. Sinon, le changement de variable jv' dans U_k fournit le coefficient c_(n,k,χ_k) multiplié par χ_k(v'). Convoluer par ν_r. Ce raisonnement inclut k=1 avec K_(n,1)=B_n(0) et n'impose aucune cyclicité.

Pour χ primitif modulo m≥3, seul k=m subsiste. La symétrie impose l'annulation si χ(−1)≠(−1)^n, même pour les caractères imprimitifs.

Dans le cas compatible, c_(n,m,χ) est non nul. La série de Fourier absolument convergente
    B_n(x)=−n!/(2πi)^n Σ_(t≠0) exp(2πitx)/t^n
et la somme de Gauss d'un caractère primitif donnent

    c_(n,m,χ)=−2 n! m^n G(1,conj χ)L(n,χ)/[(2πi)^n φ(m)].

La convention G(t,ψ)=Σ ψ(j)exp(2πitj/m) donne G(t,conj χ)=χ(t)G(1,conj χ) pour tout t, y compris les non-unités. La compatibilité de parité explique le facteur 2. Le module de G(1,conj χ) vaut sqrt(m), et L(n,χ) ne s'annule pas par le produit eulérien absolument convergent pour n≥2. Ces faits sont classiques, vérifiés dans NIST DLMF §24.4, §24.8, §27.10 et §25.15.

## 3. Hiérarchie, Euler et redondance (D)

Pour tout r≥1, le degré n=r+1 donne, sur les caractères primitifs compatibles, la signature normalisée

    S_(r,χ)=V_(r+1,χ)/c_(r+1,m,χ)=ν_r*χ.

Elle est multiplicative, avec S_(r,χ)(1)=1 et

    S_(r,χ)(ℓ^e)=χ(ℓ)^(e−1)(χ(ℓ)−ℓ^r), ℓ premier, e≥1.

Convention 0^0=1. Comme ℓ^r>1, les facteurs unitaires ne peuvent s'annuler. Ainsi S_(r,χ)(p)=0 exactement lorsqu'un premier ℓ|m vérifie ℓ²|p. Contrairement à r=0, aucun zéro ne provient d'une valeur χ(ℓ)=1 pour ℓ unité.

Par convergence absolue, pour Re(s)>r+1,

    Σ_(p≥1) S_(r,χ)(p)p^(−s)=L(s,χ)/ζ(s−r).

Ce résultat concerne la région de convergence et ne démontre aucun énoncé nouveau sur les zéros de ζ ou des fonctions L.

Poser J_r=μ*id^r, fonction totient de Jordan pour r≥1, et J_0=δ_1. Alors

    J_r*S_(r,χ)=μ*χ.
    S_(t,χ)=ν_t*id^r*S_(r,χ) pour t≥0.

Ces identités proviennent de id^r*ν_r=δ_1. Elles mettent en évidence une limite de la hiérarchie : si la signature d'un caractère est connue exactement à toutes les tailles divisant p, les autres ordres se déduisent par convolution. Les nouvelles observables ne prouvent donc pas l'existence d'une infinité d'invariants indépendants. Pour chaque r, la projection directe de degré r+1 sélectionne uniquement la parité correspondante ; l'autre parité peut être calculée à partir de son canal de degré 1 ou 2, pas isolée par cette projection seule.

La contribution FEP est la réalisation des convolutions pondérées par des moments de profils calibrés, avec une identité exacte à toute taille. Les identités analytiques et arithmétiques classiques ne sont pas revendiquées comme nouvelles.

![Hiérarchie des observables](../figures/FEP_hierarchie_bernoulli.svg)

Figure : correspondance degré, parité, poids de Möbius et décalage de la série de Dirichlet. Les lignes représentent des identités démontrées, et non des mesures physiques.

## 4. Vérification exacte (V)

Banc indépendant en BigInt : 22 modules arithmétiques m=3..24 dont sept groupes d'unités non cycliques ; p≤64 ; degrés n=2..8. Les polynômes de Bernoulli sont multipliés par des dénominateurs entiers. Les caractères sont représentés par des polynômes réduits exactement modulo le polynôme cyclotomique d'ordre φ(m). Les moments sont calculés directement par pgcd, puis l'extraction comparée à la convolution des résidus. Les projections sont comparées à la décomposition sectorielle et aux signatures calculées par diviseurs.

Résultats : 178 caractères, 749 coefficients primitifs (107 par degré), dont 372 compatibles non nuls et 377 incompatibles nuls ; 179 044 visites de couples candidats ; 79 744 extractions de moments, autant de réflexions et de projections ; 47 936 projections primitives, 23 808 restitutions de μ*χ par J_r, autant de contrôles des puissances premières par factorisation, 310 072 contributions de secteurs. Toutes les assertions ont réussi lors de l'exécution du moteur JavaScript. Le banc couvre les degrés 2 à 8 ; la preuve couvre tous les degrés n≥2. Il teste les comptages, pas tous les états complets FEP.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_bernoulli_observable_hierarchy.js

Sources internes : [PR64](https://github.com/Memorithm/FEP/pull/64), [PR74](https://github.com/Memorithm/FEP/pull/74), [PR75](https://github.com/Memorithm/FEP/pull/75), [PR76](https://github.com/Memorithm/FEP/pull/76). Sources classiques consultées le 2 décembre 2026 : NIST DLMF [24.4.1 et 24.4.3](https://dlmf.nist.gov/24.4), [24.8.3](https://dlmf.nist.gov/24.8.E3), [27.10](https://dlmf.nist.gov/27.10), [25.15.2](https://dlmf.nist.gov/25.15.E2). Priorité bibliographique de l'articulation FEP et relecture indépendante non établies. Rejeu distant requis. Le noyau normatif et les axes sur K non entier et π restent inchangés.

---

## PR78 — Texte source archivé

[PR78](https://github.com/Memorithm/FEP/pull/78) · [source immuable](https://github.com/Memorithm/FEP/blob/c68f0a0e4b6aad1f67a9e6293a0cc4e41d026aaa/docs/source/FEP_niveau1_identifiabilite_locale_caracteres.md) · blob `390450a8abee078c2b5f98f184c4c6067575ba53`.

# FEP — Identifiabilité locale des caractères et nombre d'ordres

Référentiel ZEKRITI TAREK. Extension expérimentale à pas unitaire, prolongeant PR75–77. D : démonstration ; V : vérification finie ; C : question ouverte. Noyau normatif inchangé.

**Mise à jour (B.22).** La conjecture C du §4 est réfutée par deux caractères primitifs pairs modulo 34081 sur p=30. Voir [le contre-exemple et sa preuve](FEP_niveau1_collisions_premier_ordre.md). Les résultats D et V ci-dessous restent valides ; la question de séparation au premier ordre pour les caractères impairs demeure ouverte.

## 1. Cadre : signatures normalisées à taille fixe

Fixer un conducteur m≥3, un nombre de phases p≥1, et des caractères primitifs modulo m de même parité. Par PR77, pour tout ordre r≥1 compatible, soit χ(−1)=(−1)^(r+1), on dispose de

    S_(r,χ)(p)=Σ_(d|p) μ(d)d^r χ(p/d).

L'ordre initial r0 est 1 pour les caractères pairs et 2 pour les impairs. Les signatures sont complexes, exactes et normalisées par les coefficients non nuls de PR77 ; elles ne sont pas des mesures physiques. L'étalonnage polynomial de PR77 peut lui-même demander des informations arithmétiques sur les diviseurs. La présente restriction à une taille concerne les signatures normalisées disponibles, et non un protocole indépendant de toute information auxiliaire.

Décomposer p=g0 u, où g0 contient toutes les puissances des premiers de p divisant m, et pgcd(u,m)=1. Si g0 n'est pas sans carré, toutes les signatures sont nulles pour tous les caractères : dans la somme, μ(d)≠0 exige d sans carré, tandis que χ(p/d)≠0 exige que g0 divise d. Ce cas est bloqué et aucun ordre ne le distingue.

Sinon poser g=g0, R=g rad(u), k=ω(u), D=2^k. Le radical rad(u) est le produit des premiers distincts de u (rad(1)=1). Les seuls diviseurs pouvant contribuer sont

    E={g e : e|rad(u)} ; |E|=D.

Pour d∈E, c_χ(d)=μ(d)χ(p/d) est une racine de l'unité signée, de module 1.

## 2. Théorème d'équivalence locale (D)

En dehors du cas bloqué, deux caractères primitifs χ,ψ de même parité donnent exactement les mêmes signatures S_(r,χ)(p)=S_(r,ψ)(p) pour tous les ordres compatibles r≥1 si et seulement si

    χ(ℓ)=ψ(ℓ) pour chaque premier ℓ|u.

Il suffit de comparer D ordres consécutifs de la parité compatible, r0,r0+2,...,r0+2(D−1). Cette borne est suffisante, non nécessairement minimale pour la classe des caractères.

Preuve : ces D valeurs constituent le système

    S_(r0+2j,χ)(p)=Σ_(d∈E) [d^r0 c_χ(d)] (d²)^j, j=0,...,D−1.

La matrice de Vandermonde est inversible, car les d² sont deux à deux distincts. Explicitement, pour d∈E, former le polynôme

    P_d(X)=∏_(e∈E,e≠d)(X−e²)=Σ_(j=0)^(D−1) a_(d,j) X^j.

Alors

    c_χ(d)= [Σ_j a_(d,j) S_(r0+2j,χ)(p)] / [d^r0 P_d(d²)].

Pour chaque premier ℓ|u, les coefficients de g et gℓ sont non nuls et

    χ(ℓ)=−c_χ(g)/c_χ(gℓ).

En effet μ(gℓ)=−μ(g) et χ(p/g)=χ(ℓ)χ(p/(gℓ)). On retrouve donc toutes les valeurs locales. Réciproquement ces valeurs déterminent tous les coefficients par multiplicativité, puis toutes les signatures. Si u=1, D=1 et aucun premier unitaire ne doit être reconstruit.

Soit H_p le sous-groupe de U_m engendré par les classes des premiers divisant u. Les classes d'équivalence locale sont les restrictions des caractères à H_p. Si H_p=U_m, tout caractère dans la classe de parité étudiée est identifiable. Plus généralement, la parité étant fixée, H_p peut être remplacé par le sous-groupe engendré par H_p et −1 ; deux caractères de même parité sont égaux sur l'un si et seulement s'ils sont égaux sur l'autre. Si ce sous-groupe vaut U_m, l'identification globale est garantie. S'il est propre, les caractères de même parité ne sont pas tous distinguables dans la famille complète ; la restriction aux seuls primitifs peut néanmoins rendre la discrimination injective. On ne déduit pas la factorisation de p, puisque l'ensemble E est construit à partir de ses facteurs.

## 3. Un seul ordre suffisamment élevé suffit (D)

Soit h=φ(m). Choisir un ordre r≥r0 de la parité compatible tel que

    r≥R ceil(log2(hD)).

Alors la signature unique S_(r,χ)(p) sépare exactement les classes locales. La borne est conservatrice et concerne le degré de l'observable, non le coût en bits ni le temps de calcul.

Preuve : pour deux caractères localement distincts, prendre le plus grand d∈E dont les coefficients diffèrent. Si d=1 ou aucun coefficient plus petit ne diffère, la séparation est immédiate. Sinon d≥2. Deux racines h-ièmes distinctes ont distance au moins 2 sin(π/h)≥4/h ; le signe μ(d) est identique pour les deux caractères. Le terme dominant de la différence a donc module au moins (4/h)d^r. Les autres termes ont module total au plus 2(D−1)(d−1)^r. Comme d≤R et (1−1/R)^R<1/2 pour R≥2,

    2(D−1)(1−1/d)^r < 2(D−1)/(hD) < 4/h.

La différence ne peut être nulle. Réciproquement des caractères localement équivalents ont toutes leurs signatures égales. D=1 ne demande aucune séparation supplémentaire. Ce résultat suppose une signature exacte ; aucune robustesse à la mesure bruitée n'est revendiquée.

## 4. Conséquence pour une famille minimale d'observables (D et C)

Il faut distinguer le nombre d'ordres, le degré maximal, les données d'étalonnage et la précision. Un ordre élevé suffit théoriquement pour les classes locales non bloquées, mais peut être beaucoup plus coûteux que D ordres modestes. La reconstruction Vandermonde donne une méthode linéaire explicite et ne nécessite pas d'énumérer les caractères candidats. Le théorème d'ordre élevé établit l'injectivité, pas un algorithme efficace de décodage.

Question C : le premier ordre supérieur compatible (r=1 pair, r=2 impair) sépare-t-il déjà toutes les classes locales, pour tout m et p non bloqué ? Le banc ci-dessous ne trouve aucun contre-exemple ; cela reste une conjecture expérimentale, sans extrapolation hors du domaine vérifié. La comparaison de caractères de parités différentes n'est pas couverte.

Les classes locales ne sont pas des classes de congruence du magma, et ne concernent pas les registres irrationnels dont la taille est infinie. Toutes les conclusions sur des profils rationnels s'appliquent aux copies K=±p/(Np+q), N≥1, q admissible, par la rigidité de PR64.

![Reconstruction locale](../figures/FEP_identifiabilite_locale.svg)

Figure : support exponentiel à taille p fixée, observations de même parité, inversion et restriction du caractère. Cas bloqué séparé. Le diagramme illustre une preuve et non un résultat de mesure.

## 5. Vérification exacte (V)

Banc BigInt : tous les conducteurs m de 3 à 48, p=1..256, 710 caractères dont 434 primitifs, 19 groupes d'unités non cycliques. Construction des caractères par extensions de sous-groupes ; calcul exact dans Z[X]/Φ_(φ(m)). Le test compare les signatures obtenues par somme de diviseurs et par produits sur puissances premières, vérifie explicitement les coefficients de Lagrange et compare les partitions d'équivalence.

Résultats : 17 152 configurations (m,p,parité ayant au moins un primitif), dont 2 157 bloquées ; 111 104 contrôles de produits premiers ; 414 240 identités de reconstruction des coefficients ; 618 496 comparaisons de paires, dont 585 955 paires localement distinctes, chacune contrôlée par le système complet et par l'ordre élevé. Le maximum de D est 16 ; le maximum de l'ordre suffisant calculé est 2 296. Aucune des 585 955 paires distinctes ne collisionne au premier ordre supérieur compatible sur ce domaine. Les tests comparent des signatures calculées par formules de PR77 ; ils ne rejouent pas tous les états FEP.

Toutes les assertions ont réussi lors de l'exécution dans le moteur JavaScript. Reproduction : node verification/FEP_6.0_niveau1_voies/verify_local_character_identifiability.js.

Sources internes : [PR64](https://github.com/Memorithm/FEP/pull/64), [PR75](https://github.com/Memorithm/FEP/pull/75), [PR76](https://github.com/Memorithm/FEP/pull/76), [PR77](https://github.com/Memorithm/FEP/pull/77). La preuve utilise l'interpolation classique de Vandermonde et la séparation élémentaire des racines de l'unité ; priorité bibliographique de l'articulation FEP et relecture indépendante non établies. Rejeu distant requis. Le noyau normatif et les axes sur K non entier et π demeurent inchangés.

---

## PR79 — Texte source archivé

[PR79](https://github.com/Memorithm/FEP/pull/79) · [source immuable](https://github.com/Memorithm/FEP/blob/c68f0a0e4b6aad1f67a9e6293a0cc4e41d026aaa/docs/source/FEP_niveau1_collisions_premier_ordre.md) · blob `25fb0779b16be0ba4034e0fbe75d1bf2e02fe0f9`.

# FEP — Réfutation de la séparation au premier ordre supérieur

Référentiel ZEKRITI TAREK. Extension expérimentale à pas unitaire, prolongeant PR76–78. D : démonstration ; V : vérification finie ; C : question ouverte. Noyau normatif inchangé.

## 1. Statut de la conjecture de PR78 (D)

PR78 a montré que, pour p fixé, les signatures normalisées S_(r,χ)(p)=(id^r·μ)*χ évaluées à p, r≥1, reconstruisent les classes locales avec un nombre suffisant d'ordres compatibles. Le premier ordre supérieur compatible est r=1 pour les caractères pairs et r=2 pour les impairs. Le banc de PR78 ne présentait aucune collision locale à cet ordre pour les conducteurs 3..48 et p≤256.

La conjecture d'injectivité universelle à ce premier ordre est FAUSSE. Le contre-exemple suivant appartient à la classe primitive paire, avec p=30 et conducteur m=34081. Les théorèmes de reconstruction par Vandermonde, d'équivalence locale et d'ordre élevé de PR78 restent inchangés.

## 2. Construction explicite des deux caractères (D)

Les nombres 173 et 197 sont premiers ; 2 est générateur de leurs groupes d'unités (ordres respectifs 172 et 196). La vérification entière consiste à parcourir les puissances de 2 modulo chaque premier, qui donnent tous les résidus non nuls avant le retour à 1. Soit t_l(v) le logarithme discret de v modulo l en base 2.

Sur U_m, m=173·197=34081, définir

    χ_A(v)=exp(2πi[129 t_173(v)/172 +147 t_197(v)/196]),
    χ_B(v)=exp(2πi[129 t_173(v)/172 +49 t_197(v)/196]).

Les deux caractères sont prolongés par zéro hors des unités. Par le théorème chinois des restes, ils sont primitifs modulo m : chacune de leurs deux composantes sur un groupe d'unités premier est non principale. Les exposants locaux sont tous strictement compris entre zéro et l'ordre du groupe correspondant. Leur parité est paire, puisque χ_A(−1)=(-1)^(129+147)=1 et χ_B(−1)=(-1)^(129+49)=1.

Les logarithmes discrets utiles sont

| v | t_173(v) | t_197(v) |
|---:|---:|---:|
| 2 | 1 | 1 |
| 3 | 27 | 181 |
| 5 | 39 | 89 |

Les valeurs locales se calculent exactement en arithmétique modulaire, sur un dénominateur commun 8428=ppcm(172,196) :

| v | χ_A(v) | χ_B(v) |
|---:|---:|---:|
| 2 | −1 | +1 |
| 3 | +1 | −1 |
| 5 | +1 | −1 |

Les restrictions au sous-groupe engendré par 2,3,5 sont distinctes. Comme pgcd(30,m)=1, le registre n'est pas bloqué au sens de PR78.

## 3. Collision et séparation exacte (D)

Pour p=30=2·3·5, la formule multiplicative de PR77 donne

    S_(r,A)(30)=−(2^r+1)(3^r−1)(5^r−1),
    S_(r,B)(30)=−(2^r−1)(3^r+1)(5^r+1).

À r=1, les deux expressions valent −24. Les observables normalisées de premier ordre supérieur ne distinguent donc pas les classes locales.

La différence est exactement

    S_(r,A)(30)−S_(r,B)(30)=2(6^r+10^r−15^r−1).

Pour tout entier r≥2, (6/15)^r+(10/15)^r ≤ (2/5)^2+(2/3)^2 <1. La différence est strictement négative. En particulier, au premier ordre compatible suivant, r=3, les deux signatures valent respectivement −29016 et −24696, écart −4320. Dans cette famille à deux caractères, le premier ordre admissible séparateur est exactement r=3. Cela ne signifie pas que r=3 sépare toutes les autres classes du même conducteur.

La taille p=30 admet des profils attractifs, par exemple α=7/30. Les copies sous l'unité K=±30/(30N+7), N entier≥1, appartiennent bien au domaine étudié. La signature est toutefois construite par des comptages sur les profils de taille p, pas par l'observation d'un unique profil α=7/30.

## 4. Classification des collisions de restrictions réelles pour au plus trois premiers (D)

Fixer r≥1, p=gu non bloqué, g porté par les premiers du conducteur m, u premier à m, et deux caractères de même parité dont les valeurs sur les premiers de u appartiennent à {−1,+1}. Écrire u=∏ l_i^(e_i). Le module de la signature est

    |S_(r,χ)(p)| = g^r ∏ (l_i^r−χ(l_i)),

et son signe est

    μ(g)(−1)^ω(u) ∏ χ(l_i)^(e_i−1).

La signature est réelle et non nulle sur ce domaine. Poser ρ_r(l)=(l^r+1)/(l^r−1)>1. Pour des premiers distincts l, cette fonction est strictement décroissante. Le quotient des modules de deux signatures se réduit, après annulation des valeurs communes, à un produit de ρ_r(l) et de leurs inverses. Une collision de module exige donc une égalité de produits entre deux ensembles disjoints de premiers où les restrictions diffèrent.

Si u contient au plus deux premiers distincts, une telle égalité entre restrictions différentes est impossible : un produit non vide de facteurs >1 ne vaut pas 1, et deux facteurs ρ_r(l) distincts ne sont pas égaux. Un seul ordre r≥1 suffit alors pour distinguer toutes les restrictions locales réelles. Ceci ne couvre pas les restrictions complexes.

Si u contient exactement trois premiers a<b<c, la seule égalité non triviale possible est

    ρ_r(a)=ρ_r(b)ρ_r(c),

car seul le facteur le plus grand peut égaler un produit de deux facteurs >1. Les deux restrictions doivent être opposées sur les trois premiers, de type (−1,+1,+1) et (+1,−1,−1). Développer l'égalité donne la condition nécessaire et suffisante de collision de module :

    (b^r−a^r)(c^r−a^r)=a^(2r)−1.

La collision signée exige en plus e_a+e_b+e_c−3 pair, car le rapport des signes est (−1)^(e_a+e_b+e_c−3). Pour un u sans carré cette condition est automatique. Le facteur g^r et le signe μ(g) sont communs. Cette classification concerne des restrictions réalisables ; l'existence de signes abstraits ne garantit pas qu'ils s'étendent à deux caractères primitifs de même conducteur et de même parité.

À r=1 la condition devient

    (b−a)(c−a)=a²−1.

Pour a fixé, les candidats b,c s'obtiennent donc en énumérant les paires de diviseurs positifs distincts de a²−1, et en exigeant b,c premiers. Pour chaque triplet collisionnant à r=1, la collision de module disparaît à tout r>1 : la relation (ab)+(ac)=(bc)+1 et les inégalités 1<ab<ac<bc impliquent par stricte convexité de x↦x^r que (ab)^r+(ac)^r < (bc)^r+1. Une preuve directe consiste à écrire la différence des puissances sous forme d'intégrales de r x^(r−1) sur des intervalles de même longueur, le plus haut donnant une intégrale strictement supérieure.

Ainsi, dans la classe des restrictions réelles sur au plus trois premiers, deux ordres distincts r=1 et r=3 suffisent pour la parité paire ; le premier seul suffit si aucun triplet ne satisfait la condition ou si les signes se distinguent déjà. Pour la parité impaire, la conjecture de séparation à r=2 n'est pas résolue ici.

## 5. Contrôles exacts (V)

Le vérificateur indépendant parcourt les groupes d'unités de 173 et 197, vérifie la primalité, la primitivité des racines, la non-trivialité des composantes, la parité et les valeurs de χ sur les diviseurs de 30. Il confronte les sommes de diviseurs aux produits locaux : 62 identités pour r=1..31 et les deux caractères, ainsi que 31 différences exactes. Les résultats incluent la collision à r=1 et la séparation à tous les ordres testés r≥2 ; la preuve couvre tous les entiers r≥2.

Un banc complémentaire examine les 25 premiers ≤97 : 1500 configurations à deux premiers (ordres 1..5), 2300 triplets à l'ordre 1, 24400 évaluations de signes. Onze collisions abstraites de module sont détectées sur les triplets. Elles sont des candidats de restrictions réelles ; leur extension à des caractères primitifs pairs n'est pas affirmée. Le triplet (2,3,5) dispose du certificat complet ci-dessus. Il est minimal en produit parmi les supports à trois premiers, mais le conducteur 34081 n'est pas démontré minimal et aucun énoncé de minimalité globale sur les restrictions complexes n'est avancé.

Le premier essai indépendant a échoué à cause du pgcd signé pour l'entrée −1 ; la version finale utilise un pgcd non négatif et a réussi toutes les assertions. Les calculs sont réalisés en entiers exacts et BigInt. Ils vérifient les signatures normalisées, pas une simulation exhaustive de tous les états FEP.

![Collision et séparation](../figures/FEP_collision_premier_ordre.svg)

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_first_order_collision.js.

Sources internes : [PR77](https://github.com/Memorithm/FEP/pull/77), [PR78](https://github.com/Memorithm/FEP/pull/78). Les identités de multiplicativité et la notion de caractère primitif sont celles des notes précédentes ; la construction CRT est explicite. Antériorité bibliographique et relecture indépendante non établies. Rejeu distant requis. Le noyau normatif et les axes sur K non entier et π demeurent inchangés.

---

## PR80 — Texte source archivé (clôturée sans fusion)

[PR80](https://github.com/Memorithm/FEP/pull/80) · [source immuable](https://github.com/Memorithm/FEP/blob/084b99558c4f60d357fefb3437e24f4f3e69c80b/docs/source/FEP_niveau1_conducteur_minimal_et_puissances_premieres.md) · blob `35a2e16edf3af575bf30f257a78d884f9e941ad7`.

# FEP — Conducteur minimal d'une collision réelle et séparation sur les puissances premières

Référentiel ZEKRITI TAREK. Extension expérimentale à pas unitaire, prolongeant PR78–79. D : démonstration ; V : vérification finie exhaustive ; C : question ouverte. Noyau normatif inchangé.

## 1. Minimum ciblé et comptage des extensions (D/V)

On fixe les deux restrictions A=(-1,+1,+1) et B=(+1,-1,-1) sur 2,3,5 et la parité paire (valeur +1 sur -1). On cherche le plus petit conducteur m admettant les deux restrictions par des caractères primitifs. Nécessairement pgcd(m,30)=1. Ce minimum ciblé ne concerne ni les autres supports ni toutes les restrictions complexes.

Pour tout m premier à 30, soit H_m le sous-groupe de U_m engendré par 2,3,5,-1. Pour un choix A ou B, propager les signes prescrits depuis l'identité le long des arêtes de multiplication par ces quatre générateurs. Si une même unité reçoit deux signes différents, aucune extension n'est possible. Sinon la propagation définit un homomorphisme H_m→{±1}. En effet le graphe orienté atteint tout H_m (les inverses sont des puissances positives), et l'identité de concaténation des mots donne la multiplicativité. Le nombre E_A(m) ou E_B(m) de caractères de U_m satisfaisant la prescription est alors |U_m|/|H_m|, et zéro en cas d'incompatibilité. Preuve d'extension : adjoindre successivement un générateur x au sous-groupe courant H. Si k est le plus petit entier positif tel que x^k∈H, choisir une des k racines complexes de la valeur prescrite sur x^k, puis étendre sur les classes x^jH, 0≤j<k. Il existe exactement k extensions à cette étape, donc le produit des indices vaut l'indice total.

Tout caractère modulo m possède un conducteur unique d|m et provient d'un caractère primitif modulo d. Cela résulte de la décomposition CRT en groupes d'unités de puissances premières : dans chaque chaîne de réductions, prendre le plus petit exposant auquel le caractère descend ; la réduction est surjective. Comme m est premier à 30, les restrictions sont conservées sous ces réductions, y compris au conducteur 1 (où seule la prescription triviale est compatible). Ainsi
    E_X(m)=Σ_(d|m) P_X(d),
    P_X(m)=Σ_(d|m) μ(m/d) E_X(d), X=A,B,
où P_X compte les extensions primitives.

Le certificat exhaustif parcourt les 1093 entiers m≤4097 premiers à 30, y compris m=1, par ordre croissant. Il utilise la propagation sur H_m pour les deux prescriptions, puis l'inversion de Möbius. Aucun m<4097 n'a simultanément P_A(m)>0 et P_B(m)>0 ; à m=4097, P_A=2 et P_B=1. Les 2 050 251 sommets visités et 3325 contributions de Möbius sont calculés en entiers exacts. La minimalité dans ce domaine est donc un résultat de recherche finie exhaustive, appuyé sur le théorème de comptage, non une extrapolation.

## 2. Certificat CRT explicite (D/V)

4097=17·241, deux premiers, avec racines primitives 3 et 7 respectivement. Les logarithmes discrets de 2,3,5 dans ces bases sont respectivement (14,1,5) et (190,182,138). L'ordre des deux groupes est 16 et 240. Les caractères sont
    χ_(a,b)(v)=exp(2πi[a log_3(v mod 17)/16+b log_7(v mod 241)/240]),
sur les unités, zéro ailleurs. Les deux caractères A ont exposants (8,60) et (8,180) ; le caractère B a (8,120). Les trois sont primitifs (composantes non principales) et pairs (a+b pair). L'énumération indépendante des 1793 paires d'exposants non nuls de parité paire confirme exactement ces trois solutions. Les restrictions calculées sur 2,3,5 sont les prescriptions ci-dessus. Donc les signatures normalisées à p=30 sont celles de PR79, notamment S_1=-24 pour les trois caractères, et S_3=-29016 pour les deux A contre -24696 pour B. Les deux A sont localement équivalents, donc restent indiscernables à cette taille même à tous les ordres. La réduction du conducteur de 34081 à 4097 conserve le contre-exemple de PR79.

## 3. Séparation sur un seul premier unitaire, même complexe (D)

Fixer r≥1 entier, p=gu non bloqué au sens de PR78, g sans carré porté par les premiers du conducteur m, u=ℓ^e avec ℓ premier ne divisant pas m et e≥1. La signature, à facteur commun μ(g)g^r près, est
    f(z)=z^(e-1)(z-L), z=χ(ℓ), L=ℓ^r≥2.
On démontre que f est injective sur l'ensemble de toutes les racines de l'unité, même sans fixer leur ordre commun.

Supposons f(z)=f(w). L'égalité des modules donne |z-L|²=|w-L|², donc Re(z)=Re(w). Sur le cercle unité, w=z ou w=z^(-1). Le seul cas à éliminer est w=z^(-1)≠z. Dans ce cas z²≠1 et l'égalité implique
    z^(2e)-1 = L z (z^(2e-2)-1).
Si le membre droit est nul, z^(2e)=z^(2e-2)=1, contradiction avec z²≠1. Sinon prendre les normes dans le corps cyclotomique Q(z), de degré N. La norme d'un entier algébrique non nul est un entier non nul (produit des conjugués, ou déterminant de la multiplication sur une base entière). La norme de z est de module 1 et chaque conjugué de z^(2e)-1 est de module ≤2. Il vient
    L^N ≤ |Norm(z^(2e)-1)| ≤ 2^N.
Ainsi L=2 et toutes les bornes sont des égalités. En particulier |z^(2e)-1|=2, donc z^(2e)=-1. L'équation initiale impose alors |z^(2e-2)-1|=1 ; cette racine de l'unité est exp(±iπ/3). Par quotient, z²=-exp(∓iπ/3) est une racine primitive cubique. Mais z^(2e)=(z²)^e ne peut être -1. Contradiction.

Une seule signature normalisée à n'importe quel ordre r≥1 sépare donc toutes les restrictions locales sur un seul premier unitaire, réelles ou complexes. En particulier r=1 suffit pour les caractères pairs, r=2 pour les impairs. Ce résultat ne distingue pas deux caractères ayant même valeur sur ℓ ; il ne prétend pas identifier le caractère global. Si u=1, il n'y a qu'une classe locale ; si p est bloqué, toutes les signatures s'annulent.

## 4. Renforcement du théorème des trois premiers réels (D)

Pour u porté par exactement trois premiers a<b<c et restrictions locales réelles, PR79 établit que toute collision de module non triviale exige
    (b^r-a^r)(c^r-a^r)=a^(2r)-1,
ou, de manière équivalente,
    (ab)^r+(ac)^r=(bc)^r+1.

Cette égalité peut être satisfaite pour au plus un réel r>0. En effet, si elle vaut à r0>0, les quatre nombres 1,(ab)^r0,(ac)^r0,(bc)^r0 sont strictement croissants et les sommes des deux extrêmes et des deux intérieurs sont égales. Pour r>r0, appliquer la stricte convexité de x↦x^(r/r0) : la somme des puissances des extrêmes est strictement supérieure à celle des intérieurs. Pour 0<r<r0, la stricte concavité inverse l'inégalité. Par conséquent deux ordres positifs distincts quelconques suffisent à séparer les restrictions réelles sur au plus trois premiers unitaires, à condition de respecter la parité du canal observable. Cela vaut aussi pour les caractères impairs, par exemple aux ordres 2 et 4. On ne démontre pas ici l'absence de collision au seul ordre 2 pour trois premiers.

## 5. Contrôles exacts (V)

Le banc certifie le minimum ciblé par 1093 modules, 2 050 251 visites de sommets, 3325 contributions de Möbius, et une énumération CRT indépendante de 1793 exposants pairs. Il vérifie également 11904 identités de non-collision pour des racines primitives d'ordre 3..64, e=1..16, ℓ=2,3,5,7 et r=1..3, par réduction cyclotomique exacte. Tester une racine primitive par ordre suffit pour toutes ses conjuguées. Enfin 18400 contrôles du critère réel sur les 2300 triplets de premiers ≤97 et r=1..8 trouvent 11 collisions à r=1 et aucune aux autres ordres de ce banc ; la non-répétition à deux ordres distincts est démontrée indépendamment au §4. Toutes les assertions ont réussi lors de l'exécution JavaScript. Le banc concerne les signatures normalisées et non tous les états complets FEP.

![Conducteur minimal ciblé et séparation](../figures/FEP_conducteur_minimal.svg)

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_minimal_real_collision.js.

Sources internes : [PR77](https://github.com/Memorithm/FEP/pull/77), [PR78](https://github.com/Memorithm/FEP/pull/78), [PR79](https://github.com/Memorithm/FEP/pull/79). L'extension de caractères, la norme cyclotomique et la convexité sont utilisées comme outils classiques, avec les arguments nécessaires détaillés. Priorité bibliographique de l'articulation FEP et relecture indépendante non établies. Rejeu distant requis. Le noyau normatif et les axes sur K non entier et π restent inchangés.

---

**Clôture éditoriale.** Aucun de ces textes n'est une partie normative du manuel. La conjecture de séparation au premier ordre de PR78 est réfutée en PR79. Les travaux PR80 ont été conservés à titre d'archive, sans fusion ni validation supplémentaire. Les PR66–67 (consolidation documentaire) ne sont pas reproduites comme théorèmes. Les références aux extensions dans les anciens documents ne valent pas réintégration.
