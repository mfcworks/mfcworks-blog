#!/usr/bin/env python3
"""Convert Hugo shortcodes in migrated markdown to Nuxt Content MDC syntax.

Usage: python3 scripts/convert-shortcodes.py [--only name,name] [files...]
Default target: content/**/*.md. Escaped examples ({{</* ... */>}}) and
fenced code blocks are left untouched.
"""
import re, sys, glob

def attrs_to_mdc(attrs: str) -> str:
    attrs = re.sub(r'\s+', ' ', attrs).strip()
    return attrs

def convert(text: str, only: set | None) -> str:
    def want(name):
        return only is None or name in only

    # img_gallery (self-closing)
    if want('img_gallery'):
        text = re.sub(r'\{\{<\s*img_gallery\s+([^>]*?)\s*>\}\}',
                      lambda m: f'::img-gallery{{{attrs_to_mdc(m.group(1))}}}\n::', text)
    # figure (Hugo built-in, self-closing)
    if want('figure'):
        text = re.sub(r'\{\{<\s*figure\s+([^>]*?)\s*>\}\}',
                      lambda m: f':figure-img{{{attrs_to_mdc(m.group(1))}}}', text)
    # info_cards (self-closing)
    if want('info_cards'):
        text = re.sub(r'\{\{<\s*info_cards\s+([^>]*?)\s*>\}\}',
                      lambda m: f':info-cards{{{attrs_to_mdc(m.group(1))}}}', text)
    # bs_img_card (self-closing, attrs may span lines)
    if want('bs_img_card'):
        text = re.sub(r'\{\{<\s*bs_img_card\s+([^>]*?)\s*>\}\}',
                      lambda m: f':bs-img-card{{{attrs_to_mdc(m.group(1))}}}', text, flags=re.S)
    # bs_row / close_div pair
    if want('bs_row'):
        text = re.sub(r'\{\{<\s*bs_row\s*>\}\}', '::bs-row', text)
        text = re.sub(r'\{\{<\s*close_div\s*>\}\}', '::', text)
    # details pair (positional arg = summary)
    if want('details'):
        text = re.sub(r'\{\{<\s*details\s+"([^"]*)"\s*>\}\}',
                      lambda m: f'::details-block{{summary="{m.group(1)}"}}', text)
        text = re.sub(r'\{\{<\s*/details\s*>\}\}', '::', text)
    # columns / column / endcolumns -> named slots
    if want('columns'):
        text = re.sub(r'\{\{<\s*columns\s*>\}\}', '::columns\n#left', text)
        text = re.sub(r'\{\{<\s*column\s*>\}\}', '#right', text)
        text = re.sub(r'\{\{<\s*endcolumns\s*>\}\}', '::', text)
    # gist (positional args: user id)
    if want('gist'):
        text = re.sub(r'\{\{<\s*gist\s+(\S+)\s+(\S+)\s*>\}\}',
                      lambda m: f':gist{{user="{m.group(1)}" id="{m.group(2)}"}}', text)
    # internal links: old Hugo demo URLs -> this port's URL design
    if want('links'):
        text = re.sub(r'\]\(/en/posts/2020/([a-z0-9-]+)/\)', r'](/posts/\1/)', text)
        text = re.sub(r'\]\(/post/2020/([a-z0-9-]+)/\)', r'](/posts/\1/)', text)
        text = re.sub(r'\]\(/en/([a-z]+)/\)', r'](/\1/)', text)
    # youtube (Hugo built-in, positional arg = id)
    if want('youtube'):
        text = re.sub(r'\{\{<\s*youtube\s+(\S+)\s*>\}\}',
                      lambda m: f':youtube{{id="{m.group(1)}"}}', text)
    return text

def main():
    args = sys.argv[1:]
    only = None
    files = []
    i = 0
    while i < len(args):
        if args[i] == '--only':
            only = set(args[i + 1].split(','))
            i += 2
        else:
            files.append(args[i])
            i += 1
    if not files:
        files = sorted(glob.glob('content/**/*.md', recursive=True))
    for path in files:
        src = open(path).read()
        # protect fenced code blocks
        parts = re.split(r'(```.*?```)', src, flags=re.S)
        out = ''.join(p if p.startswith('```') else convert(p, only) for p in parts)
        if out != src:
            open(path, 'w').write(out)
            print('converted', path)

if __name__ == '__main__':
    main()
