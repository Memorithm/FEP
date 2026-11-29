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
