# CI scientifique FEP

Extrait de la PR #84 (scission du 04/12/2026) : seule la partie « tests automatiques » est reprise ici.

- `.github/workflows/fep-required-ci.yml` : contrôle requis `fep-required-ci` (ruleset « FEP mandatory CI » sur `main`).
- `ci/replay.py` rejoue tous les certificats enregistrés dans `ci/fep-replays.json` et compare les JSON octet pour octet (forme canonique).
- Seuls le source et le PDF de **FEP 6.0 release 1.0** sont gelés (`docs/source/FEP_6.0_manuel.src.html`, `docs/FEP_6.0_manuel_de_reference.pdf`). Le reste de `docs/`, dont le manuel cumulatif niveau 1, reste modifiable pour les PR d'intégration.
- Âge minimal d'une PR : 1 h avant que le contrôle passe.

Gouvernance : pas d'auto-merge (les scripts `enable_pr_auto_merge.py` et l'activation d'auto-merge de la PR #84 ne sont pas repris). Fusion manuelle par l'auteur après relecture ; 3 PR par jour au plus.

Tout nouveau vérificateur placé dans `verification/boolean/` ou `verification/transition_monoid/` doit être enregistré dans le manifeste, sinon la CI échoue.
