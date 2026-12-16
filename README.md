# FEP — Algèbre de Friction, d’Écho et de Phase

Auteur : **ZEKRITI TAREK**.

Projet autonome de recherche mathématique. Objectif : découvrir les propriétés intrinsèques singulières de FEP. Aucune intégration applicative externe.

## Version courante : 1.0 (FEP 6.0), niveau 1

- [Manuel cumulatif de niveau 1](docs/FEP_Release_1.0_Niveau_1_manuel.pdf) (49 pages) : les 44 pages antérieures sont conservées ; les pages 45 à 49 forment le chapitre 22, [Reconstruction d’un parenthésage par interrogations de phase](research/reconstruction/CONSOLIDATION_P0.md).
- [Annexe non normative : Métriques des mots de M_K](docs/FEP_P0_annexe_metriques.pdf) (10 pages), [source A1–A14](research/boolean/CONSOLIDATION_P0_WORD_METRICS.md).
- [Guide de lecture de la consolidation P0](docs/FEP_NIVEAU1_LECTURE_P0.md) : distinction des trois objets, exemple et limites.

### Niveau 0

- Manuel : [`docs/FEP_6.0_manuel_de_reference.pdf`](docs/FEP_6.0_manuel_de_reference.pdf) (source dans `docs/source/`).
- Nouveautés : voir [`CHANGELOG.md`](CHANGELOG.md).

## Reconstruction active de graphes : contrôleur Rust borné

Le [modèle de sondage actif](research/reconstruction/graphes/README.md) reconstruit
la partie accessible d'un graphe fini statique, avec ports ordonnés, cycles et
partages. Le [noyau Rust réutilisable](research/reconstruction/graphes/probe.rs)
ajoute des routes compactes, des masques limités aux candidats encore possibles,
des budgets inclusifs et des erreurs de transport explicites. La
[note du 14 décembre 2026](research/reconstruction/graphes/BOUNDED_CONTROLLER.md)
prouve la mémoire structurelle linéaire et précise les hypothèses du transport.

Le [certificat](results/reconstruction/graph_probe_bounded.json) vérifie
197 118 graphes, dont 196 730 exhaustivement jusqu'à quatre sommets, et un
cycle de 4 096 sommets. Sur ce corpus, le nombre de lectures reste identique à
la variante mutualisée précédente ; les écritures passent de 1 088 504 à
1 015 482. Les 983 040 combinaisons adverses vérifient les limites et les
compteurs ; elles ne certifient pas la stabilité d'une sonde réelle.

```sh
rustc --edition=2021 -O -D warnings verification/reconstruction/verify_graph_probe_bounded.rs -o /tmp/fep-probe-bounded
/tmp/fep-probe-bounded
```

### Conserver les marques entre passes de décodage

Le mode `ResetPolicy::WhenNeeded` conserve les marques lorsque tous les
ensembles de candidats encore ambigus sont déjà non marqués. Il supprime ainsi
des remises à zéro en gardant les mêmes lectures, écritures et chemins que le
mode `EveryPass`. L'appel explicite est
`reconstruct_with_reset_policy(root_count, probe, limits, ResetPolicy::WhenNeeded)`.
La [preuve et le protocole de vérification](research/reconstruction/graphes/PERSISTENT_MARKS.md)
précisent l'invariant de marquage et le nombre exact de remises à zéro.
Le [certificat dédié](results/reconstruction/graph_probe_persistent.json) exécute
les deux modes sur 197 125 graphes : les remises à zéro passent de 487 490 à
420 397 (**-13,76 %**), avec les mêmes lectures, écritures et traversées de
ports. Le cycle de 4 096 sommets passe de 13 à 2 remises à zéro.

```sh
rustc --edition=2021 -O -D warnings -C overflow-checks=yes verification/reconstruction/verify_graph_probe_persistent.rs -o /tmp/fep-probe-persistent
/tmp/fep-probe-persistent
```

### Faire avancer séparément les classes de candidats

Le mode `ResetPolicy::ByClass` traite les classes encore non marquées avant
la prochaine remise à zéro globale. Les classes dont la dernière réponse vaut
3 attendent cet effacement uniquement si elles restent ambiguës. Ce découpage
conserve les mêmes lectures, écritures et chemins, avec leurs multiplicités,
mais change leur ordre. Le nombre de remises à zéro ne dépasse jamais celui
de `WhenNeeded` sous les hypothèses du modèle statique.

La [preuve et la formule exacte](research/reconstruction/graphes/CLASS_DECODING.md)
reposent sur une frontière de préfixes disjoints. Les budgets et erreurs de
transport restent contrôlés avant chaque appel ; l'ordre différent peut
changer le préfixe exécuté lorsqu'une limite ou une erreur interrompt le travail.
Le [certificat dédié](results/reconstruction/graph_probe_classes.json) compare
les deux politiques sur 197 235 graphes et vérifie les limites, les fautes et
les réponses adverses. Les remises à zéro passent de 421 260 à 421 059 sur
l'ensemble du corpus. Sur 96 chaînes synthétiques avec plusieurs retours,
elles passent de 754 à 621 ; sur la chaîne témoin à une racine, 4 096 sommets
et 4 106 arcs, elles passent de 13 à 3. Ces résultats comptent des opérations
et ne constituent pas une mesure de temps sur du matériel réel.

```sh
rustc --edition=2021 -O -D warnings -C overflow-checks=yes verification/reconstruction/verify_graph_probe_classes.rs -o /tmp/fep-probe-classes
/tmp/fep-probe-classes
```

### Réutiliser les préfixes des chemins préparés

Le [cache local de routes](research/reconstruction/graphes/ROUTE_CACHE.md)
conserve le préfixe commun avec la commande précédente et ne reconstruit que
le suffixe différent. Il s'applique automatiquement aux trois politiques,
avec les mêmes commandes dans le même ordre. Les compteurs `PreparationStats`
distinguent ce travail local des traversées demandées au transport.

Le [certificat](results/reconstruction/graph_probe_route_cache.json) compare
197 158 graphes sous les trois politiques à la version historique sans cache,
soit 591 474 comparaisons. Les traces ordonnées sont comparées exactement sur
591 459 exécutions. Sur le cycle de 4 096 sommets, la préparation reconstruit
57 344 éléments de chemin au lieu de 33 603 584 ; les traversées demandées
restent à 33 603 584. Ce résultat porte sur les éléments reconstruits,
sans mesure de durée ou d'énergie.

```sh
rustc --edition=2021 -O -D warnings -C overflow-checks=yes verification/reconstruction/verify_graph_probe_route_cache.rs -o /tmp/fep-probe-route-cache
/tmp/fep-probe-route-cache
```

### Raccourcir les écritures qui terminent le décodage

L'option `MarkPolicy::ShorterTerminal` choisit le représentant au chemin le
plus court lorsqu'une classe entière ne contient plus que deux candidats.
Le contrôleur inverse alors l'interprétation de la phase pour restituer le
même indice. Elle s'emploie avec les trois politiques de remise à zéro via
`reconstruct_with_policies(root_count, probe, limits, reset_policy, mark_policy)`.
Les API précédentes conservent `MarkPolicy::HighBit` et leurs certificats.

La [preuve](research/reconstruction/graphes/TERMINAL_MARKS.md) conserve les
routes lues, l'ordre des types d'opérations et les nombres de lectures,
d'écritures et de remises à zéro. Seules certaines routes d'écriture sont
raccourcies. Le gain total est au plus `floor(n²/4)` traversées demandées,
borne atteinte pour les puissances de deux par une chaîne dont le dernier
sommet possède un port vers chacun des sommets. Le résultat concerne les
parcours demandés au transport ; les compteurs du cache local peuvent évoluer
dans les deux sens.

Le [certificat](results/reconstruction/graph_probe_terminal_marks.json) compare
197 362 cas de graphes sous les trois politiques, avec 592 077 traces complètes
et neuf comparaisons de grands cas sans stockage intégral des traces. Sur la
chaîne à 4 096 sommets avec tous les retours, les parcours demandés passent de
297 780 224 à 293 585 920, soit 4 194 304 parcours évités, avec les mêmes
61 440 lectures, 28 672 écritures et 13 remises à zéro. Le gain de routage
peut s'accompagner d'un travail accru du cache local ; aucune accélération
temporelle n'est déduite de ces comptes.

```sh
rustc --edition=2021 -O -D warnings -C overflow-checks=yes verification/reconstruction/verify_graph_probe_terminal_marks.rs -o /tmp/fep-probe-terminal-marks
/tmp/fep-probe-terminal-marks
```

### Séparer les routes de lecture et d’écriture pendant le décodage

Le [cache séparé](research/reconstruction/graphes/SPLIT_CACHE.md) conserve le
dernier chemin lu pendant les écritures. Avec `ByClass` et `ShorterTerminal`,
les ports reconstruits sur le corpus passent de 16 570 472 à 10 308 018.
Un seul grand graphe explique la majeure partie de ce gain. Le cache partagé
reste le choix par défaut. Les deux modes demandent les mêmes parcours à la sonde.

### Sélection du meilleur préfixe

[BestPrefix et BestThenSplit](research/reconstruction/graphes/BEST_PREFIX.md)
utilisent deux chemins dès la découverte. Pour les ports reconstruits,
le premier garantit la borne du cache partagé et le second celle du cache
séparé, commande par commande. Le choix reste explicite. Le coût des
consultations supplémentaires est documenté dans le certificat.

### Temps CPU et allocations des quatre caches

Le [banc Rust](research/reconstruction/graphes/CACHE_BENCH.md) mesure les
quatre politiques avec phases enregistrées et parcours en mémoire. Sur les
deux chaînes alternées, BestPrefix diminue le temps CPU avec parcours dans
36 paires sur 36. Sur l’étoile, il l’augmente dans les 36 paires. Ces mesures
locales restent distinctes des certificats déterministes.

### Limiter les recherches secondaires inutiles

[Guarded](research/reconstruction/graphes/GUARDED.md) laisse les demandes
courtes au cache principal. Sur un chemin profond, la variante essaie au plus
une profondeur secondaire et suspend six occasions après un échec. La borne
de reconstruction face à Shared est conservée. Le choix reste explicite.

### Expiration du chemin secondaire

[Expiring](research/reconstruction/graphes/EXPIRING.md) écarte les chemins
trop courts pour être réutilisés et restitue les vecteurs secondaires après
inactivité. Sur fanout512, le pic demandé revient de 187 136 à 146 176 octets.
Les réallocations peuvent augmenter sur les bras alternés.

### Durée de conservation adaptative

[AdaptiveLease](research/reconstruction/graphes/PREFIX_EXTENSION.md) réutilise
jusqu'à trois ports supplémentaires après confirmation du préfixe secondaire.
Sur 180 graphes à deux bras, la politique reconstruit moins de ports dans
177 cas et autant dans trois cas face à Expiring. Les consultations secondaires
augmentent dans 33 cas. Shared reste le choix par défaut.

Les [filtres expérimentaux par ancêtre](research/reconstruction/graphes/BRANCH_FILTER.md)
étendent le [filtre de racine](research/reconstruction/graphes/LOOKUP_AUDIT.md).
La version sans filtre
reste le défaut au vu des temps CPU mesurés.

La [suspension expérimentale à pas constant](research/reconstruction/graphes/STRIDE_BACKOFF.md)
évite 11 790 consultations sur 120 580 dans le banc de 306 graphes.
La CI compare huit configurations. Les [compteurs de suspension](results/reconstruction/pause_audit.csv)
attribuent 4 083 recherches évitées à une longueur insuffisante et 7 707 à
un préfixe divergent. La suspension vérifie la
longueur et, si nécessaire, le grand-parent du point de contrôle.
Ce calcul à la demande préserve les réutilisations sur le banc.
Elle reste désactivée par défaut. L’option supplémentaire `direct_window`
limite les contrôles de préfixe non concluants à pas constant. Son effet
sur le temps CPU reste expérimental.

Le [traitement des routes courtes](research/reconstruction/graphes/SHALLOW_CACHE.md)
peut réécrire en place un ou deux ports quand la réserve et le délai
de réadmission sont inactifs. Cette option de recherche reste désactivée
par défaut. La variante `shallow_run` attend huit commandes courtes
consécutives avant de permettre cette réécriture. La CI compare aussi
cinq tailles de graphes en étoile.

## Reproductibilité FEP 6.0

Python 3.10+ et un compilateur C (GCC, entiers 128 bits), sans dépendances tierces :

```sh
python3 verification/FEP_6.0_verification.py
gcc -O2 -o spectre verification/FEP_6.0_spectre.c
./spectre 4 2 64     # sigma_4, K = 2..64
./spectre 5 2 92     # sigma_5, K = 2..92 (quelques minutes)
./spectre 6 2 48     # sigma_6, K = 2..48 (plus long)
```

Sorties de référence : `results/FEP_6.0_*.txt`.

## Reproductibilité du niveau 1

```sh
python3 verification/FEP_6.0_niveau1_spectre.py                       # chapitre 15
python3 verification/FEP_6.0_niveau1_voies/controle_theoreme_15_1.py  # 531 cas, K = 2..60, n = 6..14
python3 verification/FEP_6.0_niveau1_voies/dual.py                    # 16.7
python3 verification/FEP_6.0_niveau1_voies/ident.py                   # 16.5
pip install z3-solver && python3 verification/FEP_6.0_niveau1_voies/smt_sigma.py 7 1 15 13   # 16.2 (n, parité, K min, |Sp| visé)
gcc -O2 -o aspec verification/FEP_6.0_niveau1_voies/aspec.c && ./aspec 6 4 134 5000000      # 16.1, s_n
```

Sorties : `results/FEP_6.0_niveau1_spectre.txt` et `results/FEP_6.0_niveau1_voies/`.

## Reproductibilité FEP 5.0

```sh
python3 verification/FEP_5.0_verification.py
python3 verification/FEP_5.0_ch14_verification.py
```

Les sorties historiques sont dans `results/`. Les tests finis ne remplacent pas les démonstrations. Le manuel scientifique unique est dans `docs/`, sans listings de programmes. Les scripts historiques sont conservés sans modification.

## Monoïdes de transition — chapitre 17 (source scientifique)

La classification impaire et l'obstruction de rang maximal pour K pair sont démontrées dans [`docs/source/FEP_niveau1_chapitre17.md`](docs/source/FEP_niveau1_chapitre17.md). La source reste à intégrer au PDF cumulatif (chapitres 1 à 16), avec le résultat K=4 de la PR #6.

```sh
python3 verification/FEP_6.0_monoides/verify_ch17.py
```

Les résultats bruts sont dans `results/FEP_6.0_monoides/verify_ch17.txt`. Aucune loi de FEP n'est modifiée.

## Monoïdes impairs — chapitre 18 (source scientifique)

[Caractérisation et cardinal exact par rang](docs/source/FEP_niveau1_chapitre18.md) pour tout K impair ≥ 5, groupes locaux de tous ordres 1 à K−2, croissance asymptotique et représentation compacte. Le cas pair général reste ouvert. PDF cumulatif non modifié.

```sh
python3 verification/FEP_6.0_monoides/verify_odd_ranks.py
```

## Monoïdes pairs : rang K−3

[Classification universelle (DA)](docs/source/FEP_niveau1_rang_K_moins_3.md) pour tout K pair≥12 : 42K transformations, 7K images, multiplicité noyau-image 1. Borne K−4 pour les groupes locaux. La conjecture P est réfutée (voir plus bas).

```sh
python3 verification/FEP_6.0_monoides/verify_even_rank3.py
```

## Monoïdes pairs : rang K−4

[Cycles de deux paires de trous](docs/source/FEP_niveau1_rang_K_moins_4.md) : théorème analytique pour les images séparées, maximum global K−4 pour K≥18 et K=2 mod 8 (avec la borne DA de la PR #13). Dénombrements exacts K=12..64, conjectures polynomiales et histogrammes selon K mod 8. P et le cas pair général restent ouverts. Source pour le manuel unique, PDF inchangé.

### Rang K−4 : classification complète (DA)

[Preuve complète et certificat affine](docs/source/FEP_niveau1_rang_K_moins_4_complet.md) : pour tout K pair≥16, dénombrements N, J et histogrammes H/G du rang K−4 démontrés. Les 54 types de noyaux et 47 types d'images exceptionnels sont traités symboliquement pour K≥128 ; les 56 modules plus petits sont contrôlés exactement. Les autres rangs pairs restent ouverts. Reproduction : `python3 verification/FEP_6.0_monoides/verify_rank4_count.py`. PDF cumulatif inchangé.

## Antiassociativité universelle et reconstruction des histoires (D)

[Preuve par sous-magma ternaire et branche droite](docs/source/FEP_niveau1_antiassociativite_universelle.md) : conjecture 10.3 résolue pour tout K≥4, n≥2 ; reconstruction adaptative O(n log n), famille fixe de 2^(n−2)−1 interrogations. 13 834 reconstructions exhaustives et 480 contrôles supplémentaires. La notion classique est la dissociativité complète. Reproduction : `python3 verification/FEP_6.0_niveau1_voies/verify_antiassoc_universal.py`. Source du manuel unique ; PDF cumulatif inchangé.

## Modules signés et limite entière (proposition d'extension)

[Extension signée et stabilisation exacte](docs/source/FEP_niveau1_modules_signes_et_limite.md) : modules entiers non nuls via |K|, K=0 et limites locales ±∞ sur Z. Lemme des planchers, extension du noyau, dissociativité et monoïde entier. Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_signed_modules.js`. Référentiel officiel et PDF inchangés.

## Modules non entiers : cycles à pas unitaire (extension D/V)

[Registre engendré et dynamique exacte](docs/source/FEP_niveau1_modules_non_entiers_pas_unitaire.md) : pour |K|=p/q réduit, p phases ; pour K irrationnel, registre dense dénombrable. Classification des bassins et cycles de période 2, alternance des régimes pour 0<|K|<1, témoin exact (π−3, π−4) pour K=π. 269575 orbites rationnelles et 2808 témoins dans (3,4) contrôlés. Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_noninteger_fixed_step.js`. Extension non normative ; relecture et qualification distante ouvertes. Note postérieure au registre de consolidation PR60, à intégrer lors de sa prochaine actualisation.

## Modules non entiers : spectre fonctionnel et exception ternaire (D/V)

[Signature des préfixes et classification](docs/source/FEP_niveau1_spectre_modules_non_entiers.md) : dissociativité complète pour **tout K irrationnel** (dont π), et pour p≥2n−1 en rationnel réduit |K|=p/q ; toute arité si 0<frac(1/|K|)≤1/4 ou p=4. En trois phases et q≡2 mod 3, spectre exact floor(2^n/3) (n≥2), première identité à cinq feuilles. 1 302 224 paires rationnelles et 101 415 paires à π séparées ; contrôles exhaustifs complémentaires. Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_noninteger_spectrum.js`. Extension non normative ; relecture et qualification distante ouvertes. Note postérieure au registre PR60.

## Modules réels : rigidité, copies réciproques de π et frontières rationnelles (D/V)

[Classification des isomorphismes et stabilité finie](docs/source/FEP_niveau1_rigidite_modules_reels.md) : le paramètre intrinsèque de phase est α=frac(1/|K|), récupérable par le nombre de changements de direction ; tout morphisme surjectif à cible non triviale dans cette famille est un isomorphisme. Les modules π/(1+jπ), j≥1, sont sous 1 et exactement isomorphes à π, y compris pour les lois complètes prolongées par z/|K|. Pour un calcul borné, les décisions discrètes sont constantes entre des frontières rationnelles de dénominateur ≤4S²LD. 7 830 744 comparaisons de tables, 392 836 applications entre petits registres, 12 436 820 comparaisons de décisions scalaires par cellules. Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_noninteger_module_rigidity.js`. Extension non normative ; relecture et qualification distante ouvertes. Note postérieure au registre PR60.

## Modules réels : simplicité et sous-magmas répulsifs (D/V)

[Congruences et quotients](docs/source/FEP_niveau1_congruences_modules_reels.md) : tout registre irrationnel et tout rationnel de numérateur réduit p≥5 est simple ; exceptions p=1..4 entièrement classifiées. En régime répulsif les seuls sous-magmas non vides sont les singletons, les paires antipodales et le registre entier. 26 620 congruences principales, 130 157 418 contrôles de translations, 121 337 sous-ensembles et 22 476 partitions contrôlés. Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_real_phase_congruences.js`. Extension non normative ; relecture et qualification distante ouvertes. Note postérieure au registre PR60.

## Modules premiers et super-premiers

[Stabilisateurs de rotation et critère de primalité](docs/source/FEP_niveau1_modules_premiers.md) : dénombrement exact des points fixes par rang et diviseur en module impair, récupération du plus petit facteur premier, congruences et distribution des orbites. Aucun effet spécifique aux super-premiers démontré. Reproduction : `node verification/FEP_6.0_monoides/verify_prime_symmetries.js`. PDF cumulatif inchangé.

## Factorielles et super-premiers

[Filtration factorielle des symétries](docs/source/FEP_niveau1_filtration_factorielle.md) : centralisateurs croissants, cardinal exact en module impair, récupération de gcd(K,n!) par le rang minimal, seuils premier facteur et Kempner–Smarandache. Première exploration descriptive sur 198 super-premiers, sans effet spécifique établi. Reproduction : `node verification/FEP_6.0_monoides/verify_factorial_symmetries.js`. PDF cumulatif inchangé.

## Linéarisation tensorielle et jacobiateur

[Projecteurs factoriels et rang du jacobiateur](docs/source/FEP_niveau1_tensorisation_jacobi.md) : classification analytique du rang de l'associateur alterné sur Q pour tout module fini et de son image sur Z ; rigidité des différences tensorisées en module premier. Contrôles K=1..64. Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_tensor_jacobi.js`. Loi de phase et PDF inchangés.

## Séparation exacte au module 4 (D)

[Résolution de N4](docs/source/FEP_niveau1_separation_exacte_K4.md), conjecture de Claude (PR #18) : nu_n(4)=binom(n−1,2) ; reconstruction adaptative en au plus 2n−5 interrogations (n≥3), asymptotiquement optimale au premier ordre. Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_nu4_exact.js`. PDF cumulatif inchangé.

## Antiassociativité universelle : contre-vérification indépendante (V)

Le théorème est démontré dans la PR #16 (voir plus haut). Une seconde rédaction indépendante, faite en parallèle avec le même argument de sous-algèbre ternaire, fournit un contrôle séparé : 101 415 paires d'arbres séparées pour 23 valeurs de K.

```sh
python3 verification/FEP_6.0_antiassociativite_universelle/verify_antiassoc_universelle.py 8
```

## Monoïdes pairs : la conjecture P est fausse (V)

[Contre-exemples et cardinaux exacts](docs/source/FEP_niveau1_conjecture_P_refutee.md) : P échoue aux rangs K−5 et K−6 dès K = 16. |M_K| exact jusqu'à K = 22 par un programme dynamique noyau × image, recoupé par énumération directe. La conjecture révisée P′ est formulée. Les cardinaux prédits de la PR #12 sont corrigés.

```sh
g++ -O2 -std=c++17 -o even_rank_dp verification/FEP_6.0_monoides/even_rank_dp.cpp && ./even_rank_dp 18
```

## Information historique et nombre de séparation (V, D)

[Note](docs/source/FEP_niveau1_information_historique.md) : la dissociation « Catalan fonctionnel / spectre ponctuel borné » vaut pour toute loi antiassociative finie. Valeurs exactes de ν_n par MaxSAT pour n ≤ 8. La conjecture ν_n(4) = binom(n−1, 2) est désormais démontrée (PR #23) ; les valeurs pour l'implication restent des contrôles finis.

```sh
pip install python-sat && python3 verification/FEP_6.0_niveau1_information/nu_exact.py f4 8
```

## Reconstruction linéaire universelle et symétries tensorielles (D)

[Reconstruction adaptative et contrastes](docs/source/FEP_niveau1_reconstruction_lineaire_et_contrastes.md) : O(n) interrogations ternaires pour |K|≥5 et sur la droite entière ; rang des différences d'évaluations indépendant de la primalité et de la caractéristique ; symétrisation complète = moyenne au module 4, donc disparition de toutes les différences d'histoires. Trois vérificateurs exécutés indépendamment. PDF cumulatif inchangé.

## Composante tensorielle standard et profondeurs (D)

[Reconstruction dans la composante (n−1,1)](docs/source/FEP_niveau1_composante_standard.md) : tous les parenthésages restent distincts dans cette seule composante pour |K|≥4 et sur Z. Signature binomiale au module 4 et valuation de l'influence pour |K|≥5. Rang exact 2 pour |K|=4, |K|−1 pour les modules impairs≥5 ; bornes pour les pairs. Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_partial_symmetry_depth.js` et `node verification/FEP_6.0_niveau1_voies/verify_standard_component.js`. PDF cumulatif inchangé.

## Programme de recherche — représentations finies et arithmétique exacte

[Cinq axes de recherche](docs/source/FEP_niveau1_programme_representations_finies.md) : corps F₂, algèbre bipolaire, ensembles ternaires, algèbre modulaire et entiers bornés avec accumulateur élargi. Premières identités booléennes exactes et bornes arithmétiques ; poursuite des factorielles et super-premiers. Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_finite_arithmetic_foundations.js`. Lois et PDF inchangés.

## Congruences de phase et caractéristique 2 (D)

[Classification des congruences, jacobiateur sur tout corps et sommes de permutations](docs/source/FEP_niveau1_congruences_caracteristique_2.md) : simplicité pour |K|≥5 et sur Z, cinq congruences et décomposition en produit fibré ternaire pour K=4 ; obstruction aux réductions modulaires ; crochet de Lie en caractéristique 2 exactement pour les modules finis |K|≤4 ; rang du jacobiateur sur tout corps ; rang des sommes factorielles sur F₂. Vérificateur exécuté : `node verification/FEP_6.0_niveau1_voies/verify_modular_characteristic_congruences.js`. Noyau et PDF inchangés.

## Idéaux bilatères des linéarisations (D)

[Classification sur tout corps](docs/source/FEP_niveau1_ideaux_linearisation.md) : seuls 0,W,A pour |K|≥5 et sur Z, W²=W ; six idéaux pour K=4, idéal d'augmentation résoluble de longueur 2, plus grand idéal nilpotent de dimension 2 ; noyau commun des multiplications gauches non trivial exactement pour |K|≥5 congru à 2 modulo 4. 15 350 idéaux principaux contrôlés sur trois corps finis. Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_phase_ideals.js`. Lois et PDF inchangés.

## Extension contrôlée de l'accessibilité (D, dynamique proposée)

[Mobilité réversible des phases libres](docs/source/FEP_niveau1_extension_accessibilite.md) : les automorphismes diédraux seuls ne créent aucun noyau ; l'ajout conditionnel de déplacements vers une phase voisine libre donne tous les noyaux admissibles et toutes les images, une caractérisation exacte de l'accessibilité par raffinement des noyaux et un cardinal fermé. Deux noyaux auparavant inaccessibles au module 16 sont atteints par des chemins minimaux de 5 et 6 transitions, avec un seul déplacement ajouté chacun. Noyau FEP et PDF inchangés.

## Carrés et symétries linéaires des petits modules (D)

[Automorphismes, dérivations, idempotents et carrés nuls](docs/source/FEP_niveau1_carres_symetries_petits_modules.md) : classification des automorphismes et des dérivations de A₄ sur tout corps ; carrés nuls et idempotents comptés exactement pour K=4,5,6 sur toutes les extensions F₂ˢ, via les graphes C₅ et K₃,₃ aux modules 5 et 6. 370 032 carrés contrôlés. Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_small_module_squares_symmetries.js`. Lois et PDF inchangés.

## Rigidité infinitésimale et unités unilatérales (D)

[Classification des dérivations et noyaux associatifs](docs/source/FEP_niveau1_noyaux_associatifs_derivations.md) : pour |K|≥5 et sur Z, Der=0 et noyaux gauche et médian nuls, sur tout corps ; noyau droit caractérisé exactement par l'arithmétique du module et de la caractéristique, unités à droite en particulier selon K modulo 4 et 8 en caractéristique 2. 900 rangs de noyaux, 80 systèmes locaux de Leibniz contrôlés. Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_nuclei_derivations.js`. Lois et PDF inchangés.

## Filtration factorielle p-adique (D)

[Facteurs invariants et seuils de précision](docs/source/FEP_niveau1_valuation_factorielle.md) : diagonalisation entière des sommes de permutations, rang en toute caractéristique première, facteurs invariants exacts de leur évaluation au module 4. 203481 multisets contrôlés. Lois et PDF inchangés.

## Séparation par facteurs de Smith (D, V)

[Évaluations symétrisées](docs/source/FEP_niveau1_smith_parenthesages.md) : dernier facteur invariant n! pour tout arbre, classification à n=2, séparation exacte au module 6 dès n=3 et au module 9 à n=4. 48 matrices entières calculées. PDF inchangé.

## Classification de Smith ternaire

[Preuve universelle et vérification](docs/source/FEP_niveau1_smith_ternaire.md) : le module 6 est l'unique module K≥5 séparant les deux arbres ternaires par facteurs de Smith. 244 rangs exacts contrôlés.

## Moment de phase et arbre quaternaire équilibré (D)

[Classification de Smith et moment des arbres parfaits](docs/source/FEP_niveau1_smith_equilibre_moment.md) : les K−1 premiers facteurs divisent (n−1)! pour tout arbre ; rang K−1 à l'ordre premier p sur F_p. Moment circulaire exact de toute symétrisation d'un arbre parfait. Pour l'arbre quaternaire équilibré et K≥9, facteurs 1 (K−2 fois), gcd(K,6), 24 ; réseau image exactement décrit par somme et moment. 123395 colonnes, 74 rangs et 792 moments d'arbres parfaits contrôlés. Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_balanced_smith_moment.js`. Lois et PDF inchangés.

## Classification de Smith quaternaire complète (DA)

[Les cinq arbres, tous modules K≥4](docs/source/FEP_niveau1_smith_quaternaire_complet.md) : pour K≥9, facteurs 1 (K−1 fois),24 pour les quatre arbres non équilibrés ; 1 (K−2 fois),gcd(K,6),24 pour l'équilibré. Petits modules classifiés, trois profils au module 6. 74 675 colonnes, 200 rangs, 18 certificats affines universels et 108 relectures numériques. Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_quaternary_smith_complete.js`. Lois et PDF inchangés.

## Arbre parfait d'ordre 8 : torsion primaire (D)

[Classification impaire et borne binaire](docs/source/FEP_niveau1_smith_octaire_primaire.md) : pour K≥15, le quotient des contrastes G a composante impaire cyclique Z/gcd(K,315) ; composante binaire quotient de (Z/2)^(K−2) ⊕ Z/gcd(2K,16), et surjectant sur Z/gcd(K,16). Au plus un facteur binaire de G divisible par 4. Preuve par trois colonnes locales et relèvement polynomial ; 1 693 440 évaluations, 200 Smith locaux et 200 contrôles d'inclusion. Classification binaire totale ouverte. Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_octary_primary_smith.js`. Lois et PDF inchangés.

## Arbre parfait d'ordre 8 : classification intégrale K≥15 (DA)

[Résolution binaire et classification complète](docs/source/FEP_niveau1_smith_octaire_complet.md) : pour K≥15, facteurs 1 (K−2 fois), gcd(K,5040),40320 ; réseau image exactement décrit par augmentation et moment. Deux témoins antipodaux certifiés par arithmétique affine, somme de rotations paires supprimant le bit supplémentaire de la PR #37. 2 257 920 évaluations, 82 983 comparaisons certifiées, 50 Smith locaux. Petits modules K=4..14 et hauteurs supérieures ouverts. Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_octary_smith_complete.js`. Lois et PDF inchangés.

## Arbre parfait d'ordre 8 : petits modules et critère général (D/V)

[Classification K=4..14 et critère primaire à toute hauteur](docs/source/FEP_niveau1_smith_octaire_petits_critere_general.md) : classification octaire désormais complète, seuil minimal K_0(8)=13. Pour tout n=2^h, le réseau conjecturé est caractérisé par les rangs maximaux compatibles avec le moment sur F_p, p|(n−1)!, et seulement si K=2 mod 4 et 4|(n−1)!, un témoin de masse impaire 2 mod 4. Preuve par symétries diédriques du quotient cyclique ; récurrence exacte sur multisets. 497365 colonnes exhaustives, 1989460 tests d'appartenance, 44 Smith témoins indépendants. Conjecture des seuils pour n≥16 ouverte. Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_octary_small_and_rank_criterion.js`. Lois et PDF inchangés.

## Arbre parfait d'ordre 16 : composantes impaires (D/DA)

[Classification primaire impaire](docs/source/FEP_niveau1_smith_ordre16_impair.md) : pour p=5,7,11,13 et K≥15, et p=3 et K≥31, rang K−1−[p|K] et quotient primaire cyclique d'ordre gcd(K,p^v_p(15!)). Pour K≥31, G_impair=Z/gcd(K,638512875). Trois colonnes locales et un témoin antipodal certifié affine ; 20 recoupements indépendants par sous-ensembles, 490 PGCD cycliques. Composante binaire et petits modules ouverts. Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_perfect16_odd_primary.js`. Lois et PDF inchangés.

## Annulation binaire universelle des arbres parfaits (DA)

[Identité symbolique et réfutation de la conjecture des seuils](docs/source/FEP_niveau1_annulation_binaire_arbres_parfaits.md) : pour tout K≥4, B_h=E_T N_(2^h) est nul modulo 2 dès h=4 (sur Z dès h=3). Preuve par récurrence des fenêtres dans une algèbre commutative de carré nul, certificat formel indépendant du module. La conjecture PR #38 est réfutée à toute hauteur h≥4 ; résultats impairs et classifications des ordres inférieurs conservés. Borne v_2 des coefficients ≥2^(h−4) sur le cycle. 551138 produits symboliques et 230 recoupements indépendants. Valuations binaires exactes ouvertes. Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_perfect_binary_annihilation.js`. Lois et PDF inchangés.

## Augmentation nulle et propagation des valuations binaires (D/DA)

[Restriction aux contrastes et composition de blocs](docs/source/FEP_niveau1_augmentation_valuations_blocs.md) : à l'ordre 8, B_3 mod 2 s'annule sur W⊗8 pour K pair≥4, mais pas pour K impair≥21. Preuve symbolique et contre-exemple paramétré. Composition de blocs a_(h+r)≥2^r a_h+a_r, gain supplémentaire pour K pair si l'augmentation normalisée est paire ; bornes fermées asymptotiques n/15 (impair), n/14 (pair), n/7 (Z). Deux encadrements à l'ordre 16, valuation exacte ouverte. 106844 produits symboliques, 41 contre-exemples impairs et 156 recoupements pairs, 194 contrôles des suites de bornes. Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_binary_augmentation_and_block_valuation.js`. Lois et PDF inchangés.

## Puissances divisées et relèvement modulo 4 (D/DA)

[Valuations exactes et distinction pair/impair](docs/source/FEP_niveau1_puissances_divisees_mod4.md) : à l'ordre 16, a_4(K)=1 pour tout K impair≥21, a_4(K)≥2 pour tout K pair≥4 ; B_4 est divisible par 4 sur W⊗16 pour tous les cycles. Sur Z, a_3=1 exactement. Récurrence entière des fenêtres et certificat par puissances divisées ; bornes de valuation par blocs renforcées. 294226455 paires formelles et 13 recoupements indépendants. Modulo 8 pair, petits impairs et rangs divisés ouverts. Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_perfect_divided_power_mod4.js`. Lois et PDF inchangés.

## Ordre 16 : opérateurs divisés et classification impaire intégrale (D/DA)

[Classification des rangs divisés et valuation paire exacte](docs/source/FEP_niveau1_ordre16_operateurs_divises.md) : pour K impair≥15, a_4=1 et rang de B_4/2 modulo 2 = K−1 ; pour K=5,7,9,11,13 ce rang est nul. Pour K=2m≥24, a_4=2 et rang de B_4/4 ≥m−gcd(m,2). Pour K impair≥31, Smith (2 répété K−2 fois,2gcd(K,638512875),16!), réseau image exactement décrit par parité, augmentation et moment. Certificats affines et spécialisation exhaustive des 128 monômes modulo 4, trois vérificateurs exécutés. Rangs pairs exacts et petits modules non classifiés intégralement. Lois et PDF inchangés.

## Ordre 16 : symétrie antipodale universelle et rang pair exact (D/DA)

[Identités modulo 8 et rang du divisé](docs/source/FEP_niveau1_ordre16_symetrie_antipodale_mod8.md) : pour K=2m pair≥4, im(B_4/4 mod2) vérifie c_i=c_(i+m), somme du demi-cycle nulle ; égalité avec ce sous-espace et rang m−1 pour K≥24 ainsi que 16,20. Quotient polynomial pondéré, 2784 monômes résiduels tous d'exposant 3 en S ; B_4 divisible par 8 si au moins 14 feuilles sont de contraste. Borne renforcée par blocs, taux inférieur asymptotique 11n/80. Deux vérificateurs exécutés ; 712472965 paires formelles compatibles, 18883 signes affines certifiés. Petits modules et exposants binaires restants ouverts. Lois et PDF inchangés.

## Ordre 16 : seconde couche binaire et dernier facteur cyclique (D/DA)

[Classification des valuations intermédiaires](docs/source/FEP_niveau1_ordre16_seconde_couche_binaire.md) : pour K=2m≥24, valuations de G : 2 (m−1 fois),3 (m−1 fois),a avec max(3,min(v_2(K),11))≤a≤min(11,v_2(K)+2). Exact a=3 si K=2 mod 4 et a=11 si 2048|K. Smith complet pour ces cas dès K≥31. Contre-exemple affine modulo 16 à la symétrie antipodale supérieure, saturation du réseau, rotation triviale sur 8G_2 et relation de demi-cycle. Deux certificats entiers exécutés, 41222 signes affines et 1477121466 produits entiers. Réseau image exact pour K=2 mod 4, K≥34. Exposant restant et petits modules ouverts. Lois et PDF inchangés.

## Ordre 16 : moment renforcé et classification intégrale des grands cycles (D/DA)

[Moment modulo 4K et dernière valuation binaire](docs/source/FEP_niveau1_ordre16_moment_renforce.md) : pour tout K pair≥4, M(B_4(a))≡15! sum a_i mod 4K sur représentants canoniques, par annulation symbolique du terme de raccord modulo 4. Pour K pair≥24, a=min(11,v_2(K)+2), donc valuations binaires toutes déterminées. Smith intégral pour K=2m≥32 : 4 (m−1 fois), 8 (m−1 fois), 2^a gcd(K,638512875),16!. Réseau image exact par cinq congruences. Avec PR44, classification intégrale pour tout K≥31. Certificat 13403325 paires formelles et 16 recoupements entiers indépendants, 598219560 contributions. Petits modules et hauteurs supérieures ouverts. Lois et PDF inchangés.

## Ordre 16 : fermeture ternaire et petits modules pairs 16,20 (D/DA)

[Classification complémentaire](docs/source/FEP_niveau1_ordre16_fermeture_ternaire_petits_pairs.md) : les 16 rangs ternaires K=15..30 atteignent leur borne maximale ; G_impair=Z/gcd(K,638512875) pour tout K≥15. Certificats d'indice binaires K=16,20 : Smith respectifs (4 répété 7,8 répété 7,64,16!) et (4 répété 9,8 répété 9,80,16!). Classification entière pour tous K impairs≥15, pairs≥24, et 16,20. K=4 déjà traité par PR32 ; restent K=5..14,18,22. Deux vérificateurs exécutés, 28 recoupements indépendants, 775769078 contributions modulaires. Lois et PDF inchangés.

## Ordre 16 : seuil pair exact et fermeture intégrale dès K=15 (D/DA)

[Classification complémentaire des cycles pairs](docs/source/FEP_niveau1_ordre16_fermeture_K15_seuil_pair.md) : spécialisation exhaustive des 2784 monômes modulo 8 ; rang B_4/4 mod2 nul pour K pair≤14, égal à K/2−1 dès K pair≥16. Smith exact K18=(4 répété 8,8 répété 8,72,16!), K22=(4 répété 10,8 répété 10,88,16!). Avec PR44,47,48, classification intégrale et réseau image pour tout K≥15, sans exception. K4 traité PR32 ; seuls K5..14 ouverts. Deux vérificateurs exécutés, 88235648 tentatives de spécialisation, 195386840 contributions modulaires indépendantes. Lois et PDF inchangés.

## Recherche autonome jusqu'à l'ordre 32

[Moteur de recherche exacte, reprise et preuve de borne à l'ordre 32](docs/source/FEP_niveau1_recherche_autonome_ordre32.md) : tâches primaires ordre 16 K=5..14 et ordre 32 K=5..64, recherche de témoins et énumération exhaustive, checkpoints atomiques, preuve par égalité d'indices, relecture des témoins. B_5 divisible par 32 sur tout cycle pair et par 64 si K pair≤14 ; moment renforcé modulo 2^(2b)K. Qualification logique initiale réussie ; exécution physique et preuve universelle distinctes. Commande : `node research/order32/order32_runner.cjs selftest`.

## Laboratoire des états complets — priorité scientifique

[Programme, preuve de convergence et laboratoire](docs/source/FEP_niveau1_laboratoire_etats_complets.md). Recherche individuelle sur assemblage, écho, effacement et oubli ; profils exhaustifs hors saturation, graphes de dynamique et fibres d'information. Assemblage à entrée fixe : convergence en au plus LS+floor(K/2)+S pas (D, preuve à relire). 2365848 couples contrôlés (V). Checkpoints et oracle Python. Smith/ordre32 reste secondaire ; PR29 extension expérimentale ; aucune loi modifiée.

## Écho à entrée fixe : période exacte et retour scalaire

[Théorème et certificat](docs/source/FEP_niveau1_echo_retour_scalaire.md) : pour b fixé, tout cycle a période minimale d=lcm(K/gcd(K,theta_b),ord(sigma_b)), atteint en au plus 1+Sd pas. Mot décoré stationnaire après un pas, retour monotone de résilience, critère exact G(r)=r. Produit des gains <1 implique extinction de résilience. 788616 couples, 222656 retours contrôlés ; deux erreurs de vérificateur corrigées. Preuve à relire, aucune loi ni checkpoint modifié.

## Écho : sélection arithmétique sous polarité négative et seuil de survie

[Preuve et noyau scalaire exact](docs/source/FEP_niveau1_echo_polarite_survie.md) : pour une phase entrante d'ordre q>1, cycle positif sous polarité -1 possible seulement si q=2 mod4 ; somme alternée exacte, contraintes sur recouvrement et résilience. Pour L<=6, identité des mots stationnaires nécessaire. Calcul du bassin positif par seuil inverse et dichotomie du seuil entrant. 178878 orbites et 70092 seuils vérifiés. Aucune loi ni checkpoint modifié ; relecture et antériorité ouvertes.

## Fibres d'information : oubli temporel et effacement ciblé

[Formules exactes et comptage inverse](docs/source/FEP_niveau1_fibres_oubli_effacement.md) : fibres de F_d par formule binomiale, image exacte et emboîtement des partitions, fibres de l'effacement par DP préfixe/perte. 13936 fibres d'oubli et 2681992 fibres d'effacement comparées aux sorties directes sur cinq profils. BigInt ; aucune loi ni checkpoint modifié. Relecture indépendante et antériorité ouvertes.

## Oubli : quotient observationnel de l'assemblage et horizon de récupération

[Preuve et moteur](docs/source/FEP_niveau1_oubli_utilite_assemblage.md) : les translations droites d'assemblage sont exactement classifiées par les évidences admissibles ordonnées et phase/polarité (classe inactive unique). La signature originelle est décodable depuis F_d(b) et d pour tout b si et seulement si d<tau, soit d<=249 au profil officiel. Cela n'implique pas l'invariance de la sortie effective, ni la protection de l'écho et de l'effacement. 3524716 comparaisons et 23116 oublis vérifiés ; lois et checkpoints inchangés.

## Confirmation et oubli : équilibre exact hors saturation

[Preuve et moteur de calendriers](docs/source/FEP_niveau1_consolidation_oubli_equilibre.md) : secteur de confirmation complète alignée ; critères nécessaires et suffisants de protection et d'équilibre périodique des forces et de la résilience. Profil officiel : cinq confirmations à évidence 334 sur trois occurrences, oubli 80,80,80,90,90, cycle exact 500→504→508→512→506→500, pic 596. Domaine initial sans saturation [250,903] par coordonnée. 353788 contrôles scalaires/loi et 320030 contrôles supplémentaires de non-saturation. Lois et checkpoints inchangés ; relecture et qualification distante ouvertes.

## Robustesse des occurrences : rang, friction et plafond d'évidence

[Preuves et certificats exacts](docs/source/FEP_niveau1_robustesse_occurrences.md) : rang d'une résidente 1+A_i+C_i, minimum exact de résilience après assemblage, rétention universelle sous plafond E>=tau si et seulement si h_i>=E (symbole absent). Protection après oubli : force et résilience minimales >=tau+d. 3176088 comparaisons de sorties, 5758728 contrôles de rang, 67152 garanties et 12700 minima. Lois et checkpoints inchangés ; relecture indépendante ouverte.

## Fibres de l'écho : comptage inverse exact

[Preuves et moteur](docs/source/FEP_niveau1_fibres_echo.md) : phase/polarité inversibles pour entrée droite connue, facteurs de force, préimages scalaires et DP pondérée sur appariement ordinal/LCS. 2681992 fibres confrontées aux sorties directes, 37800 contrôles scalaires, 2960 contrôles de masse ; profil officiel B36,L6,K8,S1000. Une sortie à 999 peut avoir un antécédent unique contre 91 à 1000. Lois et checkpoints inchangés ; relecture indépendante et qualification distante ouvertes.

## Fibres de l'assemblage

[Preuve et comptage exact](docs/source/FEP_niveau1_fibres_assemblage.md) : masques de rétention, regroupement des symboles absents, frontière de sélection et facteurs de forces, inverse de résilience et initialisation. 788616 fibres contrôlées exhaustivement, 1584 masses et 1546 inverses scalaires. Les quatre transformations disposent de compteurs inverses ; lois et checkpoints inchangés.

## Sous-magmas des modules réels et rang de génération (D/V)

[Classification complète](docs/source/FEP_niveau1_sous_magmas_modules_reels.md) : h=floor(1/(2α))+1 en régime attractif, h=1 en régime répulsif. Les seuls sous-magmas propres non vides sont les intervalles d'indices de longueur ≤h et les paires antipodales. Le rang de génération est 2 pour les irrationnels, avec les exceptions rationnelles α=1/p (rang 3, sauf p=4 : rang 4). À π, {0,1} est fermé, {0,2} engendre le registre dense infini. [Figure de propagation](docs/figures/FEP_generation_pi.svg). 242 674 sous-ensembles, 52 806 couples et 9 234 fermetures vérifiés exactement. Extension expérimentale, revue et qualification distante ouvertes.

## Croissance synchrone et fronts de génération (D/V)

[Théorème et récurrence exacte](docs/source/FEP_niveau1_croissance_synchrone_modules_reels.md) : tout couple initial sur le relèvement entier engendre deux intervalles symétriques, puis éventuellement un intervalle. Pour le couple minimal attractif {0,h}, r=floor(1/α)+1 et 1/α non entier, jonction à τ=r−h+floor(h/2) ; après jonction, cardinal 2t+h+1−2e avec e∈{0,1} caractérisé par une frontière rationnelle. [Figure des trois régimes](docs/figures/FEP_croissance_synchrone.svg). 1 423 profils, 12 502 rondes de formule fermée, 83 720 rondes de récurrence générale et 31 130 242 produits relevés contrôlés. Extension expérimentale, revue et qualification distante ouvertes.

## Saturation et singularités réciproques (D/V)

[Théorèmes et preuves](docs/source/FEP_niveau1_saturation_singularites_reciproques.md) : pour le couple minimal attractif de PR69, τ=ceil(3 floor(1/α)/4) et ατ→3/4. En registre rationnel α=q/p réduit, q≥2, saturation exacte à max(τ,ceil((p−h−1+2e)/2)). Près de M=1/N par en dessous, (1/N−M)τ→3/(4N²), mais K→0 n'impose aucune limite. Sous la mesure uniforme en M dans une cellule réciproque, conditionnellement à l'attraction, queue exacte (2N+1)/(N L_T+1), L_T=floor(4(T−1)/3)+1 ; espérance infinie. [Planche vectorielle](docs/figures/FEP_singularites_reciproques.svg). 2 384 profils, 334 211 169 produits et 171 612 contrôles de seuils. Extension expérimentale, revue et qualification distante ouvertes.

## Arithmétique des délais rationnels (D/V)

[Théorèmes et preuves](docs/source/FEP_niveau1_statistiques_delais_rationnels.md) : pour α=q/p réduit, 2≤q<p/2, saturation à la jonction si et seulement si q=2 ou (p,q)=(7,3). Sur les profils primitifs p≤P, comptage exact des queues par Möbius, τ_max=ceil(3 floor((P−1)/2)/4), E[τ]=(3/2) log P+O(1), E[h]=log P+O(1) ; moments s>1 sur l'échelle P^(s−1). [Planche vectorielle](docs/figures/FEP_statistiques_delais_rationnels.svg). 158 459 profils et 762 seuils contrôlés par les formules certifiées de PR69–70 ; pas de rejeu exhaustif des produits à cette taille. Extension expérimentale, revue et qualification distante ouvertes.

## Loi extrême et transition d'échelles (D/V)

[Théorèmes et preuves](docs/source/FEP_niveau1_loi_delais_extremes.md) : limite de P·Pr(τ/P≥x) égale à H(x)=(2π²/3) Σ_(q≥2) (φ(q)/q) max(0,1−4qx/3), affine par morceaux, seuils 3/(4q). Loi conditionnelle des q et des temps joints sur les rayons de pente (2q−1)/3 ; pour T→∞, T=o(P), T·Pr(τ≥T)→3/2. Transformée de Mellin retrouvant les constantes zêta des moments de PR71. [Planche vectorielle](docs/figures/FEP_loi_delais_extremes.svg). 845 723 profils cumulés, 635 746 à P=2048, 300 seuils, 1 234 fibres et bornes exactes. Contrôles sur formules qualifiées, non sur tous les produits. Relecture indépendante et rejeu distant requis.

## Reconstruction arithmétique par la courbure (D/V)

[Théorèmes et preuves](docs/source/FEP_niveau1_reconstruction_arithmetique_delais.md) : H''=(8π²/9) Σ_(q≥2) φ(q) δ_(3/(4q)). Avec G(t)=tH(3/(4t))/(2π²/3), φ(n)=n Δ²G(n). Stabilité sous erreur absolue <π²/(12n²), reconstruction de μ, et inversion exacte par trois comptages finis à un seuil commun, sans connaître φ ni μ pour choisir les coupures. Transformée de Mellin prolongée à Re(s)>0, pôle simple en s=1 de résidu 3/2. [Planche vectorielle](docs/figures/FEP_reconstruction_arithmetique_delais.svg). 511 totients et valeurs de Möbius, deux calendriers finis de 511 reconstructions, 4 599 bornes et 1 104 comptages directs. Grandes coupures évaluées par inclusion-exclusion ; aucune revendication de gain de complexité ni de résultat sur l'hypothèse de Riemann. Relecture indépendante et rejeu distant requis.

## Inversion multiplicative à seuil fixe (D/V)

[Théorèmes et preuves](docs/source/FEP_niveau1_inversion_multiplicative_delais.md) : après correction du bord q=1, a_L=μ*b_L avec b_L(p)=floor((p−1)/L). Reconstruction triangulaire à coupure (L+1)N, un compte cumulé par entier ou deux comptes consécutifs. Pour T=L=3, coupure 4N, signature J(p)=6a_3(p)−2φ(p)=(μ*χ_3)(p) pour p>3, critère exact de nullité et amplitude multiplicative ; série L(s,χ_3)/ζ(s). Le seuil L=2 fournit déjà une lecture directe des totients. [Planche vectorielle](docs/figures/FEP_inversion_multiplicative.svg). 16 384 reconstructions de μ et φ chacune, 20 964 946 visites de couples candidats, 65 536 signatures et contrôles de facteurs. Pas de revendication de gain de complexité ni de factorisation. Relecture indépendante et rejeu distant requis.

## Projections cyclotomiques des comptages FEP (D/V)

[Théorèmes et preuves](docs/source/FEP_niveau1_projections_caracteres_dirichlet.md) : les coupures α<j/m sont observables par la calibration des directions C_m. Les résidus corrigés R_j=jφ−ma_(m,j) se projettent sur les caractères de Dirichlet, avec décomposition exacte par secteurs de pgcd. Tout caractère primitif impair donne J_χ=μ*χ et série L(s,χ)/ζ(s) ; les caractères pairs non principaux s'annulent dans cette projection. Modulo 4, seuil auparavant absent de τ seul, J_4=4a_(4,1)−φ pour p>4. Pour m premier impair, rang (m−1)/2 des résidus centrés. [Planche vectorielle](docs/figures/FEP_projections_caracteres.svg). 14 modules, 967 381 coupures, 46 080 projections, 21 248 annulations paires, 23 296 contrôles par factorisation. Calcul cyclotomique exact. Relecture indépendante et rejeu distant requis.

## Observables quadratiques et restitution des caractères pairs (D/V)

[Théorèmes et preuves](docs/source/FEP_niveau1_observables_quadratiques_caracteres.md) : le moment pondéré des profils permet d'extraire le noyau pair K_m(r)=r(r−m) par convolution avec ν(n)=nμ(n). Chaque caractère primitif pair donne S_χ=ν*χ, puis J_χ=φ*S_χ=μ*χ. Les canaux linéaire et quadratique couvrent ensemble tous les caractères primitifs non principaux ; pour m premier impair, leurs dimensions complémentaires totalisent m−2. [Planche vectorielle](docs/figures/FEP_observables_quadratiques.svg). Banc exact : 30 modules, dix groupes non cycliques, 322 caractères, 99 primitifs pairs à coefficient non nul, 61 824 projections, 19 008 restitutions. Sources classiques NIST DLMF ; aucune revendication sur les zéros des fonctions L. Relecture indépendante et rejeu distant requis.

## Hiérarchie des observables de Bernoulli (D/V)

[Théorèmes et preuves](docs/source/FEP_niveau1_hierarchie_observables_bernoulli.md) : pour n≥2, r=n−1, les moments primitifs jusqu'à r extraient le noyau périodique m^n B_n par convolution avec ν_r(d)=d^r μ(d). La projection primitive compatible donne S_(r,χ)=ν_r*χ, de série L(s,χ)/ζ(s−r) pour Re(s)>r+1. Les signatures sont liées par convolution : elles ne constituent pas une infinité d'invariants indépendants. [Planche vectorielle](docs/figures/FEP_hierarchie_bernoulli.svg). Banc BigInt : 22 modules, 178 caractères, degrés 2..8, 372 coefficients compatibles non nuls, 79 744 extractions, 23 808 restitutions. Relecture indépendante et rejeu distant requis.

## Identifiabilité locale des caractères (D/V)

[Théorèmes et preuves](docs/source/FEP_niveau1_identifiabilite_locale_caracteres.md) : à p fixé, les signatures d'ordre supérieur sont bloquées si un carré de premier divisant m divise p ; sinon l'équivalence locale est la coïncidence sur les premiers de p ne divisant pas m. Reconstruction par D=2^ω(u) ordres compatibles via Vandermonde, ou séparation à un seul ordre suffisant r≥rad(p) ceil(log₂(φ(m)D)). [Planche vectorielle](docs/figures/FEP_identifiabilite_locale.svg). Banc BigInt : 434 caractères primitifs, 618 496 comparaisons, 414 240 identités de reconstruction ; aucune collision des 585 955 paires localement distinctes dans ce domaine fini ; la conjecture générale est réfutée en B.22. Relecture indépendante et rejeu distant requis.

## Collision au premier ordre supérieur (D/V)

[Contre-exemple exact et classification](docs/source/FEP_niveau1_collisions_premier_ordre.md) : deux caractères primitifs pairs modulo 34081, avec p=30, ont la même signature normalisée à r=1 (−24), mais diffèrent à r=3. La conjecture de séparation universelle au premier ordre de PR78 est réfutée ; les théorèmes de reconstruction restent valides. Pour les restrictions locales réelles, un seul ordre suffit sur au plus deux premiers unitaires ; pour trois premiers a<b<c, la collision de module équivaut à (b^r−a^r)(c^r−a^r)=a^(2r)−1 et l'égalité signée impose une condition de parité. [Planche vectorielle](docs/figures/FEP_collision_premier_ordre.svg). 62 sommes de diviseurs, 31 différences, 2 300 triplets, 24 400 évaluations de signes. Onze collisions abstraites détectées, dont le triplet (2,3,5) réalisé par un certificat primitif pair. Relecture indépendante et rejeu distant requis.

## Fusions : synchronisation, noyau de l'écho, enroulement, échelle booléenne (D/DA/V)

[Théorèmes et preuves](docs/source/FEP_niveau1_fusions_premiers_resultats.md) : le plus court mot de réinitialisation de M_K vaut exactement ⌊K/2⌋ (borne de Černý (K−1)²) ; le facteur de phase de l'écho est le noyau SimHash / arc-cosinus d'ordre 0, de spectre exact, défini positif pour K impair et de rang K/2+1 pour K pair ; l'automate cellulaire x_i ← f_K(x_i, voisin) conserve l'enroulement pour K impair ; le problème du mot de M_K est dans AC⁰ pour K≤4, dans ACC⁰ mais hors de tout AC⁰[p^k] pour K≥5 (K impair, K pair ≤22 ; cas pair général partiel). Lois inchangées.

```sh
python3 verification/fusions/verify_fusions.py   # environ 3 s
```

## Consolidation éditoriale du manuel unique

**Partie IV intégrée (4 décembre 2026).** Le [manuel cumulatif](docs/FEP_Release_1.0_Niveau_1_manuel.pdf) passe de 32 à 44 pages. Les pages 1 à 32 sont inchangées ; les pages 33 à 44 forment la partie IV, « L’algèbre complète » ([source](docs/source/FEP_niveau1_partie4.src.html)) : chapitre 19, dynamique et information à entrée fixe (PR #51 à #59) ; chapitre 20, le monoïde de l’état complet n’est pas résoluble (PR #81) ; chapitre 21, calcul booléen natif, piste close (PR #82). Chaque énoncé porte son origine (hérité / propre à FEP) et son statut (preuve analytique, preuve assistée, vérification finie, conjecture). La relecture indépendante est dans [verification/relecture_independante/](verification/relecture_independante/) : noyau Python réécrit depuis le manuel 6.0, identique au noyau du laboratoire sur 8 045 976 couples, puis contrôle exhaustif des énoncés. Les chapitres 17 et 18 restent réservés aux monoïdes de $f_K$. L’édition à 32 pages est conservée dans `docs/archive/` pour les constructeurs candidats ci-dessous ; la synthèse candidate A est remplacée par la partie IV.

Deux parties thématiques candidates préservent les 32 pages des chapitres 1–16 : [A — Conservation et dynamique](docs/source/FEP_niveau1_conservation.src.html), synthèse des neuf notes PR51–59 ; [B — Modules réels](docs/source/FEP_niveau1_modules_reels.src.html), synthèse expérimentale des dix-sept notes, dont PR61–65 et les développements jusqu'à la réfutation de la conjecture de séparation au premier ordre. Le [registre des sources par blob](docs/source/consolidation_manifest.json) recense 73 sources : 3 de la base, 9 synthèses A, 17 synthèses B, 40 restant à examiner, 2 chapitres réservés et 2 extensions à séparer du noyau. Les chapitres 17–18 demeurent réservés aux monoïdes.

Le constructeur `docs/source/build_consolidated_candidate.py` utilise PyMuPDF 1.26.7, sans Poppler ni navigateur, et vérifie les empreintes des sources, les marqueurs textuels et la conservation pixel à pixel de la base. Il produit un PDF cumulatif candidat, les aperçus des pages ajoutées et un rapport SHA-256 dans un dossier de sortie distinct. Le manuel normatif reste inchangé jusqu'à qualification et revue éditoriale de l'ensemble.

```sh
python3 -m venv /tmp/fep-pdf-env
/tmp/fep-pdf-env/bin/python -m pip install --only-binary=:all: --no-deps PyMuPDF==1.26.7
/tmp/fep-pdf-env/bin/python docs/source/build_consolidated_candidate.py /tmp/fep-manual-candidate
```

### Édition cumulative documentaire exhaustive

Le constructeur `docs/source/build_integral_candidate.py` est une seconde voie, destinée à intégrer toutes les sources sans perdre les preuves : base historique inchangée, chapitres 17 et 18, synthèses A/B, puis textes intégraux des 68 autres notes, classés par famille scientifique. Le PDF unique comporte une nouvelle couverture, un sommaire paginé, des signets et les 73 fichiers sources originaux embarqués. Les 26 sources déjà synthétisées sont également reproduites en texte intégral. Le contrôle échoue en cas de source absente du registre, d'empreinte périmée, de perte de texte rendu, de régression visuelle des 32 pages historiques ou de différence entre les pièces jointes et les sources Git. Les notations originales sont conservées ; les glyphes non restituables sont signalés explicitement. Les statuts scientifiques ne sont pas promus et l'harmonisation éditoriale reste une tâche distincte.

```sh
/tmp/fep-pdf-env/bin/python docs/source/build_integral_candidate.py /tmp/fep-manual-integral
```

Le registre initial conserve les statuts de la synthèse partielle pour traçabilité ; le rapport `coverage.json` de la génération intégrale donne la couverture et les pages physiques de chaque source. Ne pas remplacer le PDF normatif par un candidat non qualifié.
