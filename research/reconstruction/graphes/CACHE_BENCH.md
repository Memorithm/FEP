# Caches FEP — temps CPU et allocations

Mesure exploratoire du 15 décembre 2026 (Paris). Session Linux x86_64,
processeur déclaré AMD EPYC 9V74 80-Core Processor, affinité logique 3,
Rust 1.89.0, optimisation -O. L’affinité ne garantit pas un cœur exclusif.
Contrôleur bc7b6f447eda8b62c763a4695eef195af9e034d3, ByClass et ShorterTerminal.
[Source Rust](cache_bench.rs) · [Temps bruts](../../../results/reconstruction/cache_cpu.csv) · [Allocations](../../../results/reconstruction/cache_heap.csv)

## Lecture des résultats

Sur deux bras profonds, BestPrefix évite une grande partie des reconstructions.
Son rapport médian de temps CPU face à Shared atteint 0,131 en rejeu et 0,789
avec parcours. Sur l’étoile, les quatre modes reconstruisent 101 326 ports
chacun. BestPrefix consulte le second vecteur 101 326 fois et son rapport
avec parcours monte à 1,277. Ces écarts portent sur les politiques complètes.
Le banc ne permet pas de les attribuer à une seule instruction.

Sur la chaîne avec retours, le rapport de BestThenSplit passe de 0,588 en
rejeu à 0,974 avec parcours. Les intervalles interquartiles avec parcours
se chevauchent. Les mesures ne départagent pas solidement les deux variantes
séparant les flux. Ces trois graphes synthétiques ne justifient pas de
changer la politique par défaut.

## Protocole

- fanout512 est une chaîne de 512 sommets dont le dernier pointe vers tous.
- star2048 relie la racine aux 2 047 autres sommets. Chaque feuille pointe vers les sommets 0 et 1.
- arms512 possède deux chaînes de 512 sommets avec racines répétées et retours depuis les extrémités.
- Avant mesure, la sonde enregistre les commandes, routes et phases de Shared. Chaque politique doit reproduire la trace, les marques finales, le graphe et les compteurs de transport. Les phases enregistrées doivent restituer le même graphe et les mêmes compteurs de préparation que le parcours pour la politique considérée.
- Le mode replay fournit les phases en séquence et présente les routes à black_box. Il inclut la gestion du rejeu. Le mode walk suit chaque port dans le graphe et gère les marques. Les deux incluent la construction et la destruction du résultat. La différence des durées ne constitue pas une mesure isolée du transport.
- Trois processus, chacun avec un échauffement par cellule puis douze tours. Dans chaque tour, les indices 0, 1, 3, 2 sont décalés du numéro du tour modulo quatre. Chaque politique occupe chaque position trois fois par processus. Le chronomètre lit CLOCK_THREAD_CPUTIME_ID. Les sorties et la validation sont hors mesure.
- Chaque durée en µs vaut thread_cpu_ns / batch / 1000. Un lot contient huit exécutions en rejeu, une avec parcours. Les 36 observations par cellule viennent de trois processus sur un seul environnement. Les quartiles interpolent aux rangs 0,25 et 0,75 multipliés par 35, base zéro. Le rapport est la médiane des 36 quotients politique / Shared appariés par processus, tour, graphe et sonde. La dernière colonne compte les quotients strictement inférieurs à un.

| Graphe | Sonde | Cache | Médiane µs | Q1–Q3 µs | Rapport | Plus rapide / 36 |
|---|---|---|---:|---:|---:|---:|
| fanout512 | replay | Shared | 1068.4 | 1043.6–1142.5 | 1.000 | 0 |
| fanout512 | replay | SplitDecoding | 642.5 | 610.9–668.6 | 0.594 | 35 |
| fanout512 | replay | BestThenSplit | 645.6 | 611.4–673.4 | 0.588 | 35 |
| fanout512 | replay | BestPrefix | 1099.0 | 1078.3–1150.6 | 1.035 | 11 |
| fanout512 | walk | Shared | 13020.3 | 12515.1–13454.7 | 1.000 | 0 |
| fanout512 | walk | SplitDecoding | 12563.7 | 12318.0–12818.6 | 0.981 | 27 |
| fanout512 | walk | BestThenSplit | 12536.2 | 12276.1–13294.1 | 0.974 | 26 |
| fanout512 | walk | BestPrefix | 13002.9 | 12623.9–13356.7 | 0.998 | 19 |
| star2048 | replay | Shared | 1271.7 | 1237.6–1343.9 | 1.000 | 0 |
| star2048 | replay | SplitDecoding | 1265.8 | 1241.8–1356.2 | 1.006 | 17 |
| star2048 | replay | BestThenSplit | 1326.2 | 1289.8–1391.7 | 1.036 | 10 |
| star2048 | replay | BestPrefix | 1622.7 | 1568.3–1676.3 | 1.254 | 0 |
| star2048 | walk | Shared | 1376.3 | 1334.7–1501.5 | 1.000 | 0 |
| star2048 | walk | SplitDecoding | 1418.8 | 1373.6–1546.8 | 1.024 | 14 |
| star2048 | walk | BestThenSplit | 1458.3 | 1399.3–1532.6 | 1.049 | 9 |
| star2048 | walk | BestPrefix | 1791.1 | 1708.5–1859.8 | 1.277 | 0 |
| arms512 | replay | Shared | 1569.1 | 1480.6–1606.5 | 1.000 | 0 |
| arms512 | replay | SplitDecoding | 1558.0 | 1510.3–1672.3 | 1.012 | 14 |
| arms512 | replay | BestThenSplit | 308.2 | 298.4–333.9 | 0.203 | 36 |
| arms512 | replay | BestPrefix | 200.8 | 192.8–209.5 | 0.131 | 36 |
| arms512 | walk | Shared | 6424.2 | 6280.7–6634.1 | 1.000 | 0 |
| arms512 | walk | SplitDecoding | 6464.9 | 6351.6–6615.2 | 1.003 | 16 |
| arms512 | walk | BestThenSplit | 5168.7 | 5052.6–5276.1 | 0.795 | 36 |
| arms512 | walk | BestPrefix | 5094.8 | 4969.9–5240.9 | 0.789 | 36 |

## Mémoire

Le second exécutable interpose un compteur sur System. Il vérifie deux
reconstructions successives après échauffement et exige les mêmes compteurs
et le retour au niveau initial du tas. Le pic est le supplément maximal de
tailles demandées encore vivantes. Il exclut le graphe d’entrée et les
tampons préexistants, les capacités internes de l’allocateur, la pile et
les éventuels doubles tampons internes de realloc. Le cumul demandé compte
la nouvelle taille entière lors d’une réallocation. Il ne mesure pas les
octets transférés. Les consultations secondaires sont calculées hors mesure
sur la trace avec la [formule des préfixes](BEST_PREFIX.md). Les compteurs
matériels de cache étaient indisponibles. Ni le trafic DRAM ni l’énergie
n’ont été mesurés.

Sur arms512, Shared demande 1 060 allocations et 41 réallocations avec un
pic de 176 872 octets. BestPrefix en demande 1 062 et 56 avec un pic de
205 544 octets. Les ports reconstruits passent de 298 511 à 17 688.
Sur fanout512, BestThenSplit passe de 146 176 octets pour Shared à 156 416.

## Reproduction depuis la racine du dépôt

Choisir un CPU autorisé par le système. Les fichiers CPU par processus ont
le schéma du fichier publié sans la première colonne trial, ajoutée lors de
la concaténation. Aucun seuil chronométrique ne conditionne la CI.

```bash
set -eu
bench_dir=$(mktemp -d)
cpu=3
source_rs=research/reconstruction/graphes/cache_bench.rs
rustc --edition=2021 -O -D warnings "$source_rs" -o "$bench_dir/cpu"
rustc --edition=2021 -O -D warnings --cfg heap "$source_rs" -o "$bench_dir/heap"
taskset -c "$cpu" "$bench_dir/heap" > "$bench_dir/heap.csv"
for trial in 1 2 3
do
  taskset -c "$cpu" "$bench_dir/cpu" > "$bench_dir/cpu-$trial.csv"
done
ls -l "$bench_dir"
```
