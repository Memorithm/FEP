# FEP — Filtration factorielle des symétries et étude des super-premiers

Référentiel ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1. Prolonge l'annexe B.4 (extension arithmétique annotée), le chapitre 18 et la PR #19. Aucune loi fondamentale modifiée. D = démonstration ; V = contrôle fini ; E = exploration descriptive.

## 1. Trois objets distincts

La sorte annotée de l'annexe B.4 représente un entier et son état associé ; elle ne se confond pas avec le noyau fini. Pour n≥0, on distingue (i) la phase theta_n=n! mod K, (ii) le module K=n!, (iii) la rotation R_(n!) de C_K. Pour (i), le calcul exact par recurrence theta_0=1 mod K, theta_(n+1)=(n+1)theta_n mod K évite de matérialiser n!. Les résultats ci-dessous concernent principalement (i) et (iii), et utilisent le module effectif positif de la PR #17. L'extension entière K=0 et la représentation exacte de l'entier annoté ne se réduisent pas à ce calcul modulaire.

## 2. Wilson dans le secteur de phase (D, propriété arithmétique classique)

Le théorème de Wilson donne (K−1)! = −1 mod K si et seulement si K est premier, K≥2. Pour K composé≥6, (K−1)! = 0 mod K : si K=ab, 2≤a<b<K, les deux facteurs figurent dans la factorielle ; si K=a² avec a≥3, les deux facteurs distincts a et 2a y figurent et leur produit est divisible par K. Le cas composé 4 est exceptionnel.

En conséquence, pour K≥5, f_K(0,(K−1)! mod K) vaut K−1 si K est premier, 0 sinon. Cela transpose Wilson dans FEP ; ce n'est pas un nouveau test de primalité efficace.

## 3. Filtration des centralisateurs (D)

Pour K impair≥3, définissons F_n(K)={f dans M_K : f R_(n!)=R_(n!) f}. Chacun est un sous-monoïde : l'identité et les compositions de fonctions commutant avec une rotation commutent avec elle. R_((n+1)!)=(R_(n!))^(n+1), donc F_n est inclus dans F_(n+1).

Soit d_n=gcd(K,n!), h_n=K/d_n. La rotation R_(n!) engendre exactement le même sous-groupe que R_(d_n), d'ordre h_n (identité de Bézout). Le théorème de points fixes de la PR #19 fournit immédiatement :

- d_n=1 : |F_n(K)|=1 ;
- d_n=K : |F_n(K)|=|M_K| ;
- 1<d_n<K : |F_n(K)|=1+(K/d_n)(|M_(d_n)|−1−d_n+d_n²).

En effet, pour les rangs intermédiaires r=h_n t, 1≤t≤d_n−2, le cardinal est r A(d_n,t)² ; pour t=1, A(d_n,1)=d_n. Les constantes ne sont pas fixes lorsque h_n>1. Additionner les contributions donne la formule. Elle ne s'appuie pas sur une classification du cas pair.

Exemple K=9 : d_n=1 pour n<3, 3 pour 3≤n<6, puis 9. Les cardinaux sont respectivement 1,28,173782.

### Récupération du diviseur par le rang (D)

Si 1<d_n<K, le plus petit rang d'une transformation non identité de F_n est h_n : l'image doit être stable par un sous-groupe d'ordre h_n, donc son rang est un multiple de h_n ; le théorème donne h_n d_n² transformations au rang h_n. Si d_n=K, les constantes donnent le rang 1. Si d_n=1, il n'y a pas de transformation non identité. Ainsi le minimum de rang (avec convention infini pour ensemble vide) permet de retrouver exactement gcd(K,n!), sans hypothèse sur la croissance des cardinaux.

Chaque augmentation stricte de d_n provoque une inclusion stricte de F_n dans F_(n+1). En effet, si d' est un multiple strict de d avec d'<K, le rang minimal non identité K/d' est strictement plus petit que K/d (ou la famille précédente ne contient que l'identité). Au dernier seuil d'=K les constantes apparaissent pour la première fois. Réciproquement, d_n constant implique un même sous-groupe de rotations, donc un même centralisateur.

### Seuils (D)

Pour K impair composé, la première famille non réduite à l'identité apparaît à n=p_min(K). La dernière famille, égale à M_K, apparaît à n=S(K), où S(K)=min{n:K divise n!} est la fonction classique de Kempner–Smarandache. Pour K premier p, ces seuils coïncident et sont p : F_n={id} pour n<p, F_n=M_p pour n≥p. Cela ne signifie pas que les transformations deviennent moins rigides : c'est la rotation de test qui devient triviale.

Pour K=produit p^a, les diviseurs d_n sont entièrement déterminés par les valuations classiques de Legendre :
v_p(d_n)=min(a, sum_{j≥1} floor(n/p^j)).
La chaîne distingue ainsi les seuils d'acquisition des facteurs premiers et de leurs puissances. Elle n'est pas revendiquée comme une méthode efficace de factorisation.

## 4. Modules factoriels et voisins (D)

Pour K=m!, m≥2, la première annulation de n! mod K se produit exactement à n=m, puisque n!<m! pour 0≤n<m (m≥2). Pour K=m!±1≥2, aucun entier 2≤d≤m ne divise K, car il divise m!. Donc le plus petit facteur premier de K dépasse m. Ces voisins peuvent être composés ; il ne s'agit pas d'une preuve de primalité. Ils sont impairs pour m≥2 et relèvent de la filtration du §3 lorsque K≥3. K=m! est pair et ne relève pas des formules de dénombrement du §3. La classification de ses centralisateurs reste ouverte. Un premier factoriel m!±1 n'est pas nécessairement un super-premier au sens de l'indice.

## 5. Première exploration des super-premiers (E)

Un super-premier est p_(p_n), conformément à OEIS A006450. La filtration du §3 est identique dans sa forme pour tous les premiers : aucun effet propre à l'indice premier n'en découle.

Deux mesures exploratoires sur la trajectoire theta_n=n! mod p, n=0..p−1 (zéro terminal exclu) :
- C(p)=nombre de résidus distincts divisé par p ;
- D(p)=proportion de triplets consécutifs (theta_(i−2),theta_(i−1),theta_i), i=2..p−1, dont les deux parenthésages de f_p diffèrent.

Le test inclut 198 super-premiers p≥11 avec leurs deux voisins immédiats dans la suite des premiers, tous ≤10000. Les voisins ont un indice pair non premier. Pour chaque super-premier on compare la mesure à la moyenne des deux voisins, afin de réduire un effet de taille (sans prétendre l'éliminer complètement).

| Mesure | Moyenne super-premiers | Moyenne voisins | Écart | Signes + / − |
|---|---:|---:|---:|---:|
| C | 0.63250690 | 0.63201273 | +0.00049417 | 108 / 90 |
| D | 0.99446949 | 0.99413593 | +0.00033357 | 94 / 104 |

Ce sont des résultats descriptifs, non une démonstration d'égalité, d'indépendance ou de différence. Les groupes de comparaison peuvent partager des voisins ; aucune inférence statistique indépendante ni p-value n'est revendiquée. D est proche de la saturation, ce qui en limite le pouvoir discriminant. Aucun effet propre aux super-premiers n'est établi par ce test. Les invariants plus fins et les niveaux itérés de primalité restent à étudier, avec contrôles par classes de congruence, mesures préspécifiées et domaine de validation séparé.

## 6. Qualification et reproduction (V)

Exécution du vérificateur : 1996 contrôles de Wilson K=5..2000, énumération indépendante de 182013 transformations K=3,5,7,9 et 28 comptages de centralisateurs factoriels ; 150 contrôles des seuils sur K impair=3..301 ; 869 contrôles de divisibilité des voisins factoriels n=2..30. Les assertions ont toutes réussi. Les 198 comparaisons exploratoires utilisent des résidus calculés exactement (les produits entiers sont dans la plage sûre de Number pour p≤10000), des comptages entiers et des ratios flottants uniquement pour le résumé descriptif. Le code est un outil de recherche JavaScript, pas un nouveau noyau.

Commande : `node verification/FEP_6.0_monoides/verify_factorial_symmetries.js`.
Résultats : `results/FEP_6.0_monoides/verify_factorial_symmetries.txt`.

Sources : [annexe B.4](FEP_6.0_manuel.src.html), [chapitre 18](FEP_niveau1_chapitre18.md), [PR #19](FEP_niveau1_modules_premiers.md) ; Eric W. Weisstein, [Wilson's Theorem](https://mathworld.wolfram.com/WilsonsTheorem.html), [Smarandache Function](https://mathworld.wolfram.com/SmarandacheFunction.html), [Factorial Prime](https://mathworld.wolfram.com/FactorialPrime.html), MathWorld ; [OEIS A006450](https://oeis.org/A006450), consultés le 30 novembre 2026. La nouveauté bibliographique de la filtration spécifique de M_K reste à établir. PDF cumulatif non modifié ; aucune application IA démontrée.
