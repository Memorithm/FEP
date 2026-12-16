"""Render the non-normative P0.2 Markdown; requires Pandoc, ReportLab and DejaVu."""
import argparse
from html import escape
import json
from pathlib import Path
import posixpath
import subprocess
from urllib.parse import urlsplit

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle, Preformatted,
)

ROOT = Path(__file__).resolve().parents[2]
SOURCE = "research/boolean/CONSOLIDATION_P0_WORD_METRICS.md"
PIN = "0b351ab97f9d66ea316b7993c27b23f066b1531c"
BLUE = colors.HexColor("#174864")
GRAY = colors.HexColor("#404955")


def inline(nodes):
    parts = []
    for node in nodes:
        kind, data = node["t"], node.get("c")
        if kind == "Str":
            parts.append(escape(data))
        elif kind in ("Space", "SoftBreak", "LineBreak"):
            parts.append(" ")
        elif kind == "Code":
            parts.append(escape(data[1]))
        elif kind == "Link":
            _, contents, (ref, _) = data
            url = urlsplit(ref)
            if not url.scheme:
                relative = posixpath.normpath(posixpath.join(posixpath.dirname(SOURCE), url.path))
                if relative.startswith("../"):
                    raise ValueError(f"Outside the repository: {ref}")
                ref = f"https://github.com/Memorithm/FEP/blob/{PIN}/{relative}"
                if url.fragment:
                    ref += "#" + url.fragment
            if urlsplit(ref).scheme != "https":
                raise ValueError(f"Unsupported link: {ref}")
            parts.append(f'<link href="{escape(ref, quote=True)}" color="#174864">{inline(contents)}</link>')
        else:
            raise ValueError(f"Unsupported inline: {kind}")
    return "".join(parts)


def render(out, fonts):
    for name, file in (("Serif", "DejaVuSerif.ttf"), ("Heading", "DejaVuSans-Bold.ttf"),
                       ("Mono", "DejaVuSansMono.ttf")):
        pdfmetrics.registerFont(TTFont(name, str(fonts / file)))
    content = json.loads(subprocess.check_output(
        ["pandoc", "-f", "markdown", "-t", "json", str(ROOT / SOURCE)]))["blocks"]
    document = SimpleDocTemplate(str(out), pagesize=A4, leftMargin=54, rightMargin=54,
                                 topMargin=55, bottomMargin=52, invariant=1, pageCompression=1,
                                 title="FEP 6.0 — Annexe P0.2 : Métriques des mots de M_K",
                                 author="ZEKRITI TAREK", subject="Manuel cumulatif de niveau 1, candidat non normatif")
    basic = ParagraphStyle("body", fontName="Serif", fontSize=11, leading=16, spaceAfter=8,
                           textColor=colors.HexColor("#202933"))
    title = ParagraphStyle("title", parent=basic, fontName="Heading", fontSize=23, leading=31,
                           textColor=BLUE, spaceAfter=14)
    heading = ParagraphStyle("heading", parent=basic, fontName="Heading", fontSize=15, leading=21,
                             textColor=BLUE, spaceBefore=8, spaceAfter=10, keepWithNext=True)
    code = ParagraphStyle("code", parent=basic, fontName="Mono", fontSize=10, leading=15,
                          leftIndent=12, textColor=BLUE)
    story, sections = [], 0
    for block in content:
        kind, data = block["t"], block["c"]
        if kind == "Header":
            level, _, raw = data
            if level == 2:
                if sections:
                    story.append(PageBreak())
                sections += 1
            story.append(Paragraph(inline(raw), title if level == 1 else heading))
        elif kind == "Para":
            story.append(Paragraph(inline(data), basic))
        elif kind == "CodeBlock":
            story.append(Preformatted(data[1], code, maxLineLength=68))
        elif kind == "BulletList":
            for item in data:
                for index, row in enumerate(item):
                    if row["t"] not in ("Plain", "Para"):
                        raise ValueError("Unexpected list item")
                    story.append(Paragraph(("• " if index == 0 else "") + inline(row["c"]), basic))
        elif kind == "Table":
            _, _, spec, head, bodies, foot = data
            if foot[1] or any(body[2] for body in bodies):
                raise ValueError("Unexpected table header or footer")
            rows = head[1] + [row for body in bodies for row in body[3]]
            values = []
            for _, row in rows:
                cells = []
                for _, _, rowspan, colspan, blocks in row:
                    if rowspan != 1 or colspan != 1:
                        raise ValueError("Unexpected table span")
                    cells.append(Paragraph("<br/>".join(inline(z["c"]) for z in blocks), basic))
                values.append(cells)
            table = Table(values, colWidths=[(A4[0] - 124) / len(spec)] * len(spec),
                          repeatRows=len(head[1]), hAlign="LEFT", splitByRow=0)
            table.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#E6F0F6")),
                                       ("LINEBELOW", (0, 0), (-1, 0), 0.6, BLUE),
                                       ("LINEBELOW", (0, 1), (-1, -1), 0.25, colors.HexColor("#CCD8E1")),
                                       ("VALIGN", (0, 0), (-1, -1), "TOP")]))
            story += [table, Spacer(1, 10)]
        else:
            raise ValueError(f"Unsupported block: {kind}")
    if sections != 9:
        raise ValueError("Expected the nine P0.2 sections")

    def page(canvas, doc):
        width, height = A4
        canvas.saveState()
        canvas.setStrokeColor(colors.HexColor("#CAD9E4"))
        canvas.line(54, height - 46, width - 54, height - 46)
        canvas.line(54, 43, width - 54, 43)
        canvas.setFillColor(BLUE)
        canvas.setFont("Heading", 8)
        canvas.drawString(54, height - 36, "FEP 6.0  /  RELEASE 1.0  /  NIVEAU 1")
        canvas.setFillColor(GRAY)
        canvas.setFont("Serif", 9)
        canvas.drawString(54, 29, "Annexe P0.2 · candidat non normatif")
        canvas.drawRightString(width - 54, 29, str(doc.page))
        canvas.restoreState()

    document.build(story, onFirstPage=page, onLaterPages=page)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", nargs="?", type=Path, default=ROOT / "docs/FEP_P0_annexe_metriques.pdf")
    parser.add_argument("--fonts", type=Path, default=Path("/usr/share/fonts/truetype/dejavu"))
    args = parser.parse_args()
    render(args.output, args.fonts)
