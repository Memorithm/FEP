# Source du manuel FEP 6.0

Le PDF `docs/FEP_6.0_manuel_de_reference.pdf` est produit à partir de `FEP_6.0_manuel.src.html`
(HTML + formules KaTeX), imprimé en A4 par Chromium.

```sh
npm install katex@0.16.11 playwright        # une fois
python3 docs/source/fill_tables.py > /tmp/fep6.html.in
node docs/source/render.js /tmp/fep6.html.in /tmp/fep6.html
node docs/source/pdf.js /tmp/fep6.html docs/FEP_6.0_manuel_de_reference.pdf
```

Polices attendues : Bitstream Charter (texte), Inter (titres), JetBrains Mono (code).

## Consolidation P0 — chapitre 22 (candidat non normatif)

Source du chapitre : [CONSOLIDATION_P0.md](../../research/reconstruction/CONSOLIDATION_P0.md). Le PDF cumulatif de 44 pages du commit `f0f2c262694f33535250e120fca842029c782be1` est conservé octet pour octet ; cinq pages et un signet sont ajoutés par une mise à jour incrémentale. La source et le PDF normatifs FEP 6.0 ne sont pas modifiés.

Reproduction sans dépendance (Node.js, historique Git disponible) :

```sh
git show f0f2c262694f33535250e120fca842029c782be1:docs/FEP_Release_1.0_Niveau_1_manuel.pdf > /tmp/fep-cumulatif-base.pdf
node docs/source/build_reconstruction_chapter.js append research/reconstruction/CONSOLIDATION_P0.md /tmp/fep-cumulatif-base.pdf /tmp/fep-cumulatif-p0.pdf
cmp /tmp/fep-cumulatif-p0.pdf docs/FEP_Release_1.0_Niveau_1_manuel.pdf
node verification/reconstruction/verify_p0_consolidation.js
```

Aperçu autonome des cinq pages : `node docs/source/build_reconstruction_chapter.js preview research/reconstruction/CONSOLIDATION_P0.md /tmp/fep-chapitre-22.pdf`. Le contrôle documentaire est enregistré dans `ci/fep-replays.json`. La relecture scientifique et l'acceptation restent réservées à Claude et à l'auteur.
