# Filtrer les chemins par l’identité d’un ancêtre

Essai du 15 décembre 2026. **Le mode sans filtre reste le défaut.**
Le nouveau filtre au troisième port élimine 2 289 des 3 675 échecs de
comparaison restant après le filtre de racine sur les trois séries de
fourches. Les chronométrages ne justifient pas de l'activer par défaut.

## Pourquoi l'identifiant suffit

Dans le [contrôleur](probe.rs), chaque représentant reçoit son indice à
l'insertion. Un descendant hérite de l'indice de son ancêtre à la profondeur
choisie a, égale à 1 ou 3. La racine garde son numéro. Cette disposition
réutilise le champ du [filtre de racine](LOOKUP_AUDIT.md). Elle ne requiert
ni empreinte ni vecteur supplémentaire.

Le point de contrôle k est au moins 4. Le parent de la commande à k
existe donc à une profondeur au moins égale à a, même si le dernier port
demandé est absent. Le chemin en cache, une fois sa longueur vérifiée,
contient à l’indice a+1 la clé du parent à a. Deux chemins ayant le même
préfixe jusqu'à k passent nécessairement par le même représentant à a.
Des indices différents suffisent donc à rejeter la comparaison.
Des indices égaux laissent la vérification exacte à k obligatoire.
Le rejet suit le traitement normal d'un échec.

Les options Rust sont exclusives. Sans option, le contrôleur conserve le
format historique. root_filter compare les racines, branch_filter les
ancêtres à 1, third_filter les ancêtres à 3. Le compteur prefix_rejects
inclut les divergences de racines. Un filtre d'ancêtre lit lui-même une
clé du cache. Écarter un appel au comparateur à k ne signifie donc pas
économiser une lecture mémoire ou diminuer le nombre d'essais logiques.

## Résultats sur les fourches

[Compteurs AdaptiveLease](../../../results/reconstruction/branch_audit.csv).
Chaque série comporte 30 graphes, soit cinq longueurs, trois rapports et
deux configurations de retour. Le CSV contient le mode parcours. Le banc
contrôle aussi le rejeu. Les échecs résiduels valent key_checks − key_hits.

| Série | Préfixe commun | Essais | Filtre racine | Premier port | Troisième port |
|---|---:|---:|---:|---:|---:|
| fork | 0 port | 6 783 | 891 | 0 | 0 |
| stem | 2 ports | 11 636 | 1 398 | 1 398 | 0 |
| deep | 3 ports | 11 448 | 1 386 | 1 386 | 1 386 |

Les trois dernières colonnes comptent les échecs résiduels. Les deux
nouveaux lots ajoutent un troisième bras à racine distincte. Sans lui,
les essais pilotes à tronc commun ne provoquaient aucune admission
secondaire. La série deep montre une divergence trop tardive pour les
deux nouveaux filtres. Les 1 386 échecs sont des recherches sans succès,
pas des erreurs de reconstruction.

## Validation

Le [contrôle CI](../../../verification/reconstruction/verify_cache_readmission.py)
compare AdaptiveLease à Expiring sur 270 graphes × 2 modes × 4 indicateurs
× 4 configurations. Les 8 640 comparaisons passent localement. Un graphe
compté une fois donne 267 diminutions de ports reconstruits, 153 diminutions
des réallocations, 153 diminutions des octets demandés et trois diminutions
du pic. Les autres résultats sont égaux. Ces gains face à Expiring existent
aussi sans filtre. Le contrôle exige les mêmes résultats entre configurations,
y compris les succès, les essais et les comparaisons d'extension. Il recalcule
les rejets à partir des routes complètes dans le [banc Rust](cache_bench.rs).

## Temps CPU

[Mesures brutes](../../../results/reconstruction/branch_cpu.csv), Linux
x86_64, Rust 1.89.0, CPU logique 3. Chaque échantillon porte sur deux bras
de longueur 197 avec retours, et le troisième bras pour stem et deep.
Quatre rotations de l'ordre des quatre configurations, douze tours par
processus, sans instrumentation. Les valeurs sont les médianes de 48
rapports appariés par rotation et tour, temps CPU du thread avec filtre
divisé par celui sans filtre. Un rapport supérieur à 1 indique un surcoût.
Des vérifications concurrentes ont pu ajouter du bruit aux mesures.

| Parcours | Racine | Premier port | Troisième port |
|---|---:|---:|---:|
| fork | 1,036 | 1,056 | 1,062 |
| stem | 1,108 | 1,029 | 1,068 |
| deep | 1,092 | 1,056 | 1,024 |

## Reproduction en Bash depuis la racine

```bash
set -eu
python3 -B verification/reconstruction/verify_cache_readmission.py
d=$(mktemp -d)
src=research/reconstruction/graphes/cache_bench.rs
modes=(off root branch third)
for m in "${modes[@]}"; do
  flags=(--edition=2021 -O -D warnings --cfg guarded --cfg expiry --cfg adaptive)
  if [[ $m != off ]]; then flags+=(--cfg "${m}_filter"); fi
  rustc "${flags[@]}" "$src" -o "$d/$m"
  rustc "${flags[@]}" --cfg heap --cfg lookup_audit "$src" -o "$d/$m-heap"
  for f in fork stem deep; do
    "$d/$m-heap" "--$f" > "$d/$m-$f.csv"
  done
done
for i in 0 1 2 3; do
  for j in 0 1 2 3; do
    m=${modes[$(((i+j)%4))]}
    for f in fork stem deep; do
      taskset -c 3 "$d/$m" "--$f" --sample > "$d/$m-$f-$i.csv"
    done
  done
done
ls -l "$d"
```
