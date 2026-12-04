# Annexe — constructions de type circuit sur le noyau FEP (hors manuel)

Statut : **annexe de recherche, hors manuel, non normative.** Extraite de la PR #84 lors de sa scission (04/12/2026). Elle n'entre pas dans le manuel cumulatif et n'en conditionne aucun chapitre.

## Pourquoi une annexe

Ces travaux compilent des constructions classiques de conception de circuits (algèbre booléenne vectorielle, routage entre voies, rétention cadencée, rétroaction, couplage croisé à deux voies) sur la porte native à quatre opérations établie en #82. Les preuves et les certificats sont corrects au sens où ils se rejouent exactement, mais :

- les notions (multiplexage, additionneurs, routage, bistabilité) sont héritées de l'ingénierie des circuits ; la part propre à FEP se limite à leur réalisation par ⊕, ⊗, ⊖ et F_d ;
- la décision du 30/11/2026 fixe FEP comme **algèbre autonome**, sans architecture neuronale. Le vocabulaire a donc été neutralisé lors de l'extraction : « inhibition mutuelle » → « couplage soustractif croisé », « mémoire » → « rétention », « horloge » → « compteur de phase », « registre » → « état », « activation » → « déclenchement ». Les énoncés mathématiques sont inchangés.

Les pistes de cette annexe sont **gelées** : aucun développement supplémentaire sans décision de l'auteur.

## Contenu

| Fichier | Sujet | Origine dans #84 |
|---|---|---|
| EXTENSION_ARITHMETIQUE.md | additionneurs, préfixes optimisés | EXTENSION_ARITHMETIQUE.md |
| ECHO_MULTICANAL.md | écho sur plusieurs voies d'un même état | ECHO_MULTICANAL.md |
| ALGEBRE_VECTORIELLE.md | algèbre booléenne voie par voie, sentinelle | ALGEBRE_VECTORIELLE.md |
| ROUTAGE_TRANSVERSAL.md | transferts entre voies, conversions motif/phase/polarité | ROUTAGE_TRANSVERSAL.md |
| PHASE_CONSOLIDATION_OUBLI.md | rétention adressée par la phase | PHASE_CONSOLIDATION_OUBLI.md |
| CAPTURE_PHASE_ATTRACTEURS.md | capture de phase, orbites forcées | CAPTURE_PHASE_ATTRACTEURS.md |
| COMPTEUR_PHASE_RETENTION_MULTIPLEXEE.md | compteur de phase, rafraîchissement multiplexé | HORLOGE_MEMOIRE_MULTIPLEXEE.md |
| RETENTION_RETROACTION.md | rétention conditionnelle, cycles de rétroaction | MEMOIRE_RETROACTION.md |
| BASSINS_COUPLAGE_CROISE.md | classification des attracteurs à deux voies | BASSINS_INHIBITION_MUTUELLE.md |

La PR #83 (additionneurs natifs, déjà fusionnée, `research/boolean/ARITHMETIQUE.md`) relève du même genre. Elle reste à son emplacement pour ne pas casser la CI, mais elle est rattachée à cette annexe et n'entre pas dans le manuel.

## Ce qui pourrait remonter dans l'algèbre

Deux résultats portent sur la dynamique propre de F_d et de ⊕ plutôt que sur une construction de circuit, et pourraient être repris plus tard, sur décision de l'auteur, dans la piste « consolidation / oubli » :
- la loi d'extinction périodique sous oubli F_d (PHASE_CONSOLIDATION_OUBLI.md, §§2–4) ;
- la capture de phase sous impulsions répétées (CAPTURE_PHASE_ATTRACTEURS.md, §§1–3).

## Reproduction

    python3 -B verification/annexe_circuits/replay_annexe.py

Rejoue les 17 vérificateurs et compare chaque sortie au certificat de `results/annexe_circuits/` en forme canonique (`ANNEXE_CIRCUITS_PASS`, environ 30 s). Les fichiers de vérification et de résultats ont été renommés (`clocked_memory` → `clocked_retention`, `feedback_memory` → `feedback_retention`, `mutual_basins` → `cross_coupling_basins`) ; leur contenu est celui de #84, octet pour octet. Ces vérificateurs ne font pas partie de la CI requise.
