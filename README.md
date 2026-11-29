# FEP — Algèbre de Friction, d’Écho et de Phase

Auteur : **ZEKRITI TAREK**.

Projet autonome de recherche mathématique. Objectif : découvrir les propriétés intrinsèques singulières de FEP. Aucune intégration applicative externe.

## Version courante : 1.0 (FEP 6.0)

- Manuel : [`docs/FEP_6.0_manuel_de_reference.pdf`](docs/FEP_6.0_manuel_de_reference.pdf) (source dans `docs/source/`).
- Nouveautés : voir [`CHANGELOG.md`](CHANGELOG.md).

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

## Reproductibilité FEP 5.0

```sh
python3 verification/FEP_5.0_verification.py
python3 verification/FEP_5.0_ch14_verification.py
```

Les sorties historiques sont dans `results/`. Les tests finis ne remplacent pas les démonstrations. Le manuel scientifique unique est dans `docs/`, sans listings de programmes. Les scripts historiques sont conservés sans modification.
