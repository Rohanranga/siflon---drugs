#!/usr/bin/env python3
"""Phase 7 Step B: PDF text sample, stdlib-only (safe under python -I).
Reads each Siflon Pharma PDF, inflates content streams via zlib, prints
page count + first ~1200 chars of extracted text (data only)."""
import re, zlib, pathlib

ROOT = pathlib.Path(r"c:\Users\uniqu\Downloads\wetransfer_siflon_2026-10-31_0646\website\siflon-drugs-website-new\exisiting website\siflonpharma.com\siflonpharma.com")

def pdf_pages_count(data: bytes) -> int:
    m = re.findall(rb"/Type\s*/Page[^s]", data)
    return len(m)

def extract_text(data: bytes, max_bytes: int = 8_000_000) -> str:
    out: list[str] = []
    for m in re.finditer(rb"stream\r?\n", data):
        start = m.end()
        end = data.find(b"endstream", start)
        if end < 0:
            continue
        raw = data[start:end]
        chunk = raw
        try:
            chunk = zlib.decompress(raw)
        except Exception:
            pass
        # crude: pull text-show operators
        txt = re.findall(rb"\((?:[^()\\]|\\.)*\)\s*T[jJ]", chunk)
        if not txt:
            # hex strings in TJ arrays
            txt = re.findall(rb"<[0-9A-Fa-f\s]+>\s*[Tj]", chunk)
        for t in txt:
            s = re.sub(rb"\)\s*T[jJ]$", b"", t)
            s = s.strip(b"()<>")
            try:
                out.append(s.decode("latin-1", "replace"))
            except Exception:
                pass
        if sum(map(len, out)) > max_bytes:
            break
    return " ".join(out)

for pdf in [ROOT / "siflonpharma-broucher.pdf"] + sorted((ROOT / "pdf").glob("*.pdf")):
    data = pdf.read_bytes()
    pages = pdf_pages_count(data)
    text = extract_text(data)
    print("=" * 78)
    print(f"{pdf.name}: {len(data)/1e6:.1f} MB, ~{pages} pages, text chars: {len(text)}")
    print(text[:1200])
    print()
