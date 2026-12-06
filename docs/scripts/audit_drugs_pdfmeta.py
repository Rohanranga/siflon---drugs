#!/usr/bin/env python3
"""Phase-8 audit helper: text-sample the genuine Drugs-crawl PDF.

Stdlib-only. Approach: page count via /Type /Page scans; text via
zlib-inflated content streams, collecting PDF string literals
(balanced parens, linear scan — no backtracking-prone regexes).
Targets ONLY the authoritative Drugs crawl PDF:
  exisiting website\\www.siflondrugs.com\\www.siflondrugs.com\\pdf\\Drugs.pdf

Run with:  python -I docs/scripts/audit_drugs_pdfmeta.py
"""
from __future__ import annotations

import re
import sys
import zlib
from pathlib import Path

ROOT = Path(r"c:\Users\uniqu\Downloads\wetransfer_siflon_2026-10-31_0646\website\siflon-drugs-website-new\exisiting website\www.siflondrugs.com\www.siflondrugs.com")
TARGET = ROOT / "pdf" / "Drugs.pdf"


def pdf_pages_count(data: bytes) -> int:
    return len(re.findall(rb"/Type\s*/Page[^s]", data))


def pdf_strings(content: bytes) -> list[str]:
    """Balanced-paren PDF string literals, unescaped, linear scan."""
    out: list[str] = []
    i, n = 0, len(content)
    while i < n:
        c = content[i]
        if c == 0x28:  # (
            depth = 0
            start = i + 1
            buf = bytearray()
            i += 1
            while i < n:
                c = content[i]
                if c == 0x5C:  # backslash escape
                    i += 1
                    if i < n:
                        esc = content[i]
                        if esc in b"ntr":
                            buf.append(b"\n\r\t"[b"ntr".index(esc)])
                        elif 0x30 <= esc <= 0x37:  # octal
                            o = bytes([esc])
                            j = i + 1
                            while j < i + 3 and j < n and 0x30 <= content[j] <= 0x37:
                                o += bytes([content[j]])
                                j += 1
                            buf.append(int(o[:3], 8) & 0xFF)
                            i = j - 1
                        # else: drop the escaped char
                elif c == 0x28:
                    depth += 1
                    buf.append(c)
                elif c == 0x29:
                    if depth == 0:
                        out.append(buf.decode("latin-1", "replace"))
                        break
                    depth -= 1
                    buf.append(c)
                else:
                    buf.append(c)
                i += 1
            i += 1
        else:
            i += 1
    return out


def extract_text(data: bytes) -> str:
    parts: list[str] = []
    for m in re.finditer(rb"stream\r?\n(.*?)endstream", data, re.S):
        raw = m.group(1)
        try:
            content = zlib.decompress(raw)
        except zlib.error:
            content = raw
        if b"Tj" not in content and b"TJ" not in content:
            continue
        for s in pdf_strings(content):
            # Keep only mostly-printable-ASCII strings (reject binary/font blobs)
            printable = sum(1 for ch in s if 0x20 <= ord(ch) <= 0x7E or ch in "\n\t")
            if len(s) >= 2 and printable >= max(2, int(0.9 * len(s))):
                parts.append(s)
    return " ".join(parts)


def main() -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    if not TARGET.is_file():
        print(f"NOT FOUND: {TARGET}")
        return 1
    data = TARGET.read_bytes()
    print(f"file={TARGET.name}")
    print(f"size_bytes={len(data)}  ({len(data)/1024:.1f} KB)")
    print(f"header={data[:8]!r}")
    print(f"pages (Type/Page scan)={pdf_pages_count(data)}")
    n_images = len(re.findall(rb"/Subtype\s*/Image", data, re.I))
    print(f"embedded-images (Subtype/Image)={n_images}")
    text = extract_text(data)
    print(f"extracted_text_chars={len(text)}")
    print("--- first 4000 chars of extracted text ---")
    print(text[:4000] if text else "(no Tj/TJ text operators extracted — likely scanned/image PDF)")
    if text:
        for kw in ("Siflon", "CAS", "API", "pharma", "Drugs", "export", "capacity", "MT", "ISO", "GMP", "veterinar"):
            print(f"keyword {kw!r}: {'found' if text.lower().find(kw.lower()) >= 0 else 'not found'}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
