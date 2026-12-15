# Suspension bornée des consultations pendant le décodage

**Option de recherche désactivée par défaut.** Mesures du 15 décembre 2026,
Rust 1.89.0 sur Linux x86_64. Le [contrôleur](probe.rs) applique la règle
uniquement avec `--cfg stride_backoff`, pour les écritures du décodage
qui ont conservé AdaptiveLease. Le contrôle d'ancêtre est intégré à cette option.

## Règle

Le pas est la différence positive entre la profondeur de l'écriture et
celle de la dernière commande routée. Un changement de pas, un pas nul
ou décroissant, une lecture, une remise à zéro, une expulsion ou un succès
annulent la progression. Une commande refusée par les limites ne la modifie
pas. Un échec est une consultation secondaire sans correspondance.
Seules les occasions admissibles consomment une pause. Une correspondance
possible annule la pause avant la vérification exacte.

| Échecs successifs au même pas | Maximum de sauts consécutifs |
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

## Quand peut-on sauter une consultation ?

La [version initiale](https://github.com/Memorithm/FEP/commit/55ee1415c761108d709b1da30a6156f6946cf449)
suspendait la consultation sur la seule régularité des écritures.
Dans une trace à deux racines, le chemin secondaire de profondeur 20
était disponible. Après deux échecs aux profondeurs 8 et 12, une écriture
à 16 changeait de racine à pas constant et reconstruisait les 16 ports.

Le pas propose désormais une pause. Pour l'appliquer à une demande de
profondeur d, le contrôleur vérifie une condition nécessaire de succès
au point k = max(4, d − 3). Il saute la consultation uniquement si le
chemin secondaire est plus court que k ou si son préfixe diffère à la
profondeur a. Par défaut avec stride_backoff, a = 3. Les options explicites
root_filter et branch_filter choisissent respectivement 0 et 1.

### Justification locale

Un succès à k impose une longueur au moins égale à k et le même chemin
jusqu'à k. Comme a < k, les deux chemins ont alors le même représentant
à a. Pour a positif, son indice est conservé dans le parent de la commande
au point k et dans la clé du chemin secondaire à a+1. Même un port terminal
absent possède ce parent. À a = 0, on compare les numéros de racine.
Une différence exclut donc un succès. En cas de doute, la pause est
annulée avant la consultation exacte sur la commande en cours.

Un saut ne peut survenir que pendant le décodage adaptatif, où un échec
normal n'impose aucune suspension fixe. Le saut laisse s'exécuter le même
traitement de suffixe, de mise à jour des chemins et d'expiration qu'un
échec. À chemins identiques en entrée, le contrôleur préserve ainsi les
réutilisations du mode sans suspension. Le raisonnement suppose les
invariants de l'arbre de découverte et des deux chemins du cache. Il ne
donne pas de borne sur le temps CPU.

### Vérifications

- Le test same_stride_root_switch_resumes_on_both_read_and_write exige
  zéro port reconstruit dans la trace initiale en lecture et en écriture.
- Le test paused_writes_preserve_every_prefix_at_the_checkpoint_boundary
  croise 17 longueurs de chemin secondaire (4 à 20) et 17 longueurs de
  préfixe commun (0 à 16). Il vérifie la route, le travail et la pause
  pour les 289 cas, dont la frontière de réutilisation à 13 ports.
- En mode lookup_audit, chaque saut est contrôlé par une comparaison
  exacte supplémentaire exclue des compteurs. Le modèle indépendant
  compare les vecteurs de ports au lieu des identifiants d'ancêtres.
- Le CSV des 306 graphes a été régénéré et comparé octet par octet au
  fichier historique. Les valeurs sont identiques. Les 11 790 consultations
  évitées désignent les recherches au point k. Le contrôle préalable de
  longueur ou d'ancêtre a lui-même un coût.

## Mesures de temps CPU de la version initiale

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

## Coût du contrôle ajouté le 15 décembre 2026

[Durées brutes avant et après correction](../../../results/reconstruction/certified_stride_cpu.csv).
Le dénominateur est ici la version initiale **avec suspension**. Les deux
exécutables utilisent stride_backoff sans lookup_audit. Même protocole
que ci-dessus, quatre paires de processus en ordre alterné en commençant
par l'ancienne version, CPU logique 3 et 48 rapports appariés par cellule.
Un rapport supérieur à 1 indique un ralentissement.

| Graphe | Rejeu | Parcours |
|---|---:|---:|
| fork | 1,180 | 0,988 |
| stem | 1,119 | 1,049 |
| deep | 1,162 | 1,055 |
| fanout512 | 1,169 | 1,037 |
| star2048 | 1,005 | 1,012 |
| unequal512_128 | 0,838 | 0,989 |
| arms512 | 1,082 | 1,036 |

Les cinq hausses sur sept parcours, la nouvelle représentation des
chemins et les vérifications concurrentes interdisent de conclure à un
gain CPU général. Le mode normal sans suspension reste le défaut.

Pour reproduire cette comparaison, utiliser les commandes de chronométrage
ci-dessus en remplaçant les deux exécutables par ceux construits ci-dessous.
Les séries off et paced deviennent respectivement before et after.

```bash
set -eu
d=$(mktemp -d)
base=55ee1415c761108d709b1da30a6156f6946cf449
src=research/reconstruction/graphes
for f in probe.rs cache_bench.rs stride_oracle.rs; do
  git show "$base:$src/$f" > "$d/$f"
done
flags=(--edition=2021 -D warnings -O --cfg guarded --cfg expiry --cfg adaptive --cfg stride_backoff)
rustc "${flags[@]}" "$d/cache_bench.rs" -o "$d/off"
rustc "${flags[@]}" "$src/cache_bench.rs" -o "$d/paced"
```
