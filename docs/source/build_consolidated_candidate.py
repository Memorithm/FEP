#!/usr/bin/env python3
"""Build a cumulative editorial candidate without touching the normative PDF.
Requires PyMuPDF only; no Poppler, browser or privileged installation.
"""
import hashlib
import json
import re
import shutil
import sys
import tempfile
import unicodedata
from pathlib import Path

import pymupdf as fitz

BASE = Path(__file__).resolve().parents[2]


def require(condition, message):
    if not condition:
        raise SystemExit(message)


def blob(path):
    data = path.read_bytes()
    return hashlib.sha1(f'blob {len(data)}\0'.encode() + data).hexdigest()


def sha256(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def normalized(text):
    return ''.join(unicodedata.normalize('NFKC', text).split())


def raster(page, scale=1):
    pix = page.get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=False, annots=True)
    return (pix.width, pix.height, pix.n, hashlib.sha256(pix.samples).hexdigest())


def render_html(source, target, max_pages):
    html = source.read_text(encoding='utf-8')
    body = re.search(r'<body\b[^>]*>', html, re.IGNORECASE)
    require(body is not None, f'MISSING_BODY {source.name}')
    chunks = re.findall(r'<section\b[^>]*>.*?</section>', html[body.end():], re.IGNORECASE | re.DOTALL)
    require(chunks, f'MISSING_SECTIONS {source.name}')
    header = html[:body.end()]
    page_rect = fitz.paper_rect('a4')
    margin = 54
    area = page_rect + (margin, margin, -margin, -margin)
    count = 0
    writer = fitz.DocumentWriter(str(target))
    try:
        for chunk in chunks:
            story = fitz.Story(html=header + chunk + '</body></html>')
            more = True
            while more:
                require(count < max_pages, f'SECTION_PAGE_LIMIT {source.name}')
                device = writer.begin_page(page_rect)
                more, filled = story.place(area)
                require(fitz.Rect(filled).height > 0, f'NO_LAYOUT_PROGRESS {source.name}')
                story.draw(device)
                writer.end_page()
                count += 1
    finally:
        writer.close()
    return count


def build(base, out):
    manifest_path = base / 'docs/source/consolidation_manifest.json'
    manifest = json.loads(manifest_path.read_text(encoding='utf-8'))
    require(out != base and out != base/'docs' and base/'docs' not in out.parents,
            'output directory must be outside docs; reference PDF is immutable')
    out.mkdir(parents=True, exist_ok=True)
    for row in manifest['files']:
        require(blob(base/row['path']) == row['blob'], 'STALE_SOURCE ' + row['path'])
    pdf = base/manifest['base_pdf']['path']
    require(blob(pdf) == manifest['base_pdf']['blob'], 'BASE_PDF_MISMATCH')
    sections = manifest['candidate_sections']
    require(sections, 'NO_CANDIDATE_SECTIONS')
    dest = out / 'FEP_Release_1.0_Niveau_1_manuel_candidat.pdf'
    require(not dest.exists() or not dest.samefile(pdf), 'REFERENCE_OVERWRITE_REFUSED')
    with tempfile.TemporaryDirectory() as td:
        tmp = Path(td)
        preview = out/'preview'
        preview.mkdir(exist_ok=True)
        with fitz.open(str(pdf)) as original, fitz.open(str(pdf)) as candidate:
            n = len(original)
            require(n == manifest['base_pdf']['pages'], 'BASE_PAGE_COUNT_MISMATCH')
            original_rasters = [raster(p) for p in original]
            extra = 0
            details = []
            for i, spec in enumerate(sections):
                source = base/spec['path']
                require(blob(source) == spec['blob'], 'SECTION_SOURCE_MISMATCH ' + spec['path'])
                rendered = tmp/f'section-{i}.pdf'
                count = render_html(source, rendered, spec['max_pages'])
                require(spec['min_pages'] <= count <= spec['max_pages'],
                        'SECTION_PAGE_COUNT_UNEXPECTED ' + spec['path'] + ' ' + str(count))
                with fitz.open(str(rendered)) as supplement:
                    require(len(supplement) == count, 'SECTION_PAGE_COUNT_MISMATCH')
                    for p in supplement:
                        require(len(p.get_text().strip()) >= 100, 'SECTION_EMPTY_PAGE ' + spec['path'] + ' ' + str(p.number+1))
                    content = normalized(''.join(p.get_text() for p in supplement))
                    for marker in spec['markers']:
                        require(normalized(marker) in content, 'SECTION_MARKER_MISSING ' + marker)
                    candidate.insert_pdf(supplement)
                details.append({'path':spec['path'], 'first_page':n+extra+1, 'pages':count})
                extra += count
            require(len(candidate) == n + extra, 'MERGE_PAGE_COUNT_MISMATCH')
            candidate_path = tmp/'candidate.pdf'
            candidate.save(str(candidate_path), garbage=0, deflate=True)
        with fitz.open(str(candidate_path)) as result:
            require(len(result) == n+extra, 'FINAL_PAGE_COUNT_MISMATCH')
            for i in range(n):
                require(raster(result[i]) == original_rasters[i], 'BASE_VISUAL_REGRESSION ' + str(i+1))
            for i in range(n, n+extra):
                result[i].get_pixmap(matrix=fitz.Matrix(120/72,120/72), alpha=False, annots=True).save(str(preview/f'page-{i+1:03d}.png'))
        require(blob(pdf) == manifest['base_pdf']['blob'], 'BASE_CHANGED_DURING_BUILD')
        shutil.copyfile(candidate_path, dest)
        report = {'status':'PASS', 'candidate_only':True, 'renderer':'PyMuPDF Story '+fitz.__version__,
                  'base_pages':n, 'added_pages':extra, 'pages':n+extra, 'old_page_pixels_equal':n,
                  'sections':details, 'pdf_sha256':sha256(dest), 'pdf_file':dest.name,
                  'visual_review':'pending human inspection of appended page previews',
                  'editorial_review':'partial; chapters 17–18 and other source notes remain pending',
                  'manifest_sha256':sha256(manifest_path)}
        (out/'report.json').write_text(json.dumps(report,indent=2,ensure_ascii=False)+'\n',encoding='utf-8')
        print(json.dumps(report,ensure_ascii=False))
        return report


if __name__ == '__main__':
    require(len(sys.argv)==2, 'usage: build_consolidated_candidate.py OUTPUT_DIRECTORY')
    build(BASE, Path(sys.argv[1]).resolve())
