# Relecture indépendante — partie IV du manuel (4 décembre 2026)

Relecture des PR #51 à #59, #81 et #82 avant leur intégration au manuel cumulatif (chapitres 19 à 21).

| Programme | Rôle | Durée |
|---|---|---|
| `fep_noyau.py` | noyau FEP 6.0 (⊕, ⊗, ⊖, F_d) réécrit en Python depuis le seul texte du manuel, §§1–4 | — |
| `croise_js.py` | compare ce noyau au noyau JS du laboratoire (`research/full_state/full_state_core.cjs`) sur 5 profils exhaustifs : 8 045 976 couples | ~30 s |
| `relecture_51_59.py` | contrôle exhaustif des énoncés de #51 à #59 sur 6 profils, dont 3 nouveaux ; compare les comptages inverses de fibres (#54, #58, #59) au comptage direct | ~70 s |
| `relecture_81_82.py` | sélectivité, fusions, transpositions, rétraction et groupe S_7 effectif sur E entier (#81) ; XOR, NOT et gabarit à quatre opérations (#82) | ~5 s |

Dépendances : Python 3.10+, Node 18+ (pour lire les noyaux JS à comparer). Aucune bibliothèque tierce.

```sh
python3 verification/relecture_independante/croise_js.py       # CROISEMENT_JS_PASS
python3 verification/relecture_independante/relecture_51_59.py # RELECTURE_51_59_PASS
python3 verification/relecture_independante/relecture_81_82.py # RELECTURE_81_82_PASS
```

Le noyau Python n'importe aucun code du dépôt ; seuls `dump_js.cjs` et `dump_fibres.cjs` chargent les modules JS, pour les comparer. Les vérifications finies confirment les énoncés sur les profils testés et ne remplacent pas les démonstrations. Résultat : aucun désaccord trouvé.
