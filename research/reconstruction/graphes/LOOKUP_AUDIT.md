# Filtrage des consultations secondaires

**Option expérimentale désactivée par défaut.** Mesures du 15 décembre 2026,
Rust 1.89.0 sur Linux x86_64. Le [contrôleur](probe.rs) et le [banc](cache_bench.rs)
séparent deux options de compilation.

- `--cfg root_filter` active la vérification de longueur puis de racine pour
  Expiring et AdaptiveLease. Chaque représentant mémorise la racine héritée,
  la profondeur, le parent et le port. La profondeur zéro identifie une racine.
- `--cfg lookup_audit` active cinq compteurs dans la préparation des chemins.
  Le banc les compare à un calcul indépendant sur les routes complètes.

À profondeur k positive, un chemin de moins de k ports ou de racine différente
ne peut partager le préfixe demandé. Le rejet suit la même branche qu'un échec
de comparaison, y compris pour la suspension et l'expulsion. La réciproque
est fausse. Deux branches issues d'une même racine peuvent diverger.

## Résultats

[Mesures avec filtre](../../../results/reconstruction/lookup_audit.csv).
Les deux modes ont les mêmes compteurs, le CSV garde le parcours. La série
dev est exclue des totaux. Chaque essai est classé une seule fois, en donnant
priorité à la longueur. La colonne historique secondary_lookups compte tous les
essais, y compris les rejets. key_checks compte les appels au comparateur au
point de contrôle. Les comparaisons d'extension après succès sont séparées.
Ces compteurs ne mesurent ni les lectures physiques du processeur ni les défauts
de cache matériel. Une longueur insuffisante pouvait déjà interrompre le test
de bornes de la version initiale.

| Série | Politique | Essais | Trop court | Autre racine | Tests de clé | Succès | Comparaisons d'extension |
|---|---|---:|---:|---:|---:|---:|---:|
| 180 graphes initiaux | Expiring | 68 760 | 2 043 | 2 570 | 64 147 | 64 147 | 0 |
| 180 graphes initiaux | AdaptiveLease | 78 684 | 4 427 | 9 233 | 65 024 | 65 024 | 129 857 |
| 30 fourches | Expiring | 5 808 | 254 | 0 | 5 554 | 5 332 | 0 |
| 30 fourches | AdaptiveLease | 6 783 | 449 | 0 | 6 334 | 5 443 | 10 837 |

Les fourches ajoutent un sommet racine commun aux deux bras. Elles croisent
cinq tailles, trois rapports et deux configurations de retour. Les 891 échecs
restants d'AdaptiveLease sur ce lot montrent pourquoi la racine seule ne
suffit pas. Sur les 210 graphes, l'écart de 10 899 essais avec Expiring reste
inchangé. Après filtrage des deux politiques, l'écart de tests de clé est
de 1 657, dont 988 succès supplémentaires.

La [CI](../../../verification/reconstruction/verify_cache_readmission.py)
compare les quatre métriques de la [PR #146](PREFIX_EXTENSION.md) entre
politiques, avec puis sans filtrage. Elle exige également que les deux
compilations conservent les mêmes compteurs de reconstruction, d'allocation,
d'essais, de succès et d'extension pour chaque politique. AdaptiveLease
reconstruit moins de ports sur 207 graphes et autant sur trois. Les
réallocations et octets cumulés diminuent dans 93 cas et les pics dans
trois cas. Aucun dépassement de ces quatre mesures sur ce corpus.

## Coût CPU

[Échantillons AdaptiveLease](../../../results/reconstruction/lookup_cpu.csv).
CPU logique 3, AMD EPYC 9V74 déclaré. Sans instrumentation, quatre paires
de processus, ordre alterné et douze tours par processus. Médiane des
48 rapports du temps CPU par reconstruction avec filtre sur le temps sans
filtre, appariés par processus et tour. Un rapport supérieur à 1 indique un
ralentissement. La variabilité du système limite la portée des mesures.

| Graphe | Rejeu | Parcours |
|---|---:|---:|
| fanout512 | 1,123 | 1,035 |
| star2048 | 0,962 | 0,952 |
| unequal512_128 | 1,061 | 0,993 |
| arms512 | 1,109 | 0,990 |

Le coût de la représentation et des tests de métadonnées peut dépasser
le bénéfice du filtrage. Aucun gain CPU général établi.

## Reproduction depuis la racine

```bash
set -eu
python3 -B verification/reconstruction/verify_cache_readmission.py
d=$(mktemp -d)
src=research/reconstruction/graphes/cache_bench.rs
flags=(--edition=2021 -O -D warnings --cfg guarded --cfg expiry --cfg adaptive)
rustc "${flags[@]}" --cfg heap --cfg root_filter --cfg lookup_audit "$src" -o "$d/heap"
for series in sweep validation boundary returns fork
do
  "$d/heap" "--$series" > "$d/$series.csv"
done
"$d/heap" > "$d/dev.csv"
rustc "${flags[@]}" "$src" -o "$d/0"
rustc "${flags[@]}" --cfg root_filter "$src" -o "$d/1"
for run in 1 2 3 4
do
  order="0 1"
  if ((run % 2 == 0)); then order="1 0"; fi
  for filter in $order
  do
    taskset -c 3 "$d/$filter" > "$d/$run-$filter.csv"
  done
done
ls -l "$d"
```
