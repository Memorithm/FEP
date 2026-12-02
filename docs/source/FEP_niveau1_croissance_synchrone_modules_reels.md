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
