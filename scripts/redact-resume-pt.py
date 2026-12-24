"""Create the public Portuguese resume from the original file without changing the source."""

from __future__ import annotations

import argparse
from pathlib import Path

import pymupdf

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_OUTPUT = ROOT / "public" / "resume" / "CV_Daniel_Andrade_PT.pdf"
FONT = Path(__file__).resolve().parent / "fonts" / "Lato-Regular.ttf"


def build(source: Path, output: Path) -> None:
    doc = pymupdf.open(source)
    page = doc[0]
    page.add_redact_annot(pymupdf.Rect(36.8, 115.8, 175.0, 129.6), fill=(1, 1, 1))
    page.apply_redactions(images=0)
    page.insert_font(fontname="LatoRegular", fontfile=str(FONT))
    page.insert_text(
        (37.6, 125.4),
        "Brasil",
        fontname="LatoRegular",
        fontsize=10,
        color=(0x1A / 255, 0x1A / 255, 0x1A / 255),
    )
    for xref in range(1, doc.xref_length()):
        try:
            obj = doc.xref_object(xref)
        except Exception:
            continue
        if "Jardim Juliana" in obj or "Endere\\347o" in obj:
            updated = obj.replace("/E (Endere\\347o: Jardim Juliana - SP)", "/E (Brasil)")
            if updated == obj:
                raise RuntimeError(f"Unable to scrub address metadata in object {xref}")
            doc.update_object(xref, updated)
    doc.set_metadata(
        {
            "title": "CV - Daniel Andrade",
            "author": "Daniel Andrade",
            "subject": "Curriculo profissional",
            "keywords": "Daniel Andrade, engenheiro de software, Brasil",
            "creator": "Daniel Andrade Portfolio",
            "producer": "Daniel Andrade Portfolio",
        }
    )
    output.parent.mkdir(parents=True, exist_ok=True)
    doc.save(output, garbage=4, deflate=True, clean=True)
    doc.close()


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", type=Path, required=True)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    args = parser.parse_args()
    build(args.source, args.output)
    print(f"Wrote {args.output}")


if __name__ == "__main__":
    main()
