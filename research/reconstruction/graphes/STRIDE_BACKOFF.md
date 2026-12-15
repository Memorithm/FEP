# Suspension bornée des consultations pendant le décodage

**Option de recherche désactivée par défaut.** Mesures du 15 décembre 2026,
Rust 1.89.0 sur Linux x86_64. Le [contrôleur](probe.rs) applique la règle
uniquement avec `--cfg stride_backoff`, pour les écritures du décodage
qui ont conservé AdaptiveLease. Aucun filtre de préfixe n'est requis.

## Règle

Le pas est la différence positive entre la profondeur de l'écriture et
celle de la dernière commande routée. Un changement de pas, un pas nul
ou décroissant, une lecture, une remise à zéro, une expulsion ou un succès
annulent la progression. Une commande refusée par les limites ne la modifie
pas. Un échec est une consultation secondaire sans correspondance.
Seules les occasions admissibles consomment une pause.

| Échecs successifs au même pas | Occasions suivantes ignorées |
|---:|---:|
| 1 | 0 |
| 2 | 2 |
| 3 | 4 |
| 4 | 8 |
| 5 et suivants | 16 |

Une pause ne prolonge pas la durée de conservation. À pas constant, si le
chemin reste disponible, le contrôleur réessaie au plus tard à la 17e
occasion. Il utilise un usize et deux u8, sans historique alloué.
Le [modèle de vérification](stride_oracle.rs) utilise les indices absolus
des occasions pour calculer la prochaine consultation autorisée.

## Résultats face au même AdaptiveLease sans suspension

[Compteurs par graphe](../../../results/reconstruction/stride_backoff.csv).
Chaque graphe est compté une seule fois en parcours. La série dev est exclue.
Les lignes donnent les résultats avant et après pour les consultations.
Les autres colonnes, identiques dans les deux configurations, figurent
une seule fois. La CI vérifie aussi le rejeu.

| Lot | Graphes | Avant | Après | Évitées | Succès conservés |
|---|---:|---:|---:|---:|---:|
| Développement | 270 | 108 551 | 98 089 | 10 462 | 79 346 |
| Complément stride | 36 | 12 029 | 10 701 | 1 328 | 9 522 |
| Ensemble | 306 | 120 580 | 108 790 | 11 790 | 88 868 |

Les 270 premiers graphes ont servi au choix du pas et de la borne.
La série complémentaire associe six longueurs, trois rapports et deux
configurations de retour, dont une à cinq liens terminaux. Elle demeure
dans la même famille de graphes. La suspension réduit les consultations
dans 62 cas et les laisse inchangées dans 244 cas. Les échecs passent de
31 712 à 19 922. Expiring reste à 96 593 consultations, soit 12 197 de
moins que la variante régulée.

La CI maintient les quatre comparaisons face à Expiring pour cinq
configurations. Elle exige aussi, graphe par graphe, que la variante
régulée n'augmente pas les consultations et conserve les compteurs
de succès, d'extension, de reconstruction et d'allocation de la variante
sans suspension. Ces comparaisons ne démontrent pas une borne générale.

## Contre-exemple hors du corpus

Le test Rust `same_stride_can_hide_a_root_switch_but_read_resumes_immediately`
construit une suite de commandes avec deux racines. Un chemin de profondeur
20 est disponible. Les écritures à 8 et 12 échouent à le réutiliser.
L'écriture suivante, à 16, change de racine en gardant le pas de quatre.
Elle reconstruit alors 16 ports malgré la présence du préfixe utile.
À la même position une lecture réactive la recherche et réutilise les
16 ports. La route obtenue est exacte dans les deux cas. Cette trace
synthétique de contrôleur ne démontre pas qu'un graphe du banc produit
la séquence. Elle empêche de généraliser la protection à toute suite de
commandes.

## Mesures de temps CPU

[Échantillons AdaptiveLease](../../../results/reconstruction/stride_cpu.csv).
CPU logique 3, quatre paires de processus en ordre alterné et douze tours
par processus. Médiane des 48 rapports de temps CPU par reconstruction
avec suspension sur le temps sans suspension, appariés par paire et tour.
Les trois fourches utilisent deux bras de longueur 197 avec retours.
Les contrôles locaux exécutés en parallèle peuvent affecter ces mesures.
Les différences constatées même quand la règle ne se déclenche pas
invitent à la prudence. Le résultat ne démontre pas de gain CPU général.

| Graphe | Rejeu | Parcours |
|---|---:|---:|
| fork | 1,094 | 0,972 |
| stem | 0,996 | 0,968 |
| deep | 1,001 | 0,957 |
| fanout512 | 0,946 | 0,977 |
| star2048 | 0,914 | 0,892 |
| unequal512_128 | 0,963 | 0,941 |
| arms512 | 1,039 | 0,982 |

## Reproduction en Bash depuis la racine

```bash
set -eu
python3 -B verification/reconstruction/verify_cache_readmission.py
d=$(mktemp -d)
src=research/reconstruction/graphes/cache_bench.rs
for m in off paced; do
  flags=(--edition=2021 -D warnings -O --cfg guarded --cfg expiry --cfg adaptive)
  if [[ $m == paced ]]; then flags+=(--cfg stride_backoff); fi
  rustc "${flags[@]}" "$src" -o "$d/$m"
  rustc "${flags[@]}" --cfg heap --cfg lookup_audit "$src" -o "$d/$m-heap"
  for f in sweep validation boundary returns fork stem deep stride; do
    "$d/$m-heap" "--$f" > "$d/$m-$f.csv"
  done
  "$d/$m-heap" > "$d/$m-dev.csv"
done
for i in 0 1 2 3; do
  order="off paced"
  if (( i % 2 )); then order="paced off"; fi
  for m in $order; do
    for f in fork stem deep; do
      taskset -c 3 "$d/$m" "--$f" --sample > "$d/$m-$f-$i.csv"
    done
    taskset -c 3 "$d/$m" > "$d/$m-dev-$i.csv"
  done
done
rustc --edition=2021 -O -D warnings -C overflow-checks=yes --cfg stride_backoff \
  verification/reconstruction/verify_graph_probe_split_cache.rs -o "$d/verify"
"$d/verify"
ls -l "$d"
```

Le vérificateur expérimental donne PASS_EXACT sur 197 362 cas et 4 214
interruptions. Face au certificat sans suspension, seules les consultations
adaptatives des deux lignes ByClass varient (1 411 → 1 395 et 1 345 → 1 329).
La référence du mode par défaut reste inchangée.
