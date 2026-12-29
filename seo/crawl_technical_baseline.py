#!/usr/bin/env python3
"""Crawl the current canonical URL inventory and capture a technical SEO baseline.

Reads seo/baseline/2026-12-29/url-inventory.csv, fetches each URL, and writes
seo/baseline/2026-12-29/technical-crawl.csv with status, robots, canonical,
title/description, H1, JSON-LD types, and internal-link counts.

Usage: python3 seo/crawl_technical_baseline.py
"""
import concurrent.futures
import csv
import json
import os
import re
import threading
import time
from urllib.parse import urljoin, urlparse, urldefrag

import requests
from bs4 import BeautifulSoup

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = os.path.join(ROOT, 'seo', 'baseline', '2026-12-29')
INVENTORY = os.path.join(BASE, 'url-inventory.csv')
OUT = os.path.join(BASE, 'technical-crawl.csv')
ORIGIN = 'https://simpletaxcalculator.app'
WORKERS = 10
TIMEOUT = 25

inventory = list(csv.DictReader(open(INVENTORY)))
paths = [r['path'] for r in inventory]
inv_by_path = {r['path']: r for r in inventory}

thread_local = threading.local()


def session():
    if not hasattr(thread_local, 's'):
        s = requests.Session()
        s.headers.update({
            'User-Agent': 'Mozilla/5.0 (compatible; SimpleTaxSEOBaseaudit/1.0; +https://simpletaxcalculator.app)',
            'Accept': 'text/html,application/xhtml+xml',
        })
        thread_local.s = s
    return thread_local.s


def norm_path(url):
    url = urldefrag(url)[0]
    p = urlparse(url)
    if p.netloc not in ('simpletaxcalculator.app', 'www.simpletaxcalculator.app'):
        return None
    path = p.path or '/'
    if len(path) > 1:
        path = path.rstrip('/')
    return path


def jsonld_types(soup):
    types = []
    for tag in soup.find_all('script', attrs={'type': 'application/ld+json'}):
        raw = tag.string or tag.get_text() or ''
        try:
            data = json.loads(raw)
        except Exception:
            continue
        items = data if isinstance(data, list) else [data]
        stack = list(items)
        while stack:
            item = stack.pop()
            if isinstance(item, dict):
                t = item.get('@type')
                if isinstance(t, str):
                    types.append(t)
                elif isinstance(t, list):
                    types.extend([x for x in t if isinstance(x, str)])
                for key in ('@graph', 'mainEntity', 'itemListElement', 'publisher', 'author', 'reviewedBy'):
                    if key in item:
                        v = item[key]
                        if isinstance(v, list):
                            stack.extend(v)
                        elif isinstance(v, dict):
                            stack.append(v)
            elif isinstance(item, list):
                stack.extend(item)
    # stable unique
    seen = set()
    out = []
    for t in types:
        if t not in seen:
            seen.add(t)
            out.append(t)
    return out


def fetch(path):
    url = ORIGIN + path
    s = session()
    last_err = ''
    for attempt in range(3):
        try:
            r = s.get(url, timeout=TIMEOUT, allow_redirects=True)
            return path, url, r, last_err
        except Exception as e:
            last_err = f'{type(e).__name__}: {e}'
            time.sleep(1.5 * (attempt + 1))
    return path, url, None, last_err


def parse_page(path, url, r):
    row = {
        'path': path,
        'url': url,
        'expected_group': inv_by_path.get(path, {}).get('group', ''),
        'http_status': r.status_code if r is not None else '',
        'final_url': r.url if r is not None else '',
        'redirected': '',
        'meta_robots': '',
        'x_robots_tag': '',
        'canonical': '',
        'canonical_matches_self': '',
        'title': '',
        'title_length': '',
        'title_duplicate_suffix': '',
        'meta_description': '',
        'meta_description_length': '',
        'h1': '',
        'h1_count': '',
        'json_ld_types': '',
        'links_internal_out': 0,
        'inbound_links': 0,
        'linked_from_header_or_footer': '',
        'crawl_error': '',
    }
    if r is None:
        row['crawl_error'] = 'request failed'
        return row, [], set(), False, ''
    row['redirected'] = 'yes' if len(r.history) > 0 else 'no'
    row['x_robots_tag'] = r.headers.get('X-Robots-Tag', '')
    ctype = r.headers.get('Content-Type', '')
    if 'html' not in ctype:
        row['crawl_error'] = f'non-html: {ctype}'
        return row, [], set(), False, ''
    soup = BeautifulSoup(r.text, 'lxml')
    meta_robots = soup.find('meta', attrs={'name': re.compile(r'^robots$', re.I)})
    if meta_robots:
        row['meta_robots'] = meta_robots.get('content', '')
    link = soup.find('link', attrs={'rel': lambda v: v and 'canonical' in [x.lower() for x in (v if isinstance(v, list) else v.split())]})
    if link:
        canon = link.get('href', '')
        row['canonical'] = urljoin(r.url, canon) if canon else ''
    if row['canonical']:
        cp = urlparse(row['canonical'])
        cp_path = cp.path.rstrip('/') or '/'
        row['canonical_matches_self'] = 'yes' if (cp.netloc == 'simpletaxcalculator.app' and cp_path == path) else 'no'
    else:
        row['canonical_matches_self'] = 'missing'
    title_tag = soup.find('title')
    if title_tag:
        title = re.sub(r'\s+', ' ', title_tag.get_text()).strip()
        row['title'] = title
        row['title_length'] = len(title)
        row['title_duplicate_suffix'] = 'yes' if title.count('— simpletaxcalculator.app') > 1 or title.count('| simpletaxcalculator.app') > 1 else 'no'
    meta_desc = soup.find('meta', attrs={'name': re.compile(r'^description$', re.I)})
    if meta_desc:
        desc = re.sub(r'\s+', ' ', meta_desc.get('content', '')).strip()
        row['meta_description'] = desc
        row['meta_description_length'] = len(desc)
    h1s = soup.find_all('h1')
    row['h1_count'] = len(h1s)
    if h1s:
        row['h1'] = re.sub(r'\s+', ' ', h1s[0].get_text(' ', strip=True)).strip()
    row['json_ld_types'] = ','.join(jsonld_types(soup))

    links = set()
    for a in soup.find_all('a', href=True):
        href = a['href'].strip()
        if href.startswith(('mailto:', 'tel:', 'javascript:')):
            continue
        full = urljoin(r.url, href)
        p = norm_path(full)
        if p:
            links.add(p)
    hf_links = set()
    for tag in soup.find_all(['header', 'footer', 'nav']):
        for a in tag.find_all('a', href=True):
            p = norm_path(urljoin(r.url, a['href'].strip()))
            if p:
                hf_links.add(p)
    row['links_internal_out'] = len(links)
    return row, links, hf_links, True, r.text


print(f'Fetching {len(paths)} canonical URLs with {WORKERS} workers...')
results = {}
outbound = {p: set() for p in paths}
hf_sitewide = set()
errors = []
t0 = time.time()
with concurrent.futures.ThreadPoolExecutor(max_workers=WORKERS) as ex:
    futs = {ex.submit(fetch, p): p for p in paths}
    done = 0
    for fut in concurrent.futures.as_completed(futs):
        path, url, r, err = fut.result()
        row, links, hf_links, ok, html = parse_page(path, url, r)
        if err:
            row['crawl_error'] = err
        results[path] = row
        if ok:
            outbound[path] = links
            hf_sitewide |= hf_links
        else:
            errors.append((path, row['crawl_error']))
        done += 1
        if done % 50 == 0:
            print(f'  {done}/{len(paths)} in {time.time()-t0:.1f}s')

# inbound link counts (number of crawled pages linking to each path)
inbound = {p: set() for p in paths}
for src, targets in outbound.items():
    for tgt in targets:
        if tgt in inbound:
            inbound[tgt].add(src)
for p in paths:
    results[p]['inbound_links'] = len(inbound[p])
    results[p]['linked_from_header_or_footer'] = 'yes' if p in hf_sitewide else 'no'

fieldnames = list(results[paths[0]].keys())
with open(OUT, 'w', newline='') as f:
    w = csv.DictWriter(f, fieldnames=fieldnames)
    w.writeheader()
    for p in paths:
        w.writerow(results[p])

print(f'Done in {time.time()-t0:.1f}s. Wrote {OUT}')
print('Errors:', len(errors))
for e in errors[:20]:
    print(' ', e)
