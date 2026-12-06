#!/usr/bin/env python3
"""Phase 7 Step B: image header metadata only (dimensions/type). Read-only."""
import struct, sys, pathlib

ROOT = pathlib.Path(r"c:\Users\uniqu\Downloads\wetransfer_siflon_2026-10-31_0646\website\siflon-drugs-website-new\exisiting website\siflonpharma.com\siflonpharma.com")

def dims(p: pathlib.Path) -> str:
    data = p.open("rb").read(300_000)
    if data[:8] == b"\x89PNG\r\n\x1a\n":
        w, h = struct.unpack(">II", data[16:24])
        return f"PNG {w}x{h}"
    if data[:3] == b"\xff\xd8\xff":
        i = 2
        while i < len(data) - 9:
            if data[i] != 0xFF:
                break
            m = data[i + 1]
            if m in (0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF):
                h, w = struct.unpack(">HH", data[i + 5 : i + 9])
                return f"JPG {w}x{h}"
            if m in (0xD8, 0x01) or 0xD0 <= m <= 0xD7:
                i += 2
                continue
            if m == 0xD9:
                break
            ln = struct.unpack(">H", data[i + 2 : i + 4])[0]
            i += 2 + ln
        return "JPG ?"
    if data[:6] in (b"GIF87a", b"GIF89a"):
        w, h = struct.unpack("<HH", data[6:10])
        return f"GIF {w}x{h}"
    return "UNKNOWN"

def pdf_pages(p: pathlib.Path) -> str:
    data = p.open("rb").read(2_000_000)  # head only
    import re
    m = re.search(rb"/Count\s+(\d+)", data)
    return f"count~{m.group(1).decode()}" if m else "count?"

files = []
files += sorted((ROOT / "img").glob("*"))
files += sorted((ROOT / "products").glob("*"))[:8]
files += sorted((ROOT / "products" / "l").glob("*"))[:8]
for f in files:
    if f.is_file():
        rel = f.relative_to(ROOT)
        try:
            extra = dims(f) if f.suffix.lower() in (".png", ".jpg", ".jpeg", ".gif") else "pdf" if f.suffix.lower() == ".pdf" else "-"
        except Exception as e:
            extra = f"err:{e}"
        print(f"{str(rel):40} {f.stat().st_size:>10,}  {extra}")
