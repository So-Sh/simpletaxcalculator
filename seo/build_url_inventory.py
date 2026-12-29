#!/usr/bin/env python3
"""Build the canonical URL inventory snapshot from the repo's route/data sources.

Usage: python3 seo/build_url_inventory.py
Writes: seo/baseline/2026-12-29/url-inventory.csv
        seo/baseline/2026-12-29/excluded-placeholders.csv
        seo/baseline/2026-12-29/gsc-page-metrics-mapped.csv
        seo/baseline/2026-12-29/cluster-baseline.csv
"""
import csv
import glob
import json
import os
import re
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = os.path.join(ROOT, 'seo', 'baseline', '2026-12-29')
ORIGIN = 'https://simpletaxcalculator.app'

states_index = json.load(open(os.path.join(ROOT, 'src/data/meta/states-index.json')))
state_rows = {s['slug']: s for s in states_index}
property_slugs = [s['slug'] for s in json.load(open(os.path.join(ROOT, 'src/data/rates/property-tax-2024.json')))['states']]
gas_slugs = [s['slug'] for s in json.load(open(os.path.join(ROOT, 'src/data/rates/gas-tax.json')))['states']]
cap_slugs = [s['slug'] for s in json.load(open(os.path.join(ROOT, 'src/data/rates/capital-gains.json')))['states']]
inh_slugs = [s['slug'] for s in json.load(open(os.path.join(ROOT, 'src/data/rates/inheritance-tax.json')))['states']]
ha_index = json.load(open(os.path.join(ROOT, 'src/data/meta/home-affordability-counties-index.json')))
ha_states = [s['slug'] for s in states_index if 'home-affordability' in s.get('availableTaxTypes', [])]

# Matches src/app/sitemap.ts currently: homepage + 4 pillars + state hubs + availableTaxTypes combos
sitemap_paths = {'/', '/sales-tax', '/property-tax', '/gas-tax', '/capital-gains'}
for s in states_index:
    sitemap_paths.add(f"/{s['slug']}")
    for t in s.get('availableTaxTypes', []):
        sitemap_paths.add(f"/{s['slug']}/{t}")

rows = []


def add(path, group, tax_type='', state='', source='', notes=''):
    rows.append({
        'url': ORIGIN + path,
        'path': path,
        'group': group,
        'tax_type': tax_type,
        'state': state,
        'source': source,
        'in_current_sitemap': 'yes' if path in sitemap_paths else 'no',
        'in_states_index': 'yes' if state in state_rows else ('n/a' if not state else 'no'),
        'notes': notes,
    })


add('/', 'homepage', source='src/app/page.tsx')
for path, label in [
    ('/sales-tax', 'Sales Tax'),
    ('/property-tax', 'Property Tax'),
    ('/gas-tax', 'Gas Tax'),
    ('/capital-gains', 'Capital Gains'),
    ('/inheritance-tax', 'Inheritance Tax'),
    ('/home-affordability', 'Home Affordability'),
]:
    add(path, 'pillar', tax_type=label.lower().replace(' ', '-'), source=f'src/app{path}/page.tsx')

for s in states_index:
    add(f"/{s['slug']}", 'state-hub', state=s['slug'], source='src/app/[state]/page.tsx')

for slug in [s['slug'] for s in states_index]:
    add(f'/{slug}/sales-tax', 'state-tax', 'sales-tax', slug,
        'src/app/[state]/sales-tax/page.tsx', 'generated for all states-index slugs; Delaware data exists but index omits sales-tax')
for slug in property_slugs:
    add(f'/{slug}/property-tax', 'state-tax', 'property-tax', slug,
        'src/app/[state]/property-tax/page.tsx', 'generated from property-tax-2024.json (51 jurisdictions)')
for slug in gas_slugs:
    add(f'/{slug}/gas-tax', 'state-tax', 'gas-tax', slug,
        'src/app/[state]/gas-tax/page.tsx', 'generated from gas-tax.json (51 jurisdictions)')
for slug in cap_slugs:
    add(f'/{slug}/capital-gains', 'state-tax', 'capital-gains', slug,
        'src/app/[state]/capital-gains/page.tsx', 'generated from capital-gains.json (51 jurisdictions)')
for slug in inh_slugs:
    add(f'/{slug}/inheritance-tax', 'state-tax', 'inheritance-tax', slug,
        'src/app/[state]/inheritance-tax/page.tsx', 'only 5 inheritance-tax states')
for slug in ha_states:
    add(f'/{slug}/home-affordability', 'home-affordability-state', 'home-affordability', slug,
        'src/app/[state]/home-affordability/page.tsx', 'gated by states-index availableTaxTypes')
for c in ha_index:
    add(f"/{c['stateSlug']}/home-affordability/{c['slug']}", 'home-affordability-county',
        'home-affordability', c['stateSlug'],
        'src/app/[state]/home-affordability/[county]/page.tsx', c.get('name', ''))

blog_slugs = sorted(os.path.basename(p)[:-4] for p in glob.glob(os.path.join(ROOT, 'content/blog/*.mdx')))
add('/blog', 'blog', source='src/app/blog/page.tsx')
for slug in blog_slugs:
    add(f'/blog/{slug}', 'blog', source='content/blog/%s.mdx' % slug)

for slug in ['talha', 'ray', 'saeed']:
    add(f'/authors/{slug}', 'author', source='src/app/authors/[slug]/page.tsx')

for path, label in [
    ('/about', 'about'),
    ('/editorial-policy', 'editorial-policy'),
    ('/contact', 'contact'),
    ('/privacy', 'privacy'),
    ('/terms', 'terms'),
]:
    add(path, 'trust-legal', source=f'src/app{path}/page.tsx')

rows.sort(key=lambda r: r['path'])
assert len(rows) == 667, f'Expected 667 canonical URLs, got {len(rows)}'
os.makedirs(BASE, exist_ok=True)
with open(os.path.join(BASE, 'url-inventory.csv'), 'w', newline='') as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
    w.writeheader(); w.writerows(rows)

# After this fix: placeholders (national + 46 state) currently generated but should not be indexed
ph = [{'url': ORIGIN + '/self-employment-tax', 'path': '/self-employment-tax',
       'group': 'coming-soon-placeholder', 'recommendation': 'noindex or remove until tool launches'}]
for s in states_index:
    path = f"/{s['slug']}/self-employment-tax"
    ph.append({'url': ORIGIN + path, 'path': path,
               'group': 'coming-soon-placeholder', 'recommendation': 'noindex or remove until tool launches'})
with open(os.path.join(BASE, 'excluded-placeholders.csv'), 'w', newline='') as f:
    w = csv.DictWriter(f, fieldnames=list(ph[0].keys()))
    w.writeheader(); w.writerows(ph)

# Map GSC Pages.csv to inventory + group, flag non-inventory URLs
inv_by_path = {r['path']: r for r in rows}
pages_csv = os.path.join(BASE, 'gsc-3-months', 'Pages.csv')
mapped = []
anomalies = []
for r in csv.DictReader(open(pages_csv)):
    url = r['Top pages']
    m = re.match(r'^https?://simpletaxcalculator\.app(.*)$', url)
    path = (m.group(1) or '/') if m else url
    inv = inv_by_path.get(path)
    row = {
        'url': url, 'path': path,
        'group': inv['group'] if inv else 'NOT_IN_CANONICAL_INVENTORY',
        'tax_type': inv['tax_type'] if inv else '',
        'state': inv['state'] if inv else '',
        'clicks': r['Clicks'], 'impressions': r['Impressions'],
        'ctr': r['CTR'], 'position': r['Position'],
        'in_current_sitemap': inv['in_current_sitemap'] if inv else 'n/a',
    }
    mapped.append(row)
    if not inv:
        anomalies.append(row)
with open(os.path.join(BASE, 'gsc-page-metrics-mapped.csv'), 'w', newline='') as f:
    w = csv.DictWriter(f, fieldnames=list(mapped[0].keys()))
    w.writeheader(); w.writerows(mapped)

# Cluster baseline from Pages.csv
agg = defaultdict(lambda: {'pages': 0, 'clicks': 0, 'impressions': 0, 'weighted_position': 0.0})
for r in mapped:
    g = r['group']
    if g == 'state-tax' and r['tax_type']:
        g = f"state-tax/{r['tax_type']}"
    a = agg[g]
    a['pages'] += 1
    a['clicks'] += int(r['clicks'])
    imp = int(r['impressions'])
    a['impressions'] += imp
    a['weighted_position'] += float(r['position']) * imp
cluster_rows = []
for g, a in agg.items():
    cluster_rows.append({
        'group': g,
        'pages': a['pages'],
        'clicks': a['clicks'],
        'impressions': a['impressions'],
        'ctr_pct': round(a['clicks'] / a['impressions'] * 100, 3) if a['impressions'] else 0,
        'avg_position': round(a['weighted_position'] / a['impressions'], 1) if a['impressions'] else '',
    })
cluster_rows.sort(key=lambda x: -x['impressions'])
with open(os.path.join(BASE, 'cluster-baseline.csv'), 'w', newline='') as f:
    w = csv.DictWriter(f, fieldnames=list(cluster_rows[0].keys()))
    w.writeheader(); w.writerows(cluster_rows)

print('canonical URLs:', len(rows))
print('sitemap coverage:', sum(1 for r in rows if r['in_current_sitemap'] == 'yes'), '/', len(rows))
print('placeholders:', len(ph))
print('gsc pages mapped:', len(mapped), 'anomalies:', len(anomalies))
for a in anomalies[:20]: print(' anomaly:', a['path'], a['clicks'], a['impressions'])