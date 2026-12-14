"""Refresh frontend snapshots from the canonical backend JSON files."""
from pathlib import Path
from shutil import copyfile
root = Path(__file__).resolve().parents[1]
for name in ('menu', 'horarios', 'servicios', 'alergenos', 'faqs', 'historia'):
    copyfile(root / 'backend/data' / f'{name}.json', root / 'frontend/src/data' / f'{name}.json')
