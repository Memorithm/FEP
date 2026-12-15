# Durée de conservation selon les préfixes réutilisés

> Mesures historiques de la [version 6fc8bbd](https://github.com/Memorithm/FEP/commit/6fc8bbd084a11d5c1d6035784a70137c90aed280). Voir la [règle actuelle et ses mesures](RETENTION.md).

`CachePolicy::AdaptiveLease` garde les critères d'admission, de suspension et
de réadmission d'[Expiring](EXPIRING.md). Shared demeure le défaut.
Les consommateurs externes qui énumèrent les variantes de CachePolicy dans
un match exhaustif doivent ajouter AdaptiveLease.

## Règle initiale

Un chemin nouvellement admis reçoit 32 commandes, y compris au décodage.
Une commande routée sans réutilisation secondaire retire une unité. À zéro
les vecteurs secondaires sont détruits et la réadmission reste bloquée
pendant 32 commandes routées. En cas de succès à la profondeur k, le nouveau
délai vaut min(C, max(32, L − 1 + k)), où L est le délai avant la commande
et C vaut 256 en découverte et 4 096 en décodage. La profondeur réutilisée
sert d'indice d'utilité. Elle ne mesure pas directement les ports économisés
face au premier chemin, ni le temps gagné.

La deuxième remise à zéro acceptée ouvre le décodage. Si l'emplacement est
encore occupé et que L dépasse 32, le délai est multiplié une seule fois
par 16, rapport des plafonds. Le délai ne peut alors dépasser 4 096.
Un chemin jamais réutilisé ne franchit pas le seuil. Une remise ultérieure
ne renouvelle rien. Une commande refusée ne modifie aucun délai.
Le calcul est entier et borne k avant conversion en u16.

Le premier chemin reste la dernière demande. Le second ne peut gagner que
si son préfixe dépasse strictement celui du premier. La [borne de Guarded](GUARDED.md)
face à Shared subsiste pour les ports reconstruits. Les délais n'imposent
aucune borne comparative de temps, de mémoire ou de réallocations.

## Réadmission après expiration

La première version [c5da0a6](https://github.com/Memorithm/FEP/commit/c5da0a64a94ab1fdcdc85ef317c1a25ba13fbbdf)
a servi à produire les mesures historiques ci-dessous. Après une expulsion,
la version actuelle mémorise un booléen. Lors de chaque nouvelle admission
d'AdaptiveLease, elle réserve en une fois chaque vecteur neuf avant de
l'échanger avec le chemin actif. Pour une profondeur d, les capacités
demandées sont les puissances de deux immédiatement supérieures ou égales
à d ports et d + 1 nœuds. La profondeur est déjà connue et le suffixe
est matérialisé. Ces tailles suffisent pour cette reconstruction entière.
Une extension future peut encore réallouer. Aucun tampon n'est conservé
après son expulsion. Première admission, délais et sélection des chemins
restent identiques.

Sur le [lot initial corrigé](../../../results/reconstruction/readmission_sweep.csv),
les cinq cas auparavant défavorables ont tous des retours.

| Bras | Expiring | AdaptiveLease initial | Après correction |
|---|---:|---:|---:|
| 31 / 10 | 29 | 33 | 23 |
| 127 / 42 | 47 | 57 | 41 |
| 255 / 85 | 56 | 68 | 48 |
| 383 / 127 | 61 | 75 | 54 |
| 641 / 213 | 70 | 98 | 62 |

Les 48 graphes de validation croisent huit longueurs avec trois rapports
et deux choix de retours après fixation de la règle. Voir les mesures
[avant](../../../results/reconstruction/readmission_before.csv) et
[après](../../../results/reconstruction/readmission_validation.csv).
Les deux modes donnent les mêmes compteurs. Chaque graphe est compté une
fois. Les différences sont calculées par rapport à Expiring, sur Rust 1.89.0
Linux x86_64. Les octets cumulés additionnent les tailles demandées.

| Lot | Mesure | Moins | Égal | Plus |
|---|---|---:|---:|---:|
| 24 | Réallocations | 12 | 12 | 0 |
| 24 | Octets cumulés | 8 | 12 | 4 |
| 24 | Pic du tas | 1 | 20 | 3 |
| 48 | Réallocations | 24 | 24 | 0 |
| 48 | Octets cumulés | 15 | 24 | 9 |
| 48 | Pic du tas | 4 | 39 | 5 |

Face à la version initiale d'AdaptiveLease, le total sur les 72 graphes
baisse de 370 réallocations et de 245 376 octets demandés. Tous les pics
et les nombres de ports reconstruits sont identiques à cette version.
Face à Expiring, la somme des demandes augmente de 58 880 octets.
Aucune garantie générale de vitesse ou de pic mémoire. Shared reste le défaut.

La CI [compare les réallocations](../../../verification/reconstruction/verify_cache_readmission.py)
à Expiring sur chaque graphe et dans chaque mode. Le contrôle porte sur
les appels à realloc du banc Linux x86_64. Il ne couvre pas le coût CPU.
Relancer depuis la racine avec `python3 -B verification/reconstruction/verify_cache_readmission.py`.
Pour obtenir les 48 graphes avec le banc compilé plus bas, passer
`--validation` à la place de `--sweep`. Pour reproduire les données avant
correction, compiler une copie du banc actuel avec le fichier probe.rs
de c5da0a6 dans le même répertoire.

## Résultats historiques de développement

Le premier prototype sans transfert de délai donnait 131 réallocations
sur arms512. Le transfert a été choisi après cette observation. Les seuils
sont expérimentaux. Les quatre graphes de mise au point donnent les
[mesures du tas](../../../results/reconstruction/adaptive_heap.csv) suivantes.

| Graphe | Réallocations Expiring → AdaptiveLease | Pic dans les deux modes (octets) | Ports reconstruits Expiring → AdaptiveLease |
|---|---:|---:|---:|
| fanout512 | 307 → 307 | 146 176 | 202 495 → 202 495 |
| star2048 | 227 → 227 | 540 936 | 101 326 → 101 326 |
| unequal512_128 | 43 → 43 | 127 104 | 2 189 → 2 189 |
| arms512 | 71 → 56 | 205 544 | 33 695 → 34 855 |

Sur arms512 les tailles cumulées demandées passent de 402 472 à 345 256
octets. Les temps CPU avec parcours sont proches, avec des intervalles
interquartiles qui se chevauchent. Aucun gain CPU établi face à Expiring.

## Série initiale avant correction

Une [série complémentaire](../../../results/reconstruction/adaptive_sweep.csv)
fixée après le choix des paramètres combine six longueurs (31, 63, 127,
255, 383, 641), deux tailles du second bras (identique ou tiers entier)
et deux terminaisons (avec ou sans retours). Chaque graphe a deux racines.
Les 24 cas sont comptés une seule fois en mode walk.

| Mesure d'AdaptiveLease face à Expiring | Baisse | Égalité | Hausse |
|---|---:|---:|---:|
| Réallocations | 7 | 12 | 5 |
| Pic supplémentaire du tas | 1 | 20 | 3 |
| Tailles cumulées demandées | 7 | 12 | 5 |
| Ports reconstruits | 5 | 12 | 7 |

Avec les bras 641 et 213 et retours, les réallocations passent de 70 à 98
et le pic demandé baisse de 202 856 à 178 280 octets. Sur les 24 cas,
le cumul des tailles demandées augmente de 9 344 octets malgré quatre
réallocations de moins au total. Ces observations limitent la portée
du résultat sur arms512. Elles ne justifient pas de changer le défaut.

## Reproduction

Le [banc Rust](cache_bench.rs) suit le [protocole initial](CACHE_BENCH.md).
Linux x86_64, AMD EPYC 9V74 déclaré, Rust 1.89.0, CPU logique 3.
Le mode adaptive remplace BestPrefix par AdaptiveLease. Le compteur
des consultations est déduit des routes enregistrées. Les mesures du tas
ne donnent ni la mémoire résidente ni la consommation d'énergie.

```bash
set -eu
d=$(mktemp -d)
src=research/reconstruction/graphes
rustc --edition=2021 -D warnings -O -C overflow-checks=yes --test "$src/probe.rs" -o "$d/test"
"$d/test"
rustc --edition=2021 -D warnings -O -C overflow-checks=yes verification/reconstruction/verify_graph_probe_split_cache.rs -o "$d/check"
"$d/check"
rustc --edition=2021 -D warnings -O --cfg guarded --cfg expiry --cfg adaptive "$src/cache_bench.rs" -o "$d/cpu"
rustc --edition=2021 -D warnings -O --cfg guarded --cfg expiry --cfg adaptive --cfg heap "$src/cache_bench.rs" -o "$d/heap"
taskset -c 3 "$d/heap" > "$d/heap.csv"
taskset -c 3 "$d/heap" --sweep > "$d/sweep.csv"
for i in 1 2 3
do
  taskset -c 3 "$d/cpu" > "$d/cpu-$i.csv"
done
ls -l "$d"
```

[Durées brutes](../../../results/reconstruction/adaptive_cpu.csv). La colonne
trial identifie le processus. Les rapports sont les médianes de quotients
appariés face à Shared, sur 36 observations par cellule.

| Graphe | Sonde | Cache | Médiane µs | Q1–Q3 µs | Rapport | Plus rapide / 36 |
|---|---|---|---:|---:|---:|---:|
| fanout512 | replay | Shared | 1099.5 | 1058.7–1191.7 | 1.000 | 0 |
| fanout512 | replay | Expiring | 1135.6 | 1082.4–1210.7 | 1.012 | 14 |
| fanout512 | replay | Guarded | 1141.6 | 1092.1–1183.0 | 1.029 | 16 |
| fanout512 | replay | AdaptiveLease | 1091.2 | 1043.3–1137.9 | 0.979 | 21 |
| fanout512 | walk | Shared | 13527.8 | 13165.0–13915.2 | 1.000 | 0 |
| fanout512 | walk | Expiring | 13626.9 | 13129.2–14565.4 | 1.010 | 17 |
| fanout512 | walk | Guarded | 13699.5 | 13097.7–14354.8 | 1.014 | 15 |
| fanout512 | walk | AdaptiveLease | 13369.9 | 13006.7–14045.6 | 0.994 | 20 |
| star2048 | replay | Shared | 1376.1 | 1339.4–1440.0 | 1.000 | 0 |
| star2048 | replay | Expiring | 1410.2 | 1378.7–1470.3 | 1.012 | 14 |
| star2048 | replay | Guarded | 1382.7 | 1311.0–1449.0 | 0.995 | 20 |
| star2048 | replay | AdaptiveLease | 1370.2 | 1327.2–1423.1 | 0.997 | 19 |
| star2048 | walk | Shared | 1453.3 | 1394.9–1539.6 | 1.000 | 0 |
| star2048 | walk | Expiring | 1528.7 | 1474.5–1624.7 | 1.071 | 11 |
| star2048 | walk | Guarded | 1468.9 | 1393.8–1545.5 | 0.999 | 18 |
| star2048 | walk | AdaptiveLease | 1484.5 | 1403.4–1585.0 | 1.009 | 17 |
| unequal512_128 | replay | Shared | 137.6 | 132.5–145.8 | 1.000 | 0 |
| unequal512_128 | replay | Expiring | 70.7 | 68.1–73.7 | 0.516 | 36 |
| unequal512_128 | replay | Guarded | 70.7 | 66.8–74.3 | 0.507 | 36 |
| unequal512_128 | replay | AdaptiveLease | 69.7 | 67.8–75.1 | 0.514 | 36 |
| unequal512_128 | walk | Shared | 1858.8 | 1796.8–1985.7 | 1.000 | 0 |
| unequal512_128 | walk | Expiring | 1842.2 | 1755.4–1941.6 | 0.960 | 21 |
| unequal512_128 | walk | Guarded | 1811.5 | 1720.6–1942.7 | 0.962 | 24 |
| unequal512_128 | walk | AdaptiveLease | 1798.9 | 1755.0–1871.2 | 0.957 | 28 |
| arms512 | replay | Shared | 1499.3 | 1450.3–1596.0 | 1.000 | 0 |
| arms512 | replay | Expiring | 293.7 | 274.3–306.4 | 0.193 | 36 |
| arms512 | replay | Guarded | 276.8 | 268.2–296.6 | 0.186 | 36 |
| arms512 | replay | AdaptiveLease | 287.9 | 272.5–310.0 | 0.193 | 36 |
| arms512 | walk | Shared | 6695.4 | 6504.7–7416.7 | 1.000 | 0 |
| arms512 | walk | Expiring | 5508.5 | 5354.9–5735.9 | 0.809 | 36 |
| arms512 | walk | Guarded | 5432.3 | 5247.8–5638.3 | 0.802 | 33 |
| arms512 | walk | AdaptiveLease | 5516.6 | 5299.6–5905.2 | 0.826 | 33 |
