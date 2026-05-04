"""
scrape.py — Scrapes all 35 product pages from permixmixers.com
Output: data/scraped/<slug>.json
"""

import json
import time
import re
from pathlib import Path
import requests
from bs4 import BeautifulSoup

BASE_DIR = Path(__file__).parent.parent
URLS_FILE = Path(__file__).parent / "urls.json"
OUTPUT_DIR = BASE_DIR / "data" / "scraped"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0 Safari/537.36"
}

DELAY = 1.5


def clean_text(text: str) -> str:
    return re.sub(r"\s+", " ", text.strip())


def extract_tables(soup: BeautifulSoup) -> list[dict]:
    tables = []
    for table in soup.find_all("table"):
        headers = [clean_text(th.get_text()) for th in table.find_all("th")]
        rows = []
        for tr in table.find_all("tr"):
            cells = [clean_text(td.get_text()) for td in tr.find_all("td")]
            if cells:
                rows.append(cells)
        if headers or rows:
            tables.append({"headers": headers, "rows": rows})
    return tables


def extract_faq(soup: BeautifulSoup) -> list[dict]:
    faq_items = []
    # Look for FAQ patterns: dt/dd, accordion items, or Q: A: patterns
    for faq_section in soup.find_all(["div", "section"], class_=re.compile(r"faq|accordion", re.I)):
        questions = faq_section.find_all(["dt", "h3", "h4", "button", "summary"])
        answers = faq_section.find_all(["dd", "p", "div"])
        for i, q in enumerate(questions):
            q_text = clean_text(q.get_text())
            if q_text and len(q_text) > 10:
                a_text = clean_text(answers[i].get_text()) if i < len(answers) else ""
                faq_items.append({"question": q_text, "answer": a_text})
    return faq_items


def extract_sections(soup: BeautifulSoup) -> list[dict]:
    sections = []
    main_content = soup.find("main") or soup.find("article") or soup.find("div", class_=re.compile(r"content|entry|post", re.I)) or soup.body

    if not main_content:
        return sections

    current_section = None

    for element in main_content.find_all(["h1", "h2", "h3", "h4", "p", "ul", "ol", "table"]):
        tag = element.name

        if tag in ["h1", "h2", "h3", "h4"]:
            if current_section:
                sections.append(current_section)
            current_section = {
                "level": int(tag[1]),
                "heading": clean_text(element.get_text()),
                "content": [],
                "table": None
            }
        elif tag == "p" and current_section is not None:
            text = clean_text(element.get_text())
            if text and len(text) > 20:
                current_section["content"].append(text)
        elif tag in ["ul", "ol"] and current_section is not None:
            items = [clean_text(li.get_text()) for li in element.find_all("li") if clean_text(li.get_text())]
            if items:
                current_section["content"].append({"list": items})
        elif tag == "table" and current_section is not None:
            headers = [clean_text(th.get_text()) for th in element.find_all("th")]
            rows = []
            for tr in element.find_all("tr"):
                cells = [clean_text(td.get_text()) for td in tr.find_all("td")]
                if cells:
                    rows.append(cells)
            if headers or rows:
                current_section["table"] = {"headers": headers, "rows": rows}

    if current_section:
        sections.append(current_section)

    return sections


def scrape_page(entry: dict) -> dict:
    url = entry["url"]
    print(f"  Scraping: {entry['title']} ({url})")

    resp = requests.get(url, headers=HEADERS, timeout=15)
    resp.raise_for_status()
    soup = BeautifulSoup(resp.text, "html.parser")

    # Remove nav, header, footer, scripts, styles
    for tag in soup.find_all(["nav", "header", "footer", "script", "style", "noscript"]):
        tag.decompose()

    # Page title
    title_tag = soup.find("h1")
    page_title = clean_text(title_tag.get_text()) if title_tag else entry["title"]

    # Meta description
    meta_desc = ""
    meta = soup.find("meta", attrs={"name": "description"})
    if meta:
        meta_desc = meta.get("content", "")

    sections = extract_sections(soup)
    faq = extract_faq(soup)

    return {
        "slug": entry["slug"],
        "category": entry["category"],
        "title": page_title,
        "meta_description": meta_desc,
        "url": url,
        "sections": sections,
        "faq": faq
    }


def main():
    with open(URLS_FILE, encoding="utf-8") as f:
        urls = json.load(f)

    print(f"Scraping {len(urls)} pages...\n")

    success = 0
    errors = []

    for entry in urls:
        slug = entry["slug"]
        out_file = OUTPUT_DIR / f"{slug}.json"

        if out_file.exists():
            print(f"  Skipping {slug} (already scraped)")
            success += 1
            continue

        try:
            data = scrape_page(entry)
            with open(out_file, "w", encoding="utf-8") as f:
                json.dump(data, f, indent=2, ensure_ascii=False)
            success += 1
        except Exception as e:
            print(f"  ERROR scraping {slug}: {e}")
            errors.append({"slug": slug, "error": str(e)})

        time.sleep(DELAY)

    print(f"\nDone: {success}/{len(urls)} scraped successfully.")
    if errors:
        print(f"Errors ({len(errors)}):")
        for e in errors:
            print(f"  - {e['slug']}: {e['error']}")


if __name__ == "__main__":
    main()
