# FEP — Simplicité des phases réelles et sous-magmas du régime répulsif

Référentiel ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1.
Extension expérimentale à pas unitaire, dans la continuité des PR61–64.
D : démonstration ; V : contrôle fini. Le PDF normatif et le noyau officiel ne sont pas modifiés par cette note.

## 1. Domaine

Poser M=|K|, α=frac(1/M). Dans les indices du registre engendré, F(i,j)=i+u(j−i), où u(d) est le signe de la direction du plus court arc de frac(dα) : +1 sur (0,1/2), −1 sur (1/2,1), 0 aux frontières. Les indices sont dans Z pour α irrationnel et Z/pZ pour α=q/p réduit. Par covariance, la translation et la réflexion sont des automorphismes. Les cas α=0 et α=1/2 sont des projections gauches de taille 1 et 2.

## 2. Classification intégrale des congruences (D)

Une congruence est une relation d'équivalence compatible avec F dans les deux arguments. Pour tous les registres irrationnels et tous les registres rationnels de taille p≥5, la phase est simple : seules l'égalité et la relation universelle sont des congruences.

Preuve. Supposons x~y distincts. Si u(y−x)≠0, la translation gauche F(x,·) donne x~x±1. Sinon y est l'antipode de x, possible seulement en taille paire ; appliquer F(x+1,·) à x et y donne deux sorties distantes de 2 car les directions sont opposées. Pour p≥6, une différence 2 n'est ni nulle ni antipodale ; le premier argument produit donc encore une paire adjacente. Le cas irrationnel ne possède aucun antipode dans le registre.

Il reste à montrer que toute paire adjacente équivalente engendre la relation universelle. Par translation et réflexion, prendre 0~1.

* Régime répulsif u(1)=−1 : F(0,0)=0~F(1,0)=2 ; F(0,1)=−1~F(1,1)=1. Par transitivité −1~0~1~2. Le même raisonnement s'applique à chaque paire adjacente atteinte et se propage à tout le registre.
* Régime attractif u(1)=+1 : si un b vérifie u(b)=u(b−1)=+1, on obtient F(0,b)=1~F(1,b)=2. Par réflexion autour de 1/2, on obtient aussi −1~0 ; la propagation est complète.
* Si α est irrationnel et attractif, la densité de frac(bα) fournit b dans la fenêtre α<frac(bα)<1/2, donc ce témoin existe.
* Si α=q/p réduit, attractif, q+1≤floor((p−1)/2) fournit un b tel que bq≡q+1 mod p, donc le même témoin. Le seul cas restant est q=floor((p−1)/2). Pour p≥5 et gcd(p,q)=1, on a u(2)=−1 et u(3)=+1 (directement par réduction de 2q et 3q modulo p ; le cas p=6 n'est pas copremier). Alors F(0,−1)=−1~F(1,−1)=2. Appliquer F(−1,·) donne −1~0 car F(−1,2)=0. Réflexion autour de 1/2 : 1~2. On peut à nouveau propager.

Cela prouve la simplicité sans limiter la taille ni supposer que le quotient appartienne à la famille FEP. Le résultat renforce donc la rigidité des seuls morphismes surjectifs de la PR64.

### Petits registres (D)

p=1 : une congruence. p=2 : deux congruences. p=3, q=1 : projection droite, toutes les cinq partitions sont compatibles. p=3, q=2 : phase affine −x−y ; le raisonnement répulsif sur une paire adjacente entraîne la relation universelle, donc deux congruences.

p=4, q=1 ou 3 : exactement cinq congruences : égalité, fusion de {0,2} seule, fusion de {1,3} seule, fusion des deux paires (parité), relation universelle. La compatibilité des deux fusions simples découle de la table : pour q=1, F conserve le premier indice si les parités sont égales, et retourne le second sinon ; pour q=3, même règle, mais le second est augmenté de 2 modulo 4 quand les parités diffèrent. Si une paire adjacente est fusionnée, la relation est universelle par l'argument répulsif (q=3), ou par 0~1 entraînant 0~2 via F(·,2), et 3~1 via F(·,3) (q=1).

Le quotient par la fusion des deux paires est une projection droite à deux éléments, et non la phase FEP à deux éléments (projection gauche). Les quotients par une seule paire ont trois éléments. En étiquetant A={0,2}, B={1}, C={3}, leurs tables sont :

q=1 :
| ⋆ | A | B | C |
|---|---|---|---|
| A | A | B | C |
| B | A | B | B |
| C | A | C | C |

q=3 :
| ⋆ | A | B | C |
|---|---|---|---|
| A | A | C | B |
| B | A | B | B |
| C | A | C | C |

Ces quotients ne font pas partie de la famille de phases cycliques à trois éléments : leurs translations gauches n'ont pas toutes la même taille d'image.

## 3. Sous-magmas du régime répulsif (D)

Supposons 1/2<α<1. Les seuls sous-magmas non vides sont :
- les singletons ;
- les paires antipodales, pour p pair ;
- le registre entier.

En effet, un sous-magma contenant une paire distincte non antipodale contient une paire adjacente, puisque F(x,y)=x±1. Or, si x et x+1 y appartiennent, F(x,x+1)=x−1 et F(x+1,x)=x+2. Par induction tous les indices appartiennent au sous-magma, même dans le registre infini. Si toutes les paires distinctes sont antipodales, le sous-magma a au plus deux éléments ; les paires antipodales sont effectivement fermées. Le résultat exclut en particulier toute méthode de dissociativité fondée sur un sous-magma ternaire propre dans ce régime, sauf le registre de taille 3 lui-même.

Pour les irrationnels répulsifs, la phase est donc simultanément simple, complètement dissociative (PR63) et sans sous-magma propre non trivial. Pour les irrationnels attractifs, tout sous-magma contenant deux phases distinctes contient au moins deux indices voisins ; des paires voisines sont fermées, mais la classification générale des sous-magmas attractifs n'est pas démontrée ici.

## 4. Conséquences pour π et le régime sous 1

La phase de π est simple, de même que celle de chaque copie π/(1+jπ), j≥1. Le résultat porte sur toutes les congruences de phase, pas seulement celles compatibles avec la structure cyclique. Il s'ensuit qu'aucune compression exacte de la phase de π vers un magma fini non trivial n'est possible par morphisme. Cela ne contredit pas les approximations rationnelles ou la stabilité des calculs bornés de la PR64 : ces dernières ne sont pas des quotients homomorphes globaux.

Sous 1, les modules 3/q avec q≡1 mod 3 sont exceptionnellement non simples (projection droite), tandis que q≡2 mod 3 donne la phase affine simple, mais non complètement dissociative. Les exceptions p=4 sont également non simples, malgré leur dissociativité complète. Ainsi simplicité, associativité et dissociativité sont des propriétés distinctes.

## 5. Qualification (V)

Exécution du vérificateur JavaScript avec arithmétique entière exacte sur le domaine testé :
- 1258 profils copremiers 3≤p≤64 ;
- 26620 congruences principales engendrées par chaque paire (0,d), 1≤d≤floor(p/2) ;
- 130157418 compatibilités de translations contrôlées dans l'algorithme de fermeture ;
- 582 témoins de propagation ordinaire et 45 cas arithmétiques exceptionnels attractifs ;
- 121337 sous-ensembles non vides testés dans les profils répulsifs p≤14 ;
- 22476 partitions énumérées sur p≤8 ;
- deux tables de quotients de taille 3 vérifiées pour toutes les paires.

Toutes les assertions ont réussi. L'énumération finie ne remplace pas la preuve universelle. Reproduction : node verification/FEP_6.0_niveau1_voies/verify_real_phase_congruences.js.

Sources internes : [spectre des modules non entiers](FEP_niveau1_spectre_modules_non_entiers.md), [rigidité des modules réels](FEP_niveau1_rigidite_modules_reels.md), [manuel 6.0](FEP_6.0_manuel.src.html). Relecture indépendante, recherche d'antériorité, qualification distante et intégration éditoriale au manuel restent nécessaires. Le programme des modules rationnels et les axes F₂, structures ternaires, factorielles, et états complets restent actifs.
