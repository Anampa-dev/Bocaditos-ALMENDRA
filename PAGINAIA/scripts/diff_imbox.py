import difflib
from pathlib import Path

p1 = Path(r"c:/PAGINAIA/CHATGPT/imbox.html")
p2 = Path(r"c:/PAGINAIA/almendrabocaditos/imbox.html")

if not p1.exists():
    print(f"MISSING: {p1}")
if not p2.exists():
    print(f"MISSING: {p2}")

s1 = p1.read_text(encoding='utf-8') if p1.exists() else ''
s2 = p2.read_text(encoding='utf-8') if p2.exists() else ''

if s1 == s2:
    print("IDENTICAL: both files are byte-for-byte identical.")
else:
    print("DIFFER: showing unified diff (first 400 lines):\n")
    d = difflib.unified_diff(
        s1.splitlines(), s2.splitlines(),
        fromfile=str(p1), tofile=str(p2), lineterm='')
    out = []
    for i, line in enumerate(d):
        out.append(line)
        if i>400:
            out.append('... diff truncated ...')
            break
    print('\n'.join(out))

# extract <title> lines for quick check
import re
m1 = re.search(r"<title>(.*?)</title>", s1, re.I|re.S)
m2 = re.search(r"<title>(.*?)</title>", s2, re.I|re.S)
print('\nTITLE CHECK:')
print('CHATGPT title ->', m1.group(1).strip() if m1 else 'NOT FOUND')
print('almendrabocaditos title ->', m2.group(1).strip() if m2 else 'NOT FOUND')

# counts
print('\nLINE COUNTS:')
print(f'{p1}:', len(s1.splitlines()))
print(f'{p2}:', len(s2.splitlines()))

# Save a quick JSON manifest with some metadata
import json
meta = {
    'chatgpt_exists': p1.exists(),
    'almendraboc_exists': p2.exists(),
    'chatgpt_lines': len(s1.splitlines()),
    'almendraboc_lines': len(s2.splitlines())
}
Path(r"c:/PAGINAIA/scripts/diff_imbox_meta.json").write_text(json.dumps(meta, indent=2), encoding='utf-8')
print('\nWrote metadata to scripts/diff_imbox_meta.json')
