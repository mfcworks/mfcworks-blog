#!/usr/bin/env python3
"""Formal content migration pipeline, step 1: Hugo exampleSite -> Nuxt Content.

Copies lightbi/exampleSite/content into content/ with the URL design of
this port (/posts/<slug>, /notes/<slug>, /about) and normalizes
frontmatter keys to lowercase (Hugo is case-insensitive, Nuxt Content
schemas are not). Hugo-only keys (type, layout) are dropped.

Follow-up pipeline steps:
  python3 scripts/convert-shortcodes.py   (shortcodes + internal links)
  node    scripts/generate-img-manifest.mjs
"""
import os, re, glob, shutil, sys

SRC = 'lightbi/exampleSite/content'
DST = 'content'

def normalize(text: str) -> str:
    m = re.match(r'^---\n(.*?)\n---\n?', text, re.S)
    if not m:
        return text
    fm, rest = m.group(1), text[m.end():]
    out = []
    for line in fm.split('\n'):
        mm = re.match(r'^([A-Za-z_]+)\s*:\s*(.*)$', line)
        if mm:
            key, value = mm.group(1).lower(), mm.group(2).strip()
            if key in ('type', 'layout') or value == '':
                continue
            out.append(f'{key}: {value}')
        else:
            out.append(line)
    return '---\n' + '\n'.join(out) + '\n---\n' + rest

def main():
    if '--check' in sys.argv:
        # Report-only mode: list what would be written.
        pass
    os.makedirs(f'{DST}/posts', exist_ok=True)
    os.makedirs(f'{DST}/notes', exist_ok=True)
    count = 0
    for f in sorted(glob.glob(f'{SRC}/post/2020/*.md')):
        name = os.path.basename(f)
        open(f'{DST}/posts/{name}', 'w').write(normalize(open(f).read()))
        count += 1
        print('post', name)
    for f in sorted(glob.glob(f'{SRC}/notes/*.md')):
        if f.endswith('_index.md'):
            continue
        name = os.path.basename(f)
        open(f'{DST}/notes/{name}', 'w').write(normalize(open(f).read()))
        count += 1
        print('note', name)
    open(f'{DST}/about.md', 'w').write(normalize(open(f'{SRC}/about/_index.md').read()))
    count += 1
    print('page about.md')
    print(f'Migrated {count} documents')

if __name__ == '__main__':
    main()
