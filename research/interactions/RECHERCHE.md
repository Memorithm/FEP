# Piste 1 — Interactions du noyau entier : réversibilité et commutation

Référentiel ZEKRITI TAREK, FEP 6.0 Release 1.0, niveau 1. Objectif autorisé : interactions ⊕/⊗/⊖ et oubli. Manuscrit gelé, lois inchangées. Prolonge PR51,54,55,59, pas les travaux PR62–80. La présente note de recherche est hors manuscrit et ne modifie aucun texte normatif. D : démonstration ; V : contre-test fini ; antériorité et relecture externe non établies.

## 1. Hypothèses et notations

B≥2, L≥1, K≥2, S≥1 entiers, τ=ceil(S/4), diviseur de renforcement 4, friction floor(Sn/(2L)), coefficients de l'écho 1/5,4/5,1/10. États valides x=(u,r,t,s,h), b=(v,r_b,t_b,s_b,h_b) selon §§1–4 du noyau, p=|u|, q=|v|. Distinguer égalité de l'état à cinq composantes et identité historique des occurrences. Tous les résultats ci-dessous concernent des translations à droite avec b fixé, pas l'oubli simultané de b. Poser w_j=min(r_b,h_bj), z=s s_b(K−2 d_K(t,t_b)), et clamp_R(a)=min(S,max(0,a)).

## 2. Classification complète de (x⊕b)⊖b=x (D)

Si q=0, la restitution est toujours vraie. Si p=0, elle équivaut à l'inactivité de b, soit w_j<τ pour tout j : une initialisation active adopte la phase et la polarité de b, donne un motif non vide, et a ensuite z'=K>0, donc l'effacement est inactif.

Si p>0 et z≥0, la restitution équivaut à x⊕b=x. En effet, si la phase change, l'effacement ne peut la restaurer. Sinon z est inchangé (la polarité aussi), donc l'effacement est inactif. Réciproquement, si l'assemblage est l'identité, l'effacement est inactif.

Reste p,q>0 et z<0. Calculer indépendamment de r :
- évidences e_j=floor(w_j(K+z)/(2K)), candidates si e_j≥τ ;
- sélectionner les L meilleures occurrences dans le pool résidentes non renforcées et candidates, avec ordre de force décroissant, priorité résidente, indice d'origine croissant. Restituer résidentes puis candidates, chacune dans son ordre initial.
- noter y_d=((u'_i,h'_i))_(1≤i≤k) la suite décorée résultante, C les indices des candidates retenues et n=|C|. G=0 si n=0, sinon G=floor(sum_(j∈C)e_j/n)−floor(Sn/(2L)).

Comme z<0, ni phase ni polarité ne changent ; il n'y a pas de confirmation. Si v n'est pas préfixe de u' (y compris q>k), la restitution est vraie exactement si n=0. En effet l'effacement ne fait rien, tandis que n>0 entraîne strictement une hausse de la somme des forces : chaque candidate retenue ajoutée dans une place libre a force positive, et chaque candidate remplaçant une résidente évincée est strictement plus forte que cette résidente par le départage. L'assemblage ne peut donc pas être l'identité.

Si v est préfixe de u', calculer pour i≤q d_i=min(h'_i,floor(w_i(-z)/K)), D=floor(sum_i d_i/q). Le suffixe y_d[q+1..k] est conservé intégralement. Poser a=p−(k−q). La restitution du décor exige et suffit à :
1. a≥0 et ce suffixe est égal terme à terme au suffixe de x de longueur k−q ;
2. le préfixe de y_d, après soustraction des d_i et suppression des forces nulles, est égal au préfixe décoré de x de longueur a.

En particulier, la longueur de sortie de l'assemblage est k≥p. Il faut exactement k−p suppressions pendant l'effacement. Si p=L, aucune suppression n'est possible dans un retour exact ; on exige alors les mêmes symboles à chaque position, h'_i−d_i=h_i pour i≤q et h'_i=h_i pour i>q. Aucun appariement de provenance n'est nécessaire pour l'égalité d'états.

Lorsque les conditions décorées sont satisfaites, l'ensemble EXACT des résiliences initiales r qui réalisent la restitution est :

    G<D : {0}
    G=D : {0,...,S−D}
    G>D : {S−D}.

Preuve : il faut r=max(0,clamp_R(r+G)−D). Pour r=0, cela équivaut à G≤D, car 0≤D≤S. Pour r>0, clamp_R(r+G)=r+D≤S. Si r+D<S, cela impose G=D ; si r+D=S, cela impose G≥D. Le cas G>D avec D=S est impossible (G≤S). Les conditions de décor et les scalaires sont indépendants de r. Ceci donne la classification pour tout L, incluant la frontière de saturation et le plancher D=0.

## 3. Témoin de remplacement historique sans éviction (D/V)

B=2,L=2,K=3,S=3. Prendre x=(a,0,0,−1,(1)), b=(a,3,1,+1,(3)). z=−1, τ=1, e=1. L'assemblage ajoute la candidate, G=1−floor(3/4)=1, donc y=(aa,1,0,−1,(1,1)). L'effacement cible la première occurrence, perte 1, D=1. Le résultat est x, mais la résidente originelle a été supprimée et la candidate lui a succédé. Ce suivi de provenance est une annotation externe des étapes de sélection ; aucune variable historique n'est ajoutée à la loi.

Exemple à capacité pleine pour tout L≥2 : K=S=5, B≥2, x de motif a^L et de forces (1,2,...,2), phase 0, polarité +1 ; b=(a,5,2,−1,(5)). z=−1, e=2≥τ=2. L'assemblage évince la première résidente de force 1, puis restitue le mot a^L de forces toutes égales à 2. L'effacement diminue la première force de 1. D=1, G=2−floor(5/(2L)). Pour L=2, G=D=1, tout r∈{0,...,4} convient ; pour L≥3, G=2>D, seul r=4 convient. Le résultat est exactement x. Ce témoin paramétrique est une conséquence D de la loi, non un résultat de l'énumération générale à K=S=5.

## 4. Commutation assemblage/oubli dans le secteur sans disparition résidente (D)

Soit d entier strictement positif, p>0 et h_i>d pour toute occurrence initiale. En particulier d<S. Le résident reste non vide et son motif, phase et polarité ne changent pas sous F_d. Les évidences, la liste des confirmations et les incréments c_i (0 si aucune confirmation, sinon ceil(e_j/4)) sont donc identiques dans les deux assemblages.

Notons Y=F_d(x⊕b), Z=F_d(x)⊕b. Sur le pool de sélection de x⊕b, après oubli, les forces résidentes seraient max(0,min(S,h_i+c_i)−d), et celles des candidates max(0,e_j−d). Sur le pool de F_d(x)⊕b, les forces résidentes sont min(S,h_i−d+c_i), et celles des candidates e_j. Chacune est au moins aussi grande que sa correspondante du premier pool. Le tri top-L est maximal pour la somme des forces ; supprimer les zéros ne change pas cette somme. Donc H(Z)≥H(Y).

Plus précisément, en notant R,C les ensembles des résidentes et candidates gardées dans le premier assemblage, on a

    H(Z)−H(Y) ≥ sum_(j∈C) min(d,e_j)
                + sum_(i∈R) min(d,max(0,h_i+c_i−S)).

La formule du second terme suit de h_i>d. La borne provient de la sélection du même ensemble dans le second pool, avant éventuelle amélioration de son rang.

D'où la condition nécessaire et suffisante d'égalité des décors :
(a) aucune candidate gardée dans x⊕b ;
(b) aucune candidate gardée dans F_d(x)⊕b ;
(c) h_i+c_i≤S pour toute résidente.

Nécessité : si une candidate est gardée dans le premier assemblage, la borne est strictement positive. Sinon toutes les résidentes sont gardées (p≤L), et une confirmation saturant strictement rend aussi la borne positive. Si (a),(c) valent, les forces résidentes du second pool valent exactement celles du premier après oubli ; toute candidate nouvellement gardée augmente strictement leur somme, qu'elle remplisse une place libre ou évince une résidente (priorité résidente à égalité). Suffisance : (a),(b),(c) donnent les mêmes résidentes dans le même ordre et les mêmes forces.

Lorsque (a),(b),(c) valent, les deux assemblages ont le même multiensemble d'évidences confirmées, le même G (G=0 sans confirmation), la même mise à jour de phase/polarité. Il reste exactement

    max(0,clamp_R(r+G)−d) = clamp_R(max(0,r−d)+G).

Pour r≥d, cette égalité vaut ssi r+G≤S : sans écrêtage supérieur avant oubli, les expressions coïncident ; avec écrêtage strict, le côté droit dépasse S−d. Pour r<d, elle vaut ssi G≤0 : si G>0, le côté droit est positif et strictement supérieur au côté gauche. Donc le critère complet est (a),(b),(c) et

    r+G≤S ET (r≥d OU G≤0).

Cas d=0 : identité universelle. Cas d≥S : indépendamment de p, l'oubli annule tout décor et toute résilience ; F_d(x⊕b) est vide, tandis que F_d(x)⊕b est non vide dès qu'une évidence brute w_j≥τ. Ainsi la commutation vaut exactement pour b inactive. Le secteur intermédiaire avec disparition d'au moins une résidente, 0<d<S, reste à classifier ; l'argument de pool ne s'y applique pas sans modification de l'appariement ou de l'évidence.

## 5. Écho/oubli à motif résident inchangé (D)

Sous les mêmes hypothèses 0<d<min h_i, l'appariement ordinal et la LCS sont les mêmes avant et après F_d. Pour chaque paire (i,j), à gauche F_d(x⊗b) donne max(0,min(h_i,h_bj)−d), et à droite F_d(x)⊗b donne min(h_i−d,h_bj)>0. Leur différence droite moins gauche est non négative ; elle vaut zéro exactement si h_bj≥h_i. Si h_bj<h_i elle vaut min(d,h_i−h_bj,h_i−d,h_bj)>0. La différence de somme des forces est la somme de ces écarts ; l'égalité décorée équivaut à h_bj≥h_i sur toutes les paires, y compris vacuité si aucune paire.

Phase et polarité coïncident toujours. Le facteur λ=(r_b/S)A est constant dans ce secteur. Pour l'égalité complète, ajouter la condition scalaire exacte

    max(0,min(S,floor(λr))−d)
      = min(S,floor(λ max(0,r−d))).

On peut supprimer les deux écrêtages dans ce test. Poser k=floor(λ max(0,r−d)). Les cas nécessaires et suffisants pour l'égalité scalaire sont :

| Valeur de k | Condition |
|---|---|
| k=0 | λr<d+1 |
| 1≤k<S−d | k+d≤λr<k+d+1 |
| k=S−d | λr≥S |
| k>S−d | impossible |

Preuve : le membre gauche est toujours ≤S−d<S ; par conséquent, une égalité impose k≤S−d et la saturation du membre droit est exclue. Dans le cas k=0, floor(λr)≤d est nécessaire et suffisant. Dans le cas intérieur, floor(λr)=k+d. À la borne k=S−d, le membre gauche atteint S−d exactement lorsque floor(λr)≥S. Les comparaisons se font par multiplication croisée de rationnels, sans flottants. La classification avec disparition résidente (réappariement ordinal et changement de Q), ainsi que l'étude d'écho spécifiquement sur une sortie d'assemblage, restent à faire.

## 6. Contre-test V exécuté

Le vérificateur indépendant ne charge aucun ancien moteur : oracle à tri direct, appariement ordinal, LCS par programmation dynamique, effacement et oubli explicites. Le prédicteur emploie le rang par comptage des concurrents, le découpage préfixe/suffixe et les conditions scalaires. Huit profils entiers : (B,L,K,S)=(2,1,5,5),(2,2,2,2),(2,2,3,2),(2,2,5,2),(2,2,3,3),(2,3,2,1),(2,3,3,1),(3,2,2,1).

- 2 161 528 couples pour la réversibilité complète, dont 1 058 584 à z<0.
- 448 retours non triviaux : 40 à capacité pleine (profil L=1), 408 sans éviction à l'assemblage (profil L=2,K=S=3).
- 1 608 336 triples (x,b,d) dans le secteur sans disparition résidente pour la commutation ⊕/F_d ; 1 383 028 commutations effectives.
- 1 608 336 triples pour la condition décorée de ⊗/F_d ; 981 944 commutations effectives ; le second rejeu calcule indépendamment la LCS par énumération des sous-suites et vérifie les quatre cas scalaires par comparaison entière.
- 2 161 528 contrôles de commutation ⊕/F_S.
- Toutes les assertions ont réussi dans l'exécution JavaScript. Les bancs V sont finis ; ils ne prouvent pas à eux seuls les résultats D. Le second rejeu contrôle également les 1 608 336 bornes quantitatives de masse. Les compteurs des deux exécutions concordent ; ils ne sont pas additionnés. Le témoin paramétrique à pleine capacité est démontré ci-dessus ; son rejeu systématique complémentaire reste à effectuer.

Reproduction : node verification/interactions/verify_reversibility_commutation.js ; résultat results/interactions/reversibility_commutation.json. Aucun rejeu distant rapporté à ce stade.

## 7. Position scientifique et limites

Source normative : https://github.com/Memorithm/FEP/blob/main/docs/source/FEP_6.0_manuel.src.html (blob ea0f39f7e582f126d4e7230a8c987fccc951596e, §§1–4). Antécédents internes : https://github.com/Memorithm/FEP/pull/51, /54, /55 et /59 (dynamique, fibres et distinction entre récupération et invariance). La séparation du décor et de la résilience, le critère de réversibilité et les conditions de commutation découlent des lois particulières FEP. La maximalité d'une somme de L valeurs triées, les compositions de fonctions et la résolution d'une équation scalaire écrêtée sont des outils élémentaires hérités. Aucune priorité bibliographique exclusive n'est revendiquée ; comparaison externe et relecture scientifique restent requises.

Ne pas conclure à l'existence d'un inverse global ni à la conservation d'identités historiques à partir d'un retour d'état. Le calcul du noyau, le manuscrit, les axes arrêtés et les autres pistes ne sont pas modifiés. Le plafond de trois PR quotidiennes est déjà dépassé par les anciennes PR du 2 décembre : travail conservé sur branche, aucune ouverture ni fusion de PR à cette étape.


## 8. Oubli avec suppression : secteurs supplémentaires (D/V)

Dans cette section 0<d<S, b fixé, et les paramètres sont ceux du §1. Écrire x_d=F_d(x), p'=|m(x_d)|, Y=F_d(x⊕b), Z=x_d⊕b. La masse H est la somme des forces ; la différence signée est H(Z)−H(Y). Ne pas confondre cette observable avec une distance d'états ou une mesure sémantique.

### 8.1. Interférence non positive et survie partielle (D)

Hypothèses : p>p'>0, z≤0. L'évidence de chaque entrée est identique dans les deux assemblages car la phase/polarité ne change pas et le résident reste non vide. Aucune confirmation n'est possible. Comparer les deux pools de sélection : dans Y, toute résidente disparue contribue zéro et toute candidate de force e retenue contribue max(0,e−d) ; dans Z, les forces des résidentes survivantes sont identiques et les candidates ont force e. Les résidentes supprimées sont omises. Pour tout ensemble retenu dans le premier pool, le second peut retenir les mêmes éléments encore présents, puis compléter jusqu'à sa capacité ; la somme maximale n'est donc pas inférieure. En particulier

    H(Z)−H(Y) ≥ Σ_(j candidat gardé dans x⊕b) min(d,e_j).

Ainsi la commutation intégrale dans ce secteur équivaut exactement à l'absence de candidate retenue dans chacun des deux assemblages. Nécessité : une candidate retenue dans le premier donne un écart strictement positif. S'il n'y en a aucune, Y contient exactement les résidentes survivantes ; une candidate retenue dans le second augmente strictement leur masse, car elle remplit une place libre ou évince une résidente de force strictement inférieure. Suffisance : les deux assemblages sont alors identités, donc les cinq composantes coïncident. Les évidences brutes admises ne sont pas nécessairement les évidences effectives admises.

### 8.2. Disparition de tout le motif résident (D)

Hypothèses : p>0, toutes h_i≤d. Poser J={j:w_j≥τ}, w_j=min(r_b,h_bj). Le second assemblage initialise depuis le vide : son décor est exactement ((v_j,w_j))_(j∈J), sans éviction. Une occurrence survivante de Y est soit une candidate retenue de force max(0,e_j−d), soit une résidente confirmée par une entrée j, de force max(0,min(S,h_i+ceil(e_j/4))−d). Chaque survivante correspond à un indice j distinct dans J ; les résidentes non confirmées disparaissent. La force d'une candidate survivante est strictement inférieure à w_j, et celle d'une confirmation survivante est ≤ceil(e_j/4)≤w_j. D'où H(Z)≥H(Y).

Si J est vide, les deux assemblages sont inactifs, et la commutation est universelle. Si J n'est pas vide, l'égalité des masses impose que tout j∈J soit associé à une confirmation survivante de force w_j (aucune candidate ni entrée perdue). Puisque ceil(w/4)<w pour tout entier w≥2, elle exige w_j=1, e_j=1, z=K et h_i=d pour la résidente appariée. Réciproquement, si ces conditions valent, toutes les entrées de J sont confirmées ordinalement sur des résidentes de force d ; aucune candidate n'est présente et aucun résident n'est évincé. Après oubli les seules survivantes sont ces résidentes, de force 1. Pour l'égalité décorée, leur ordre résident doit donner exactement le mot des entrées admises dans leur ordre d'origine. Puisque 0≤ρ≤K/2, z=K implique exactement la même phase et la même polarité. Les composantes de phase et polarité coïncident donc automatiquement. À l'antipode, z=0 quelle que soit la polarité. Les deux gains G sont alors égaux à 1−floor(S|J|/(2L)), et la condition scalaire du §4 s'applique.

**Journal de correction.** Une relecture intermédiaire a attribué à tort z=K à l'antipodalité de polarités opposées. Le calcul exact donne z=0, car ρ=K/2. Le test redondant des phases/polarités a été conservé, et le compteur corrigé. Un rejeu indépendant Node.js v22.16.0 a confirmé les 332 725 configurations antipodales à polarités opposées, dont 105 696 avec disparition totale et entrée active : aucune commutation dans ces dernières. Un premier contrôle strict de Node distinguait −0 et +0 ; l'égalité mathématique entière a été rétablie par zz===0. Les résultats principaux sont inchangés.

Cette commutation active avec disparition totale ne peut exister que si τ=1, donc S≤4. Pour S≥5 elle est impossible. Si p=0 dès l'origine, pour d>0, la commutation avec une entrée active est toujours impossible : les forces brutes admises à droite sont strictement diminuées à gauche (ou disparaissent). Pour d≥S, conserver le résultat du §4.

### 8.3. Contre-exemple à la domination globale de masse pour ⊕ (D)

B≥2,L=2,K≥2, phases égales et polarités égales, x de motif aa et forces (d,S), r=0, b de motif a, force et résilience S. Avec 1≤d<S, e=S, c=ceil(S/4). Assembler puis oublier donne les forces (min(c,S−d), S−d), oublier puis assembler donne (S−d+min(c,d)). La différence exacte est

    H(Y)−H(Z)=min(c,S−d)−min(c,d).

En particulier d=1 et S≥5 donnent H(Y)−H(Z)=ceil(S/4)−1>0, un écart non borné lorsque S croît. À S=20, d=1, Y a forces (5,19), résilience 14 ; Z a force (20), résilience 15. Le secteur de survie partielle avec z>0 n'admet donc pas de domination universelle de masse. La classification structurelle simplifiée des commutations de décor dans ce secteur reste ouverte.

### 8.4. Critère scalaire général pour assemblage (D)

Indépendamment des suppressions, calculer G et G' pour x et x_d, selon les multiensembles d'évidences confirmées et candidates retenues des deux assemblages (zéro si aucun effet). Ces gains sont indépendants de r. Poser T=max(0,r−d)+G'. La résilience des deux chemins est égale si et seulement si l'un des cas disjoints suivants est satisfait :

    T≤0 : r+G≤d ;
    0<T<S−d : r+G=T+d ;
    T=S−d : r+G≥S.

Si T>S−d, égalité impossible. Preuve : Y.r=max(0,clamp_R(r+G)−d)≤S−d ; Z.r=clamp_R(T). Inverser les trois valeurs possibles de la première expression. Ce critère ne suppose pas la stabilité des appariements. Il reste à l'intersecter avec l'égalité du décor et de phase/polarité. Pour survie partielle et z>0, si une évidence effective atteint τ, le second assemblage est actif : au moins une confirmation ou une candidate occupe une place libre. Si le premier assemblage est inactif alors que le second est actif, la commutation complète échoue (masse strictement accrue sur le résident oublié, car toute force survivante est strictement inférieure à S). Si les deux sont actifs, leur phase et polarité coïncident ; si les deux inactifs, également.

### 8.5. Critère exact d'écho/oubli avec réappariement (D)

Pour chaque symbole a, écrire I=(i_1,...,i_p_a) les indices résidents, J=(j_1,...,j_q_a) les indices entrants, et U la sous-suite de I dont h_i>d. Les paires sont ordinales. Le décor de F_d(x⊗b) contient, pour k≤min(p_a,q_a), l'indice i_k avec force min(h_i_k,h_b,j_k)−d ssi cette force est positive. Le décor de F_d(x)⊗b contient, pour k≤min(|U|,q_a), l'indice U_k avec force min(h_U_k−d,h_b,j_k)>0. Dans les deux cas, restituer dans l'ordre des indices résidents d'origine.

Chaque indice du premier décor apparaît dans le second, car son nouveau rang dans U ne peut qu'être inférieur ou égal à son ancien rang dans I. Ainsi le mot de gauche est une sous-suite du mot de droite ; l'écart de longueur est exactement la différence des nombres d'indices ci-dessus, sommée par symbole. Si les longueurs sont égales, les mêmes indices résidents apparaissent dans le même ordre. L'égalité décorée se réduit alors à l'égalité des forces à ces indices (pas d'ambiguïté de répétitions). Ceci donne un critère nécessaire et suffisant pour tout motif, y compris le vide.

Si les forces entrantes de chaque symbole sont non croissantes dans l'ordre de leurs occurrences, le réappariement ne réduit pas la force entrante disponible pour une résidente survivante. Pour chaque indice de gauche, sa force à droite est au moins aussi grande, puisque min(h−d,H')≥min(h,H)−d si H'≥H. Les indices supplémentaires contribuent positivement, donc la masse à droite domine. Sans cette hypothèse, il n'y a pas de domination universelle.

Exemple sur une sortie d'assemblage : B=2,L=2,K≥2,S=3. Depuis le vide de résilience nulle, assembler une entrée aa de forces (1,3), résilience 3, phase 0, polarité +1. On obtient x de motif aa, forces (1,3), résilience 1, même phase/polarité. Faire l'écho avec cette même entrée, puis F_1 : résultat a de force 2, résilience 0. Faire F_1(x), puis l'écho : résultat a de force 1, résilience 0, par réappariement sur la première occurrence entrante. Ainsi même pour un état effectivement consolidé, l'ordre inverse réduit la masse de l'écho de 1. L'égalité des phases et polarités est automatique pour tout x,b,d.

Pour la résilience, calculer λ=(r_b/S)A(x,b) et λ'=(r_b/S)A(x_d,b). Contrairement au secteur sans disparition, ces deux multiplicateurs peuvent différer et le score A peut croître ou décroître. Poser k=floor(λ' max(0,r−d)). Les quatre cas du §5 restent valides avec λr dans les seuils à gauche et ce nouveau k à droite. En conjonction avec le critère décoré, cela classifie exactement la commutation ⊗/F_d sur tous les états, en arithmétique rationnelle.

### 8.6. Contre-tests et périmètre V

Le nouveau banc utilise un oracle de sélection et une LCS scalaire, puis des rangs par symbole pour la prédiction de l'écho. Six profils entiers, normalisation de la phase résidente à zéro et de sa polarité à +1 (rotations communes et inversion simultanée préservent les comparaisons, y compris la différence de phase des deux chemins d'écho). Résultats V : 1 701 970 triples normalisés, dont 908 624 avec suppression partielle, 741 644 avec suppression totale et 51 702 avec résident initialement vide. 644 664 contrôles du secteur partiel z≤0 ; 761 644 commutations d'assemblage et 1 220 036 commutations d'écho. 1 592 inversions de domination de masse pour l'écho ; aucune pour l'assemblage sur ces seuls petits profils. 1 426 198 contrôles sous monotonie des forces entrantes par symbole. Les critères scalaires, les inclusions d'indices et les égalités décorées ont tous passé les contrôles. Les résultats détaillés sont enregistrés dans results/interactions/deletion_commutation.json. Les compteurs du nouveau domaine ne sont pas additionnés aux rejeux du §6. La famille paramétrique de §8.3 est contrôlée séparément sur 32640 couples (S,d), 2≤S≤256 et 1≤d<S, par un oracle scalaire de confirmation alignée à L=2 ; le témoin de l'écho consolidé est aussi calculé directement. Voir verification/interactions/verify_mass_reversal_witnesses.js et son JSON.

Aucun modèle probabiliste ni extension de la loi n'est utilisé. Aucun résultat n'est revendiqué hors des secteurs démontrés ; le secteur ⊕ à z>0 avec survie partielle demande encore une description structurelle complète. Les outils de sélection maximale, sous-suites ordinales et écrêtage sont hérités ; les conditions et contre-exemples sont dérivés des lois particulières FEP. Antériorité externe et rejeu RemoteOps restent à établir. Manuscrit inchangé.


## 9. Secteur positif à disparition partielle : critère exact et stabilité des rangs (D/V)

### 9.1. Hypothèses et réduction à deux listes pondérées

Même profil de loi que §1, B≥2, L,K,S entiers admissibles, z>0, 0<d<S, 0<p'=|m(F_d(x))|<p=|m(x)|. Pour chaque symbole a, I_a désigne les indices résidents, U_a leur sous-suite de forces h_i>d, J_a les indices des entrées admises e_j≥τ, tous dans l'ordre d'origine. Les évidences e_j=floor(min(r_b,h_bj)(K+z)/(2K)) ne changent pas entre les deux chemins, puisque le résident demeure non vide. Définir c_j=ceil(e_j/4).

Construire deux listes P et Q, avec étiquettes d'indices d'origine :
- P : chaque résidente i de rang k dans I_a reçoit la force min(S,h_i+c_(J_a[k])) si k≤|J_a|, sinon h_i. Puis chaque entrée de rang k>|I_a| dans J_a devient candidate de force e_j.
- Q : chaque résidente i dans U_a de rang k reçoit min(S,h_i−d+c_(J_a[k])) si k≤|J_a|, sinon h_i−d. Puis chaque entrée de rang k>|U_a| dans J_a devient candidate de force e_j.
La liste est ordonnée résidentes puis candidates, et indices d'origine croissants dans chaque classe. Une confirmation est comptée dans le gain même si la résidente confirmée n'est pas retenue.

Pour une liste W de forces positives, définir N_W(t)=nombre de forces ≥t. Si |W|≥L, son seuil θ_W est le plus grand t tel que N_W(t)≥L ; sinon θ_W=0. Garder toutes les forces >θ_W, puis les L−N_W(θ_W+1) premières égalités au seuil dans l'ordre de la liste. Cela reproduit exactement la priorité résidente et le départage ordinal, sans trier. Dans P, supprimer les forces retenues ≤d et retrancher d aux autres ; dans Q, ne rien retrancher.

**Critère général D.** La commutation de décor vaut si et seulement si les deux listes ainsi filtrées ont même longueur et, à chaque rang de restitution, même symbole et même force. La phase/polarité coïncident automatiquement dès que les décors coïncident : si les deux assemblages sont actifs, le même pas est appliqué ; s'ils sont inactifs, aucun. Si P est actif, J est non vide, et Q est actif car p'<L. Si P est inactif mais J non vide, Q renforce au moins une force survivante strictement inférieure à S ou admet une candidate dans une place libre. La sélection maximale donne une masse strictement supérieure à celle du résident oublié : les décors ne peuvent coïncider. Le gain G de P et G' de Q se calcule sur toutes les confirmations et les candidates retenues comme au §2. Les intervalles du §9.3 déterminent ensuite exactement toutes les résiliences r autorisant la commutation, sans reconstruire deux états complets pour chaque r.

Ce critère est une classification algorithmique par seuils, rangs et intervalles, pas une formule fermée indépendante des motifs. Il traite tout le secteur positif partiel, y compris réappariements, évictions, répétitions et saturations. La recherche d'une simplification combinatoire plus compacte n'est pas revendiquée comme résolue.

### 9.2. Masse : identité générale et stabilité des préfixes par symbole (D)

Noter Y=F_d(x⊕b), Z=F_d(x)⊕b. Pour des forces positives entières, la somme des L plus grandes forces est Σ_(t=1)^S min(L,N_W(t)). En effet chaque force de valeur v contribue une unité pour chaque t≤v et au plus L occurrences sont retenues à chaque niveau. Le tri puis l'oubli donne le même total que la transformation de toutes les forces de P par (h−d)_+, puis sélection des L plus grandes (les égalités n'affectent pas le total). D'où l'écart exact, sans hypothèse sur le réappariement :

    H(Z)−H(Y)=Σ_(t=1)^S [min(L,N_Q(t))−min(L,N_P(t+d))].

Le signe peut varier et une somme nulle ne garantit pas la commutation.

**Théorème du préfixe survivant.** Supposer que, pour chaque symbole a, U_a est un préfixe de I_a. Les appariements des survivantes sont inchangés. Construire une bijection des jetons de Q avec les jetons de P après oubli, en omettant les résidentes supprimées non confirmées (de contribution nulle) : une survivante correspond à elle-même, une résidente supprimée confirmée correspond à l'entrée qui la confirmait (devenue candidate), une ancienne candidate correspond à elle-même. La force à droite domine point par point celle à gauche :
- survivante : min(S,h_i−d+c) ≥ min(S,h_i+c)−d ;
- résidente supprimée confirmée : e_j≥ceil(e_j/4)≥max(0,min(S,h_i+c_j)−d) ;
- ancienne candidate : e_j≥max(0,e_j−d).
Les poids nuls à gauche sont conservés dans cette comparaison seulement, pas dans l'état. Ainsi N_Q(t)≥N_P(t+d) pour tout t≥1 et H(Z)≥H(Y). La condition est automatique lorsque les symboles résidents sont tous distincts. Avec les résultats §§4,8.1–8.2, la domination vaut donc pour les motifs résidents sans répétitions, tout d≥0, toute interférence et même si le résident est initialement vide.

**Égalité exacte des masses dans ce secteur.** Soit T l'ensemble des jetons de P retenus et positifs après oubli, réétiquetés selon la bijection. Poser θ=min de leurs forces après oubli si |T|=L, et θ=0 sinon. L'égalité des masses équivaut aux deux conditions : (i) chaque jeton de T a la même force dans Q qu'après oubli de P ; (ii) chaque jeton de Q hors T a force ≤θ. Si une force de T augmente, la somme augmente en conservant T ; si un jeton extérieur dépasse θ, un remplacement (ou un ajout si |T|<L) augmente strictement la somme. Inversement (i),(ii) assurent que T est optimal dans Q. Des substitutions à égalité du seuil restent possibles ; l'ordre de restitution du §9.1 demeure indispensable à l'égalité d'états.

**Corollaire sans troncature.** Si |P|≤L, alors |Q|≤|P|≤L. L'égalité des masses équivaut à : aucune ancienne candidate, aucune saturation stricte des confirmations survivantes (h_i+c_j≤S), et chaque résidente supprimée confirmée a h_i=d avec e_j=1. Les anciennes candidates auraient un gain strict de masse à droite, et pour une résidente supprimée confirmée, e_j≥2 donne ceil(e_j/4)<e_j. Pour e_j=1, égalité exactement si h_i=d. Les deux forces d'une survivante sont égales exactement sans saturation stricte initiale. En cas d'égalité, la seule différence possible de décor provient du déplacement des jetons confirmés supprimés vers la fin de la liste, et de leur ordre candidat. Lorsque S≥5 (τ≥2), aucun de ces jetons ne peut subsister dans un cas d'égalité : le critère simplifie en absence d'ancienne candidate, absence de confirmation de résidente supprimée et absence de saturation stricte des survivantes. Il est alors nécessaire et suffisant pour la commutation de décor. Ajouter les conditions de résilience.

### 9.3. Tous les intervalles de résilience (D)

Valable pour n'importe quel décor et toute interférence, y compris les secteurs précédents, dès lors que les gains entiers G,G' sont définis par les deux assemblages et indépendants de r. Hypothèse 0<d<S. Poser M=S−d et R=clamp_R(G'). Écrire [a,b]_Z pour les entiers d'un intervalle fermé (vide si a>b). Les résiliences initiales r∈[0,S]_Z donnant une égalité scalaire sont l'union des intervalles suivants, intersectés avec leur domaine :

- Pour 0≤r<d : si R=0, r≤d−G ; si 0<R<M, r=d+R−G ; si R=M, r≥S−G ; si R>M, aucun r.
- Pour d≤r≤S : r≤d−max(G,G') ; plus [d+1−G,S−1−G]_Z si G=G' ; plus le singleton {S−G'} si G≥G'.

Preuve : le membre gauche vaut clamp_(M)(r+G−d), le droit clamp_(S)(max(0,r−d)+G'). Si r<d, le membre droit est R ; résoudre selon zéro, intérieur ou bord M. Si r≥d, poser a=r−d ; le droit est zéro lorsque a+G'≤0, auquel cas a+G≤0 est nécessaire et suffisant. Dans l'intérieur 0<a+G'<M, égalité exactement si G=G'. Au bord M, a+G'=M et G≥G'. Au-delà de M, égalité impossible. Chaque cas est une résolution de fonctions affines écrêtées, pas un balayage numérique.

### 9.4. Mesure des écarts

L'identité de masse ci-dessus est signée. Pour mesurer aussi les différences non capturées par H, on fixe, à titre d'observable externe (pas une nouvelle loi), les mots décorés complétés à droite jusqu'à L par le symbole distinct ∅ et force 0. Le vecteur d'écarts est (nombre de positions de symboles différentes, somme des écarts absolus des forces, |r_Y−r_Z|, distance cyclique des phases, indicatrice de polarité différente). Chaque composante est non négative ; leur annulation simultanée équivaut à l'égalité complète. La deuxième majore |H(Y)−H(Z)| par inégalité triangulaire. Le coût positionnel est volontairement sensible aux décalages de position ; il n'est pas une distance d'édition ni une mesure de contenu sémantique. Aucun choix de pondération globale n'est imposé.

Témoin de masse égale sans commutation : B=2,L=2,K=2,S=3,d=1, x=aa de forces (1,2), r=0, b=a de force et résilience 1, phases 0 et polarités +1. Y=aa de forces (1,1), r=0 ; Z=a de force (2), r=1. Les masses sont 2, mais le vecteur d'écarts vaut (1,2,1,0,0). À K=2,S=6,d=1, x=aa de forces (1,6), r=0, b=aa de forces (1,5), r_b=5, aligné, τ=2 : Y=aa de forces (2,5), r=3 et Z=a de force 6, r=4 ; la masse diminue de 1 en passant de Y à Z.

### 9.5. Qualification et position bibliographique (V)

Six profils : (2,2,2,3),(2,2,3,4),(2,2,5,3),(2,3,2,2),(3,2,2,2),(2,2,2,6), phase résidente normalisée à 0, polarité +1. Toutes les valeurs entières r et r_b, toutes les phases relatives, polarités entrantes et tous les décors dans le secteur positif partiel ont été contrôlés. Le prédicteur emploie rangs ordinaux et histogrammes de seuils, le contre-test un tri littéral et une confirmation séquentielle. 444 946 configurations décorées, 2 773 942 triples d'états complets ; 172 464 égalités de décor, 987 986 commutations complètes ; 331 863 cas de préfixe survivant (dont 216 740 sans répétitions résidentes), 136 981 égalités de masse dans ce secteur, 133 823 égalités de décor ; 233 743 cas sans troncature dans ce secteur dont 160 790 à S≥5. 40 inversions de domination globale, 9 340 masses égales sans égalité de décor. 444 946 identités de masse par seuils. En plus, 7 396 156 contrôles scalaires exhaustifs pour S=2..24, d=1..S−1, G,G'∈[-S,S], r=0..S, dont 187 450 ensembles de résiliences vides (comptage par S,d,G,G'). Toutes les assertions ont réussi, y compris le second rejeu renforcé ; compteurs non cumulés. Le premier témoin enregistré capturait une référence mutable à x.r, donc un r postérieur (6) au lieu du r testé (0). Corrigé par copie de l'état et nouveau rejeu ; sorties et compteurs inchangés. La nouvelle mesure vectorielle est définie analytiquement, pas présentée comme une statistique calculée sur le banc entier.

Les sommes de plus grandes composantes relèvent des inégalités et de la majorisation classiques : A.W. Marshall, I. Olkin, B.C. Arnold, Inequalities: Theory of Majorization and Its Applications, 2e éd., Springer, 2011, https://doi.org/10.1007/978-0-387-68276-1. Le comptage par couches et les critères de sélection découlent directement de la définition. La bijection FEP entre confirmations disparues et candidates, le critère de préfixe survivant, et les intervalles de résilience sont spécifiques aux lois étudiées ; aucune priorité bibliographique exclusive revendiquée. Reproduction : node verification/interactions/verify_positive_partial.js ; résultats dans results/interactions/positive_partial.json. Pas de qualification RemoteOps ni de PR ouverte. Le manuscrit et les lois restent inchangés.
