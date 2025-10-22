"""Mapea imágenes de `assets/` a los items de `imbox.html` por coincidencia de nombre de archivo.

Uso:
  python scripts/map_images.py --dry-run
  python scripts/map_images.py --apply

- Busca archivos en c:/PAGINAIA/assets (jpg/png/webp).
- Para cada archivo, usa el nombre (sin extensión) como posible `id` del item, p.ej. `mini-pie-manzana.jpg` -> id `mini-pie-manzana`.
- Si encuentra match, actualiza `img` en `c:/PAGINAIA/CHATGPT/imbox.html` con la ruta relativa `./assets/<file>`.
- Hace backup automático `imbox.html.bak` antes de aplicar.

"""
import argparse
from pathlib import Path
import re

ROOT = Path('c:/PAGINAIA')
ASSETS = ROOT / 'assets'
CHAT = ROOT / 'CHATGPT' / 'imbox.html'

IMG_EXTS = ['.jpg', '.jpeg', '.png', '.webp', '.gif']

parser = argparse.ArgumentParser()
parser.add_argument('--dry-run', action='store_true', help='No aplica cambios, solo muestra el plan')
parser.add_argument('--apply', action='store_true', help='Aplica los cambios y crea backup')
parser.add_argument('--target', type=str, help='Ruta al imbox.html objetivo (opcional)')
args = parser.parse_args()

# determine target imbox.html
if args.target:
    CHAT = Path(args.target)
else:
    # try common locations
    candidates = [ROOT / 'CHATGPT' / 'imbox.html', ROOT / 'almendrabocaditos' / 'imbox.html']
    CHAT = None
    for c in candidates:
        if c.exists():
            CHAT = c
            break

if not CHAT or not CHAT.exists():
    print('ERROR: no se encontró imbox.html en las ubicaciones esperadas.')
    print('Busca en:', ', '.join([str(p) for p in [ROOT / 'CHATGPT' / 'imbox.html', ROOT / 'almendrabocaditos' / 'imbox.html']]))
    print('Usa --target para indicar la ruta exacta.')
    raise SystemExit(1)

files = [p for p in ASSETS.iterdir() if p.suffix.lower() in IMG_EXTS] if ASSETS.exists() else []
print(f'Encontradas {len(files)} imágenes en {ASSETS}')

html = CHAT.read_text(encoding='utf-8')

# build index de items id -> current img
pattern = re.compile(r"\{\s*id:\s*\"(?P<id>[\w\-]+)\"[\s\S]*?img:\s*\"(?P<img>[^\"]*)\"", re.MULTILINE)
items = {m.group('id'): m.group('img') for m in pattern.finditer(html)}
print(f'Items detectados en imbox.html: {len(items)}')

plan = []
for f in files:
    key = f.stem
    if key in items:
        rel = f'./assets/{f.name}'
        current = items[key]
        if current != rel:
            plan.append((key, str(f.name), current, rel))
    else:
        # try fuzzy match: replace underscores/spaces
        alt = key.replace('_','-').lower()
        if alt in items:
            rel = f'./assets/{f.name}'
            current = items[alt]
            if current != rel:
                plan.append((alt, str(f.name), current, rel))

if not plan:
    print('No hay coincidencias entre nombres de archivos y ids detectados. Nada que hacer.')
else:
    print('Plan de cambios:')
    for idn, fname, old, new in plan:
        print(f' - {idn}: {old} -> {new}')

if args.dry_run:
    print('\nDry run completado. Usa --apply para aplicar los cambios.')
    raise SystemExit(0)

if args.apply:
    # backup
    bak = CHAT.with_suffix(CHAT.suffix + '.bak')
    CHAT.rename(bak)
    s = bak.read_text(encoding='utf-8')
    for idn, fname, old, new in plan:
        # regex replace only the first occurrence for the item id
        s = re.sub(rf"(id:\s*\"{idn}\"[\s\S]*?img:\s*)\"[^\"]*\"",
                   rf"\1\"{new}\"", s, count=1)
    CHAT.write_text(s, encoding='utf-8')
    print('Cambios aplicados. Backup creado en', bak)
    raise SystemExit(0)

print('Nada aplicado. Ejecuta con --dry-run o --apply.')
