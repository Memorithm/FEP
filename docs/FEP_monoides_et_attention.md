# FEP : monoïdes de transition, suivi d'état et piste « attention »

Note de recherche, 30 novembre 2026. Version complète et discussion : document « FEP → attention : proposition de recherche » (Claude Docs).

## Résumé

- **Architecture d'attention FEP : non retenue.** Chaque mécanisme de ⊕ (mémoire bornée à L slots, admission par seuil, renforcement, éviction, phase) a un équivalent publié (H2O/TOVA, DeltaNet, Titans, RoPE / RNN linéaires complexes). Le prototype différentiable ne gagne sur aucune tâche (voir plus bas).
- **Décision (30 novembre)** : FEP reste une algèbre autonome ; pas d'intégration dans SML-GENIUS pour l'instant ; les relaxations différentiables restent hors du noyau officiel.
- **Direction retenue** : le monoïde de transition de la loi de phase f_K (proposé comme chapitre 17).

## Monoïde de transition de f_K

T_b(a) = f_K(a, b) = a + u_K(b − a), et M_K = ⟨T_b : b ∈ Z/KZ⟩.

| K | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|
| \|M_K\| | 4 | 9 | 281 | 1 549 | 7 946 | 31 577 | 173 782 | 554 771 | 3 403 379 |
| apériodique | oui | oui | non | non | non | non | non | non | non |

Résultats :

1. **Tous les sous-groupes de M_K sont cycliques.** Chaque T_b préserve l'orientation circulaire (vérifié K ≤ 22) ; un groupe agit donc par rotations sur son image. Argument dû à GPT 6.2, dans le cadre de Higgins–Vernitski (2022) sur les transformations préservant l'orientation.
2. **K impair ≥ 5 : le plus grand groupe est Z_{K−2}.** Borne : chaque T_b a une image de taille K − 2. Construction : avec s = (K − 1)/2, le mot b_j = j·s mod K (j = 0, …, K − 1) agit par x ↦ x + 1 sur {2, …, K − 1} (et 0, 1 ↦ 2) ; vérifié pour tout K impair de 5 à 201 (`family.py`). Une preuve écrite de la construction reste à rédiger.
3. **K pair : ouvert.** Ordre maximal d'un sous-groupe (`maxgroup.py`, recalcul indépendant des valeurs de GPT 6.2) :

| K | 6 | 8 | 10 | 12 | 14 | 16 | 18 | 20 | 22 |
|---|---|---|---|---|---|---|---|---|---|
| ordre max | 3 | 5 | 7 | 8 | 9 | 11 | 14 | 15 | 17 |

La conjecture « K − 3 » est fausse dès K = 12 ; des groupes d'ordre pair apparaissent (Z₈ pour K = 12, Z₁₄ pour K = 18).

4. **Parallélisation.** La non-associativité de ⊕ n'empêche pas le calcul parallèle : le pli x_t = T_{b_t}(x_{t−1}) se calcule par scan parallèle (Blelloch) sur les applications, associatives par composition, en travail O(K·N) et profondeur O(log N). Pour l'état ⊕ complet, il faudrait une représentation compacte des transformations.

## Suivi d'état (FEP-K)

Pour K ≥ 5, suivre la phase demande du comptage modulaire : FEP-K se place au niveau « soluble » de la hiérarchie StateBench (Petty, Merrill, Sabharwal, arXiv 2611.03094, 3 novembre 2026) ; K = 3, 4 au niveau « apériodique ». Selon ce même article, Gated DeltaNet à valeurs propres positives exprime tous les problèmes apériodiques. L'originalité de FEP-K est à établir par rapport à StateBench.

## Prototype neuronal (diagnostic seulement)

`verification/FEP_6.0_attention_prototype/fep_attn.py` (JAX, CPU) : 2 couches, d = 64, 2 500 pas, une graine, sans réglage.

| Modèle | f_K, K = 8, T = 64 | T = 256 | rappel associatif, 8 paires | 32 paires |
|---|---|---|---|---|
| GRU | 100 % | 100 % | 17 % | 3 % |
| Attention softmax + RoPE | 79 % | 54 % | 100 % | 8 % |
| SSM à porte réelle | 78 % | 76 % | 17 % | 8 % |
| SSM à phase | 81 % | 79 % | 1 % | 1 % |
| Mémoire FEP différentiable | 70 % | 63 % | 17 % | 8 % |

Ces chiffres excluent un avantage évident de la couche FEP ; ils ne prouvent pas qu'aucune variante ne fonctionnerait.

## Fichiers

- `verification/FEP_6.0_monoides/` : `monoid.py` (tailles, apériodicité), `groups.py` (groupes, résolubilité, K ≤ 9), `words.py` (mots réalisant les cycles), `family.py` (famille impaire, K ≤ 201), `maxgroup.py` (ordre maximal des sous-groupes, K ≤ 22).
- `results/FEP_6.0_monoides/` : sorties correspondantes.
- `verification/FEP_6.0_attention_prototype/` et `results/FEP_6.0_attention_prototype/` : prototype et résultats bruts (JSON lignes).
