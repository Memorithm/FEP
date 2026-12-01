#!/usr/bin/env python3
"""Build a PARTIAL editorial candidate, never overwrite the reference PDF."""
import hashlib, json, os, re, shutil, subprocess, sys, tempfile
from pathlib import Path
base = Path(__file__).resolve().parents[2]
manifest = json.loads((base/"docs/source/consolidation_manifest.json").read_text())
out = Path(sys.argv[1]).resolve() if len(sys.argv)==2 else None
if out is None or out == base or out == base/"docs" or base/"docs" in out.parents:
    raise SystemExit("output directory must be outside docs; reference PDF is immutable")
out.mkdir(parents=True,exist_ok=True)
def cmd(*args):
    return subprocess.check_output([str(a) for a in args],stderr=subprocess.STDOUT,text=True,timeout=120)
# Git blob hashes include NUL in their header.
def blob(path):
    data=path.read_bytes()
    return hashlib.sha1(("blob "+str(len(data))).encode()+bytes([0])+data).hexdigest()
for row in manifest["files"]:
    if blob(base/row["path"])!=row["blob"]: raise SystemExit("STALE_SOURCE "+row["path"])
pdf=base/manifest["base_pdf"]["path"]
if blob(pdf)!=manifest["base_pdf"]["blob"]: raise SystemExit("BASE_PDF_MISMATCH")
for name in ("pdfinfo","pdfunite","pdftoppm","pdftotext"):
    if not shutil.which(name): raise SystemExit("MISSING_TOOL "+name)
def pages(path):
    return int(re.search(r"^Pages:\s+(\d+)",cmd("pdfinfo",path),re.M).group(1))
n=pages(pdf)
if n!=manifest["base_pdf"]["pages"]: raise SystemExit("BASE_PAGE_COUNT_MISMATCH")
with tempfile.TemporaryDirectory() as td:
    t=Path(td)
    supplement=t/"section.pdf"
    html=base/manifest["candidate_section"]
    if shutil.which("weasyprint"):
        renderer="weasyprint"
        cmd("weasyprint",html,supplement)
    elif shutil.which("chromium"):
        renderer="chromium"
        cmd("chromium","--headless","--disable-gpu","--no-pdf-header-footer","--user-data-dir="+str(t/"chromium"),"--print-to-pdf="+str(supplement),html.as_uri())
    else:
        raise SystemExit("MISSING_RENDERER weasyprint/chromium")
    extra=pages(supplement)
    if not 6<=extra<=12: raise SystemExit("SECTION_PAGE_COUNT_UNEXPECTED "+str(extra))
    candidate=t/pdf.name
    cmd("pdfunite",pdf,supplement,candidate)
    if pages(candidate)!=n+extra: raise SystemExit("MERGE_PAGE_COUNT_MISMATCH")
    # Render the whole old and new prefix and require pixel equality, not just text equality.
    cmd("pdftoppm","-r","72","-f","1","-l",str(n),"-png",pdf,t/"base")
    cmd("pdftoppm","-r","72","-f","1","-l",str(n),"-png",candidate,t/"candidate")
    old=sorted(t.glob("base-*.png")); new=sorted(t.glob("candidate-*.png"))
    if len(old)!=n or len(new)!=n: raise SystemExit("RENDER_COUNT_MISMATCH")
    for a,b in zip(old,new):
        if a.read_bytes()!=b.read_bytes(): raise SystemExit("BASE_VISUAL_REGRESSION "+a.name)
    preview=out/"preview"; preview.mkdir(exist_ok=True)
    cmd("pdftoppm","-r","120","-f",str(n+1),"-l",str(n+extra),"-png",candidate,preview/"page")
    for i in range(1,extra+1):
        content=cmd("pdftotext","-f",str(i),"-l",str(i),supplement,"-")
        if len(content.strip())<150: raise SystemExit("SECTION_EMPTY_PAGE "+str(i))
    content=cmd("pdftotext",supplement,"-")
    for marker in ("ZEKRITI TAREK","249","903","955630956187015459418620250912","A.11"):
        if marker not in content: raise SystemExit("SECTION_MARKER_MISSING "+marker)
    dest=out/pdf.name
    if dest.exists() and dest.samefile(pdf): raise SystemExit("REFERENCE_OVERWRITE_REFUSED")
    shutil.copyfile(candidate,dest)
    report={"status":"PASS","candidate_only":True,"renderer":renderer,"base_pages":n,
        "added_pages":extra,"pages":n+extra,"old_page_pixels_equal":n,
        "pdf_sha256":hashlib.sha256(dest.read_bytes()).hexdigest(),
        "visual_review":"pending human inspection of appended page previews",
        "editorial_review":"partial, chapters 17–18 and other source notes remain pending",
        "manifest_sha256":hashlib.sha256((base/"docs/source/consolidation_manifest.json").read_bytes()).hexdigest()}
    (out/"report.json").write_text(json.dumps(report,indent=2,ensure_ascii=False)+"\n")
    print(json.dumps(report,ensure_ascii=False))
