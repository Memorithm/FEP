# Piste 3 — Reconfiguration protégée des attracteurs et coût de perturbation

4 décembre 2026. Suite de INHIBITION_GRAPHE.md et MEMOIRE_RETROACTION.md. Référentiel FEP 6.0 Release 1.0, niveau 1, §§2–4, blob normatif ea0f39f7e582f126d4e7230a8c987fccc951596e. D = démonstration ; V = contrôle fini. Manuscrit et lois gelés. Les coûts ci-dessous sont soit des nombres d'applications primitives, soit des distances entre vecteurs de forces ; aucune assimilation à l'énergie, au temps physique ou à la complexité matérielle.

## 1. Secteur et régions garanties (D)

Fixer w≤min(B,L) symboles distincts dans l'ordre canonique, un graphe simple non orienté, et la carte d'inhibition locale définie dans INHIBITION_GRAPHE.md. Les forces h_i=0 sont représentées par l'absence du symbole ; les autres composantes du code externe sont r=0, phase 0, signe positif. Noter
    τ=ceil(S/4), g=S−floor(S/(2L)), c=ceil(g/4),
    0<d<c, H=S−d, v=c−d>0, 1≤θ≤H.
Les ensembles indépendants maximaux J correspondent exactement aux points fixes X_J dont les forces sont H sur J et 0 ailleurs.

Pour chaque J, la région rectangulaire
    R_J={h : h_i≥θ pour i∈J, h_i<θ pour i∉J}
est invariante. En effet, chaque voie de J n'a que des voisins bas (indépendance) et reçoit une impulsion, tandis que chaque voie hors J a au moins un voisin haut (domination) et n'en reçoit pas. Les commandes sont donc exactement J à chaque pas dans R_J. La récurrence y est h'_i=min(H,h_i+v) pour i∈J, h'_i=max(0,h_i−d) sinon. Les deux catégories restent invariantes. Chaque état de R_J atteint X_J en un temps fini. Pour h_i∈[θ,H], le nombre de pas pour atteindre H est ceil((H−h_i)/v) ; pour h_i>H, il est 1. Pour h_i<θ hors J, il vaut ceil(h_i/d). Le temps d'arrivée exact est le maximum de ces nombres. R_J est une partie garantie du bassin, pas nécessairement le bassin entier.

Pour J non vide et propre, la boule de perturbation L∞ de rayon entier min(H−θ,θ−1) autour de X_J, intersectée avec le secteur admissible, est incluse dans R_J. C'est le plus grand rayon garantissant cette inclusion dans le rectangle : augmenter le rayon peut faire sortir une voie de sa catégorie. Ce n'est pas nécessairement le rayon maximal d'attraction dans le bassin global, ni une qualification de robustesse au bruit physique.

## 2. Transition exacte en deux opérations, source connue (D)

Soient I,J deux ensembles indépendants maximaux distincts du même graphe. Les ensembles sont incomparables par inclusion, donc I\J et J\I sont non vides et |J|<w≤L. Dans ce paragraphe, les constantes sont préparées avec connaissance de I et J. Construire P, entrée de phase 0, polarité positive, résilience S, composée des symboles J\I, chacun de force H. Comme d<c≤τ et H=S−d≥τ, chaque occurrence est admise. Aucun symbole de I n'est confirmé ; le pool est I∪J, de taille ≤w≤L : aucune éviction. Les forces des résidentes sont inchangées. Puis prendre l'écho avec un masque M_J, de motif J dans l'ordre canonique, forces H, résilience 0, phase 0, polarité positive, à GAUCHE :
    X_J = M_J ⊗ (X_I ⊕ P).
L'écho conserve les forces H de J, élimine I\J, remet r=0 et rétablit l'ordre canonique. Les voies I∩J gardent exactement leur force H durant les deux applications. La résilience intermédiaire peut changer : la préservation revendiquée concerne les forces communes, pas tout le décor intermédiaire.

Dans la classe des interventions directes qui utilisent X_I comme résident de l'assemblage/effacement, ou comme facteur d'écho/argument d'oubli, une seule opération ne peut faire la transition : écho, effacement et oubli n'introduisent aucun symbole nouveau ; un assemblage ne supprime une résidente que par éviction avec longueur finale L, alors que |J|<L. Deux opérations sont donc optimales dans cette classe pour une transition exacte. Ne pas interpréter ce résultat comme un minimum parmi toutes les formules avec constantes : retourner directement la constante X_J serait une réinitialisation qui ignore la mémoire source et est exclue de ce problème.

## 3. Source inconnue, contrôle natif de l'absence (D)

Pour une cible J fixée mais une source X_I inconnue parmi les points fixes, calculer sur la même copie de X_I les impulsions Q_i pour i∈J :
    Q_i = ((M_i^- ⊗ X_I) ⊕ J_i^+) ⊖ J_i^+,
où M_i^- est un singleton a_i de force 1, résilience 0, phase 0 et signe négatif, J_i^+ un singleton a_i de force/résilience S, phase 0, signe positif.
Si a_i est déjà présent, l'écho l'isole avec signe négatif ; l'assemblage opposé est bloqué et l'effacement supprime ce singleton. Si a_i est absent, l'écho est vide, l'assemblage initialise le singleton actif de force S et résilience g ; l'effacement aligné est inactif. Q_i est donc actif exactement lorsque i manque. Les gardes sont évaluées une fois à partir du résident initial, sans inspection externe de ses bits.

Appliquer chaque Q_i au résident, m=1+ceil(max(0,H−g)/c) fois, dans un ordre fixé. Les impulsions vides n'agissent pas ; une nouvelle voie entre à force g puis reçoit des confirmations de c jusqu'à au moins H. Aucun autre symbole n'est ajouté et la largeur reste ≤L. L'écho terminal avec M_J donne exactement X_J. La force des voies communes n'est jamais renforcée ni diminuée dans le résident. Coût ≤(3+m)|J|+1 opérations avec copies et constantes gratuites ; ce n'est pas une borne optimale. Les échos d'isolation sont réalisés sur des copies et ne détruisent pas le résident. Pour le profil officiel, m=2. Cette construction n'est pas une dynamique sans entrée : la cible est fixée dans le circuit ; elle ne lit pas la mémoire source par un branchement externe.

## 4. Compromis exact perturbation–temps (D)

Soit a=|I\J| et b=|J\I|. On cherche une intervention dont l'état d'arrivée est dans R_J et dont la relaxation sous la carte originale atteint X_J en au plus T pas, T entier ≥0. Le coût est la distance L1 entre les forces initiales et celles juste après intervention (sans cumuler les forces intermédiaires ni les pas de relaxation).

Pour une ancienne voie haute destinée à disparaître, l'état après intervention doit être ≤θ−1, et ≤Td pour atteindre 0 dans le délai. La plus grande force admissible est D_T=min(θ−1,Td), et le coût minimal est H−D_T. Pour une ancienne voie absente destinée à être haute, l'état après intervention doit être ≥θ, et ≥H−Tv pour atteindre H dans le délai. La plus petite force admissible est U_T=max(θ,H−Tv). Pour les voies communes et celles absentes des deux configurations, les valeurs initiales conviennent et coûtent zéro. Les contraintes se séparent coordonnée par coordonnée dans R_J. Par conséquent
    C(T)=a[H−min(θ−1,Td)]+b max(θ,H−Tv).
Cette borne est atteinte par l'état de forces H sur I∩J, U_T sur J\I, D_T sur I\J, 0 ailleurs. Il s'agit du minimum sur les points d'entrée dans le rectangle garanti R_J, non sur tout le bassin ni sur des politiques d'interventions séquentielles arbitraires. À T=0, on retrouve la transition exacte et son coût H(a+b). Le temps de relaxation de l'état minimisant est max(ceil((H−U_T)/v),ceil(D_T/d)), car a,b>0. Ce temps peut être inférieur au délai imposé T.

Les points minimisants sont réalisables en deux opérations. Comme précédemment, assembler une entrée contenant seulement J\I, maintenant à force max(τ,U_T), résilience S ; puis écho par un masque de résilience nulle et forces H, U_T, D_T sur les trois groupes correspondants (omettre les forces nulles). Ce masque est l'opérande gauche, ordonné canoniquement. Même pour θ<τ, le candidat est admis puis réduit à U_T par le minimum de l'écho. L'assemblage ne modifie aucune force commune, l'écho non plus. Le temps de relaxation est mesuré après cette intervention de deux opérations. Le coût C(T) n'est pas un nombre d'opérations ni une mesure d'énergie ; les deux opérations restent les mêmes en nombre pour tout T, avec des constantes différentes.

Après T≥max(ceil((H−θ)/v),ceil((θ−1)/d)), le coût ne décroît plus : C(∞)=a(H−θ+1)+bθ. C'est la plus petite perturbation L1 permettant de rejoindre R_J, indépendamment du délai.

## 5. Profil officiel (D/V)

B=36,L=6,K=8,S=1000,d=7,θ=500. On a g=917,c=230,H=993,v=223. Sur l'anneau C6, prendre I={0,2,4}, J={1,3,5}, deux points fixes opposés, a=b=3. La perturbation optimale dans R_J est :

| Délai T | Force des nouvelles voies U_T | Force résiduelle des anciennes D_T | Coût L1 |
|---:|---:|---:|---:|
| 0 | 993 | 0 | 5958 |
| 1 | 770 | 7 | 5268 |
| 2 | 547 | 14 | 4578 |
| 3 | 500 | 21 | 4416 |
| 10 | 500 | 70 | 4269 |
| 20 | 500 | 140 | 4059 |
| 40 | 500 | 280 | 3639 |
| 60 | 500 | 420 | 3219 |
| 72 | 500 | 499 | 2982 |

Le coût limite est 2982, soit une réduction de 2976/5958 ≈49,95 % par rapport à la substitution immédiate. La relaxation s'effectue en 72 itérations. La boule L∞ de rayon 493 autour de chaque point fixe est contenue dans sa région garantie. Ces résultats ne prouvent pas que les 72 itérations soient le moyen le plus efficace physiquement, ni qu'une intervention hors du rectangle ne puisse coûter moins. L'anneau possède aussi d'autres points fixes ; I et J sont des exemples choisis, pas la totalité.

## 6. Qualification et limites (V)

verify_attractor_reconfiguration.js : oracle complet réutilisé du banc graphes (sélection par tri, LCS, appariement ordinal, effacement positionnel), cinq profils effectifs. Un profil candidat (L=2,S=5,d=1) est exclu car c=1 et d<c non satisfait. 148 graphes (tous graphes simples sur 3 ou 4 sommets pour trois petits profils, six topologies choisies pour chacun des deux profils officiels) ; 1022 couples ordonnés de points fixes distincts, transitions exactes et transitions à gardes source inconnue ; 7954 cas de délais ; 14076 contrôles de forces communes ; 104142 pas de relaxation scalaire, dont 13468 pas rejoués par le circuit FEP local complet ; 112096 contrôles d'invariance du rectangle et 39 minima de délai contrôlés par recherche scalaire indépendante. Pour les petits profils, toutes les relaxations des délais sélectionnés sont vérifiées sur le noyau ; pour les grands, un représentant de délai maximal par graphe est rejoué, les autres relaxations sont scalaires. Les contrôles de préservation lisent le résident pour les ASSERTIONS seulement ; les constructions ne branchent pas sur ces lectures. La mesure de coût est évaluée sur les états obtenus.

countercheck_attractor_reconfiguration.js : autre oracle scalaire, sans réutiliser le code du noyau ; énumération intégrale des états des rectangles cibles de 152 graphes et cinq petits profils, 413741 états d'entrée, 658 couples ordonnés distincts, 4286 minima de délai comparés aux formules, 376192 états dans les boules garanties. Il vérifie directement la destination et le temps de relaxation de chaque état énuméré. Il ne valide pas un minimum global hors des rectangles. Les deux bancs JS ont effectivement été exécutés, zéro assertion échouée.

Résultats : results/boolean/attractor_reconfiguration.json et attractor_reconfiguration_countercheck.json. Le manifeste ci/fep-replays.json sur research/collective-inhibition comprend désormais 33 certificats JS, outre Python et Rust. Le lot reste descendant de PR84 sans modification de sa révision. La CI GitHub Actions et la qualification Rust/RemoteOps de ce lot ne sont pas déclarées effectuées. Aucune revendication d'originalité des objets classiques de théorie des graphes, contrôle ou normes. La contribution examinée est la réalisation exacte, par le noyau FEP, du changement d'attracteur avec préservation des voies communes et compromis calculable de perturbation. Manuscrit et axiomes inchangés.

## 7. Suite

Étudier le coût global d'entrée dans les bassins au-delà des régions rectangulaires garanties, notamment les commandes réduites qui exploitent les transitoires ou les cycles de réactivation. Identifier les contraintes de reconfiguration locale et les trajectoires préservant également les informations de phase/polarité. Les minima globaux restent ouverts.
