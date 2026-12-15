# Choisir le plus long préfixe disponible

`CachePolicy::BestPrefix` est une option de [reconstruct_with_cache](probe.rs).
Elle utilise deux chemins dès la découverte. Le premier est toujours la
dernière demande de lecture ou d'écriture. Le second retient un autre
chemin, indépendamment du type de commande. Les deux sont vides au départ.

## Borne par commande

Soit une demande de profondeur $d$. Notons $a$ et $b$ les longueurs des
préfixes communs avec les deux chemins, en ports. On compte zéro pour un
emplacement vide ou une racine différente. Le contrôleur remonte les accès
depuis la profondeur $d$. Chaque accès enfant fixe le représentant parent et
le port, donc le chemin entier jusqu'à cet enfant. Le premier accès identique
à profondeur positive donne ainsi $p=\max(a,b)$ en une seule remontée.

À égalité positive, le premier emplacement est choisi. Si $p=0$, le contrôleur
remplace le second et réinstalle la racine demandée, même pour une route vide
de ports. Le chemin choisi devient le premier. L'autre reste intact.
Le préfixe retenu suivi du suffixe inversé restitue la demande exacte.
Une remise à zéro laisse les deux chemins intacts. Les limites sont imputées
avant toute permutation. Tout appel accepté, y compris en échec de transport,
laisse sa demande dans le premier emplacement.

Par induction, à réponses identiques pour les mêmes commandes, la trace est
celle de `Shared` et le premier chemin coïncide avec son unique chemin.
Le nombre de ports reconstruits pour cette commande satisfait donc

$$
d-\max(a,b)\le d-a,\qquad
G=\max(0,b-a).
$$

La borne s'additionne sur tout préfixe, y compris avant une interruption.
Elle concerne uniquement les ports reconstruits. Les racines, permutations,
allocations et comparaisons ont aussi un coût. Les deux emplacements et
le suffixe commun gardent les [bornes de stockage du cache séparé](SPLIT_CACHE.md).

## Coût du choix

À chaque profondeur strictement supérieure à $p$, le premier emplacement
échoue et le contrôleur consulte le second. À la profondeur $p>0$, il le
consulte uniquement si $b>a$. À zéro, il échange sans consulter le vecteur.
Le nombre de consultations du deuxième vecteur est donc exactement

$$
Q=d-p+\mathbf{1}_{b>a}\le d.
$$

Le [vérificateur](../../../verification/reconstruction/verify_graph_probe_split_cache.rs)
calcule ce compte logique par les préfixes des vecteurs de ports, indépendamment
de la remontée structurelle. Une consultation comprend les demandes d'indice
hors longueur. Ce compte ne donne ni le temps CPU ni les défauts de cache matériel.

## Combiner les deux garanties par étape

Sur une chaîne, une lecture très profonde et une écriture courte peuvent
partager un préfixe strictement positif. Si ce préfixe n'existe que dans le
chemin profond, le choix glouton tronque ce chemin pour économiser des ports
immédiatement. La prochaine lecture peut alors coûter beaucoup plus qu'avec
deux flux séparés.

`CachePolicy::BestThenSplit` applique le choix glouton pendant la découverte.
À sa sortie le premier emplacement contient exactement le dernier chemin de
découverte, comme dans `SplitDecoding`. Le contrôleur vide les vecteurs du
second emplacement en conservant leurs allocations. Il commence le décodage
avec le premier emplacement en lecture et le second vide en écriture.
Les deux modes ont donc les mêmes préfixes à chaque commande du décodage.

Ainsi, face à `SplitDecoding`, le gain est positif ou nul en découverte et
nul au décodage. Il dépend uniquement de la découverte commune aux six
combinaisons de marquage et de remise à zéro. Cette borne porte aussi sur
les préfixes interrompus. Elle ne s'étend pas à la comparaison avec `Shared`
après la découverte.

## Protocole

Le même vérificateur rejoue les quatre modes pour chaque combinaison sur les
197 362 graphes du [corpus initial](SPLIT_CACHE.md). Il compare chacune des
trois variantes au cache partagé. Les 18 scénarios de grande taille omettent
les traces intégrales et conservent les contrôles du graphe, des témoins, des
marques finales, des histogrammes, des compteurs et des préfixes par oracle.
Les 4 214 scénarios d'interruption sont également rejoués dans les quatre modes.
Les compteurs de consultation sont déduits par l'oracle des routes observées.
Les résultats historiques restent dans les champs `rows` et `fanout`.

```sh
rustc --edition=2021 -O -D warnings -C overflow-checks=yes verification/reconstruction/verify_graph_probe_split_cache.rs -o /tmp/fep-prefix
/tmp/fep-prefix
```

## Ports reconstruits sur le corpus

Les lignes suivent le même ordre que le [certificat](../../../results/reconstruction/graph_probe_split_cache.json).
La dernière colonne donne les consultations du second emplacement pour BestPrefix.

| Réglage | Shared | SplitDecoding | BestPrefix | BestThenSplit | Consultations |
|---|---:|---:|---:|---:|---:|
| EveryPass/HighBit | 3 879 399 | 4 049 630 | 3 428 068 | 3 970 209 | 3 820 542 |
| EveryPass/ShorterTerminal | 3 940 547 | 3 909 674 | 3 499 273 | 3 830 253 | 3 873 476 |
| WhenNeeded/HighBit | 3 879 399 | 4 049 630 | 3 428 068 | 3 970 209 | 3 820 542 |
| WhenNeeded/ShorterTerminal | 3 940 547 | 3 909 674 | 3 499 273 | 3 830 253 | 3 873 476 |
| ByClass/HighBit | 12 212 054 | 10 098 012 | 11 763 206 | 10 018 591 | 12 156 190 |
| ByClass/ShorterTerminal | 16 570 472 | 10 308 018 | 16 078 739 | 10 228 597 | 16 469 648 |

Sur chaque ligne, BestThenSplit économise 79 421 reconstructions face à
SplitDecoding, avec 77 918 gains stricts et 119 444 égalités. Le choix pendant
la découverte demande 2 031 835 consultations du deuxième emplacement.

Avec ByClass et ShorterTerminal, BestPrefix bat SplitDecoding sur 147 443
graphes et perd sur 734. Sur la chaîne à 4 096 sommets avec tous les retours,
il reconstruit 12 638 207 ports contre 6 470 770 pour SplitDecoding et
6 470 769 pour BestThenSplit. La fréquence des gains ne détermine donc pas
le total. BestThenSplit dépasse Shared sur 28 379 cas de cette ligne.
Le choix par défaut reste Shared. Les nouvelles variantes étendent l'enum
publique, les consommateurs utilisant un match exhaustif doivent les traiter.
