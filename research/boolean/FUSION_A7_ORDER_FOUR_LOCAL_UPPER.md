# FEP × Boole A7 — Borne universelle du déficit de localité à l'ordre quatre

Note non normative prolongeant [A6](FUSION_A6_ORDER_FOUR_CYCLIC_METRIC.md) et [A3](FUSION_A3_MARKED_SUBSET_METRICS.md). On conserve les minima c(K,q), g(K,q), leur différence Delta(K,q), et la longueur en générateurs élémentaires.

## 1. Théorème (DA)

Pour tout entier K>=7, l'ordre quatre est réalisable et

    c(K,4) <= g(K,4) <= c(K,4)+1.

En particulier sup_(K>=7) Delta(K,4)=1 : la majoration est universelle et l'égalité est atteinte pour K=12 et K=16 par les exclusions exactes d'A3. Ce résultat ne classifie pas individuellement le déficit dans toutes les classes de congruence. Pour K=1 mod 4, K>=9, le déficit est nul par A6. Pour les petits modules K=7..16, les minima exacts sont ceux d'A3. Au-delà, la valeur exacte dans les classes 0,2,3 mod 4 reste à déterminer.

La preuve de la majoration repose sur quatre familles explicites de mots locaux de rang quatre, certifiées symboliquement sans borne supérieure sur K, et sur les témoins des petits modules. La minoration g>=c vient du critère de localité d'A3.

## 2. Constructions universelles

Écrire K=4t+r, t>=4, r dans {0,1,2,3}. Noter [a..b] le bloc de cibles consécutives, et lire les mots de gauche à droite, modulo K. Les quatre mots suivants ont une image de quatre points, donnée dans l'ordre de la permutation cyclique.

| r | Mot | Image | Longueur |
|---:|---|---|---:|
| 0 | [3t+1..4t-2] 0 0 2 [2t..3t-1] | t+1,t+2,3t-1,3t+1 | 2t+1 |
| 1 | [3t+2..4t] 0 2 [2t+1..3t] | t+1,t+2,3t,3t+1 | 2t+1 |
| 2 | [3t+3..4t] 0 0 2 [2t+1..3t+1] | t+2,t+3,3t+1,3t+2 | 2t+2 |
| 3 | [3t+5..4t+2] (4t+2) 2 3 [2t+2..3t+1] (3t+4) (3t+3) | t-1,t,t+5,3t+3 | 2t+3 |

Pour chaque ligne, la longueur est ceil(K/2)+1 sauf r=1, où elle vaut exactement ceil(K/2). Les images sont constituées de quatre points distincts. La restriction est une rotation d'un cran : chaque point est envoyé sur le suivant, le dernier sur le premier. En particulier, il n'y a pas de point transitoire dans l'image, et chaque mot appartient directement à un groupe local d'ordre quatre, de neutre sa quatrième puissance. Le mot lui-même est le générateur ; aucune étape de stabilisation n'est nécessaire.

La ligne r=1 reprend A6. La ligne r=3 est obtenue par rotation d'un témoin cyclique puis ajout d'une lettre, ce qui ne préserve pas a priori la localité : la propriété est certifiée sur la nouvelle transformation entière. Les deux familles paires ne sont pas simplement obtenues par insertion d'une lettre dans le témoin cyclique particulier d'A6 ; elles utilisent des blocs différents. Cette distinction évite de confondre une borne sur les minima avec une procédure universelle de correction d'un mot minimal arbitraire.

## 3. Certificat affine avec coupures entières (DA)

Le vérificateur propage une entrée arbitraire x dans le cercle, en représentant les expressions comme formes affines entières en (t,x). Les contraintes initiales sont t>=4 et 0<=x<K. Les lettres utilisent la règle élémentaire ; les blocs consécutifs utilisent la formule fermée d'A4 §2.1. Comme dans A5 et A6, on contrôle les bornes de réduction modulo K, les longueurs de blocs, l'ordre et les bornes des quatre points de l'image, et l'identité de longueur du mot. Toutes les comparaisons strictes sur les paramètres entiers se font avec une marge de un.

Une difficulté nouvelle apparaît lors de l'exclusion des sorties hors de l'image : une relaxation rationnelle pure conserve parfois des cellules contenant uniquement des paramètres fractionnaires. Par exemple, la première famille peut produire une cellule imposant 2(x-t)=3, impossible sur les entiers. Ce n'est pas un contre-exemple à la construction. Le certificat précédent à relaxation rationnelle ne suffit pas directement à éliminer cette cellule.

On introduit donc une normalisation entière exacte. Pour une contrainte

    a*t+b*x+c >= 0,

si g=pgcd(|a|,|b|)>0, la contrainte est équivalente, sur les paramètres entiers, à

    (a/g)*t+(b/g)*x+floor(c/g) >= 0.

En effet (a/g)*t+(b/g)*x est entier. Cette opération est appliquée après chaque combinaison de Fourier-Motzkin. Les combinaisons par multiplicateurs positifs demeurent des conséquences nécessaires ; la normalisation préserve toutes les solutions entières. Les coefficients constants négatifs prouvent toujours une contradiction. Le quotient entier signé est calculé en BigInt avec correction explicite vers moins l'infini ; les autres coefficients sont contrôlés dans le domaine des entiers sûrs de JavaScript. Les contraintes de même partie linéaire ne conservent que la constante la plus petite. Aucun flottant d'optimisation, aucune tolérance et aucune borne supérieure sur t ne sont introduits. Ce filtrage est seulement un test d'infaisabilité entière **suffisant** : une cellule non éliminée pourrait encore être impossible sur les entiers. Il n'est pas présenté comme un solveur entier complet.

Pour chaque cellule finale, le certificat élimine toutes les régions de sortie complémentaires à l'ensemble des quatre points prescrits (avant le premier, entre deux points consécutifs, après le dernier). Il rejoue séparément les quatre points et vérifie leur permutation exacte. La normalisation entière suffit à fermer toutes les obligations des quatre familles. Les cellules rejetées ne contiennent aucun paramètre entier admissible ; les cellules restantes sont toutes contrôlées. La preuve vaut donc pour tous t>=4.

## 4. Petits modules et conséquence universelle

Les cas K=7..15 sont traités à l'aide des témoins locaux déjà certifiés par A3, rejoués ici sur le cercle entier. Leurs longueurs sont égales aux minima cycliques, sauf K=12 où le témoin a sept lettres au lieu de six. K=15 utilise un élément local de rang huit, ce qui rappelle que le rang d'un élément local d'ordre quatre peut être un multiple de quatre. À K=16, le témoin de la première famille a neuf lettres et A3 exclut huit. Ces témoins couvrent tous les petits cas manquants de la construction universelle.

Par A6, c(K,4)=ceil(K/2) pour K>=16. La table de constructions et les témoins petits donnent donc g<=c+1 partout, tandis que g>=c par définition. Comme A3 prouve g(12,4)=7>c(12,4)=6, le supremum du déficit vaut exactement un. □

## 5. Rejeu et portée

Résultat exécuté : 5199 tests de faisabilité, 37294 combinaisons d'élimination, 3727 embranchements, 1200 contrôles de couverture, 272 contrôles de sorties et 296 cellules de couches comptées avec multiplicité. Rejeu numérique de 295 modules K=7..301 : 23009 lettres, rang et ordre de la restriction vérifiés, zéro assertion échouée.

Rejeu : node verification/boolean/verify_order_four_local_upper.js. Certificat : results/boolean/order_four_local_upper.json. Le résultat est DA, car la preuve universelle utilise un certificat paramétrique exact. Le test numérique fini n'est pas la preuve de la borne universelle. Le passage à la normalisation entière est une décision méthodologique ; les certificats antérieurs ne sont pas affaiblis ni modifiés. Le filtre est réutilisable pour les futures recherches de mots affines. Aucune conclusion universelle sur Delta(K,q) pour q>=5, aucune preuve d'optimalité pour toutes les familles locales de longueur c+1, aucun entraînement IA ni transfert logiciel externe. Référentiel normatif inchangé ; relecture indépendante et antériorité bibliographique non établies.
