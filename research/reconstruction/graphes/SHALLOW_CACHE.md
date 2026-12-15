# Réécriture en place des chemins courts

Essais du 15 décembre 2026. Rust 1.89.0 sur Linux x86_64.
L’option expérimentale `--cfg shallow_cache` du [contrôleur](probe.rs)
est désactivée par défaut. Elle est indépendante de la suspension.

## Quand peut-on contourner la reconstruction générale ?

La commande doit avoir passé les limites. La politique doit être Expiring
ou AdaptiveLease. Le chemin courant et le chemin demandé ont la même
profondeur d, égale à 1 ou 2. La réserve est absente, le délai de
réadmission est nul et la capacité du tampon de suffixe est au moins
d + 1. Ainsi le chemin général n’aurait ni consulté la réserve (seuil 4),
ni fait avancer un délai, ni agrandi le tampon. Les commandes suivantes
utilisant le tampon générique commencent par le vider.

Après comptabilisation de la commande et de l’adjacence, trois cas
suffisent. Les représentants de l’arbre de découverte désignent des
chemins distincts.

| Condition | Mise à jour | Ports reconstruits |
|---|---|---:|
| Même parent et même port | Chemin conservé | 0 |
| Même parent, port différent | Dernier port | 1 |
| Parents différents | Racine, clés et ports du nouveau chemin | d |

Dans le dernier cas, à profondeur 1 le parent désigne la racine.
À profondeur 2, deux parents distincts ne peuvent avoir à la fois
la même racine et le même premier port. Il n’y a donc aucun port commun.
Le numéro de la racine provient de son représentant, et non de sa position
dans le vecteur. Les tailles des vecteurs et le maximum de clés restent
inchangés. Toute condition manquante renvoie au traitement général.

## Vérification

Le test shallow_overwrites_match_generic_routes_and_keys compare les
deux politiques à Shared sans réserve. Il parcourt 2 × (12² + 16²) = 800
paires ordonnées, avec quatre commandes par paire, et compare chemins,
clés, statistiques et travail de reconstruction après chaque commande.
Un second test vérifie l’expulsion, les 32 commandes de délai, le refus
d’une commande hors limites et la reprise. Le banc de graphes compare
aussi les traces et les marques avec Shared.

Le [vérificateur](../../../verification/reconstruction/verify_cache_readmission.py)
compare les colonnes communes des versions avec et sans réécriture, y
compris réallocations, octets demandés, pic de mémoire et décisions de
suspension. Les colonnes shallow_one et shallow_two comptent les passages
par le traitement spécialisé, y compris les routes inchangées. Elles
existent uniquement avec lookup_audit et shallow_cache.

## Graphes en étoile

Chaque racine 0 référence les sommets 1 à n − 1. Chaque autre sommet
référence 0 et 1. Le cas 2 048 a servi à la conception. Les quatre
autres tailles explorent cette même famille. Mesures AdaptiveLease avec
stride_backoff et direct_window. Aucune consultation secondaire sur ces
cinq graphes. [Compteurs](../../../results/reconstruction/shallow_stars_audit.csv)
et [durées brutes](../../../results/reconstruction/shallow_stars_cpu.csv).

| Sommets | Passages à 1 port | Passages à 2 ports | Rapport en rejeu | Rapport en parcours |
|---:|---:|---:|---:|---:|
| 63 | 205 | 918 | 0,966 | 1,003 |
| 257 | 879 | 5 103 | 0,652 | 0,660 |
| 1 009 | 3 508 | 23 164 | 0,619 | 0,647 |
| 2 048 | 7 143 | 51 153 | 0,630 | 0,628 |
| 4 093 | 14 298 | 110 460 | 0,589 | 0,619 |

## Autres graphes et comparaison des politiques

Les deux séries initiales précèdent l’ajout de l’argument --stars au
banc. Elles utilisent le même algorithme de réécriture. La série avec
suspension active stride_backoff et direct_window dans les deux binaires.
La seconde série les désactive dans les deux binaires. [Durées avec
suspension](../../../results/reconstruction/shallow_cache_cpu.csv) et
[durées sans suspension](../../../results/reconstruction/shallow_bare_cpu.csv).

| Graphe | Avec, rejeu | Avec, parcours | Sans, rejeu | Sans, parcours |
|---|---:|---:|---:|---:|
| fork | 1,030 | 1,020 | 0,999 | 0,974 |
| stem | 1,017 | 0,988 | 1,065 | 0,987 |
| deep | 1,112 | 1,080 | 0,939 | 0,895 |
| fanout512 | 1,010 | 0,999 | 1,044 | 1,000 |
| star2048 | 0,591 | 0,610 | 0,596 | 0,653 |
| unequal512_128 | 0,991 | 1,071 | 1,108 | 0,980 |
| arms512 | 1,005 | 0,974 | 1,014 | 1,007 |

Les médianes de parcours de star2048 baissent dans les trois séries.
Sur deep et unequal512_128 le sens de variation dépend de la série.
Les mesures sont locales avec des vérifications concurrentes. Elles ne
permettent ni de conclure à un gain général ni d’expliquer l’ancien
écart CPU observé en activant direct_window.

## Reproduction depuis la racine du dépôt

Le rapport est le temps CPU du fil par reconstruction avec réécriture
divisé par le temps sans réécriture. Chaque cellule donne la médiane
de 48 rapports appariés par numéro d’exécution et de tour, pour une
même politique, un même graphe et un même mode. Un rapport inférieur
à 1 indique une baisse du temps CPU. Les temps ne sont pas un critère
bloquant de CI.

```bash
set -eu
python3 -B verification/reconstruction/verify_cache_readmission.py
d=$(mktemp -d)
src=research/reconstruction/graphes/cache_bench.rs
flags=(--edition=2021 -O -D warnings --cfg guarded --cfg expiry --cfg adaptive)
for policy in window bare; do
  opts=()
  if [[ $policy == window ]]; then opts=(--cfg stride_backoff --cfg direct_window); fi
  rustc "${flags[@]}" "${opts[@]}" "$src" -o "$d/before"
  rustc "${flags[@]}" "${opts[@]}" --cfg shallow_cache "$src" -o "$d/after"
  for i in 0 1 2 3; do
    order="before after"
    if (( i % 2 )); then order="after before"; fi
    for m in $order; do
      for f in fork stem deep; do
        taskset -c 3 "$d/$m" "--$f" --sample > "$d/$policy-$m-$f-$i.csv"
      done
      taskset -c 3 "$d/$m" > "$d/$policy-$m-dev-$i.csv"
    done
  done
  if [[ $policy == window ]]; then
    for i in 0 1 2 3; do
      order="before after"
      if (( i % 2 )); then order="after before"; fi
      for m in $order; do
        taskset -c 3 "$d/$m" --stars > "$d/$policy-$m-stars-$i.csv"
      done
    done
  fi
done
echo "$d"
```

## Sélection par profondeur récente, 15 décembre 2026

L’option expérimentale `--cfg shallow_cache --cfg shallow_run` ajoute
un compteur u8 saturé à 8. La huitième commande consécutive à un ou deux
ports peut utiliser le raccourci. Tous les contrôles de la variante fixe
restent nécessaires, notamment l’égalité de profondeur avec la commande
précédente. Une route de profondeur zéro ou au moins trois, ou une remise
à zéro acceptée, ramène immédiatement le compteur à zéro. Un refus par
les limites le laisse intact. Le seuil 8 est un choix expérimental.
La décision utilise la profondeur et ne mesure pas la rentabilité CPU.

Le modèle de rejeu calcule indépendamment la distance à la dernière
rupture dans la trace. Il compare le nombre de passages pour chacune des
deux profondeurs et des deux politiques. Le test des 800 paires démarre
avec un compteur préchargé afin d’exercer la réécriture. Un autre test
part de zéro, alterne les profondeurs 1 et 2, injecte deux refus à 7,
vérifie la huitième commande puis 300 commandes supplémentaires et les
ruptures aux profondeurs 0, 3 et 7.

### Activations

[Comptages par graphe](../../../results/reconstruction/shallow_run_audit.csv).
On compte une fois le parcours AdaptiveLease. Les séries dev et stars
contiennent toutes deux star2048 et sont présentées séparément.

| Ensemble | Réécriture fixe | Seuil de 8 |
|---|---:|---:|
| 306 graphes hors dev et stars | 3 030 | 1 500 |
| fanout512 | 4 | 0 |
| star2048 | 58 296 | 58 272 |
| Série stars, 5 tailles | 216 831 | 216 711 |

Les passages évités reviennent au traitement général. Cette diminution
ne mesure donc pas une économie de travail. La CI compare les résultats
communs, les allocations et les décisions de suspension à celles du
témoin sans réécriture. Les deux colonnes de couverture sont propres
à chaque variante.

### Mesures appariées

[Durées brutes](../../../results/reconstruction/shallow_run_cpu.csv).
Le témoin generic utilise stride_backoff et direct_window. La variante
fixed ajoute shallow_cache. La variante gated active aussi shallow_run.
Les trois exécutables utilisent la politique AdaptiveLease. Les six
permutations de l’ordre des trois exécutables sont utilisées une fois
chacune. On calcule la médiane de 72 rapports du temps CPU par
reconstruction appariés par exécution, tour, série, graphe et mode.
Chaque rapport a gated au numérateur. Une valeur inférieure à 1
favorise le seuil. Les mesures locales partagent la machine avec
les vérifications et ne constituent pas une qualification isolée.

| Série | Graphe | / generic rejeu | / generic parcours | / fixed rejeu | / fixed parcours |
|---|---|---:|---:|---:|---:|
| fork | arms_197_197_1 | 0,994 | 0,976 | 1,054 | 1,044 |
| stem | arms_197_197_1 | 0,981 | 1,010 | 0,921 | 1,031 |
| deep | arms_197_197_1 | 0,968 | 0,978 | 0,989 | 0,982 |
| dev | fanout512 | 0,941 | 1,003 | 0,991 | 1,012 |
| dev | star2048 | 0,547 | 0,605 | 1,081 | 1,053 |
| dev | unequal512_128 | 0,942 | 0,969 | 1,084 | 0,946 |
| dev | arms512 | 1,006 | 1,015 | 0,995 | 1,043 |
| stars | star63 | 0,668 | 0,669 | 1,097 | 1,023 |
| stars | star257 | 0,668 | 0,656 | 1,178 | 1,058 |
| stars | star1009 | 0,588 | 0,612 | 1,083 | 1,039 |
| stars | star2048 | 0,565 | 0,625 | 0,971 | 0,996 |
| stars | star4093 | 0,595 | 0,567 | 0,980 | 0,990 |

Face au témoin générique, les médianes de parcours de la série stars
baissent de 33,1 à 43,3 %. Face à la réécriture fixe, le seuil ne donne
une médiane inférieure que dans 10 des 24 cellules. Sur star2048 en
parcours, l’écart face à fixed passe de +5,3 % dans dev à −0,4 % dans
stars. Ces deux lignes mesurent le même graphe dans deux séries et ne
sont pas deux validations indépendantes. Les résultats ne justifient
pas de remplacer la réécriture fixe par ce seuil. Les deux options de
recherche restent désactivées par défaut.

### Reproduction des trois variantes

Depuis la racine, avec Rust 1.89.0 et le CPU logique 3 disponible.
Les fichiers de sortie bruts contiennent les quatre politiques. La table
publiée conserve uniquement AdaptiveLease.

```bash
set -eu
d=$(mktemp -d)
src=research/reconstruction/graphes/cache_bench.rs
flags=(--edition=2021 -O -D warnings --cfg guarded --cfg expiry --cfg adaptive --cfg stride_backoff --cfg direct_window)
rustc "${flags[@]}" "$src" -o "$d/generic"
rustc "${flags[@]}" --cfg shallow_cache "$src" -o "$d/fixed"
rustc "${flags[@]}" --cfg shallow_cache --cfg shallow_run "$src" -o "$d/gated"
i=0
for order in 'generic fixed gated' 'gated fixed generic' 'fixed gated generic' \
             'generic gated fixed' 'gated generic fixed' 'fixed generic gated'; do
  for m in $order; do
    for f in fork stem deep stars; do
      taskset -c 3 "$d/$m" "--$f" --sample > "$d/$m-$f-$i.csv"
    done
    taskset -c 3 "$d/$m" > "$d/$m-dev-$i.csv"
  done
  i=$((i+1))
done
echo "$d"
```
