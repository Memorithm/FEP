#!/usr/bin/env python3
"""Ajoute la partie IV (chapitres 19 à 21) au manuel cumulatif niveau 1.

Usage (depuis la racine du dépôt, avec katex@0.16.11, playwright et pypdf) :
    node docs/source/render.js docs/source/FEP_niveau1_partie4.src.html /tmp/p4.html
    node docs/source/pdf16.js /tmp/p4.html /tmp/p4 0 "PARTIE IV — ALGÈBRE COMPLÈTE · CONSOLIDATION DU 04/12/2026"
    python3 docs/source/build_partie4.py /tmp/p4.body.pdf docs/archive/FEP_Release_1.0_Niveau_1_manuel_32p.pdf docs/FEP_Release_1.0_Niveau_1_manuel.pdf

BASE.pdf est docs/archive/FEP_Release_1.0_Niveau_1_manuel_32p.pdf, l’édition à 32 pages (blob cd552e5465408f1d1cef38f3ea87d4b5bf8eaa68), qui n'est pas modifiée :
ses pages sont recopiées telles quelles. FEP 6.0 release 1.0 (docs/FEP_6.0_manuel_de_reference.pdf) n'est pas touché.
"""
import subprocess, sys, tempfile, pathlib
from pypdf import PdfReader, PdfWriter

BASE_BLOB = "cd552e5465408f1d1cef38f3ea87d4b5bf8eaa68"
HERE = pathlib.Path(__file__).resolve().parent
CHAPITRES = [("Partie IV — L’algèbre complète", "CONSOLIDATION DU 4 D"),
             ("Chapitre 19 — Dynamique et information à entrée fixe", "PARTIE IV — CHAPITRE 19"),
             ("Chapitre 20 — Le monoïde de l’état complet n’est pas résoluble", "PARTIE IV — CHAPITRE 20"),
             ("Chapitre 21 — Calcul booléen natif (piste close)", "PARTIE IV — CHAPITRE 21"),
             ("Bilan de la partie IV", "BILAN DE LA PARTIE IV")]


def main(body, base, out):
    blob = subprocess.run(["git", "hash-object", base], check=True, capture_output=True, text=True).stdout.strip()
    if blob != BASE_BLOB:
        raise SystemExit(f"édition de base inattendue : {blob}")
    B = PdfReader(base)
    P = PdfReader(body)
    start = len(B.pages) + 1
    w = PdfWriter()
    w.append(B)                                   # pages et signets d'origine
    textes = [page.extract_text().upper() for page in P.pages]
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run(["node", str(HERE / "nums.js"), str(start), str(len(P.pages)), tmp + "/n"], check=True)
        for i, page in enumerate(P.pages):
            page.merge_page(PdfReader(f"{tmp}/n{i}.pdf").pages[0])
            w.add_page(page)
    # signets : première page de chaque chapitre de la partie IV
    for titre, cle in CHAPITRES:
        for i, txt in enumerate(textes):
            if cle in txt:
                w.add_outline_item(titre, len(B.pages) + i)
                break
    w.add_metadata({"/Title": "FEP Release 1.0 — Niveau 1 — manuel cumulatif (parties I à IV)",
                    "/Author": "ZEKRITI TAREK"})
    w.compress_identical_objects(remove_duplicates=True, remove_unreferenced=True)
    with open(out, "wb") as f:
        w.write(f)
    print("pages", len(B.pages), "+", len(P.pages), "=", len(B.pages) + len(P.pages))


if __name__ == "__main__":
    main(*sys.argv[1:4])
