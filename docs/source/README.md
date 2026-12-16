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

## Consolidation P0 du manuel cumulatif de niveau 1

Ces documents de relecture n'altèrent ni le HTML ni le PDF normatif.

- [Chapitre 22](../../research/reconstruction/CONSOLIDATION_P0.md) : ajout
  incrémental de cinq pages et d'un signet après les 44 pages intactes du PDF
  cumulatif, depuis la base `f0f2c262694f33535250e120fca842029c782be1`.
- [Annexe P0.2](../../research/boolean/CONSOLIDATION_P0_WORD_METRICS.md) :
  rendu séparé de dix pages. Il reprend uniquement A1–A14 et porte un rappel
  non normatif sur chaque page.

Reproduire le chapitre depuis l'historique Git :

```sh
git show f0f2c262694f33535250e120fca842029c782be1:docs/FEP_Release_1.0_Niveau_1_manuel.pdf > /tmp/fep-cumulatif-base.pdf
node docs/source/build_reconstruction_chapter.js append research/reconstruction/CONSOLIDATION_P0.md /tmp/fep-cumulatif-base.pdf /tmp/fep-cumulatif-p0.pdf
cmp /tmp/fep-cumulatif-p0.pdf docs/FEP_Release_1.0_Niveau_1_manuel.pdf
node verification/reconstruction/verify_p0_consolidation.js
```

Rendre l'annexe (Python, ReportLab, Pandoc, polices DejaVu) :

```sh
python3 docs/source/render_p0_annex.py /tmp/fep-annexe-p0.pdf
node verification/boolean/verify_p0_word_metrics_consolidation.js
```

Le deuxième vérificateur contrôle la provenance et les certificats attendus,
pas le rendu ni la relecture scientifique. Les deux vérificateurs sont
inscrits au manifeste des relectures. Validation et acceptation relèvent
toujours de la relecture indépendante puis de l'auteur.
