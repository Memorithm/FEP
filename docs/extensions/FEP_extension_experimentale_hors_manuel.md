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
