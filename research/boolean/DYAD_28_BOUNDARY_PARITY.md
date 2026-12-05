# FEP-DYAD 28 — Certificats indépendants des profils à 48 coordonnées

Note non normative prolongeant DYAD-26 et DYAD-27. Le rejeu complet de la PR #123 (run 47502853057, job 145620537156) a terminé l'étape "Replay all registered research certificates" avec success. Cela inclut les 76 exécutions du banc natif : 19 couples, trois répétitions non instrumentées et une instrumentée. Les 11 cas historiques sont comparés à la référence ordonnée ; les huit frontières sont contrôlées par répétabilité native, dénombrement, couverture et réénumération finale. À l'observation, le statut global demeure in_progress à l'étape d'ancienneté minimale. La récupération du journal détaillé du job renvoie HTTP 404 BlobNotFound. Aucun temps CPU, RSS ou nombre d'allocations observé ne peut donc être rapporté dans ce lot.

## 1. Deuxième constructeur

On construit une référence de profils complète en JavaScript par un algorithme distinct du noyau événementiel Rust de DYAD-25. La graine, les couvertures, les quatre couplages, l'objectif et le départage sont volontairement communs pour assurer une comparaison des mêmes objets. La cohérence est déterminée par propagation des différences sur un arbre couvrant du cœur, puis contrôle des arêtes. Les sommets supplémentaires sont examinés explicitement pour déterminer les choix forcés et optionnels. Les coefficients sont reconstruits sous forme dense depuis les niveaux du graphe, avec normalisation par la somme sur I. Le filtrage utilise les différences adjacentes calculées depuis ce vecteur dense et les préfixes des profils ; il ne fait pas appel à l'encodage événementiel direct. Les candidats conservés restent denses. Pour la correction, le comptage utilise la formule binomiale générale à trois niveaux (sans présumer une extrémité singleton), avec cache des requêtes exactes sans symétrie. Les comptes, masques et produits croisés utilisent BigInt. Les coefficients, scores et compteurs numériques restent entiers exacts dans les limites de Number pour ce banc à n<=48.

L'algorithme vérifie la connexité, la cohérence des arêtes, les budgets des couplages, le rejet uniforme, la partition des complétions, la monotonie de l'espérance, les rejets réels et l'absence de candidat non trivial après réénumération finale. Il compare le JSON de chaque cas historique à la référence DYAD-25, puis chaque dénombrement frontière à DYAD-26. Il ne prétend pas constituer une preuve indépendante de tous les théorèmes de rigidité : il s'appuie sur leur caractérisation exhaustive des configurations de couplage, commune aux deux constructeurs.

## 2. Résultats effectivement exécutés en JavaScript (V)

| q | c | n | Candidats initiaux | Trois niveaux | Corrections | Profils finaux |
|---:|---:|---:|---:|---:|---:|---:|
| 16 | 16 | 48 | 0 | 0 | 0 | 243 |
| 17 | 14 | 48 | 932 | 8 | 14 | 256 |
| 18 | 12 | 48 | 2084 | 0 | 14 | 253 |
| 19 | 10 | 48 | 2928 | 96 | 12 | 258 |
| 20 | 8 | 48 | 3372 | 0 | 12 | 269 |
| 21 | 6 | 48 | 3380 | 0 | 14 | 315 |
| 22 | 4 | 48 | 2868 | 0 | 13 | 460 |
| 23 | 2 | 48 | 1764 | 0 | 11 | 1292 |

Les huit nouveaux blocs totalisent 3346 profils ordonnés et 90 corrections. Les onze cas historiques reproduisent exactement 1380 profils, 54 corrections et tous leurs champs de référence. Le nouveau certificat contient ainsi 4726 profils. Les 19 cas totalisent 345766 couples du cœur parcourus (construction et rejeu), 153199398 scores de filtre, 11213124 requêtes de comptage, 91713 évaluations sans hit pour les requêtes admissibles, 92897 termes binomiaux, 5553 décisions et 144 corrections. PASS_EXACT, aucune assertion échouée.

À n=48 constant, le cardinal observé varie de 243 à 1292. Il ne s'agit pas de minima certifiés. Le cas q=18,c=12 donne le plus petit cardinal des huit configurations testées autres que q=16,c=16 ; ce dernier a le plus petit cardinal observé et ne nécessite aucune correction. On ne déduit pas de ces chiffres une loi de performance physique ni une optimalité générale.

## 3. Qualification native renforcée (en attente)

Rejeu du certificat : node verification/boolean/verify_dyadic_boundary_parity.js.
Référence : results/boolean/dyadic_boundary_parity.json.

Le banc Python DYAD-27 est étendu pour relire ce certificat, contrôler ses onze cas historiques et les huit dénombrements de DYAD-26, puis comparer le JSON de cas complet des trois exécutions Rust non instrumentées et de la version instrumentée à la référence indépendante. Les 3346 profils frontière doivent être reproduits dans l'ordre exact. La source Rust, son blob verrouillé et les options de compilation ne changent pas. La parité étendue n'est pas encore obtenue au moment de ce commit : il reste à exécuter ce nouveau rejeu obligatoire. Les résultats JS ne sont pas présentés comme une sortie Rust.

## 4. Portée

Choix méthodologique : oracle par parcours, coefficients denses, somme binomiale générale, même départage déterministe. Aucun changement de la norme FEP, aucune utilisation du matériel partagé, aucun transfert externe. Les performances mesurées du banc #123 ne sont pas accessibles via le journal à ce stade. Le nouveau lot ne revendique aucun facteur d'accélération, et ne modifie pas les seuils de CI.
