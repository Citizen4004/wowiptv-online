import os
import re
import sys

base = sys.argv[1].rstrip('/')
dist = 'dist'
count = 0

for root, _, files in os.walk(dist):
    for fn in files:
        fp = os.path.join(root, fn)
        if fn.endswith('.html'):
            txt = open(fp, encoding='utf-8').read()
            txt = re.sub(r'(href|src|action)="/(?!/)', rf'\1="{base}/', txt)
            open(fp, 'w', encoding='utf-8').write(txt)
            count += 1
        elif fn.endswith('.css'):
            txt = open(fp, encoding='utf-8').read()
            txt = re.sub(r'url\("/(?!/)', f'url("{base}/', txt)
            txt = re.sub(r'url\(/(?!/)', f'url({base}/', txt)
            open(fp, 'w', encoding='utf-8').write(txt)
            count += 1

print(f'Prefixed {count} HTML/CSS files for base path {base}')
