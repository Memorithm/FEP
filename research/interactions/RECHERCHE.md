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
