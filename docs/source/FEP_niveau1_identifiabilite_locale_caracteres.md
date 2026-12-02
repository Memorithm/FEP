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
