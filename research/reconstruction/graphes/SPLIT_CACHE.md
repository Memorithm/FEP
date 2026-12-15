# Deux chemins de travail pendant le décodage

Une lecture profonde, une écriture courte puis une autre lecture profonde
peuvent obliger le [cache partagé](ROUTE_CACHE.md) à reconstruire deux fois
un long préfixe. Pour conserver le chemin lu pendant les écritures, appeler
[le contrôleur](probe.rs) avec cette option.

```rust
let result = reconstruct_with_cache(
    root_count, probe, limits, ResetPolicy::ByClass,
    MarkPolicy::ShorterTerminal, CachePolicy::SplitDecoding,
);
```

Les autres entrées conservent `CachePolicy::Shared`. La découverte partage
toujours un seul chemin entre lecture et écriture. Au début du décodage, ce
chemin devient celui des lectures et le chemin des écritures est vide.

## Invariant et coût

Pour chaque emplacement, le vecteur d'accès contient la racine et un accès
par port du chemin matérialisé. Un changement d'opération échange ensemble
le chemin et son vecteur d'accès, sans copier leurs éléments. Le suffixe
temporaire commun est vidé avant chaque recherche. Une remise à zéro modifie
les marques mais conserve les chemins structurels, y compris les demandes
dont le dernier port était absent.

Par récurrence, l'emplacement choisi avant chaque demande contient le dernier
chemin de son flux ou est vide. En remontant depuis l'accès demandé, le premier
accès identique à même profondeur détermine le plus long préfixe commun,
car un accès enfant fixe le représentant parent et le port. Le contrôleur
conserve ce préfixe puis ajoute le suffixe dans l'ordre direct. Il présente
donc la même route à la sonde quel que soit l'emplacement initial.
À réponses et pannes identiques pour les mêmes commandes, l'état de décodage
et la commande suivante coïncident par induction. Les limites sont imputées
avant toute permutation. Une commande refusée ne change aucun emplacement.
Une commande acceptée qui échoue au transport est comptée dans les deux modes.

Pour une demande de profondeur d, avec un préfixe de longueur p dans
l'emplacement choisi (zéro si les racines diffèrent), le nombre de ports
reconstruits vaut d − p. Le gain signé du mode séparé est donc la somme
des différences de longueurs de préfixes, séparé moins partagé. Une écriture
peut perdre le préfixe de la lecture précédente. Aucun signe n'est garanti.

À profondeur maximale D, chaque emplacement contient au plus D ports et
D + 1 accès. Le suffixe commun contient au plus D + 1 accès. Ces bornes
portent sur les longueurs logiques, hors capacités réservées. Le compteur
`max_cached_nodes` mesure le plus grand chemin individuel. La comparaison
pour `unchanged_routes` précède la permutation et reste celle de deux
demandes consécutives, même entre flux distincts.

## Résultats reproductibles

Le [vérificateur](../../../verification/reconstruction/verify_graph_probe_split_cache.rs)
reprend les 197 362 graphes du [certificat terminal](TERMINAL_MARKS.md).
Chaque ligne du [certificat](../../../results/reconstruction/graph_probe_split_cache.json)
compare les deux caches. Les deux dernières colonnes comptent les graphes
où le mode séparé reconstruit strictement moins ou davantage de ports.

| Remises à zéro | Marques | Partagé | Séparé | Moins | Davantage |
|---|---|---:|---:|---:|---:|
| EveryPass | HighBit | 3 879 399 | 4 049 630 | 3 032 | 143 511 |
| EveryPass | ShorterTerminal | 3 940 547 | 3 909 674 | 52 162 | 62 540 |
| WhenNeeded | HighBit | 3 879 399 | 4 049 630 | 3 032 | 143 511 |
| WhenNeeded | ShorterTerminal | 3 940 547 | 3 909 674 | 52 162 | 62 540 |
| ByClass | HighBit | 12 212 054 | 10 098 012 | 4 575 | 146 105 |
| ByClass | ShorterTerminal | 16 570 472 | 10 308 018 | 72 102 | 41 901 |

Dans la dernière ligne, la chaîne de 4 096 sommets avec tous les retours
passe de 12 642 303 à 6 470 770 ports reconstruits. Elle fournit à elle
seule 6 171 533 des 6 262 454 ports économisés. Hors de ce cas, les totaux
sont 3 928 169 et 3 837 248. Ces compteurs ne mesurent ni la durée ni la
mémoire physique.

L'oracle compte la découverte sur le graphe accessible (une remise à zéro,
une lecture par racine et par arête, une écriture et un port absent par
sommet). Il compare directement les vecteurs de ports de chaque flux.
Les 1 184 172 comparaisons contrôlent graphes, témoins, marques finales,
histogrammes d'écritures, budgets et préparation. Les 18 comparaisons à
4 096 sommets omettent le stockage de la trace complète. Les autres comparent
aussi chaque commande et réponse. Les 4 214 comparaisons supplémentaires
couvrent budgets d'appels et de parcours, pannes de transport et phases
invalides sur trois graphes, pour les six combinaisons.

```sh
rustc --edition=2021 -O -D warnings -C overflow-checks=yes verification/reconstruction/verify_graph_probe_split_cache.rs -o /tmp/fep-split
/tmp/fep-split
```
