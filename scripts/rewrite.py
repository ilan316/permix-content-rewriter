"""
rewrite.py — Rewrites scraped content using Claude API
Input:  data/scraped/<slug>.json
Output: data/rewritten/<slug>.json
"""

import json
import os
import time
from pathlib import Path
from dotenv import load_dotenv
import anthropic

load_dotenv(Path(__file__).parent.parent / ".env")

BASE_DIR = Path(__file__).parent.parent
SCRAPED_DIR = BASE_DIR / "data" / "scraped"
OUTPUT_DIR = BASE_DIR / "data" / "rewritten"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

client = anthropic.Anthropic()
MODEL = "claude-sonnet-4-6"

SYSTEM_PROMPT = """You are a professional technical content writer specializing in industrial mixing and processing equipment.
Your task is to rewrite product page content for industrial mixing equipment.

Rules:
- Language: English only
- Tone: Professional, technical, precise — similar to industrial equipment documentation
- Structure: Keep the EXACT same structure as the source (same headings, same table columns, same FAQ format)
- Content: Completely rewrite all sentences and paragraphs using different wording — no copy-pasting from source
- Tables: Preserve all table headers and row labels, rewrite all cell content
- FAQ: Keep the same questions (reworded), write new answers
- Do NOT add marketing fluff or change the technical meaning
- Output ONLY valid JSON, no markdown code blocks"""

REWRITE_PROMPT = """Rewrite the following scraped product page content.

Source data:
{source_json}

Return a JSON object with this exact structure:
{{
  "slug": "<same as source>",
  "category": "<same as source>",
  "title": "<rewritten page title>",
  "subtitle": "<1-line technical subtitle>",
  "intro": "<2-3 sentence technical introduction paragraph>",
  "sections": [
    {{
      "heading": "<rewritten section heading>",
      "level": <2 or 3>,
      "content": [
        "<paragraph or sentence>",
        {{"list": ["item 1", "item 2", "..."]}}
      ],
      "table": {{
        "headers": ["col1", "col2", "..."],
        "rows": [["cell", "cell"], ["cell", "cell"]]
      }}
    }}
  ],
  "faq": [
    {{
      "question": "<rewritten question>",
      "answer": "<rewritten technical answer>"
    }}
  ],
  "cta": "<short call-to-action sentence for engineers>"
}}

Note: "table" and "faq" are optional — only include if present in the source data."""


def rewrite_page(scraped_data: dict) -> dict:
    source_json = json.dumps(scraped_data, indent=2, ensure_ascii=False)

    # Truncate if too long (keep within token limits)
    if len(source_json) > 12000:
        source_json = source_json[:12000] + "\n... [truncated]"

    prompt = REWRITE_PROMPT.format(source_json=source_json)

    message = client.messages.create(
        model=MODEL,
        max_tokens=8000,
        system=SYSTEM_PROMPT,
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    raw = message.content[0].text.strip()

    # Strip markdown code fences if present
    if raw.startswith("```"):
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]
        raw = raw.strip()
    if raw.endswith("```"):
        raw = raw[:-3].strip()

    return json.loads(raw)


def main():
    scraped_files = sorted(SCRAPED_DIR.glob("*.json"))

    if not scraped_files:
        print("No scraped files found. Run scrape.py first.")
        return

    print(f"Rewriting {len(scraped_files)} pages with Claude API...\n")

    success = 0
    errors = []

    for scraped_file in scraped_files:
        slug = scraped_file.stem
        out_file = OUTPUT_DIR / f"{slug}.json"

        if out_file.exists():
            print(f"  Skipping {slug} (already rewritten)")
            success += 1
            continue

        print(f"  Rewriting: {slug}")

        with open(scraped_file, encoding="utf-8") as f:
            scraped_data = json.load(f)

        try:
            rewritten = rewrite_page(scraped_data)
            rewritten["slug"] = slug  # ensure slug is preserved
            with open(out_file, "w", encoding="utf-8") as f:
                json.dump(rewritten, f, indent=2, ensure_ascii=False)
            success += 1
            print(f"    ✓ Done: {rewritten.get('title', slug)}")
        except json.JSONDecodeError as e:
            print(f"    ✗ JSON parse error for {slug}: {e}")
            errors.append({"slug": slug, "error": f"JSON: {e}"})
        except Exception as e:
            print(f"    ✗ Error for {slug}: {e}")
            errors.append({"slug": slug, "error": str(e)})

        # Small delay to respect API rate limits
        time.sleep(0.5)

    print(f"\nDone: {success}/{len(scraped_files)} rewritten successfully.")
    if errors:
        print(f"Errors ({len(errors)}):")
        for e in errors:
            print(f"  - {e['slug']}: {e['error']}")


if __name__ == "__main__":
    main()
