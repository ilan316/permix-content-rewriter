"""
generate.py — Converts rewritten JSON → React TSX components for Lovable
Input:  data/rewritten/<slug>.json
Output: output/src/pages/<PascalSlug>.tsx
"""

import json
import re
from pathlib import Path

BASE_DIR = Path(__file__).parent.parent
REWRITTEN_DIR = BASE_DIR / "data" / "rewritten"
OUTPUT_DIR = BASE_DIR / "output" / "src" / "pages"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)


def to_pascal(slug: str) -> str:
    return "".join(word.capitalize() for word in re.split(r"[-_]", slug))


def escape_tsx(text: str) -> str:
    return text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("{", "&#123;").replace("}", "&#125;").replace('"', "&quot;")


def render_table(table: dict) -> str:
    if not table:
        return ""
    headers = table.get("headers", [])
    rows = table.get("rows", [])
    lines = []
    lines.append('        <div className="overflow-x-auto my-6">')
    lines.append('          <table className="w-full border-collapse text-sm">')
    if headers:
        lines.append('            <thead>')
        lines.append('              <tr className="bg-slate-800 text-white">')
        for h in headers:
            lines.append(f'                <th className="border border-slate-600 px-4 py-2 text-left font-semibold">{escape_tsx(h)}</th>')
        lines.append('              </tr>')
        lines.append('            </thead>')
    lines.append('            <tbody>')
    for i, row in enumerate(rows):
        bg = 'bg-slate-50' if i % 2 == 0 else 'bg-white'
        lines.append(f'              <tr className="{bg}">')
        for j, cell in enumerate(row):
            if j == 0:
                lines.append(f'                <td className="border border-slate-200 px-4 py-2 font-medium text-slate-700">{escape_tsx(cell)}</td>')
            else:
                lines.append(f'                <td className="border border-slate-200 px-4 py-2 text-slate-600">{escape_tsx(cell)}</td>')
        lines.append('              </tr>')
    lines.append('            </tbody>')
    lines.append('          </table>')
    lines.append('        </div>')
    return "\n".join(lines)


def render_content_block(content_items: list) -> str:
    lines = []
    for item in content_items:
        if isinstance(item, str):
            lines.append(f'          <p className="text-slate-600 leading-relaxed mb-4">{escape_tsx(item)}</p>')
        elif isinstance(item, dict) and "list" in item:
            lines.append('          <ul className="list-disc list-inside space-y-1 mb-4 text-slate-600">')
            for li in item["list"]:
                lines.append(f'            <li>{escape_tsx(li)}</li>')
            lines.append('          </ul>')
    return "\n".join(lines)


def render_faq(faq_items: list) -> str:
    if not faq_items:
        return ""
    lines = []
    lines.append('      <section className="mb-12">')
    lines.append('        <h2 className="text-2xl font-bold text-slate-900 mb-6 pb-2 border-b border-slate-200">Frequently Asked Questions</h2>')
    lines.append('        <div className="space-y-4">')
    for item in faq_items:
        q = escape_tsx(item.get("question", ""))
        a = escape_tsx(item.get("answer", ""))
        lines.append('          <div className="border border-slate-200 rounded-lg p-5">')
        lines.append(f'            <h3 className="font-semibold text-slate-800 mb-2">{q}</h3>')
        lines.append(f'            <p className="text-slate-600 leading-relaxed">{a}</p>')
        lines.append('          </div>')
    lines.append('        </div>')
    lines.append('      </section>')
    return "\n".join(lines)


def generate_tsx(data: dict) -> str:
    slug = data.get("slug", "page")
    component_name = to_pascal(slug) + "Page"
    title = escape_tsx(data.get("title", "Product Page"))
    subtitle = escape_tsx(data.get("subtitle", ""))
    intro = escape_tsx(data.get("intro", ""))
    category = escape_tsx(data.get("category", ""))
    cta = escape_tsx(data.get("cta", "Contact our engineering team for specifications and quotation."))
    sections = data.get("sections", [])
    faq = data.get("faq", [])

    section_blocks = []
    for section in sections:
        heading = escape_tsx(section.get("heading", ""))
        level = section.get("level", 2)
        content = section.get("content", [])
        table = section.get("table")

        heading_class = "text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200" if level == 2 else "text-xl font-semibold text-slate-800 mb-3"
        heading_tag = f"h{level}"

        block = f"""      <section className="mb-10">
        <{heading_tag} className="{heading_class}">{heading}</{heading_tag}>
{render_content_block(content)}
{render_table(table) if table else ""}
      </section>"""
        section_blocks.append(block)

    sections_jsx = "\n".join(section_blocks)
    faq_jsx = render_faq(faq)

    return f"""import React from "react";

export default function {component_name}() {{
  return (
    <div className="min-h-screen bg-white">
      {{/* Hero */}}
      <div className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-blue-400 text-sm font-medium uppercase tracking-widest mb-3">{category}</p>
          <h1 className="text-4xl font-bold mb-4">{title}</h1>
          {f'<p className="text-slate-300 text-lg">{subtitle}</p>' if subtitle else ""}
        </div>
      </div>

      {{/* Main Content */}}
      <div className="max-w-5xl mx-auto px-6 py-12">

        {{/* Intro */}}
        {f'<p className="text-lg text-slate-700 leading-relaxed mb-10 border-l-4 border-blue-500 pl-5">{intro}</p>' if intro else ""}

        {{/* Sections */}}
{sections_jsx}

        {{/* FAQ */}}
{faq_jsx}

        {{/* CTA */}}
        <div className="bg-slate-900 text-white rounded-xl p-8 mt-12 text-center">
          <p className="text-slate-300 mb-4">{cta}</p>
          <a
            href="/contact"
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Request a Quote
          </a>
        </div>
      </div>
    </div>
  );
}}
"""


def main():
    rewritten_files = sorted(REWRITTEN_DIR.glob("*.json"))

    if not rewritten_files:
        print("No rewritten files found. Run rewrite.py first.")
        return

    print(f"Generating {len(rewritten_files)} TSX components...\n")

    success = 0
    for rewritten_file in rewritten_files:
        slug = rewritten_file.stem
        component_name = to_pascal(slug) + "Page"
        out_file = OUTPUT_DIR / f"{component_name}.tsx"

        with open(rewritten_file, encoding="utf-8") as f:
            data = json.load(f)

        tsx = generate_tsx(data)

        with open(out_file, "w", encoding="utf-8") as f:
            f.write(tsx)

        print(f"  OK {component_name}.tsx")
        success += 1

    print(f"\nDone: {success} TSX files written to output/src/pages/")
    print("Copy the output/src/pages/ folder into your Lovable project.")


if __name__ == "__main__":
    main()
