#!/usr/bin/env python3
"""Lossless documentary consolidation; preserves normative base and all notes.

No mathematical claim is upgraded. The verbatim sources are also embedded.
The printed Markdown/TeX notation is deliberately retained, apart from
heading markers and explicit escapes for unsupported Unicode glyphs.
"""
import hashlib
import json
import re
import sys
import tempfile
import unicodedata
from pathlib import Path
from collections import Counter

import pymupdf as fitz

from build_consolidated_candidate import BASE, blob, raster, render_html, require

TITLE = 'FEP 6.0 — Release 1.0 — Niveau 1'
PAGE = fitz.paper_rect('a4')
LEFT, RIGHT, TOP, BOTTOM = 49, PAGE.width - 49, 64, PAGE.height - 51
BODY_RECT = fitz.Rect(LEFT - 8, TOP - 20, RIGHT + 8, BOTTOM + 15)
FONTS = {'body':fitz.Font('tiro'), 'heading':fitz.Font('hebo')}
# Keep the original scientific labels and source-level numbering.
GROUPS = [
    'Chapitres 17 et 18 — Monoïdes de transition',
    'Spectres, parenthésages et reconstruction',
    'Monoïdes, modules et représentations finies',
    'Algèbre linéarisée et caractéristique 2',
    'Filtrations, valuations et facteurs de Smith',
    'Ordres supérieurs et arbres parfaits',
    'États complets, information et conservation',
    'Extensions expérimentales des modules et de l’accessibilité',
]


def group(row):
    name = Path(row['path']).stem.removeprefix('FEP_niveau1_')
    if name in ('chapitre17', 'chapitre18'):
        return 0
    if row['status'] in ('extension_a_separer_du_noyau', 'extension_synthese_candidate'):
        return 7
    if row['status'] == 'synthese_candidate':
        return 6
    if name.startswith(('antiassociativite','reconstruction','separation','rang_K','conjecture_P','information_historique')):
        return 1
    if name.startswith(('monoid','modules_premiers','programme_representations','positionnement')):
        return 2
    if name.startswith(('ordre16','recherche_autonome','annulation_binaire','augmentation_valuations')):
        return 5
    if name.startswith(('smith','filtration','valuation','puissances_divisees')):
        return 4
    return 3


def norm(s):
    return ''.join(unicodedata.normalize('NFC', s).split())


def digest(data):
    return hashlib.sha256(data).hexdigest()


def glyph_escape(c):
    name = unicodedata.name(c, 'UNKNOWN')
    match = re.fullmatch(r'MATHEMATICAL (DOUBLE-STRUCK|SCRIPT|BOLD|ITALIC|BOLD ITALIC|FRAKTUR) (CAPITAL|SMALL) ([A-Z])', name)
    if match:
        sty, case, letter = match.groups()
        cmd = {'DOUBLE-STRUCK':'mathbb','SCRIPT':'mathcal','BOLD':'mathbf','ITALIC':'mathit','BOLD ITALIC':'boldsymbol','FRAKTUR':'mathfrak'}[sty]
        return '\\' + cmd + '{' + (letter if case=='CAPITAL' else letter.lower()) + '}'
    return '[U+' + format(ord(c), '04X') + ' ' + name + ']'


def glyph_map(texts):
    chars = sorted(set(''.join(texts)))
    bad = {c for c in chars if not c.isspace() and
           (ord(c) > 0xffff or unicodedata.category(c) in ('Cc','Cf','Cs','Co','Cn','Mn','Me'))}
    # Probe the extraction map of the very fonts used in the document.
    candidates = [c for c in chars if not c.isspace() and c not in bad and ord(c) > 127]
    for font in FONTS.values():
        for start in range(0, len(candidates), 45):
            chunk = candidates[start:start+45]
            with fitz.open() as d:
                p = d.new_page(width=PAGE.width,height=PAGE.height)
                writer = fitz.TextWriter(p.rect)
                for i,c in enumerate(chunk):
                    writer.append((50, 40+16*i), 'X'+c+'X', font=font, fontsize=11)
                writer.write_text(p)
                for i,c in enumerate(chunk):
                    y=40+16*i
                    got=p.get_text(clip=fitz.Rect(35,y-13,300,y+4)).strip()
                    if norm(got)!=norm('X'+c+'X'):
                        bad.add(c)
    return {c:glyph_escape(c) for c in sorted(bad)}


def display(s, escapes):
    s = unicodedata.normalize('NFC', s)
    return ''.join(' ' if c.isspace() else escapes.get(c,c) for c in s)


def wrap(text, font, size, width):
    """Wrap without dropping non-whitespace characters, including long URLs."""
    words = text.split()
    if not words:
        return []
    out, line = [], ''
    for word in words:
        trial = line+' '+word if line else word
        if font.text_length(trial, fontsize=size) <= width:
            line = trial
            continue
        if line:
            out.append(line)
            line = ''
        while font.text_length(word, fontsize=size)>width:
            lo,hi=1,len(word)
            while lo<hi:
                mid=(lo+hi+1)//2
                if font.text_length(word[:mid],fontsize=size)<=width:
                    lo=mid
                else:
                    hi=mid-1
            require(lo<len(word),'WRAP_NO_PROGRESS')
            out.append(word[:lo])
            word=word[lo:]
        line=word
    if line:
        out.append(line)
    require(norm(''.join(out))==norm(text),'WRAP_CONTENT_LOSS')
    return out


class TextPages:
    def __init__(self, doc, label, escapes):
        self.doc,self.label,self.escapes=doc,label,escapes
        self.start=len(doc)+1
        self.expected={}
        self.page=None
        self.writer=None
        self.lines=[]
        self.y=TOP

    def begin(self):
        self.page=self.doc.new_page(width=PAGE.width,height=PAGE.height)
        self.writer=fitz.TextWriter(self.page.rect)
        self.lines=[]
        self.y=TOP
        self.page.insert_text((LEFT,30), TITLE.replace('—','-'), fontname='helv', fontsize=8,color=(0.24,0.31,0.40))
        self.page.insert_text((LEFT,42), self.label, fontname='helv',fontsize=8,color=(0.35,0.35,0.35))
        self.page.draw_line((LEFT,47),(RIGHT,47),color=(0.68,0.71,0.75),width=.5)

    def finish_page(self):
        if self.page is None:
            return
        self.writer.write_text(self.page,color=(.09,.11,.15))
        index=self.page.number
        got=norm(self.page.get_text(clip=BODY_RECT))
        want=norm(''.join(self.lines))
        require(got==want, 'TEXT_ROUNDTRIP '+self.label+' page '+str(index+1)+
                ' expected='+digest(want.encode())+' actual='+digest(got.encode()))
        self.expected[index]=digest(want.encode())
        self.page=None

    def block(self, raw, kind='body'):
        size,step,gap = {'title':(16,21,8),'h2':(12,16,5),'h3':(10.5,14,4),'body':(10.4,14,2),'literal':(9.3,12.5,1.5)}[kind]
        font=FONTS['heading' if kind in ('title','h2','h3') else 'body']
        shown=display(raw,self.escapes)
        lines=wrap(shown,font,size,RIGHT-LEFT-5)
        if not lines:
            if self.page is not None:
                self.y+=5
            return
        if self.page is None:
            self.begin()
        if kind in ('title','h2','h3') and self.y+step*(len(lines)+1)>BOTTOM:
            self.finish_page()
            self.begin()
        for line in lines:
            if self.y>BOTTOM:
                self.finish_page()
                self.begin()
            _,last=self.writer.append((LEFT,self.y),line,font=font,fontsize=size)
            require(last.x<=RIGHT+.5,'TEXT_OVERFLOW '+self.label)
            self.lines.append(line)
            self.y+=step
        self.y+=gap

    def close(self):
        self.finish_page()
        require(len(self.doc)>=self.start,'EMPTY_TEXT_SECTION '+self.label)
        return self.expected


def note_blocks(s):
    in_code=False
    for line in s.splitlines():
        # All original text remains, except purely presentational heading markers.
        if line.lstrip().startswith('~~~') or line.lstrip().startswith('\x60\x60\x60'):
            in_code=not in_code
            yield line,'literal'
            continue
        h=re.match(r'^(#{1,6})\s+(.+)$',line) if not in_code else None
        if h:
            yield h.group(2), 'title' if len(h.group(1))==1 else 'h2' if len(h.group(1))==2 else 'h3'
        else:
            yield line,'literal' if in_code or line.startswith('|') or line.startswith('    ') else 'body'


def build(base, out):
    manifest_path=base/'docs/source/consolidation_manifest.json'
    m=json.loads(manifest_path.read_text(encoding='utf-8'))
    require(out!=base and out!=base/'docs' and base/'docs' not in out.parents,'OUTPUT_INSIDE_CANONICAL_DOCS')
    out.mkdir(parents=True,exist_ok=True)
    registered=m['files']
    all_known={r['path'] for r in registered}
    require(len(all_known)==len(registered),'DUPLICATE_SOURCE')
    actual={p.relative_to(base).as_posix() for p in (base/'docs/source').glob('FEP_niveau1_*.md')}
    listed={p for p in all_known if p.startswith('docs/source/FEP_niveau1_') and p.endswith('.md')}
    require(actual==listed,'SOURCE_REGISTRY_MISMATCH '+str(sorted(actual^listed)))
    for r in registered:
        require(blob(base/r['path'])==r['blob'],'STALE_SOURCE '+r['path'])
    excluded=[r for r in registered if r['status']=='archive_hors_manuel']
    records=[r for r in registered if r['status']!='archive_hors_manuel']
    known={r['path'] for r in records}
    archive=m.get('external_archive')
    if excluded:
        require(archive and archive.get('include_in_pdf') is False,'ARCHIVE_POLICY_MISSING')
        require(blob(base/archive['path'])==archive['blob'],'EXTERNAL_ARCHIVE_MISMATCH')
        require(archive['path'] not in known,'ARCHIVE_IN_PDF_REGISTRY')
    pdf=base/m['base_pdf']['path']
    require(blob(pdf)==m['base_pdf']['blob'],'BASE_PDF_MISMATCH')
    extras=[r for r in records if r['status']!='base_1_16']
    require(all(r['path'].endswith('.md') for r in extras),'UNSUPPORTED_NOTE_FORMAT')
    texts={r['path']:(base/r['path']).read_text(encoding='utf-8') for r in extras}
    titles={p:next((s[2:] for s in t.splitlines() if s.startswith('# ')),Path(p).stem) for p,t in texts.items()}
    escapes=glyph_map(list(texts.values())+list(titles.values())+GROUPS+[TITLE])
    coverage=[]
    entries=[]
    expected={}
    with tempfile.TemporaryDirectory() as tmpname, fitz.open(str(pdf)) as original:
        tmp=Path(tmpname)
        n=len(original)
        require(n==m['base_pdf']['pages'],'BASE_COUNT')
        base_rasters=[raster(p) for p in original]
        old_toc=original.get_toc()
        body=fitz.open()
        body.insert_pdf(original)
        entries.append({'title':'Manuel historique — chapitres 1 à 16','start':1,'end':n,'level':1,'kind':'base'})
        for r in records:
            if r['status']=='base_1_16':
                coverage.append({**r,'kind':'base','start':1,'end':n})
        ordered=sorted(extras,key=lambda r:(group(r),r['path']))
        note_ids={r['path']:f'N{i+1:02d}' for i,r in enumerate(ordered)}
        # Chapters 17 and 18 precede the thematic syntheses; all remaining
        # research notes follow, including full texts behind both syntheses.
        def add_group(g):
            rows=[r for r in ordered if group(r)==g]
            if not rows:
                return
            heading={'title':GROUPS[g],'start':len(body)+1,'end':0,'level':1,'kind':'group'}
            entries.append(heading)
            for r in rows:
                p=r['path'];label=note_ids[p]
                start=len(body)+1
                layout=TextPages(body,label,escapes)
                layout.block('Source : '+p,'literal')
                layout.block('Empreinte Git : '+r['blob'],'literal')
                for line,kind in note_blocks(texts[p]):
                    layout.block(line,kind)
                expected.update(layout.close())
                end=len(body)
                item={**r,'kind':'full_text','id':label,'title':titles[p],'start':start,'end':end}
                coverage.append(item)
                entries.append({'title':label+' — '+titles[p],'start':start,'end':end,'level':2,'kind':'note'})
            heading['end']=len(body)
        add_group(0)
        for i,spec in enumerate(m['candidate_sections']):
            src=base/spec['path']
            require(blob(src)==spec['blob'],'STALE_SYNTHESIS '+spec['path'])
            if 'max_section_number' in spec:
                headings=re.findall(r'<h[1-6][^>]*>\s*B\.(\d+)\b',src.read_text(encoding='utf-8'))
                require(bool(headings) and max(map(int,headings))==spec['max_section_number'],'ANNEX_B_SECTION_LIMIT')

            dest=tmp/f'summary-{i}.pdf'
            count=render_html(src,dest,spec['max_pages'])
            require(spec['min_pages']<=count<=spec['max_pages'],'SYNTHESIS_PAGE_COUNT')
            start=len(body)+1
            with fitz.open(str(dest)) as supplement:
                t=''.join(p.get_text() for p in supplement)
                for marker in spec['markers']:
                    require(norm(marker) in norm(t),'SYNTHESIS_MARKER '+marker)
                body.insert_pdf(supplement)
            entries.append({'title':['Synthèse A — Conservation et dynamique','Synthèse B — Modules réels et π'][i],
                            'start':start,'end':len(body),'level':1,'kind':'summary'})
        for g in range(1,len(GROUPS)):
            add_group(g)
        require({r['path'] for r in coverage}==known and len(coverage)==len(records),'MISSING_COVERAGE')
        # Front matter includes a complete page-range index, before the unchanged
        # original pages. Iterate until physical page numbers are self-consistent.
        offset=3
        for attempt in range(8):
            front=fitz.open()
            cover=TextPages(front,'Edition cumulative documentaire',escapes)
            cover.block('Algèbre de Friction, d’Écho et de Phase','title')
            cover.block(TITLE,'h2')
            cover.block('Auteur du référentiel : ZEKRITI TAREK','h2')
            cover.block('Consolidation en cours — document de travail non normatif')
            cover.block('Noyau normatif historique préservé ; chapitres 17–18, synthèses A/B et textes intégraux des notes de recherche.')
            cover.block('D, DA, V et C conservent leur sens dans chaque source. Les résultats successifs peuvent corriger des conjectures ou des bornes antérieures. La présence d’un texte n’équivaut pas à sa validation scientifique indépendante.')
            cover.block('Les notes sont reproduites sans réécriture mathématique. Les notations Markdown et LaTeX sont conservées ; les glyphes non restituables sont signalés par des échappements explicites. Les fichiers sources exacts sont inclus en pièces jointes dans ce même PDF.')
            cover.block('Les sources classées archive_hors_manuel sont exclues des pages et des pièces jointes. Le registre conserve seulement leur provenance. Sommaire général : numéros physiques du PDF.')
            cover.close()
            toc=TextPages(front,'Sommaire général',escapes)
            toc.block('Sommaire général et registre des compléments','title')
            for entry in entries:
                indent='    ' if entry['level']==2 else ''
                toc.block(indent+entry['title']+'  |  '+str(entry['start']+offset)+'–'+str(entry['end']+offset),
                          'body' if entry['level']==2 else 'h3')
            toc.block('Sources dans le périmètre : '+str(len(records))+' ; sources archivées hors manuel : '+str(len(excluded))+' ; compléments : '+str(len(extras))+'.','h3')
            toc.close()
            if len(front)==offset:
                break
            offset=len(front)
            front.close()
        else:
            raise SystemExit('TOC_PAGINATION_DID_NOT_CONVERGE')
        result=fitz.open()
        result.insert_pdf(front)
        result.insert_pdf(body)
        front.close()
        body.close()
        outline=[[1,'Couverture cumulative',1],[1,'Sommaire général',2]]
        for entry in entries:
            outline.append([entry['level'],entry['title'],entry['start']+offset])
            if entry['kind']=='base':
                outline.extend([[lev+1,title,p+offset] for lev,title,p in old_toc if 1<=p<=n])
        result.set_toc(outline)
        for row in coverage:
            row['start']+=offset
            row['end']+=offset
        # Check the embedded source bytes, not just filenames or hashes in a table.
        for r in records:
            raw=(base/r['path']).read_bytes()
            result.embfile_add(Path(r['path']).name,raw,filename=Path(r['path']).name,desc=r['path']+' — '+r['blob'])
        result.embfile_add('consolidation_manifest.json',manifest_path.read_bytes(),filename='consolidation_manifest.json')
        result.embfile_add('coverage.json',json.dumps(coverage,ensure_ascii=False,indent=2).encode(),filename='coverage.json')
        for i,p in enumerate(result):
            if offset<=i<offset+n:
                continue
            p.insert_text((RIGHT-58,p.rect.height-26),'PDF '+str(i+1),fontname='helv',fontsize=8,color=(.35,.35,.35))
        result.set_metadata({'title':TITLE+' — Édition cumulative documentaire','author':'ZEKRITI TAREK','subject':'Manuel historique et compléments scientifiques intégraux ; statut non normatif des extensions'})
        dest=out/'FEP_Release_1.0_Niveau_1_manuel_integral_candidat.pdf'
        require(not dest.exists() or not dest.samefile(pdf),'REFERENCE_OVERWRITE_REFUSED')
        result.save(str(dest),garbage=4,deflate=True)
        result.close()
        with fitz.open(str(dest)) as final:
            for i,h in enumerate(base_rasters):
                require(raster(final[i+offset])==h,'BASE_PIXEL_REGRESSION '+str(i+1))
            for i,h in expected.items():
                got=norm(final[i+offset].get_text(clip=BODY_RECT))
                require(digest(got.encode())==h,'FINAL_TEXT_ROUNDTRIP '+str(i+offset+1))
            for r in records:
                data=final.embfile_get(Path(r['path']).name)
                require(data==(base/r['path']).read_bytes(),'EMBEDDED_SOURCE_MISMATCH '+r['path'])
            forbidden={Path(r['path']).name for r in excluded}
            if archive:
                forbidden.add(Path(archive['path']).name)
            require(not (forbidden & set(final.embfile_names())),'ARCHIVE_CONTENT_EMBEDDED')
            require(len(final.get_toc())==len(outline),'BOOKMARK_COUNT_MISMATCH')
            preview=out/'preview'
            preview.mkdir(exist_ok=True)
            selected=set(range(offset))
            for row in coverage:
                if row['kind']=='full_text':
                    selected.update((row['start']-1,row['end']-1))
            for entry in entries:
                if entry['kind']=='summary':
                    selected.update(range(entry['start']+offset-1,entry['end']+offset))
            for i in sorted(selected):
                final[i].get_pixmap(matrix=fitz.Matrix(1,1),alpha=False).save(str(preview/f'page-{i+1:04d}.png'))
            total=len(final)
        require(blob(pdf)==m['base_pdf']['blob'],'BASE_CHANGED')
        report={'status':'PASS','candidate_only':True,'coverage_scope':f'{len(records)} in-scope sources; {len(excluded)} archival sources excluded; full source registry hash-checked',
                'sources_total':len(records),'sources_covered':len(coverage),'full_text_complements':len(extras),
                'sources_registered':len(registered),'sources_archived':len(excluded),'excluded_sources':excluded,
                'embedded_exact_sources':len(records),'base_pages':n,'old_page_pixels_equal':n,'front_pages':offset,
                'pages':total,'verified_note_pages':len(expected),'bookmarks':len(outline),'pdf_file':dest.name,
                'pdf_sha256':digest(dest.read_bytes()),'coverage_counts':dict(Counter(r['kind'] for r in coverage)),
                'glyph_escapes':{f'U+{ord(k):04X}':v for k,v in escapes.items()},
                'visual_review':'page previews generated; independent visual and mathematical review pending',
                'editorial_review':'complete documentary coverage, not a harmonized final edition; original numbering and notation retained'}
        (out/'coverage.json').write_text(json.dumps(coverage,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
        (out/'report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
        print(json.dumps(report,ensure_ascii=False))
        return report


if __name__=='__main__':
    require(len(sys.argv)==2,'usage: build_integral_candidate.py OUTPUT_DIRECTORY')
    build(BASE,Path(sys.argv[1]).resolve())
