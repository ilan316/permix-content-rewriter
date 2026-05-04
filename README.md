# PerMix Content Rewriter

Scrapes 35 product pages from permixmixers.com, rewrites them via Claude API, and generates React TSX components ready for Lovable.

## Setup

```bash
pip install -r requirements.txt
cp .env.example .env
# Add your ANTHROPIC_API_KEY to .env
```

## Run

```bash
# Full pipeline (recommended)
python scripts/main.py

# Or step by step:
python scripts/scrape.py    # → data/scraped/
python scripts/rewrite.py   # → data/rewritten/
python scripts/generate.py  # → output/src/pages/
```

## Output

35 React TSX files in `output/src/pages/` — one per product page.
Copy them into your Lovable project's `src/pages/` folder.

## Pages

| Category | Count |
|----------|-------|
| Powder Mixers | 12 |
| Liquid Mixers | 8 |
| Paste Mixers | 5 |
| Mills | 7 |
| Solutions | 3 |
| **Total** | **35** |
