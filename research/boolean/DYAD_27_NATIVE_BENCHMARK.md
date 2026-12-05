# FEP-DYAD 27 — Qualification Rust et banc natif reproductible

Note non normative. Le rejeu obligatoire de #121 au SHA 58280fa5207e43a49ecadd2e860c19337a997934 (run 47501652219, job 145616812330) a atteint le statut success pour l'étape "Replay all registered research certificates". ci/replay.py compile chaque entrée Rust avec rustc --edition=2021 -O, exécute le binaire et compare les champs déclarés du JSON avec la référence. Le port DYAD-25 est donc compilé et qualifié sur les onze blocs de référence, avec 1380 profils ordonnés identiques, 104188 configurations par passage, 54 corrections et 1233 décisions conditionnelles. Le contrôle normatif est également passé. À l'observation, l'ancienneté minimale de la PR restait en cours : le statut global n'était pas encore vert.

## Banc de mesure livré (qualification de ce nouveau banc en attente)

Le script verification/boolean/verify_dyadic_native_benchmark.py fixe le blob Rust à 798249dc3b1733879a8c17b1e2b77d4dccf15735. Il génère dans un répertoire temporaire deux binaires à partir du même fichier source, avec rustc --edition=2021 -O -C overflow-checks=yes ; le second seul intercepte l'allocateur global Rust. Aucun changement de la source native qualifiée, aucune dépendance téléchargée, aucun accès matériel partagé. La limite globale est 480 secondes, avec sous-processus bornés et le timeout de rejeu existant. En cas d'échec de compilation, timeout ou divergence, le script échoue explicitement.

Le banc prévoit 19 couples distincts : les onze cas à n<=36 de DYAD-25, plus les huit cas n=48 de DYAD-26. Trois exécutions non instrumentées et une exécution instrumentée par couple, soit 76 exécutions. Chaque cas est exécuté dans un processus neuf. Pour les onze cas historiques, comparaison du JSON de cas complet à la référence JavaScript indépendante. Pour les huit cas frontière, comparaison des répétitions et de la version instrumentée, des dénombrements avant/après à DYAD-26, contrôle des couches, de l'origine, de l'unicité des profils et de la couverture de toutes les paires par un vérificateur Python. Le noyau natif doit aussi éliminer tous ses candidats non triviaux lors de sa réénumération finale. Ce n'est pas une parité indépendante des profils à n=48 : la rigidité finale repose sur le constructeur natif et ses contrôles, et non sur une seconde construction JS complète.

## Métriques et limites

- Temps écoulé de case() (Instant, nanosecondes), incluant génération, couverture, filtrage, correction, réénumération finale et sérialisation JSON du cas, mais pas la compilation ni l'écriture stdout. Trois échantillons, médiane.
- Temps CPU utilisateur/système et pic RSS du processus non instrumenté via GNU time sur Linux (%U, %S, %M). Le temps CPU est rapporté avec la résolution de l'outil ; les cas très courts peuvent afficher zéro.
- Appels réussis alloc, alloc_zeroed et realloc, appels dealloc et octets demandés durant case(), dans un processus instrumenté séparé. Realloc compte la taille nouvelle entière. Ces octets sont cumulés, pas un pic de mémoire vivante. Les appels avant/après case() ne sont pas inclus ; la chaîne de résultat reste vivante à la fin de la mesure. L'instrumentation compte les appels réellement observés à l'allocateur Rust global, pas les allocations sémantiques ni les éventuels appels hors de cet allocateur. Le temps instrumenté n'est pas utilisé pour les statistiques de performance.
- Provenance du SHA testé, version détaillée rustc, flags, système et modèle CPU. L'environnement hébergé est partagé au niveau de l'infrastructure ; aucune comparaison de vitesse entre machines n'est déduite.

Aucun seuil arbitraire de temps ou de RSS. Les mesures ne sont pas des certificats déterministes et ne sont pas commises comme valeurs attendues. Le rejeu Python inscrit dans le manifeste vérifie les résultats fonctionnels et publie les lignes DYAD27_ENV, DYAD27_CASE, PASS_NATIVE_BENCHMARK dans le journal CI. Les performances n'ont pas encore été mesurées à la rédaction de cette note : rustc est indisponible dans le conteneur local. Le script lui-même doit encore réussir sa qualification CI. Le benchmark JavaScript historique contient des oracles d'audit et n'est pas une référence de vitesse équitable ; aucun facteur d'accélération Rust/JS ne sera déduit de ces chiffres.

## Rejeu

    python3 -B verification/boolean/verify_dyadic_native_benchmark.py

Prérequis : checkout du dépôt, Linux, rustc, Python 3 (avec int.bit_count), GNU time. Le script n'altère ni les certificats attendus ni le référentiel normatif FEP. Le choix de compiler les variantes séparément, de trois répétitions, et d'étendre aux huit frontières est méthodologique. Le benchmark est un nouveau lot, distinct du port natif déjà qualifié par le rejeu #121.
