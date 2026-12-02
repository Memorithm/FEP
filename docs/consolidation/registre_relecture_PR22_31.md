# Registre de consolidation — chapitres 17–18 et PR22–31

2 décembre 2026. Relecture interne et contre-tests indépendants de résultats existants, sans extension des domaines. Sources : textes originaux du dépôt (les blobs de l'édition intégrale à 233 pages ont été vérifiés), PR liées ci-dessous. D, DA, V et C conservent leur sens historique. Les contrôles finis ne transforment pas D en DA. Les travaux sur l'algèbre linéarisée et la phase ne sont pas des théorèmes sur les états complets.

## Chapitres 17–18 : monoïdes de phase

Soit K entier ≥2 et T_b(a)=f_K(a,b), et le monoïde des compositions de ces translations droites avec identité. La préservation de l'orientation circulaire et la cyclicité des groupes locaux sont des applications de théorie classique des transformations préservant l'orientation. Le rang K−2 des générateurs pour K≥3, les contraintes d'accessibilité et le comptage du sous-monoïde FEP sont spécifiques au référentiel (D). Pour K impair ≥5, le mot de phases j⌊K/2⌋ réalise sur son image un cycle de longueur K−2 ; aucun groupe local ne dépasse ce rang. Pour K pair ≥6, les produits de rang K−2 alternent des générateurs antipodaux et donnent 2K transformations ; le groupe maximal de ce rang est trivial. Les bornes historiques ultérieurement renforcées doivent être annotées, pas présentées comme les meilleures bornes actuelles. K=2,3,4 : cardinaux 1,4,9 et apériodicité.

Pour K impair ≥5, les rangs 1 et K donnent K constantes et l'identité ; pour 2≤r≤K−2, une image et un ensemble de coupures admissibles (leurs compléments contiennent deux trous voisins) et une rotation déterminent la transformation. La mobilité des deux trous réservés établit la réalisation (D). Avec A=binom(K,r)−(K/r)binom(r,K−r), le nombre est rA². L'asymptotique du cardinal et les ordres des groupes suivent du comptage, non du banc fini. La composition de tables est associative et permet un arbre de réduction à profondeur logarithmique pour K fixé ; ce principe est hérité.

Contre-test : toutes les transformations du monoïde K=2..9 ont été engendrées indépendamment depuis les tables de phase ; 215 149 éléments, 1 883 025 compositions, 12 comptages de rang impair comparés. Cardinaux 1,4,9,281,1549,7946,31577,173782. Le premier code avait une condition de contrôle de cardinal impair contournée par une disjonction ; elle a été remplacée par une comparaison explicite des huit cardinaux, puis le banc a été réexécuté avec succès. Ce défaut appartenait au contre-test, non au théorème. Les arguments universels ne sont pas certifiés par cette seule énumération.

## PR22–25 : reconstruction et représentation des histoires

| Source | Résultat et statut | Hypothèses et portée | Contre-test réalisé / réserve |
|---|---|---|---|
| [PR22](https://github.com/Memorithm/FEP/pull/22) | Obstruction des noyaux pairs, D spécifique FEP ; conjecture P réfutée | K=2m≥16, ensembles de coupures manquantes C5={0,1,4,6,m+3}, C6=C5∪{m+5}. Première lettre imposée T1 ; alternance au rang maximal, impossibilité de descendre sans créer une coupure manquante interdite. | 114 fermetures de préfixes compatibles, K pair 16..128 ; 24 624 transitions. P' reste une conjecture, les anciens cardinaux prédits ne sont pas des preuves. |
| [PR23](https://github.com/Memorithm/FEP/pull/23) | ν_n(4)=binom(n−1,2), D spécifique ; reconstruction adaptative ≤2n−5 pour n≥3 | Parenthésages ordonnés de n feuilles, arbre enraciné associé, numérotation postordre ; requêtes non adaptatives de phases pour ν, et adaptatives pour le second énoncé. Sélecteur f4 par parité. Les tests Q_ij caractérisent l'ascendance et les paires critiques ont des domaines de séparation disjoints. | 625 arbres n=2..8, 11 510 tests d'ascendance, 8 184 contrôles de paires critiques, 625 reconstructions adaptatives. Optimum adaptatif exact non revendiqué. |
| [PR24](https://github.com/Memorithm/FEP/pull/24) | Reconstruction ternaire, rang des différences tensorielles et symétrisation K4, D spécifiques ; outils de représentation hérités | K≥5 : sous-magma {0,1,2}, oracle sur les parenthésages, coût entre ceil(log₂ Catalan_{n−1}) et 2(n−2)+floor((n−2)/2). Linéarisation sur tout corps : différences d'arbres distincts de rang K−1 (K≥5) ou 2 (K4). Pour la moyenne symétrisée, n! inversible ; contraste entier avant division. | 625 reconstructions K5, 5 436 requêtes de préfixe, 4 815 paires de contrastes, 187 792 évaluations symétrisées et 4 537 multisets. Pas de classification optimale générale. |
| [PR25](https://github.com/Memorithm/FEP/pull/25) | Reconstruction des arbres par composante standard, D ; rang standard K6 testé historiquement V | Projection standard sur Q ; polynômes marqués, reconstruction par profondeur et différences centrées. Rang K4=2 ; impair K≥5 : K−1 ; pair K≥6 : entre K−2 et K−1, sans conclure le cas pair général. | 9 412 polynômes d'influence, 35 888 coefficients binomiaux, 4 706 reconstructions centrées. Contre-test des marqueurs sur K4/K5, pas une certification indépendante de tous les rangs. |

Les spectres associatifs et les représentations du groupe symétrique sont classiques. Les nombres de requêtes et les contrastes dépendent de la table FEP. Distinguer une famille séparatrice de requêtes, une reconstruction adaptative et une indépendance linéaire de fonctions. La linéarisation sur un espace libre n'est pas le noyau entier non saturé.

## PR26–31 : algèbre linéarisée

| Source | Résultat et statut | Hypothèses et portée | Contre-test réalisé / réserve |
|---|---|---|---|
| [PR26](https://github.com/Memorithm/FEP/pull/26) | Encodage ternaire en bits exclusifs, XOR de polarité, bornes entières : D ; encodage classique, identités FEP | Sous-magma ternaire, bits P,N exclusifs ; P(L)=P(b)(1+N(a)), N(L)=N(b)(1+P(a)). Bornes avec paramètres et coefficients fixés. | 9 cas ternaires, 4 produits de polarité, 1 885 contrôles de bornes de calcul. Programme de recherche historique remplacé par l'agenda du 2 décembre. |
| [PR27](https://github.com/Memorithm/FEP/pull/27) | Congruences et rang du jacobiateur, D spécifiques ; congruences, produit fibré et algèbre de groupe hérités | f_K, K≥2 ; simple pour K≥5, cinq congruences K4. Pas de réduction modulaire propre compatible. Linéarisation sur corps : rang du jacobiateur dépend de K et de la caractéristique ; en caractéristique 2, K≤4 : 0, impair≥5 : K−1, pair≥6 : K−2. En caractéristique différente de 2 : K≤3 : 0, K=6 ou 4|K : K−2, sinon K−1. Les opérateurs de permutation non normalisés ne sont pas des projections en caractéristique divisant n!. | 5 294 partitions, 5 réductions, 55 485 triples et 45 rangs sur F2,F3,F5. La description du produit fibré et les opérateurs de permutation restent à confronter à un contre-test ciblé. |
| [PR28](https://github.com/Memorithm/FEP/pull/28) | Idéaux et puissances de l'augmentation, D spécifique | Algèbre A_K libre sur phases sur un corps, W=ker ε. K≥5 : idéaux 0,W,A et W²=W. K4 : six idéaux 0,Fu,Fv,U,W,A ; u=e2−e0, v=e3−e1, U=Fu+Fv ; W²=U, U²=0. K2/3 : sous-espaces de W et A. W²=W n'est pas simplicité de A. | 3 480 vecteurs générateurs d'idéaux sur K4..7, F2,F3. Le noyau commun des multiplications gauches et les autres produits d'idéaux restent à vérifier séparément. |
| [PR29](https://github.com/Memorithm/FEP/pull/29) | Extension expérimentale, hors noyau | Déplacement conditionnel d'une valeur occupée vers une voisine libre. Ne modifie ni f_K ni les lois FEP 6.0 ; résultats d'accessibilité concernent cette extension. | 11 étapes des deux chemins historiques K16 rejouées ; aucune certification indépendante de leur minimalité ni du comptage général. |
| [PR30](https://github.com/Memorithm/FEP/pull/30) | Automorphismes, dérivations, carrés et idempotents, D spécifiques | Linéarisation K4 sur corps ; Aut ≅ (Aff1×Aff1)⋊C2, dimension Der=4 ; x²=ε(x)x. Sur corps fini de taille q, K4 : q³ nilpotents de carré nul, q³+1 idempotents. K5/6 : formules de la note en caractéristique 2. | 65 536 matrices F2 4×4, 8 automorphismes, 16 dérivations ; 5 488 carrés sur F2,F4 et K4,5,6. Pas de généralisation du banc à tout corps. |
| [PR31](https://github.com/Memorithm/FEP/pull/31) | Noyaux associatifs et dérivations, D spécifiques | A_K sur tout corps, K≥5 : noyaux gauche/milieu nuls et Der=0 ; noyau droit : R_x=ε(x)Id et contraintes sur les coefficients selon K. Pour K impair 2m+1 : constantes c avec mc=0 ; pour K=2m et m pair : constantes c avec (m−1)c=0 ; m impair : alternance u,v avec ((m−1)/2)(u+v)=0. Unités à droite exactement ε=1 dans ce noyau. | 5 580 systèmes d'associateur et 1 860 systèmes de Leibniz sur K5..12 et F2,F3,F5. Contrôle dimensionnel, pas énumération de tous les coefficients ou corps. |

Réserves : les deux bancs passent sans échec final, mais ne couvrent pas chacun des lemmes des notes. Les points explicitement non contre-testés restent ouverts dans le registre. Aucun changement de statut scientifique d'origine. PR29 sera traitée dans l'annexe expérimentale unique, sans promotion au noyau.

## Références de positionnement (cadres hérités)

- Catarino, P.M.; Higgins, P.M. (1999), The monoid of orientation-preserving mappings on a chain, Semigroup Forum 58, 190–206.
- Levi, I.; Mitchell, J.D. (2006), On the semigroup of order-preserving and order-reversing transformations of a finite chain, Communications in Algebra 34, 1237–1250, https://doi.org/10.1080/00927870500454091 (titre exact à recouper lors de la bibliographie finale).
- Csákány, B.; Waldhauser, T. (2000), Associative spectra of binary operations, Multiple-Valued Logic 5, 175–200, https://arxiv.org/abs/1102.2124.
- Burris, S.; Sankappanavar, H.P. (1981), A Course in Universal Algebra, Springer.
- Schafer, R.D. (1966), An Introduction to Nonassociative Algebras, Academic Press.
- Stanley, R.P. (2016), Smith normal form in combinatorics, Journal of Combinatorial Theory A 144, 476–495.

Ces références situent les techniques, mais ne démontrent pas la priorité bibliographique des théorèmes spécifiques FEP. La relecture des PR32–50 et la résolution de toutes les réserves sont requises avant qualification finale.

## Reproduction

Depuis la racine du dépôt, sur la branche consolidation/relecture-noyau :

    node verification/consolidation/contre_test_phase_22_25.js
    node verification/consolidation/contre_test_algebre_26_31.js

Comparer les sorties aux JSON homonymes dans results/consolidation. Les sources sont indépendantes des vérificateurs originaux ; les domaines d'essai sont finis. Les résultats ont été exécutés localement, pas encore sur RemoteOps.
