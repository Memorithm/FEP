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

### Repli après un contrôle non concluant

Cette variante exige explicitement `--cfg stride_backoff --cfg direct_window`.
Elle ajoute un compteur u8. La suspension seule garde sa règle précédente.

Si le préfixe semble compatible pendant une pause mais que la recherche
exacte échoue, le contrôleur a payé deux contrôles pour un seul échec.
Il efface la progression et effectue directement les recherches pendant
les huit prochaines occasions admissibles au même pas. Après ces huit
échecs, deux nouveaux échecs ordinaires sont nécessaires pour proposer
une pause. Un succès reste immédiatement exploitable. Une lecture, un
changement de pas, un reset ou une expulsion effacent aussi le repli.

La fenêtre de huit est un choix expérimental. Elle borne à une tentative
pour onze occasions la fréquence des contrôles non concluants répétés
à pas constant sans succès ni réinitialisation. Elle peut aussi empêcher
des sauts utiles si la structure change sans changer le pas. Ce compteur
mesure les échecs de prédiction et ne mesure pas le temps CPU.

Le test ambiguous_prefixes_trigger_direct_probes_then_retrain conserve
80 ports nuls dans la réserve. Les 14 écritures de profondeur 3 + 5i
(i de 1 à 14) divergent exactement au port k. Sur cette trace, la version
b057ead tente le contrôle aux écritures 3, 6, 9 et 12, la nouvelle aux
écritures 3 et 14. Les 14 recherches exactes restent nécessaires dans
les deux cas. À l’écriture suivante, les 78 ports sont réutilisés.
Le test direct_window_matches_absolute_schedule énumère les 16 384 suites
de 14 échecs de deux types (racine distincte ou divergence au port k)
et compare chaque décision au calendrier absolu du modèle indépendant.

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
profondeur a. Par défaut avec stride_backoff, a = k − 2. Les options explicites
root_filter, branch_filter et third_filter gardent leurs profondeurs
fixes respectives 0, 1 et 3.

### Justification locale

Un succès à k impose une longueur au moins égale à k et le même chemin
jusqu'à k. Comme a < k, les deux chemins ont alors le même représentant
à a. Sans filtre explicite, le contrôleur lit le parent de la commande à k
puis le parent de ce représentant. Ce dernier indice désigne le préfixe à
k − 2. Sur le chemin secondaire, il suffit de lire le parent dans la clé à
k − 1. La longueur a déjà été vérifiée et k ≥ 4, donc les deux accès
existent même si le port terminal est absent. Aucun ancêtre supplémentaire
n’est propagé à la découverte. Les filtres explicites conservent leur
ancêtre fixe ou le numéro de racine pour a = 0.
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
  croise 17 longueurs de chemin secondaire (4 à 20) et tous les préfixes
  communs de longueur 0 à d pour d de 16 à 20. Il vérifie la route, le
  travail et la pause dans 17 × (17 + 18 + 19 + 20 + 21) = 1 615 cas
  par configuration. Les seuils de réutilisation vont de 13 à 17 ports.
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
mkdir "$d/fixed"
for f in probe.rs cache_bench.rs stride_oracle.rs; do
  git show "58a098720d2661e90f76ca6a3f1a82c7752be58f:$src/$f" > "$d/fixed/$f"
done
rustc "${flags[@]}" "$d/fixed/cache_bench.rs" -o "$d/paced"
```

## Contrôle à la demande du 15 décembre 2026

[Durées brutes](../../../results/reconstruction/lazy_stride_cpu.csv).
Le point de comparaison est maintenant la version corrigée à profondeur
fixe 3 (58a0987). Les deux variantes activent la suspension. Pour reproduire,
utiliser le bloc précédent avec le compilateur Rust 1.89.0, puis les deux
commandes suivantes et la boucle de chronométrage de la section Reproduction.

```bash
rustc "${flags[@]}" "$d/fixed/cache_bench.rs" -o "$d/off"
mkdir "$d/lazy"
for f in probe.rs cache_bench.rs stride_oracle.rs; do
  git show "b057ead92fd1bd364f9b60d4b7d2cad6aae95cd2:$src/$f" > "$d/lazy/$f"
done
rustc "${flags[@]}" "$d/lazy/cache_bench.rs" -o "$d/paced"
```

Pour chaque graphe et mode, on apparie les lignes AdaptiveLease de même
exécution et tour. Chaque cellule donne la médiane des 48 rapports du
temps CPU par opération (thread_cpu_ns divisé par batch) de la variante
à la demande sur celui de la variante fixe.

| Graphe | Rejeu | Parcours |
|---|---:|---:|
| fork | 0,981 | 1,011 |
| stem | 0,825 | 0,946 |
| deep | 0,891 | 0,930 |
| fanout512 | 0,825 | 0,958 |
| star2048 | 0,914 | 0,905 |
| unequal512_128 | 0,723 | 0,910 |
| arms512 | 0,904 | 1,002 |

Les sept médianes de rejeu et cinq des sept médianes de parcours sont
inférieures à 1. Les parcours fork et arms512 augmentent de 1,1 % et
0,2 % environ. Ces mesures locales, en présence d'autres vérifications,
ne démontrent ni un gain systématique ni un avantage sur le mode par
défaut. Les préfixes comparés changent de longueur. Sur d'autres traces,
la décision de reprendre une consultation peut donc différer.

## Mesure du repli du 15 décembre 2026

[Durées brutes des deux essais](../../../results/reconstruction/direct_stride_cpu.csv).
Le dénominateur est b057ead avec suspension seule. Même protocole
d'appariement et mêmes sept graphes que ci-dessus. La première série
(prototype) précède l’ajout de l’option de compilation. La seconde
(option) porte sur le code final avec direct_window. Ces séries ne sont
pas indépendantes au sens statistique et le prototype ne constitue pas
une version publiée. Les rapports supérieurs à 1 indiquent un surcoût.

Pour reproduire la seconde série, réutiliser le répertoire lazy du bloc
précédent puis la boucle de chronométrage. La CI exécute les tests
unitaires supplémentaires. Le banc complet de la variante a été vérifié
localement avec les mêmes commandes que pour paced en ajoutant
`--cfg direct_window` à `--cfg stride_backoff`.

```bash
rustc "${flags[@]}" "$d/lazy/cache_bench.rs" -o "$d/off"
rustc "${flags[@]}" --cfg direct_window "$src/cache_bench.rs" -o "$d/paced"
```

| Graphe | Prototype rejeu | Prototype parcours | Option rejeu | Option parcours |
|---|---:|---:|---:|---:|
| fork | 1,017 | 1,037 | 0,976 | 0,981 |
| stem | 1,045 | 1,106 | 1,003 | 1,005 |
| deep | 1,103 | 1,087 | 1,032 | 1,015 |
| fanout512 | 1,066 | 1,041 | 1,014 | 1,028 |
| star2048 | 0,994 | 0,913 | 1,022 | 1,449 |
| unequal512_128 | 0,994 | 0,973 | 0,983 | 0,979 |
| arms512 | 1,019 | 0,973 | 1,016 | 0,989 |

Dans chaque essai, neuf médianes sur quatorze dépassent 1. Le parcours
star2048 est particulièrement variable. Sur la version finale, ses quatre
rapports médians par paire de processus sont 1,077, 1,639, 1,575 et 1,247.
Le rapport médian global de 1,449 porte sur 48 observations appariées.
Les autres vérifications tournaient en parallèle. Ces données ne permettent
pas d’attribuer cet écart à une cause précise. Les compteurs des 306 graphes
restent identiques à ceux de la suspension seule. Aucune économie CPU
générale n’est démontrée et l’option reste désactivée.

## Audit des décisions du 15 décembre 2026

Le [tableau par graphe](../../../results/reconstruction/pause_audit.csv)
regroupe 306 graphes du banc et quatre graphes de développement (dev).
Chaque ligne décrit AdaptiveLease. La CI exige les mêmes compteurs en
parcours et en rejeu pour chacune des deux variantes sur ces données.
Les quatre lignes dev sont exclues des totaux. La référence est commune
aux deux variantes parce que la fenêtre ne s'ouvre jamais sur ces traces.

| Compteur | Événement | Total hors dev |
|---|---|---:|
| key_checks | Consultation exacte au point k | 108 790 |
| key_hits | Succès parmi ces consultations | 88 868 |
| pause_short | Chemin secondaire trop court | 4 083 |
| pause_divergent | Longueur suffisante et préfixe différent | 7 707 |
| resumed_miss | Pause annulée, puis échec exact | 0 |
| resumed_hit | Pause annulée, puis succès exact | 0 |
| window_lookups | Consultation durant le repli, succès compris | 0 |

Les quatre issues de pause sont exclusives. Les reprises et consultations
durant le repli sont déjà incluses dans key_checks. La CI vérifie par
graphe que la différence de consultations avec le témoin vaut exactement
pause_short + pause_divergent. On obtient 120 580 − 108 790 = 4 083 + 7 707.
Un chemin court aurait échoué sur la borne de keys.get(k) dans CacheKey::matches.
Un préfixe divergent exige lui-même une lecture d'ancêtre. Ces 11 790
consultations évitées ne représentent donc ni 11 790 lectures physiques
économisées ni une estimation du temps gagné.

Sur star2048, même key_checks vaut zéro. Le surcoût observé dans le banc
CPU ne peut pas provenir de consultations effectuées pendant le repli.
La cause de l'écart de temps reste inconnue. Les cinq nouveaux compteurs
sont absents des exécutables de chronométrage sans lookup_audit.

### Contrôles positifs

Le test de divergence au port k ci-dessus est exécuté avec les deux
politiques. Sur 14 échecs suivis d'un succès de profondeur 78, la suspension
seule donne quatre reprises en échec et une reprise réussie. Avec la fenêtre,
on observe deux reprises en échec et neuf recherches directes, dont la
dernière réussit. Huit recherches suivent la première ouverture et une
suit la deuxième. Les 78 ports sont réutilisés dans les deux cas.

Le contrôleur classe les événements au moment de la décision. Le banc
reconstruit indépendamment la même ventilation avec les profondeurs,
les vecteurs de ports et les échéances absolues du modèle de rejeu.
Le [vérificateur](../../../verification/reconstruction/verify_cache_readmission.py)
compare les deux variantes à la référence et rejette les graphes manquants,
les doublons et les compteurs incohérents. La commande de reproduction est
`python3 -B verification/reconstruction/verify_cache_readmission.py`.
