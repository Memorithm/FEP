# FEP — Niveau 1 : antiassociativité universelle de f_K pour tout K ≥ 4

Référentiel : ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1. Aucune loi modifiée.
Prolonge le [théorème K = 4](FEP_niveau1_antiassociativite_K4.md) (PR #6) et le chapitre 16 (voie 2).
Statuts : D = démonstration analytique, V = vérification finie, C = conjecture.

## 1. Énoncé (D)

**Théorème.** Pour tout K ≥ 4 et tout n ≥ 2, s_n(f_K) = C_(n−1). Autrement dit, la loi réduite
f_K(a,b) = a + u_K(b−a) mod K est antiassociative au sens de Csákány–Waldhauser : deux parenthésages
distincts de n variables définissent toujours deux fonctions différentes. Pour K = 2 et K = 3, f_K est
une projection (s_n = 1).

Ce résultat clôt la conjecture 10.3 de FEP 6.0 (statut C jusqu'ici). Il remplace la preuve esquissée
du chapitre 16 (K > 8n) et les vérifications finies (n ≤ 8) par une preuve valable pour tous K et n.

## 2. Réduction à une algèbre à trois éléments

**Lemme 1 (sous-algèbre).** Pour K ≥ 5, l'ensemble {0, 1, 2} est stable par f_K, et f_K y coïncide
avec la loi L(x,y) = x + sgn(y − x) sur les entiers 0, 1, 2.

Preuve. Pour a, b ∈ {0,1,2}, l'écart d = b − a vérifie |d| ≤ 2 < K/2. Le pas u_K(d) vaut donc sgn(d),
et a + sgn(d) reste dans {0,1,2}. □

Pour K = 4 le lemme est faux : f_4(0,2) = 0 car 2 est l'antipode de 0. C'est pourquoi K = 4 relève du
théorème de la PR #6.

Une sous-algèbre vérifie toutes les identités de l'algèbre ambiante. Si deux parenthésages sont
séparés par une entrée de {0,1,2}^n dans L, ils le sont donc par la même entrée dans f_K. Il suffit de
démontrer que L est antiassociative.

## 3. La table de L

Notons e = 1, A = 0, B = 2. La loi L s'écrit :

- e·y = y pour tout y (e est neutre à gauche) ;
- X·X = X pour X ∈ {A, B} ;
- X·Y = e pour X ∈ {A, B} et Y ≠ X (y compris Y = e).

**Lemme 2 (valeur d'un arbre).** Pour tout arbre T et toute entrée x, la valeur v_T(x) appartient à
{e, x_last}, où x_last est l'entrée de la dernière feuille de T.

Preuve. Décomposer T le long de sa branche droite : T = L_1·(L_2·(…(L_k·x_last)…)). On évalue de droite
à gauche, en partant de w = x_last et en remplaçant w par v_(L_j)·w. Si v_(L_j) = e, w ne change pas.
Si v_(L_j) = X ∈ {A,B}, alors w devient X lorsque w = X, et e sinon. La valeur ne peut donc que rester
égale à x_last ou devenir e, et e est absorbant pour ces étapes (X·e = e, e·e = e). □

## 4. Démonstration de l'antiassociativité de L

Par récurrence sur n. Pour n ≤ 2 il n'y a qu'un arbre. Soient T ≠ U deux arbres sur les feuilles
1,…,n. Écrivons leurs décompositions le long de la branche droite. Les sous-arbres gauches L_j de T
couvrent des intervalles consécutifs de {1,…,n−1} ; notons F(T) l'ensemble de leurs dernières feuilles.

**Cas 1 : F(T) ≠ F(U).** Choisir b dans la différence symétrique, par exemple b ∈ F(T) \ F(U). Poser
x_b = A, x_n = B et toutes les autres entrées égales à e.

- Dans T, le sous-arbre gauche qui se termine en b a toutes ses feuilles égales à e sauf la dernière.
  Ses propres sous-arbres gauches valent e, donc il vaut A. Les autres sous-arbres gauches ne contiennent
  que des e et valent e. Le pli part de B, rencontre A et devient e : v_T = e.
- Dans U, la feuille b est intérieure à un sous-arbre gauche dont la dernière feuille vaut e. Par le
  lemme 2 ce sous-arbre vaut e, comme tous les autres. Donc v_U = B.

**Cas 2 : F(T) = F(U).** Les intervalles coïncident. Comme T ≠ U, il existe j avec L_j ≠ M_j, ces deux
arbres ayant le même intervalle de feuilles et moins de n feuilles. L'hypothèse de récurrence donne une
entrée y sur cet intervalle telle que v_(L_j)(y) ≠ v_(M_j)(y). Par le lemme 2, les deux valeurs sont e et
X = y_last ≠ e, dans un ordre quelconque. Compléter y par e sur tous les autres intervalles et poser
x_n = Y, l'élément de {A,B} différent de X. Tous les autres sous-arbres gauches valent e. Le pli part de
Y. Il devient e si le sous-arbre j vaut X, et reste Y si ce sous-arbre vaut e. Les deux arbres prennent
donc les valeurs e et Y : ils sont séparés.

Dans les deux cas T et U sont séparés. Comme il y a C_(n−1) arbres, s_n(L) = C_(n−1). Avec le lemme 1 et
la PR #6 (K = 4), le théorème est démontré. □

## 5. Conséquences

1. **La dissociation n'est pas propre à K = 4.** Sur les entrées de {0,1,2}^n, toute expression de f_K
   (K ≥ 5) ne prend que deux valeurs, e ou x_n (lemme 2). La sous-algèbre {0,1,2} présente donc la même
   dissociation que K = 4 : C_(n−1) fonctions distinctes, au plus deux sorties par entrée. Voir la note
   [information historique](FEP_niveau1_information_historique.md).
2. **Entrées séparatrices explicites.** La preuve fournit, pour chaque paire d'arbres, une entrée à
   valeurs dans {0,1,2} qui contient au plus h+1 valeurs différentes de 1, où h est la profondeur de la
   récursion (au plus n−1). Les valeurs non neutres alternent entre 0 et 2.
3. **Borne de séparation inconditionnelle.** Comme s_n = C_(n−1), la minoration du §15.6
   ν_n(K) ≥ ⌈log_(σ_n(K)) C_(n−1)⌉ devient inconditionnelle pour tous K ≥ 4 et n.

## 6. Position dans la littérature

L'antiassociativité au sens « spectre associatif = Catalan » est due à Csákány et Waldhauser
(*Associative spectra of binary operations*, Mult.-Valued Logic 5, 2000), qui montrent déjà que plusieurs
opérations à deux éléments (par exemple l'implication x → y, ou NAND) sont antiassociatives. Avoir un
spectre Catalan avec au plus deux sorties par entrée n'est donc pas une singularité en soi : c'est le
cas de toute opération antiassociative sur deux éléments. Ce qui est propre à FEP, c'est que la loi f_K
contient, pour tout K ≥ 5, la même algèbre antiassociative à trois éléments L sur tout arc de trois
phases consécutives. Nous n'avons pas trouvé L dans le catalogue des petites opérations
antiassociatives. Sa nouveauté reste à vérifier ; la technique de preuve (décomposition le long d'une
branche puis récurrence) est classique.

## 7. Contrôle reproductible (V)

`verification/FEP_6.0_antiassociativite_universelle/verify_antiassoc_universelle.py` construit, pour
chaque paire d'arbres et n ≤ 8, l'entrée de la preuve. Il vérifie avec la loi modulaire originale que les
sorties diffèrent pour K = 5,…,25, 101 et 1000 (101 415 paires, aucun échec). Il vérifie aussi que
{0,1,2} est une sous-algèbre isomorphe à L exactement pour 5 ≤ K ≤ 199, et non pour K = 4. Sortie :
`results/FEP_6.0_antiassociativite_universelle/verify_antiassoc_universelle.txt`. Le contrôle illustre
la preuve mais ne la remplace pas.
