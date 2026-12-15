# Réutilisation du suffixe après confirmation du préfixe

## Deux changements dans AdaptiveLease

À profondeur d ≥ 4, la recherche secondaire conserve le point de contrôle
k = max(4, d − 3). Une correspondance à k prouve que les k premiers ports
sont communs. Après échange des chemins, le [contrôleur](probe.rs) vérifie
les éléments du suffixe en commençant par k + 1. Il enlève chaque élément
confirmé du suffixe à reconstruire et s'arrête à la première divergence
ou à la fin du chemin. Il effectue au plus d − k ≤ 3 comparaisons de plus.
Le crédit reste calculé sur k. Ce changement seul laisse trois des six
régressions sur le corpus initial.

En décodage adaptatif, un échec ne déclenche plus de nouvelle suspension
des six prochaines consultations admissibles. Une suspension déjà engagée
en découverte va à son terme. Le [repli vers Expiring](RETENTION.md)
conserve la règle de suspension d'Expiring. Ce deuxième changement peut
modifier les succès suivants et leurs délais. La borne de trois comparaisons
locales ne prouve donc aucune dominance globale face à Expiring.

## Mesures du 15 décembre 2026

[Compteurs du banc](../../../results/reconstruction/prefix_extension.csv).
Les quatre indicateurs sont comparés séparément sur chacun des 180 graphes
en rejeu puis en parcours. Les deux modes ont les mêmes compteurs, le CSV
ne conserve que le parcours. La série dev est affichée séparément et exclue
des totaux. Les données antérieures proviennent du [lot précédent](../../../results/reconstruction/retention.csv).

| Bras égaux avec retours | Ports Expiring | AdaptiveLease précédent | AdaptiveLease actuel |
|---|---:|---:|---:|
| 31 | 1 136 | 1 167 | 698 |
| 63 | 2 884 | 3 000 | 1 609 |
| 127 | 6 128 | 6 522 | 3 688 |
| 129 | 5 560 | 5 960 | 3 545 |
| 383 | 25 970 | 26 657 | 13 860 |
| 513 | 27 084 | 28 756 | 16 995 |

| Indicateur face à Expiring | Moins | Égal | Plus |
|---|---:|---:|---:|
| Ports reconstruits | 177 | 3 | 0 |
| Réallocations | 83 | 97 | 0 |
| Octets demandés cumulés | 83 | 97 | 0 |
| Pic du tas | 3 | 177 | 0 |
| Consultations secondaires | 0 | 147 | 33 |

La série returns ajoute 48 graphes après fixation de la règle. Elle combine
huit longueurs et trois rapports avec ou sans quatre retours terminaux
vers les racines et milieux des deux bras. 47 gains de reconstruction et
une égalité sur cette série. Ces graphes restent dans la même famille.
Sur les 132 initiaux, face à la version précédente, 130 gains et deux
égalités en ports, sans hausse des trois compteurs mémoire.

Face à Expiring, le total des ports passe de 1 522 576 à 1 252 750.
Les consultations secondaires passent de 68 760 à 78 684. Le compteur de
consultations compte les essais au point k, hors comparaisons supplémentaires
après échange. Le contrôle CI protège les quatre premiers indicateurs.
Il ne mesure ni les instructions machine ni l'énergie.

## Temps CPU exploratoires

[Échantillons](../../../results/reconstruction/prefix_cpu.csv) sur Linux
x86_64, CPU logique 3, AMD EPYC 9V74 déclaré, Rust 1.89.0. Trois processus
successifs, 12 tours par processus. Les médianes de temps CPU du thread
sont en microsecondes par reconstruction. La dernière colonne donne la
médiane des 36 rapports appariés par processus et tour. Ces durées sont
indicatives et ne sont pas un critère bloquant.

| Parcours | Expiring | AdaptiveLease | Rapport apparié |
|---|---:|---:|---:|
| fanout512 | 14 359,0 | 14 342,2 | 0,999 |
| star2048 | 2 028,2 | 1 966,4 | 0,984 |
| unequal512_128 | 1 981,8 | 1 995,1 | 1,011 |
| arms512 | 5 699,5 | 5 699,5 | 0,985 |

Le rejeu seul sur arms512 donne 0,790. Le parcours réel inclut le coût
du transport sur le graphe. Aucun gain général de vitesse établi.

## Reproduction depuis la racine

```bash
set -eu
python3 -B verification/reconstruction/verify_cache_readmission.py
d=$(mktemp -d)
src=research/reconstruction/graphes/cache_bench.rs
rustc --edition=2021 -D warnings -O --cfg guarded --cfg expiry --cfg adaptive --cfg heap "$src" -o "$d/heap"
rustc --edition=2021 -D warnings -O --cfg guarded --cfg expiry --cfg adaptive "$src" -o "$d/cpu"
for serie in sweep validation boundary returns
do
  "$d/heap" "--$serie" > "$d/$serie.csv"
done
"$d/heap" > "$d/dev.csv"
for run in 1 2 3
do
  taskset -c 3 "$d/cpu" > "$d/cpu-$run.csv"
done
ls -l "$d"
```

Le banc exécute quatre politiques. Les CSV publiés retiennent Expiring et
AdaptiveLease et ajoutent la série ou le numéro de processus en tête.
