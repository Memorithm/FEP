# Libérer le chemin secondaire inactif

`CachePolicy::Expiring` est une option de [reconstruct_with_cache](probe.rs).
Shared reste le défaut. Les correspondances exhaustives sur CachePolicy
doivent inclure cette nouvelle variante.

## Règles de conservation

La politique conserve le seuil et la suspension de [Guarded](GUARDED.md).
Elle ne crée le second emplacement que si la demande a au moins quatre
ports, qu'aucun port n'est repris et que le chemin à conserver possède
lui aussi au moins quatre ports. Un chemin plus court ne peut jamais
satisfaire une recherche secondaire de profondeur au moins quatre.

La première admission et chaque succès secondaire fixent un délai de
32 commandes routées en découverte et 2 048 après la deuxième remise à
zéro. Cette seconde remise ouvre le décodage quand il est nécessaire.
Le passage de phase ne modifie pas un délai déjà en cours. Un remplacement
sans succès ne renouvelle pas le délai. Une consultation réussie sur la
dernière occasion le renouvelle avant expiration.

À échéance, le contrôleur affecte None au second emplacement. Les deux
vecteurs sont détruits et leurs allocations rendues à l'allocateur. Le
chemin actif et le suffixe de travail restent disponibles. Les 32 demandes
routées suivantes interdisent toute réadmission. La suivante peut conserver
un chemin si les critères sont remplis. Les remises à zéro et les commandes
refusées avant préparation ne consomment aucun délai. Une commande acceptée
compte même si la sonde échoue ensuite. Rendre un bloc à l'allocateur ne
garantit pas une diminution immédiate de la mémoire résidente du processus.

Les délais sont expérimentaux. Un prototype avec 32 commandes dans les deux
phases entraînait 236 réallocations sur arms512, contre 56 pour Guarded.
La seconde durée a été choisie pour espacer les libérations entre de longues
séries de lectures et d'écritures. Ces graphes ont servi à la mise au point.

## Invariant

Le premier emplacement conserve la dernière demande. Sans succès secondaire,
le même préfixe que Shared est réutilisé. Un succès à la profondeur k
implique que le premier chemin ne convenait pas à ce niveau ni au-dessus.
Le gain est donc strictement positif pour cette commande. La suppression de
l'autre chemin ne touche jamais le préfixe actif. La borne face à Shared
s'applique à tout préfixe d'exécution. Elle ne s'étend ni aux allocations
cumulées, ni au temps CPU, ni à une comparaison générale avec Guarded.

Le [vérificateur](../../../verification/reconstruction/verify_graph_probe_split_cache.rs)
utilise des échéances absolues sur les routes observées, indépendantes du
décompte du contrôleur. Dans le [certificat](../../../results/reconstruction/graph_probe_split_cache.json),
les admissions et expirations sont déduites par cet oracle, hors destruction
à la fin de la reconstruction. Un test Rust observe directement l'emplacement
aux limites des deux délais et pendant le verrouillage de réadmission.

## Reproduction sous Linux x86_64

Depuis la racine du dépôt avec un CPU autorisé. L'option expiry remplace
SplitDecoding dans le banc guarded et ajoute deux bras de 512 et 128 sommets
sans retours. Le bras court s'arrête pendant la découverte du bras long.

```bash
set -eu
d=$(mktemp -d)
src=research/reconstruction/graphes
rustc --edition=2021 -D warnings -O -C overflow-checks=yes --test "$src/probe.rs" -o "$d/test"
"$d/test"
rustc --edition=2021 -D warnings -O -C overflow-checks=yes verification/reconstruction/verify_graph_probe_split_cache.rs -o "$d/check"
"$d/check"
rustc --edition=2021 -D warnings -O --cfg guarded --cfg expiry "$src/cache_bench.rs" -o "$d/cpu"
rustc --edition=2021 -D warnings -O --cfg guarded --cfg expiry --cfg heap "$src/cache_bench.rs" -o "$d/heap"
taskset -c 3 "$d/heap" > "$d/heap.csv"
for i in 1 2 3
do
  taskset -c 3 "$d/cpu" > "$d/cpu-$i.csv"
done
ls -l "$d"
```

## Mesures locales

Linux x86_64, AMD EPYC 9V74 déclaré, CPU logique 3, Rust 1.89.0.
Les [temps bruts](../../../results/reconstruction/expiry_cpu.csv) suivent
le [protocole du banc](CACHE_BENCH.md) avec trois processus, douze tours
et quatre politiques. La colonne trial identifie le processus. Les rapports
sont les médianes de quotients appariés face à Shared. Les lignes replay
incluent le rejeu des phases. Les lignes walk parcourent le graphe en mémoire.
La dispersion sur l'étoile rend les petits écarts difficiles à interpréter.

| Graphe | Sonde | Cache | Médiane µs | Q1–Q3 µs | Rapport | Plus rapide / 36 |
|---|---|---|---:|---:|---:|---:|
| fanout512 | replay | Shared | 1609.3 | 1375.0–1618.9 | 1.000 | 0 |
| fanout512 | replay | Expiring | 1623.1 | 1424.3–1645.0 | 1.011 | 10 |
| fanout512 | replay | Guarded | 1638.8 | 1459.4–1655.0 | 1.021 | 9 |
| fanout512 | replay | BestPrefix | 1822.1 | 1204.2–1868.8 | 1.128 | 5 |
| fanout512 | walk | Shared | 14038.7 | 13850.4–14718.4 | 1.000 | 0 |
| fanout512 | walk | Expiring | 14082.6 | 13854.3–14470.1 | 1.003 | 14 |
| fanout512 | walk | Guarded | 14124.0 | 13997.5–14624.7 | 1.008 | 16 |
| fanout512 | walk | BestPrefix | 14296.4 | 14095.1–14881.8 | 1.018 | 8 |
| star2048 | replay | Shared | 1810.8 | 1473.5–2254.5 | 1.000 | 0 |
| star2048 | replay | Expiring | 1623.8 | 1453.5–2329.9 | 1.024 | 15 |
| star2048 | replay | Guarded | 2083.9 | 1487.6–2267.0 | 1.006 | 17 |
| star2048 | replay | BestPrefix | 2442.1 | 1890.1–2644.8 | 1.171 | 4 |
| star2048 | walk | Shared | 2575.3 | 1532.4–2654.5 | 1.000 | 0 |
| star2048 | walk | Expiring | 2586.3 | 1657.1–2695.7 | 1.019 | 15 |
| star2048 | walk | Guarded | 2550.2 | 1622.8–2677.0 | 1.004 | 17 |
| star2048 | walk | BestPrefix | 2947.1 | 1989.4–3030.1 | 1.144 | 3 |
| unequal512_128 | replay | Shared | 136.3 | 131.8–217.4 | 1.000 | 0 |
| unequal512_128 | replay | Expiring | 71.2 | 67.8–111.9 | 0.513 | 35 |
| unequal512_128 | replay | Guarded | 69.2 | 67.0–99.6 | 0.501 | 36 |
| unequal512_128 | replay | BestPrefix | 67.8 | 65.8–82.9 | 0.494 | 36 |
| unequal512_128 | walk | Shared | 2150.8 | 1776.0–2341.4 | 1.000 | 0 |
| unequal512_128 | walk | Expiring | 2091.4 | 1703.9–2161.3 | 0.952 | 30 |
| unequal512_128 | walk | Guarded | 2055.2 | 1721.7–2175.4 | 0.955 | 33 |
| unequal512_128 | walk | BestPrefix | 1884.6 | 1721.5–2126.8 | 0.949 | 28 |
| arms512 | replay | Shared | 2360.4 | 1704.0–2460.0 | 1.000 | 0 |
| arms512 | replay | Expiring | 448.2 | 306.2–461.4 | 0.190 | 36 |
| arms512 | replay | Guarded | 440.1 | 308.1–456.2 | 0.190 | 36 |
| arms512 | replay | BestPrefix | 342.2 | 289.5–356.2 | 0.145 | 36 |
| arms512 | walk | Shared | 7862.9 | 7336.8–8112.6 | 1.000 | 0 |
| arms512 | walk | Expiring | 6113.2 | 6038.2–6302.6 | 0.786 | 34 |
| arms512 | walk | Guarded | 6046.6 | 5858.7–6119.1 | 0.771 | 36 |
| arms512 | walk | BestPrefix | 5972.2 | 5882.7–6064.7 | 0.754 | 36 |

Le [bilan des allocations](../../../results/reconstruction/expiry_heap.csv)
donne les pics supplémentaires demandés au tas, hors tampons préexistants.

| Graphe | Guarded (octets) | Expiring (octets) | Réallocations Guarded → Expiring |
|---|---:|---:|---:|
| fanout512 | 187 136 | 146 176 | 323 → 307 |
| star2048 | 540 936 | 540 936 | 227 → 227 |
| unequal512_128 | 134 272 | 127 104 | 43 → 43 |
| arms512 | 205 544 | 205 544 | 56 → 71 |

Sur fanout512, l'économie vient de l'absence d'admission. Sur les bras
inégaux, le chemin du bras court peut expirer avant la fin du bras long.
Sur arms512, la somme des tailles demandées augmente de 345 256 à 402 472
octets. Un pic identique ne garantit donc pas un coût d'allocation identique.
Le protocole ne mesure ni le trafic DRAM ni la mémoire résidente.

Sur les 197 362 graphes et avec ByClass et ShorterTerminal, l'oracle relève
102 admissions, 65 expirations avant retour, 1 222 consultations et 156
succès. Les 16 569 056 ports reconstruits sont à comparer aux 16 569 064
de Guarded. Le gain de huit ports est marginal, et certaines autres
combinaisons sont moins favorables. Shared reste le défaut.
