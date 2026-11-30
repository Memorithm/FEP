# FEP — Idéaux bilatères et structure résoluble des linéarisations de phase

Référentiel ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1. Prolonge les PR #21, #24 et #27. Recherche autonome, sans finalité applicative imposée. Aucune loi du noyau consolidé modifiée. D = démonstration ; V = contrôle fini.

## 1. Domaine et conventions

Soit F un corps quelconque, M=|K| le module effectif non nul. On note A_M l'espace vectoriel libre de base e_a (a∈Z/MZ), muni du produit bilinéaire e_a⋆e_b=e_(f_M(a,b)). Sur la droite entière A_0 est l'espace des combinaisons à support fini, avec f_0(a,b)=a+sign(b−a).

L'augmentation epsilon: A→F, epsilon(e_a)=1, est multiplicative : epsilon(x⋆y)=epsilon(x)epsilon(y). Donc W=ker epsilon est un idéal bilatère de codimension 1 et A/W≅F. Un idéal bilatère I est un sous-espace stable sous multiplication à gauche et à droite par tout élément de A. Ce n'est pas nécessairement un idéal de l'algèbre W considérée isolément, et la classification qui suit ne doit pas être interprétée comme celle des idéaux internes de W.

Pour des sous-espaces U,V, U⋆V désigne l'espace engendré par tous les produits u⋆v.

## 2. Classification pour M≥5 (D)

**Théorème.** Sur tout corps F, les seuls idéaux bilatères de A_M pour M≥5 sont 0, W et A_M. En outre W⋆W=W.

### 2.1 Extraction locale

Soit I un idéal non nul contenu dans W. Les multiplications par les vecteurs de base sont notées L_a(x)=e_a⋆x et R_b(x)=x⋆e_b.

Pour tout x∈W, L_a(x) est supporté sur {a−1,a,a+1}, et s'écrit
alpha(e_(a−1)−e_a)+beta(e_(a+1)−e_a).
En appliquant R_(a+1), on obtient alpha(e_a−e_(a+1)) : le triplet a,a+1,a+2 est contracté sur a+1, et a−1 avance vers a. Ces affirmations utilisent M≥5, de sorte que la distance 2 n'est pas antipodale. Symétriquement R_(a−1) donne beta(e_a−e_(a−1)). Si L_a(x)≠0, au moins une application fournit un contraste adjacent non nul. Un tel contraste engendre W comme idéal : les produits avec e_(a+2) ou e_(a−1) déplacent une différence adjacente d'un cran dans chaque direction. Les différences adjacentes engendrent W sur tout corps.

### 2.2 Noyau commun des multiplications gauches

Il reste à traiter le cas L_a(x)=0 pour tout a. Écrivons x=sum_i x_i e_i.

M=2m+1 impair : le coefficient de e_(a+1) dans L_a(x) est la somme de m coefficients consécutifs, aux indices a+1,...,a+m. Si toutes ces sommes sont nulles, les différences de sommes successives donnent x_(i+m)=x_i. Puisque gcd(m,2m+1)=1, tous les coefficients sont égaux à c. Les relations mc=0 et (2m+1)c=epsilon(x)=0 imposent c=0, dans toute caractéristique (identité de Bézout).

M=2m pair : le coefficient correspondant est une somme de m−1 termes, car l'antipode ne se déplace pas. Les coefficients sont périodiques de période divisant gcd(m−1,2m)=gcd(m−1,2).
- Si m est pair, tous les coefficients valent c, et (m−1)c=2mc=0 impose c=0.
- Si m est impair, les coefficients alternent entre u et v. Les contraintes sont ((m−1)/2)(u+v)=0 et m(u+v)=0 ; les deux entiers sont premiers entre eux, donc v=−u. Réciproquement, le vecteur alterné h=sum_i (−1)^i e_i est tué par toutes les L_a : les deux demi-arcs ouverts ont une longueur paire m−1, et les coefficients au centre et à l'antipode s'annulent.

Ainsi le noyau commun des L_a est nul sauf si M≡2 mod 4, où il vaut Fh. Cette conclusion est valable même en caractéristique 2, où h devient le vecteur constant. Tout élément du noyau commun appartient automatiquement à W par augmentation.

Pour ce dernier cas, R_0(h) est non nul et n'est pas un multiple de h. En effet, R_0 est le transport du générateur T_0 sur les coefficients ; sa fibre triple {−1,0,1} a pour somme −1, tandis que son image omet deux phases de part et d'autre de l'antipode. Le vecteur R_0(h) possède donc simultanément un coefficient non nul et un coefficient nul, contrairement à tout multiple non nul de h. L'idéal I contient alors un vecteur hors du noyau commun, et l'extraction locale s'applique.

On conclut que tout idéal non nul de A_M contenu dans W est W.

### 2.3 Idéaux hors augmentation

Supposons que I contienne x avec epsilon(x)=1 (normaliser par un scalaire non nul). Si I∩W est non nul, il contient W, donc I=A_M. Sinon epsilon restreinte à I est injective, I=Fx, et L_a(x)=x pour tout a puisque epsilon(L_a(x))=1. Mais le support de L_a(x) est contenu dans {a−1,a,a+1} pour chaque a. L'intersection de ces triplets est vide pour M≥5. Cela contredit x≠0.

### 2.4 Carré de W

Calcul direct sur les trois phases consécutives :
(e_0−e_1)⋆(e_1−e_2)=e_2−e_1.
Les translatées de cette identité fournissent tous les contrastes adjacents. Donc W⋆W=W. Il n'est pas nécessaire de supposer a priori que le carré d'un idéal non associatif est un idéal. □

## 3. Droite entière (D)

Les arguments d'extraction locale et d'idéaux hors W sont inchangés. Pour le noyau commun des L_a, les coefficients de e_(a+1) sont les sommes finies des coefficients x_i pour i>a. Si toutes ces sommes sont nulles, leur différence donne x_i=0 pour tout i. L'extraction locale propage les contrastes vers les deux directions de Z. Les contrastes adjacents engendrent tous les vecteurs de support fini de somme nulle. L'identité de la section 2.4 subsiste.

Donc les seuls idéaux bilatères de A_0 sont 0,W,A_0, et W⋆W=W. Cela s'applique aussi aux limites locales identifiées à la droite entière dans la PR #17 ; aucune complétion d'espace vectoriel ni série de support infini n'est introduite.

## 4. Module 4 : table adaptée et idéaux (D)

Dans A_4, adopter la base intégrale (t,w,u,v) :
t=e_0, w=e_1−e_0, u=e_2−e_0, v=e_3−e_1.
Le changement de base est inversible sur tout corps, W=span(w,u,v).

| ⋆ | t | w | u | v |
|---|---|---|---|---|
| t | t | w | 0 | v |
| w | 0 | 0 | u | −v |
| u | u | −u | 0 | 0 |
| v | 0 | v | 0 | 0 |

La table s'obtient par bilinéarité à partir de la loi de phase f_4 ; chaque entrée est une identité entière, valable dans toute caractéristique.

Posons U_E=Fu, U_O=Fv, U=U_E+U_O. Ces trois espaces sont des idéaux bilatères, ainsi que W.

Si I⊆U, les opérateurs R_t et L_t extraient respectivement les composantes u et v. Ainsi I est l'un des quatre espaces 0,U_E,U_O,U, y compris en caractéristique 2 (où les signes seuls ne permettraient pas de séparer les deux composantes).

Si I⊆W contient x=a w+b u+c v avec a≠0, alors x⋆u=a u et x⋆v=−a v appartiennent à I. Il contient donc U et w, d'où I=W.

Si I contient x=t+a w+b u+c v, alors x⋆w=w−b u+c v appartient à I∩W et a une composante w non nulle. Donc W⊆I, puis I=A_4.

La liste complète est :
0, U_E, U_O, U_E⊕U_O, W, A_4.
Les dimensions respectives sont 0,1,1,2,3,4. Ce sont exactement six idéaux, sur tout corps.

Les deux idéaux minimaux U_E et U_O sont les noyaux linéaires des projections vers les deux quotients ternaires du magma de phase (PR #27). Leur somme est le noyau de la projection linéaire vers le quotient binaire de parité. Il s'agit d'un prolongement linéaire exact des morphismes de magmas, non d'une identification de congruences et d'idéaux au sens général.

### 4.1 Résolubilité et nilpotence

Pour tout x∈W, x⋆x=0 : les carrés des trois vecteurs w,u,v sont nuls, et les produits croisés s'annulent deux à deux. En revanche W⋆W=U, et W⋆U=U⋆W=U ; U⋆U=0. Ainsi W est résoluble de longueur 2 pour la série dérivée I^(0)=I, I^(j+1)=I^(j)⋆I^(j), mais n'est pas nilpotent (il existe des produits non nuls de longueur arbitraire, par exemple w⋆(w⋆(...⋆u))=u). L'idéal U est de carré nul. Toute valeur de l'augmentation non nulle interdit la nilpotence d'un élément puisque l'augmentation de toute expression de longueur n en cet élément est epsilon(x)^n. Les éléments individuellement nilpotents de A_4 sont exactement W, et ils sont tous de carré nul.

Pour éviter toute ambiguïté terminologique en algèbre non associative, on appelle ici idéal nilpotent un idéal dont tous les produits, quel que soit le parenthésage, sont nuls à partir d'une longueur fixée. Les plus grands idéaux résoluble et nilpotent de A_4 sont respectivement W et U. Le fait que tous les éléments de W soient de carré nul n'implique pas que W soit nilpotent.

### 4.2 Caractéristique 2 et produit commutatif interne

La restriction de ⋆ à W satisfait x⋆y=−y⋆x et x⋆x=0 sur tout corps. Sa table est celle d'un crochet de Lie : U est abélien, w agit sur u par +1 et sur v par −1 ; Jacobi découle de cette décomposition en somme semi-directe. En caractéristique 2, ce produit restreint est commutatif et alterné ; il reste un crochet de Lie. Il ne faut pas le confondre avec le commutateur du produit de A_4 sur W, qui vaut 2(x⋆y) et est donc nul en caractéristique 2. Le crochet de Lie obtenu sur tout A_4 par commutateur en caractéristique 2 est celui de la PR #27.

## 5. Petits modules et classification des radicaux au sens explicite ci-dessus (D)

Pour M=1, A_1≅F. Pour M=2 la loi est projection gauche, donc x⋆y=epsilon(y)x. Pour M=3 la projection droite donne x⋆y=epsilon(x)y. Tous les sous-espaces de W sont alors des idéaux, et tout idéal qui contient un vecteur d'augmentation non nulle est A_M. W⋆W=0.

Pour M≥5 et A_0, l'égalité W⋆W=W et la classification des idéaux montrent qu'il n'existe aucun idéal bilatère non nul résoluble ou nilpotent. Cela ne rend pas A_M simple en tant qu'algèbre linéarisée : W demeure un idéal propre. Cela ne signifie pas non plus qu'il n'existe aucun élément nilpotent : par exemple (e_0−e_1)^2=0.

Table récapitulative :
| Domaine | Idéaux bilatères | Plus grand idéal résoluble | Plus grand idéal nilpotent |
|---|---|---|---|
| M=1 | 0,A | 0 | 0 |
| M=2,3 | sous-espaces de W et A | W | W |
| M=4 | 0,U_E,U_O,U,W,A | W | U |
| M≥5 et Z | 0,W,A | 0 | 0 |

Sur un corps fini F_q, pour M≥5, tout vecteur non nul de W engendre W comme idéal bilatère, soit q^(M−1)−1 vecteurs ; tous les q^M−q^(M−1) autres vecteurs non nuls engendrent A_M. Pour M=4, les nombres de vecteurs engendrant chacun des idéaux 0,U_E,U_O,U,W,A sont respectivement 1,q−1,q−1,(q−1)^2,(q−1)q²,(q−1)q³. Cette classification ne dépend ni de la primalité ni de la caractéristique du corps. Le rôle spécial de M≡2 mod 4 apparaît au niveau du noyau commun des L_a, mais ne produit pas d'idéal bilatère supplémentaire.

## 6. Vérification indépendante (V)

Le vérificateur utilise exclusivement la table de phase originale pour générer les idéaux principaux : fermeture d'une base par les M multiplications gauches et les M multiplications droites, avec élimination exacte sur le corps fini. Il contrôle tous les vecteurs non nuls pour F_2, M=1..12 ; F_3, M=1..7 ; F_5, M=1..5. Les dimensions attendues proviennent des théorèmes ci-dessus, pas d'une réutilisation de leur construction.

15 350 vecteurs non nuls et leurs idéaux principaux contrôlés. Les noyaux communs des L_a sont calculés par élimination des contraintes linéaires sur F_2,F_3,F_5,F_7,F_11 pour M=5..96 : 460 rangs ; également 460 témoins de W⋆W, 2 760 tests d'extraction locale et les 16 entrées intégrales de la table adaptée de M=4. Toutes les assertions ont réussi.

Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_phase_ideals.js`.
Sortie : `results/FEP_6.0_niveau1_voies/verify_phase_ideals.txt`.

Sources primaires : [tensorisation](FEP_niveau1_tensorisation_jacobi.md), [congruences et caractéristique 2](FEP_niveau1_congruences_caracteristique_2.md), [extension signée](FEP_niveau1_modules_signes_et_limite.md). Le vocabulaire d'idéal, de série dérivée et de nilpotence est classique ; toutes les conventions utilisées ici sont définies explicitement. L'antériorité des classifications spécifiques à FEP reste à établir. La classification des idéaux internes de W, des nilpotents individuels pour M≥5, des dérivations et des automorphismes linéaires reste ouverte. Aucune classification des idéaux du noyau consolidé complet n'est revendiquée. Le PDF cumulatif demeure inchangé.
