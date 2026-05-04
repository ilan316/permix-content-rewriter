"""
main.py — Runs the full pipeline: scrape → rewrite → generate
Usage: python scripts/main.py
"""

import subprocess
import sys
from pathlib import Path

SCRIPTS_DIR = Path(__file__).parent


def run(script: str):
    print(f"\n{'='*50}")
    print(f"Running: {script}")
    print("="*50)
    result = subprocess.run(
        [sys.executable, str(SCRIPTS_DIR / script)],
        check=True
    )
    return result


if __name__ == "__main__":
    run("scrape.py")
    run("rewrite.py")
    run("generate.py")
    print("\n✓ Pipeline complete. TSX files are in output/src/pages/")
