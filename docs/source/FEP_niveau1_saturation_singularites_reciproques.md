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
