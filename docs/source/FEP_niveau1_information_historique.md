# FEP — Niveau 1 : diversité fonctionnelle, spectre ponctuel et coût d'identification d'une histoire

Référentiel : ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1. Aucune loi modifiée.
Statuts : D = démonstration, V = calcul fini exact, C = conjecture.
Cette note répond à la question posée après la PR #15 : quelle quantité d'information sur une histoire
(un parenthésage) une algèbre non associative finie peut-elle conserver ou révéler ?

## 1. Trois quantités à ne pas confondre

Pour une loi binaire · sur un ensemble fini A et n variables :

- **s_n**, le spectre associatif : nombre de fonctions distinctes définies par les C_(n−1) parenthésages ;
- **σ_n**, le spectre ponctuel : nombre maximal de valeurs distinctes prises par les parenthésages sur
  une même entrée ;
- **ν_n**, le nombre de séparation : nombre minimal d'entrées fixées à l'avance dont les sorties, prises
  ensemble, distinguent les s_n fonctions.

On a toujours σ_n ≤ |A| et ν_n ≥ ⌈log_(σ_n) s_n⌉ (chaque entrée partage les fonctions en au plus σ_n
classes).

## 2. La dissociation est générique (D)

« Diversité fonctionnelle catalane et spectre ponctuel borné » est vraie pour **toute** opération
antiassociative sur un ensemble fini : s_n = C_(n−1) croît comme 4^n/n^(3/2), alors que σ_n ≤ |A|.
Csákány et Waldhauser (2000) donnent déjà des exemples sur deux éléments, comme l'implication x → y ou
NAND : dans ces cas σ_n ≤ 2 et s_n = C_(n−1).

Le phénomène relevé à K = 4 n'est donc pas, à lui seul, une singularité de FEP. Il découle de la
finitude et de l'antiassociativité. Par le [théorème d'antiassociativité universelle](FEP_niveau1_antiassociativite_universelle.md),
il apparaît en outre dans tout f_K, K ≥ 5, restreint à trois phases consécutives : toute expression y
vaut 1 ou la dernière entrée (§2 de la note de la PR #16).

La question de l'information historique doit donc porter sur ce qui distingue les algèbres entre elles.
Un premier invariant mesurable est **ν_n**, qui compte le nombre d'exécutions nécessaires pour
reconstruire le parenthésage.

## 3. Valeurs exactes de ν_n (V)

Calcul exact par MaxSAT (RC2, PySAT) : une variable par partition distincte induite par une entrée, une
clause par paire d'arbres, minimisation du nombre de variables vraies. Programme :
`verification/FEP_6.0_niveau1_information/nu_exact.py`. Sorties :
`results/FEP_6.0_niveau1_information/nu_exact.txt`.

| n | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|
| ⌈log₂ C_(n−1)⌉ | 1 | 3 | 4 | 6 | 8 | 9 |
| **f_4** (FEP, K = 4) | 1 | 3 | 6 | 10 | 15 | 21 |
| L = f_K sur {0,1,2} (K ≥ 5) | 1 | 3 | 7 | 15 | 31 | — |
| implication x → y | 1 | 3 | 7 | 15 | 31 | — |
| NAND | 1 | 3 | 5 | 8 | 13 | 19 |

Les trois dernières lignes portent sur des algèbres à deux ou trois éléments, donc σ_n ≤ 2 dans tous
les cas.

**Recoupement avec la PR #16 (V).** La PR #16 construit une famille fixe de 2^(n−2)−1 entrées dans
{0,1,2}^n, qui sépare tous les arbres pour tout K ≥ 4. La ligne L montre que, pour K ≥ 5 et des entrées
restreintes à {0,1,2}, aucune famille plus petite n'existe pour n ≤ 7 : la famille de la PR #16 y est
optimale. À K = 4, en autorisant la quatrième phase 3, l'optimum tombe à 1, 3, 6, 10, 15, 21, très
en dessous de 2^(n−2)−1. La PR #16 étudie aussi la version adaptative, bornée par
(n−1)(1+2⌈log₂ n⌉) ; elle n'est pas reprise ici.

**Conjecture N4 (C).** ν_n(4) = binom(n−1, 2) pour tout n ≥ 3.

Elle est vérifiée pour n ≤ 8. Si elle est vraie, f_4 se distingue nettement des autres petites
opérations antiassociatives calculées ci-dessus. Pour l'implication comme pour L, ν_n = 2^(n−2) − 1 sur
n ≤ 7, ce qui donne une croissance exponentielle. Pour NAND (1, 3, 5, 8, 13, 19), la croissance
reste indéterminée sur ces valeurs. À K = 4, l'identification non adaptative d'une histoire coûterait seulement un nombre
**quadratique** d'exécutions. L'écart avec la borne d'information (≈ 2n bits) resterait cependant
d'ordre n : chaque exécution révèle en moyenne O(1/n) bit utile.

Pour K grand, le chapitre 16 donne ν_4 = 1/2 et ν_5 = 2/3 (K impair/pair). Le spectre ponctuel de
taille 2n−2 ou 2n−3 (théorème 15.1) permet alors une identification beaucoup plus économique.

## 4. Formulation proposée de l'« information historique »

Pour une algèbre finie (A,·), définissons le **rendement d'identification** ρ_n = log₂ C_(n−1) / ν_n,
exprimé en bits d'histoire par exécution. Les quantités pertinentes sont alors les suivantes :

1. la conservation : s_n/C_(n−1), égale à 1 pour tout f_K avec K ≥ 4 (théorème) ;
2. la révélation par exécution : log₂ σ_n, au plus log₂ K ;
3. le rendement : ρ_n. Sous la conjecture N4, ρ_n ~ 4/n à K = 4. Pour l'implication et pour L, ρ_n → 0
   exponentiellement.

Aucune de ces quantités n'est propre à FEP. Leur valeur pour f_K peut en revanche l'être. La
conjecture N4 est le premier candidat de résultat singulier dans cette direction. Une preuve devrait
exhiber binom(n−1,2) paires d'arbres telles qu'aucune entrée n'en sépare deux à la fois (borne
inférieure), ainsi qu'une famille explicite de binom(n−1,2) entrées (borne supérieure). Les sélecteurs
de feuille de la PR #6 en fournissent le cadre naturel.

## 5. Questions ouvertes

- Démontrer la conjecture N4, ou la réfuter à n = 9.
- Calculer ν_n(K) pour K ≥ 5 au-delà de n = 5. La version adaptative, où chaque entrée dépend des
  sorties précédentes, est minorée par ⌈log_(σ_n) C_(n−1)⌉ ; sa valeur exacte est inconnue.
- Situer ν_n dans la littérature des systèmes séparateurs. Nous n'avons pas trouvé d'étude de ν_n pour
  les spectres associatifs, mais cette recherche bibliographique reste sommaire.
