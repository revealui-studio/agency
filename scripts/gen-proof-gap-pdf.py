#!/usr/bin/env python3
"""Regenerate the one-page public checklist with only the current Studio offers."""

from pathlib import Path
from textwrap import wrap

OUT = Path(__file__).resolve().parents[1] / "public/proof-gap-checklist.pdf"

# The web checklist owns both the checks and score denominator.
import json
import subprocess

COPY_PATH = OUT.parent.parent / "app/content/proof-gap.ts"
COPY = json.loads(subprocess.check_output([
    "node", "--experimental-strip-types", "--input-type=module", "-e",
    "const copy = await import(process.argv[1]); console.log(JSON.stringify(copy));",
    COPY_PATH.as_uri(),
], text=True))
SECTIONS = [
    (section["title"], [f"{check['id']} {check['text']}" for check in section["checks"]],
     section["redFlag"])
    for section in COPY["PROOF_GAP_SECTIONS"]
]



def literal(value: str) -> str:
    value = value.translate(str.maketrans({"’": "'", "‘": "'", "“": '"', "”": '"', "—": ":", "–": "-", "→": ">"}))
    encoded = value.encode("latin-1")
    out = []
    for byte in encoded:
        if byte in (40, 41, 92):
            out.append("\\" + chr(byte))
        elif byte < 32 or byte > 126:
            out.append(f"\\{byte:03o}")
        else:
            out.append(chr(byte))
    return "(" + "".join(out) + ")"


commands = []
y = 754


# Helvetica advance widths for printable ASCII, in 1/1000 em.
HELVETICA_WIDTHS = (
    278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278,
    556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556,
    1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778,
    667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556,
    333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556,
    556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584,
)
LEFT_MARGIN = 40
RIGHT_MARGIN = 572
CONTENT_WIDTH = RIGHT_MARGIN - LEFT_MARGIN


def text_width(value: str, size: int) -> float:
    total = 0
    for char in value:
        code = ord(char)
        # Non-ASCII characters get a conservative width.
        total += HELVETICA_WIDTHS[code - 32] if 32 <= code <= 126 else 1000
    return total * size / 1000


def wrapped(value: str, size: int) -> list[str]:
    if text_width(value, size) <= CONTENT_WIDTH:
        return [value]
    parts: list[str] = []
    current = ""
    for word in value.split(" "):
        candidate = f"{current} {word}" if current else word
        if text_width(candidate, size) <= CONTENT_WIDTH:
            current = candidate
            continue
        if current.strip():
            parts.append(current)
        current = ""
        # Split a single word only when it cannot fit on its own line.
        while text_width(word, size) > CONTENT_WIDTH:
            count = 1
            while count < len(word) and text_width(word[: count + 1], size) <= CONTENT_WIDTH:
                count += 1
            parts.append(word[:count])
            word = word[count:]
        current = word
    if current or not parts:
        parts.append(current)
    return parts


def line(value: str, size: int = 8, gap: int = 10) -> None:
    global y
    for part in wrapped(value, size):
        commands.append(f"BT /F1 {size} Tf {LEFT_MARGIN} {y} Td {literal(part)} Tj ET")
        y -= gap


line("Proof-gap checklist", 18, gap=23)
line(COPY["PROOF_GAP_H1"], 11, gap=16)
line("An action record names who acted, what changed, and when.")
line("Mark Yes / Partial / No. Count No + Partial; choose one gap to fix this week.", gap=17)

for title, checks, red_flag in SECTIONS:
    line(title, 10, gap=13)
    for check in checks:
        for part in wrap(check, width=125, subsequent_indent="    "):
            line(part, 7, gap=9)
    line(red_flag, 7, gap=12)

line(COPY["PROOF_GAP_SCORE_PROMPT"], 8)
line("One gap I will fix this week: ________________________________________________________", 8, gap=16)
line("Next: Review one gap yourself or book a Consultation at $300 per hour.", 9)
for part in wrap(COPY["PROOF_GAP_NEXT_STEPS"][1], width=125):
    line(part, 8)
line(COPY["PROOF_GAP_LADDER"], 8)
line("RevealUI Studio \u00b7 Proof-gap checklist", 8)

if y < 35:
    raise SystemExit(f"Checklist overflowed one page: y={y}")

stream = "\n".join(commands).encode("latin-1") + b"\n"
objects = [
    b"<< /Type /Catalog /Pages 2 0 R >>",
    b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    f"<< /Length {len(stream)} >>\nstream\n".encode() + stream + b"endstream",
]

pdf = bytearray(b"%PDF-1.4\n%\x00\xe2\xe3\xcf\xd3\n")
offsets = [0]
for number, body in enumerate(objects, 1):
    offsets.append(len(pdf))
    pdf.extend(f"{number} 0 obj\n".encode() + body + b"\nendobj\n")
xref = len(pdf)
pdf.extend(f"xref\n0 {len(offsets)}\n0000000000 65535 f \n".encode())
for offset in offsets[1:]:
    pdf.extend(f"{offset:010d} 00000 n \n".encode())
pdf.extend(
    f"trailer\n<< /Size {len(offsets)} /Root 1 0 R >>\nstartxref\n{xref}\n%%EOF\n".encode()
)
OUT.write_bytes(pdf)
print(f"wrote {OUT} ({len(pdf)} bytes)")
