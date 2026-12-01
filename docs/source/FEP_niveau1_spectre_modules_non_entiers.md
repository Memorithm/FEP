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
