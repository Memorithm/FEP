# Mémoire secondaire et expiration en découverte

> La [suite des essais](PREFIX_EXTENSION.md) étend le contrôle aux ports reconstruits sur 180 graphes. Les chiffres ci-dessous décrivent la version de la PR #145.

## Règle en cours d'exécution

Le [contrôleur](probe.rs) conserve le crédit de réutilisation décrit dans
[la première version](ADAPTIVE_LEASE.md). Pendant la découverte, un compteur
u8 mesure en plus les commandes routées sans réutilisation secondaire depuis
l'admission ou le dernier succès. Une commande refusée par les limites
ne compte pas. Un succès à la 32e commande remet le compteur à zéro.
Au 32e échec consécutif, les deux vecteurs secondaires sont libérés même
si le crédit reste positif. La temporisation de réadmission reste de 32.

Au deuxième reset, seuls un chemin présent et un crédit strictement supérieur
à 32 autorisent la multiplication du crédit par 16 et le décodage adaptatif.
Sinon le contrôleur adopte les délais d'Expiring pour le reste de la reconstruction.
Le délai en cours reste inchangé. Le prédimensionnement des réadmissions
reste actif si une expulsion adaptative l'a déjà déclenché. Aucune reconstruction
témoin ne tourne dans l'application. La comparaison des coûts se fait au banc.

## Même stockage pour toutes les politiques

Chaque clé du chemin en cache occupe un usize. À profondeur zéro elle contient
la racine. À profondeur d positive elle contient le parent, et le port se trouve
dans route.ports[d−1]. Le test d'égalité vérifie les deux composantes.
Un échange déplace la route et les clés ensemble. Les préfixes sont tronqués
à d ports et d+1 clés. Le suffixe temporaire conserve les Access complets.
Ce changement s'applique aussi à Shared et à Expiring.

## Mesures du 15 décembre 2026

[Mesures brutes](../../../results/reconstruction/retention.csv) sous Linux
x86_64 avec Rust 1.89.0. Les deux modes donnent les mêmes compteurs, chaque
graphe est compté une seule fois. La comparaison oppose AdaptiveLease à
Expiring compilés ensemble, à représentation identique. Un gain désigne
une valeur strictement inférieure.

| Série | Graphes | Gains en réallocations | Gains en octets cumulés | Pics identiques |
|---|---:|---:|---:|---:|
| sweep | 24 | 12 | 12 | 24 |
| validation | 48 | 24 | 24 | 48 |
| boundary | 60 | 20 | 20 | 60 |
| Ensemble | 132 | 56 | 56 | 132 |

Les autres valeurs sont égales. Les différences cumulées représentent
589 réallocations et 318 080 octets demandés en moins. Ces octets additionnent
les demandes d'allocation et de réallocation, sans mesurer la mémoire résidente.
Les 72 graphes précédents ont servi au développement. La série complémentaire,
choisie après fixation de la règle, croise cinq tailles avec six écarts de
longueur et deux choix de retours. Une différence de longueur de branche
n'est pas une durée d'inactivité. Les tests unitaires vérifient directement
la frontière des 32 commandes.

### Limites

Sur six graphes, AdaptiveLease reconstruit plus de ports qu'Expiring.
Aucune accélération CPU n'est déduite des allocations. Les seuils restent
expérimentaux. Le contrôle ne couvre pas toutes les topologies.

Face à la [version précédente](https://github.com/Memorithm/FEP/commit/6fc8bbd084a11d5c1d6035784a70137c90aed280)
sur les 72 anciens graphes, les octets cumulés et pics d'AdaptiveLease
baissent partout. Deux graphes avec retours nécessitent deux réallocations
supplémentaires chacun, 23 → 25 sur 31/10 et 37 → 39 sur 96/48.
Expiring en demande respectivement 29 et 47. Les références antérieures
restent disponibles pour les [24](../../../results/reconstruction/readmission_sweep.csv)
et les [48](../../../results/reconstruction/readmission_validation.csv) graphes.

## Reproduction

Depuis la racine du dépôt, sur Linux x86_64, le [contrôle CI](../../../verification/reconstruction/verify_cache_readmission.py)
compile les tests et le banc. Il exige que chaque mesure d'AdaptiveLease
soit au plus égale à celle d'Expiring, pour chaque graphe et chaque mode.

```bash
set -eu
python3 -B verification/reconstruction/verify_cache_readmission.py
d=$(mktemp -d)
rustc --edition=2021 -O -D warnings --cfg guarded --cfg expiry --cfg adaptive --cfg heap \
  research/reconstruction/graphes/cache_bench.rs -o "$d/heap"
for series in sweep validation boundary
do
  "$d/heap" "--$series" > "$d/$series.csv"
done
ls -l "$d"
```

Le CSV publié regroupe les lignes Expiring et AdaptiveLease de ces fichiers
avec la série en première colonne. Le [vérificateur de reconstruction](../../../verification/reconstruction/verify_graph_probe_split_cache.rs)
calcule séparément les préfixes des routes et l'expiration par dates absolues.
