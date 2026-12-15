# Mémoire secondaire à consultation bornée

`CachePolicy::Guarded` est une option de [reconstruct_with_cache](probe.rs).
Elle cible le surcoût observé sur les chemins courts dans le [banc initial](CACHE_BENCH.md).
Le mode par défaut reste Shared. Les utilisateurs qui traitent l'énumération
par un match exhaustif doivent ajouter cette variante.

## Règle

Pour une demande de profondeur $d<4$, le contrôleur utilise uniquement le
dernier chemin. Pour $d\ge4$, il remonte ce chemin en priorité. Il essaie le
second emplacement à une seule profondeur $k=\max(4,d-3)$, seulement si le
premier a échoué jusqu'à $k$ inclus et que le délai est écoulé. La
correspondance à $k$ suffit pour conserver ce préfixe et reconstruire au
plus trois ports. Un préfixe plus long peut donc rester inexploité.

Un échec de cette consultation suspend les six prochaines occasions admissibles.
La septième peut de nouveau tester le second emplacement. Un chemin court,
une correspondance primaire à profondeur au moins $k$, une remise à zéro ou
une commande refusée ne consomment aucune occasion. Le délai est local à
une reconstruction. Si aucun port ne peut être repris pour une demande
profonde, le chemin précédent est conservé par permutation, même pendant
la suspension. Le second emplacement est créé à ce premier besoin.
La suspension porte sur les recherches, pas sur les mises à jour.

Les seuils 4, 3 et 6 sont des choix expérimentaux. Un prototype qui suspendait
dès les premiers échecs de recherche avant de connaître le préfixe primaire
reconstruisait 295 868 ports sur arms512. Cette observation a guidé la
révision. Les trois fixtures du banc sont donc des cas de développement.

## Garanties et limites

Le premier emplacement conserve toujours le dernier chemin demandé. Soit
$a$ son préfixe commun avec la demande. Hors succès secondaire, le contrôleur
reconstruit $d-a$ ports. Si le test secondaire réussit, le premier a déjà
échoué à toutes les profondeurs supérieures ou égales à $k$. Ainsi $a<k$
et le coût vaut $d-k<d-a$. L'égalité d'un accès structurel à même profondeur
garantit l'identité du préfixe, comme dans [BestPrefix](BEST_PREFIX.md).
Les commandes et le calcul des limites sont inchangés. Cette borne face à
Shared se conserve sur tout préfixe de la trace.

Sur $E$ occasions admissibles, deux échecs de consultation sont espacés
d'au moins sept occasions. Avec $H$ succès, le nombre de consultations
est donc au plus $\min(E,H+\lceil E/7\rceil)$. Sur un graphe où toutes
les demandes ont moins de quatre ports, il n'y a ni recherche secondaire
ni allocation du second chemin. Les coûts de branchement, les permutations
et la mémoire supplémentaire sur les graphes profonds restent possibles.
Aucune borne de durée CPU ou de consommation physique n'en découle.

## Reproduction sous Linux x86_64

Depuis la racine du dépôt, choisir un CPU autorisé. Le test ciblé vérifie
la reprise au septième essai, la priorité du premier chemin et une limite
refusée. Le vérificateur scientifique compare les préfixes à partir des
vecteurs de ports observés et conserve les compteurs des quatre autres modes.

```bash
set -eu
d=$(mktemp -d)
src=research/reconstruction/graphes
rustc --edition=2021 -D warnings -O -C overflow-checks=yes --test "$src/probe.rs" -o "$d/test"
"$d/test"
rustc --edition=2021 -D warnings -O -C overflow-checks=yes verification/reconstruction/verify_graph_probe_split_cache.rs -o "$d/check"
"$d/check"
rustc --edition=2021 -D warnings -O --cfg guarded "$src/cache_bench.rs" -o "$d/cpu"
rustc --edition=2021 -D warnings -O --cfg guarded --cfg heap "$src/cache_bench.rs" -o "$d/heap"
taskset -c 3 "$d/heap" > "$d/heap.csv"
for i in 1 2 3
do
  taskset -c 3 "$d/cpu" > "$d/cpu-$i.csv"
done
ls -l "$d"
```

## Résultats du 15 décembre 2026

Le [certificat](../../../results/reconstruction/graph_probe_split_cache.json)
ajoute la ligne de compteurs guarded pour chaque combinaison. Sur 197 362
graphes, ByClass et ShorterTerminal améliorent le nombre de ports reconstruits
face à Shared dans 27 cas et l'égalisent dans 197 335 cas. Le gain total
est de 1 408 ports, pour 9 538 consultations, 139 succès dont 61 reprises
après suspension et 28 179 occasions ignorées. Ces compteurs de décision
sont calculés par l'oracle des chemins. Le test Rust ciblé examine directement
l'état du contrôleur. Les champs historiques restent inchangés.

Le [banc](CACHE_BENCH.md) remplace BestThenSplit par Guarded avec l'option
de compilation guarded. Les autres paramètres sont conservés, y compris
ByClass, ShorterTerminal, l'affinité 3 sur AMD EPYC 9V74 et Rust 1.89.0.
Le tableau donne les médianes de temps CPU par reconstruction, quartiles
inclusifs, médiane des rapports appariés face à Shared, puis le nombre
de paires strictement plus rapides. Trois processus de douze tours après
le rejeu scientifique, sur un environnement partagé. Les observations
antérieures de mise au point ne sont pas agrégées à cette série.

[Durées brutes](../../../results/reconstruction/guard_cpu.csv) · [Tas et consultations](../../../results/reconstruction/guard_heap.csv)

| Graphe | Sonde | Cache | Médiane µs | Q1–Q3 µs | Rapport | Plus rapide / 36 |
|---|---|---|---:|---:|---:|---:|
| fanout512 | replay | Shared | 1019.3 | 1008.4–1045.7 | 1.000 | 0 |
| fanout512 | replay | SplitDecoding | 607.6 | 592.1–646.9 | 0.608 | 36 |
| fanout512 | replay | Guarded | 1016.8 | 978.2–1049.8 | 0.991 | 22 |
| fanout512 | replay | BestPrefix | 1063.0 | 1041.9–1091.2 | 1.029 | 7 |
| fanout512 | walk | Shared | 13463.7 | 12786.1–13887.3 | 1.000 | 0 |
| fanout512 | walk | SplitDecoding | 12990.5 | 12311.2–13341.2 | 0.956 | 25 |
| fanout512 | walk | Guarded | 13471.0 | 12671.7–13857.0 | 0.997 | 20 |
| fanout512 | walk | BestPrefix | 13710.1 | 12890.2–14012.2 | 1.015 | 13 |
| star2048 | replay | Shared | 1288.3 | 1255.6–1364.6 | 1.000 | 0 |
| star2048 | replay | SplitDecoding | 1290.7 | 1265.7–1326.1 | 1.006 | 15 |
| star2048 | replay | Guarded | 1279.6 | 1253.7–1313.1 | 1.004 | 16 |
| star2048 | replay | BestPrefix | 1612.3 | 1578.0–1702.0 | 1.259 | 0 |
| star2048 | walk | Shared | 1376.3 | 1357.1–1407.5 | 1.000 | 0 |
| star2048 | walk | SplitDecoding | 1380.2 | 1361.9–1452.7 | 1.014 | 14 |
| star2048 | walk | Guarded | 1362.4 | 1347.9–1447.3 | 0.995 | 21 |
| star2048 | walk | BestPrefix | 1711.1 | 1683.3–1771.0 | 1.250 | 0 |
| arms512 | replay | Shared | 1505.3 | 1399.4–1596.3 | 1.000 | 0 |
| arms512 | replay | SplitDecoding | 1552.5 | 1410.4–1623.8 | 1.009 | 11 |
| arms512 | replay | Guarded | 260.4 | 254.5–277.2 | 0.180 | 36 |
| arms512 | replay | BestPrefix | 195.4 | 193.8–207.8 | 0.135 | 36 |
| arms512 | walk | Shared | 6353.6 | 6278.6–6520.7 | 1.000 | 0 |
| arms512 | walk | SplitDecoding | 6435.1 | 6348.1–6700.0 | 1.008 | 9 |
| arms512 | walk | Guarded | 5098.5 | 5024.3–5290.2 | 0.803 | 36 |
| arms512 | walk | BestPrefix | 5034.3 | 4981.3–5343.6 | 0.792 | 35 |

Sur star2048, Guarded supprime les 101 326 recherches secondaires de
BestPrefix. Il retrouve le pic de Shared à 540 936 octets. L'écart de temps
avec Shared est faible et les quartiles se chevauchent. Sur arms512, les
consultations passent de 18 757 à 1 137, avec 34 847 ports reconstruits
contre 17 688 pour BestPrefix et 298 511 pour Shared. En parcours réel,
Guarded est plus rapide que Shared dans les 36 paires.

Sur fanout512, Guarded reconstruit autant de ports que Shared mais augmente
le pic supplémentaire du tas demandé de 146 176 à 187 136 octets.
SplitDecoding reste préférable sur cette fixture pour réduire la préparation.
Ces mesures ne garantissent pas la non-régression du temps CPU ou de la
mémoire physique. Le seuil de profondeur est une heuristique, pas un optimum.
