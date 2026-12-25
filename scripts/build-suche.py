#!/usr/bin/env python3
"""Baut suche/index.json aus Seitentiteln, Beschreibungen und FAQ-Fragen/-Antworten.
Nur Standardbibliothek, kein Netz, keine KI. Aufruf im Repo-Root: python scripts/build-suche.py"""
import glob, html, json, re, sys
ANS = 200
def clean(x):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', x))).strip()
def faqs(raw):
    out = []
    for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>', raw, re.S):
        try: d = json.loads(b)
        except Exception: continue
        for o in (d if isinstance(d, list) else [d]):
            if isinstance(o, dict) and o.get('@type') == 'FAQPage':
                for q in o.get('mainEntity', []):
                    a = q.get('acceptedAnswer', {}).get('text', '')
                    out.append((clean(q.get('name', '')), clean(a)))
    return out
pages, seen = [], set()
files = sorted(glob.glob('ratgeber/*/index.html')) + ['index.html'] + sorted(
    f for f in glob.glob('*/index.html') + glob.glob('hilfe/*/index.html') if not f.startswith(('ratgeber', 'suche', 'tools', 'node_modules')))
for f in files:
    f = f.replace('\\', '/')
    if f in seen: continue
    seen.add(f)
    raw = open(f, encoding='utf-8', errors='ignore').read()
    m = re.search(r'<title>(.*?)</title>', raw, re.S)
    if not m: continue
    title = clean(m.group(1)).replace(' | Praxly', '').strip()
    d = re.search(r'<meta name="description" content="([^"]*)"', raw)
    url = '/' + f.replace('index.html', '')
    k = 'r' if url.startswith('/ratgeber/') else 'p'
    e = {'t': title, 'u': url, 'k': k, 'd': clean(d.group(1)) if d else ''}
    fq = faqs(raw)
    if fq: e['f'] = [[q, a[:ANS] + ('…' if len(a) > ANS else '')] for q, a in fq]
    pages.append(e)
pages = [p for p in pages if p['t'] not in ('404',) and p['u'] not in ('/404/',)]
json.dump({'v': 1, 'n': len(pages), 'p': pages}, open('suche/index.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(pages), 'Seiten,', sum(len(p.get('f', [])) for p in pages), 'FAQ')
