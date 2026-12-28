"""Build the one-page A4 cheatsheet PDFs from content/learn/cheatsheets.json.

Usage: pip install playwright && playwright install chromium && python scripts/cheatsheets/build_pdfs.py
Run it after editing the JSON, then commit the PDFs with the change.
"""
import json
import re
from html import escape
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "public" / "downloads" / "cheatsheets"
FONTS = (ROOT / "app" / "fonts").as_uri()

CSS = f"""
@font-face {{ font-family: Inter; src: url({FONTS}/inter-latin-wght-normal.woff2); font-weight: 100 900; }}
@font-face {{ font-family: Serif4; src: url({FONTS}/source-serif-4-latin-wght-normal.woff2); font-weight: 200 900; }}
@page {{ size: A4; margin: 13mm 15mm 11mm; }}
* {{ box-sizing: border-box; }}
body {{ margin: 0; font: 10.5pt/1.4 Inter; color: #1f2937; }}
.brand {{ display: flex; justify-content: space-between; font-size: 9pt; font-weight: 600; color: #006d64; }}
h1 {{ font: 600 23pt/1.15 Serif4; color: #0b132b; margin: 7mm 0 2mm; }}
.sum {{ font-size: 11.5pt; margin: 0 0 5mm; }}
table {{ width: 100%; border-collapse: collapse; }}
th, td {{ text-align: left; vertical-align: top; padding: 2.1mm 4mm 2.1mm 0; border-bottom: .3mm solid #d9d6cc; }}
thead th {{ color: #006d64; border-bottom: .6mm solid #0b132b; }}
tbody th {{ width: 27%; color: #0b132b; font-weight: 600; }}
td:last-child {{ width: 33%; padding-right: 0; }}
.lists {{ display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; margin-top: 5mm; }}
h2 {{ font: 600 13pt/1.2 Serif4; color: #0b132b; margin: 0 0 1.5mm; }}
ul {{ margin: 0; padding-left: 4.5mm; }} li {{ margin-bottom: .6mm; }}
.note {{ font-size: 9pt; color: #4b5563; margin: 5mm 0 0; }}
.more {{ margin: 3mm 0 0; padding-top: 3mm; border-top: .3mm solid #d9d6cc; font-size: 10pt; }}
a {{ color: #006d64; }}
"""


def render(s: dict) -> str:
    e = lambda t: escape(t, quote=False)
    head = "".join(f'<th scope="col">{e(c)}</th>' for c in s["columns"])
    rows = "".join(
        f'<tr><th scope="row">{e(r[0])}</th>' + "".join(f"<td>{e(c)}</td>" for c in r[1:]) + "</tr>" for r in s["rows"]
    )
    lists = "".join(
        f"<div><h2>{e(l['title'])}</h2><ul>" + "".join(f"<li>{e(i)}</li>" for i in l["items"]) + "</ul></div>"
        for l in s["lists"]
    )
    src = f' Source: <a href="{s["source"]["url"]}">{e(s["source"]["label"])}</a>.' if "source" in s else ""
    return f"""<!doctype html><html lang="en-GB"><meta charset="utf-8"><title>{e(s['title'])} | LorvexAI cheatsheet</title>
<style>{CSS}</style><div class="brand"><span>LorvexAI cheatsheet</span><span>By Sreedhara Reddy Kotha</span></div>
<h1>{e(s['title'])}</h1><p class="sum">{e(s['summary'])}</p>
<table><thead><tr>{head}</tr></thead><tbody>{rows}</tbody></table><div class="lists">{lists}</div>
<p class="note">{e(s['note'])}{src} Personal opinion for education, not legal, regulatory or professional advice.</p>
<p class="more">More: <a href="https://lorvexai.com/learn/">lorvexai.com/learn</a>. The full design is in the book, <i>AI for
Financial Risk, Compliance and Regulatory Reporting</i>: <a href="https://lorvexai.com/books/">lorvexai.com/books</a></p></html>"""


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    tmp = OUT / "_tmp.html"
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        for s in json.loads((ROOT / "content/learn/cheatsheets.json").read_text(encoding="utf-8")):
            if s.get("template"):
                continue  # its download is an Excel file, see scripts/templates/build_templates.py
            tmp.write_text(render(s), encoding="utf-8")
            page.goto(tmp.as_uri())
            page.evaluate("document.fonts.ready")
            pdf = page.pdf(path=str(OUT / f"{s['slug']}.pdf"), prefer_css_page_size=True, print_background=True, tagged=True)
            pages = len(re.findall(rb"/Type\s*/Page\b", pdf))
            if pages != 1:
                raise SystemExit(f"{s['slug']} runs to {pages} pages. Cut words so it fits on one.")
        browser.close()
    tmp.unlink()


if __name__ == "__main__":
    main()
