# FEP — Moteur autonome de recherche exacte jusqu'à l'ordre 32

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0 niveau 1, 2026-12-01. Suite des PR #35–49. Recherche purement algébrique ; loi de phase et noyau consolidé inchangés.

## Objectif et critères d'arrêt

L'ordre est le nombre de feuilles de l'arbre parfait, et non le module K. Le moteur traite les dix modules K=5..14 encore ouverts à l'ordre 16, et lance en parallèle l'ordre 32. Le module K=4 est déjà couvert par la formule factorielle générale de la PR #32. Pour l'ordre 32, le premier domaine paramétrable est K=5..64 (par défaut 5..32). Chaque couple (ordre,K) est décomposé selon tous les premiers divisant (ordre−1)! ; le facteur terminal vaut ordre! selon PR #35. Aucun calcul flottant approché des coefficients n'est utilisé.

L'état BOUND_REACHED signifie que l'indice des témoins atteint une borne inférieure prouvée du réseau, ce qui détermine toute la composante primaire. EXHAUSTED signifie que l'énumération des multisets a couvert tout le domaine à rotation près. Dans les deux cas, la certification n'est enregistrée qu'après relecture des témoins par une seconde récurrence. OPEN reste un résultat partiel et fournit seulement des bornes. Une limite de calcul ne vaut jamais épuisement du domaine.

L'absorption intégrale universelle de l'ordre 32 exige en outre une démonstration valable pour tous les modules, et non seulement pour K≤64. Le moteur expose explicitement cette obligation dans son rapport. Il ne prétend pas résoudre automatiquement un problème mathématique ouvert dans un temps fini garanti. Le statut universal_order32_complete reste faux ; la preuve générale devra être établie, revue et intégrée au référentiel avant toute déclaration de clôture. L'automatisation est un accélérateur de calcul et de collecte de certificats, pas un substitut à la démonstration.

## Nouvelle borne démontrée pour l'ordre 32

Soit B_h=E_T N_(2^h), comme dans les PR précédentes. Pour une partition non ordonnée des 32 étiquettes en deux blocs de 16, l'évaluation de B_5 contient la somme des deux orientations B_4(A)⋆B_4(B)+B_4(B)⋆B_4(A). Ainsi une divisibilité universelle de B_4 par 2^b entraîne celle de B_5 par 2^(2b).

Pour K=2m pair, la PR #45 établit que toute colonne de B_4/4 modulo 2 appartient à J_m(W_m) : elle est invariante par translation antipodale et la somme sur un demi-cycle est nulle. Soient u,v deux vecteurs de ce sous-espace sur F_2. Pour une phase de départ i, les cibles i et i+m donnent deux contributions égales au point i, donc elles s'annulent. Les deux fenêtres ouvertes de longueur m−1 contiennent chacune exactement un représentant de chaque autre paire antipodale. Leur somme de coefficients de v est égale à v_i, car l'augmentation du demi-cycle est nulle. Ainsi

u⋆v = (R+R^(-1))(u∘v) = v⋆u,

où ∘ est le produit coordonnée par coordonnée, et R la rotation. La somme des deux orientations est donc nulle modulo 2. Par extraction des partitions étiquetées, **B_5 est divisible par 32 sur tout cycle pair**. Pour K pair≤14, la PR #49 donne une borne encore plus forte par composition, B_5 divisible par 64. Pour les cycles impairs K≥15, la PR #44 donne B_5 divisible par 4 ; pour les impairs K≤13, B_5 divisible par 16. Ce sont des bornes, pas des valuations exactes.

Le moment de la PR #47 fournit également un relèvement à la hauteur suivante. Dans l'algèbre entière des variables d'étiquettes de carré nul, M(P(u))=S(u)M(u)+K E(u) pour les cycles pairs, et avec la même correction sans terme antipodal pour les cycles impairs. Le terme E est quadratique entier. Si P_4 est divisible par 2^b (par extraction sur chaque sous-ensemble de 16 étiquettes), E(P_4) est divisible par 2^(2b). Tous les termes de raccord des niveaux précédents sont multipliés par une puissance de S d'exposant au moins 16, donc par un multiple de 16!, dont la valuation 15 est supérieure à 2b pour les bornes b utilisées ici (1,2,3). On obtient

M(B_5(a)) ≡ 31! sum_j a_j mod (2^(2b) K).

Le moteur utilise donc, pour p=2, r=min(v_2(31!), v_2(K)+2b) comme borne sur la divisibilité du moment. Pour p impair, il utilise le moment circulaire antérieur, r=min(v_p((n−1)!),v_p(K)). À l'ordre 16 il utilise les bornes des PR #44,47,49.

## Exactitude du calcul d'indice

Soit q=p^e, e=v_p((n−1)!). On travaille dans W/qW de dimension K−1, dans la base e_i−e_0, i≥1. Le réseau H=im B∩W contient (n−1)!W ; sa composante p-primaire est donc complètement déterminée par sa réduction modulo q. Toute colonne de B diminuée de n!e_0 est dans H. Ses coordonnées 1..K−1 sont exactement celles de la colonne initiale, y compris après rotation. Les témoins comprennent toutes les rotations.

Si toutes les coordonnées de H sont divisibles par p^b et le moment par p^r, l'indice p-primaire a une valuation au moins (K−1)b+max(0,r−b). Cela découle de la surjectivité du moment sur W (M(e_1−e_0)=1). La réduction de Smith des témoins fournit la borne supérieure opposée, car leur réseau est inclus dans H. L'égalité des indices prouve la composante primaire entière.

La récurrence exacte des multisets de la PR #39 est implémentée avec clés entières BigInt de six bits par multiplicité (n≤32), mémorisation bornée, coefficients binomiaux modulo q et tables de phase. Pour n≤32, q≤2^26 ; chaque multiplication modulaire de deux représentants est donc <2^52 et exactement représentable par Number. Les triples produits sont réduits après chaque multiplication. La relecture utilise les bipartitions non ordonnées et les deux orientations, avec un seul terme quand les multisets gauche et droit coïncident (le poids binomial compte déjà toutes les partitions étiquetées). Chaque état vérifie l'augmentation factorielle. La réduction de Smith emploie des pivots de valuation minimale, des unités et des opérations élémentaires. Le noyau possède également un test direct par permutations à l'ordre 4.

L'énumération systématique couvre les suites de phases non décroissantes dont la première phase vaut zéro. Toute colonne possède une rotation de cette forme ; le compteur n'avance jamais lorsqu'un candidat dépasse la limite de calcul. En parallèle, la recherche déterministe sélectionne des supports locaux, antipodaux ou distribués, avec des répétitions variées. Les échantillons dépassant la limite sont explicitement comptés et ne remplacent jamais l'énumération exhaustive. Seuls les témoins qui réduisent l'indice sont conservés. Une borne inférieure violée arrête le moteur avec erreur.

## Exécution et reprise

Node.js (sans dépendances externes). Le moteur est JavaScript, comme les certificats FEP antérieurs ; il n'est pas présenté comme un moteur Rust natif. Le code est portable, CPU uniquement. La séparation du noyau et de l'orchestrateur permettra une migration native ultérieure sans changer les contrats de preuve.

```bash
node research/order32/order32_runner.cjs selftest
node research/order32/order32_runner.cjs slice --state ./fep-order32-state --seconds 60 --max-k 32
node research/order32/order32_runner.cjs status --state ./fep-order32-state --max-k 32
node research/order32/order32_runner.cjs replay --state ./fep-order32-state --max-k 32
```

Le fichier d'état de chaque tâche contient les témoins, leurs colonnes modulaires, les valuations, le curseur exhaustif, les compteurs d'échantillonnage et les limites rencontrées. Les écritures sont atomiques avec fsync et renommage, et les fichiers portent SHA-256 du noyau et de l'état. Un changement du noyau exige un nouveau répertoire ou une migration explicite. Le mode slice traite des quanta de quatre candidats avec réutilisation de la mémoire, puis répartit équitablement les tâches. Le moteur est découpable en shards disjoints ; conserver le même nombre de shards pour toute exécution concurrente, et verrouiller extérieurement le répertoire d'état (RemoteOps le fait). Le mode replay vérifie les témoins et leur indice, mais ne réexécute pas à lui seul toute une énumération exhaustive. Celle-ci est reproductible depuis un état vide. Les checkpoints sont des données de calcul, pas des PR de publication scientifique.

## Qualification initiale et limites

Le noyau a été effectivement exécuté : comparaison des deux récurrences à l'ordre 16 et à l'ordre 32, test direct à l'ordre 4, test de Smith et de couverture du curseur, reprise de témoins et invariant d'indice. Résultat PASS. L'orchestrateur a été exécuté dans un harnais simulant le système de fichiers et le temps : deux tranches, quatre puis huit fichiers d'état, une tâche primaire certifiée à l'ordre 16 dans le domaine d'essai et début de l'ordre 32. Il s'agit d'un test logique de reprise, non d'une qualification physique du disque ou du runner. La qualification native sur Dell doit être constatée séparément dans RemoteOps. Aucune mesure de vitesse réelle ni date d'achèvement n'est avancée.

Les bornes d'ordre 32 ci-dessus sont démontrées à partir des résultats de la PR #45 et de la composition par blocs. Elles peuvent ne pas être optimales. Le moteur ne sait pas encore synthétiser des certificats symboliques universels modulo p^e pour l'ordre 32, ni automatiser la validation indépendante par Claude. Les tâches dont les bornes ne se rejoignent pas peuvent nécessiter une nouvelle identité mathématique ou une méthode de calcul plus forte. L'état le signale sans forcer une conclusion. Aucun changement de loi fondamentale, aucune application à l'attention et aucune mise à jour du PDF cumulatif.
