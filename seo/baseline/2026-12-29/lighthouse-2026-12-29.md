# Lighthouse baseline — 2026-12-29

Full Lighthouse 13.9.0 runs executed locally against the live site on 2026-12-29 (headless Chrome 159, default mobile emulation / Moto Power, Slow 4G). Raw JSON + HTML reports are in `lighthouse/`:

- `home.report.json` / `.html` — `https://simpletaxcalculator.app/` (fetch 2026-12-29T12:51:10Z)
- `gas-state.report.json` / `.html` — `https://simpletaxcalculator.app/indiana/gas-tax`
- `sales-state.report.json` / `.html` — `https://simpletaxcalculator.app/california/sales-tax`
- `county.report.json` / `.html` — `https://simpletaxcalculator.app/california/home-affordability/los-angeles-county`
- `blog.report.json` / `.html` — `https://simpletaxcalculator.app/blog/gas-tax-changes-by-state-2026`

The earlier pasted Chrome DevTools summary (Performance 100 / Accessibility 96 / Best Practices 100 / SEO 100) matches the homepage scores for Performance/Accessibility/SEO; the reproduced live run reports Best Practices 77 because of third-party cookies + console issues (details below).

## Score summary

| Template | URL | Performance | Accessibility | Best Practices | SEO | Agentic | FCP | LCP | TBT | CLS | SI |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Homepage | `/` | 100 | 96 | 77 | 100 | 100 | 1.0s | 1.0s | 30ms | 0 | 1.0s |
| Gas state | `/indiana/gas-tax` | 100 | 96 | 77 | 100 | 100 | 0.9s | 0.9s | 30ms | 0 | 2.1s |
| Sales state | `/california/sales-tax` | 100 | 91 | 77 | 100 | 50 | 1.0s | 1.0s | 30ms | 0 | 1.6s |
| County | `/california/home-affordability/los-angeles-county` | 100 | 93 | 77 | 100 | 100 | 1.0s | 1.0s | 20ms | 0 | 1.6s |
| Blog | `/blog/gas-tax-changes-by-state-2026` | 100 | 96 | 77 | 100 | 100 | 1.2s | 1.2s | 40ms | 0 | 1.2s |

All SEO audits pass on all five templates. Performance is green on all; no SEO performance blocker.

## Accessibility failures (exact nodes)

### Contrast — 12–20 failing elements per template

Primary cause: `--accent` `#06d6a0` on white fails badly (**1.88:1** vs required 4.5:1), affecting:
- Navbar logo `tax` span (`span.text-accent` inside `header`)
- Footer `text-white/50` and `text-white/30` on dark footer
- `text-muted/70`, `text-muted` on light backgrounds
- `text-accent` links, badges, stat labels, card metric values, etc.

Examples (homepage, 19 nodes): `div.max-w-6xl > a.flex > span.font-semibold > span.text-accent` (`#06d6a0` on `#ffffff`, contrast 1.88), homepage tool-card badges/links, "View all states", state cards.
- Gas state (20 nodes): accent label, `text-muted/70` county sublabels, rate cards, `text-accent` values.
- Sales state (12 nodes): accent logo, official-source link, monospace accent values, accent numerals, footer muted text.
- County (14 nodes): accent logo, segmented button, accent link, `dd.text-xs`, Freddie Mac link, Zillow link, footer muted text.
- Blog (13 nodes): accent logo, tag pills (`bg-accent/10 text-accent`), TOC label, HeroStat value, CTA button/link, footer muted text.

Recommended palette check: darken accent for text use (e.g. separate `--accent-text` meeting 4.5:1 on white) and lighten footer text/opacity; keep `#06d6a0` for large decorative/non-text graphics only. This is a site-wide token fix, not page-by-page.

### Other accessibility failures

- **Sales state:** `select-name` — the county dropdown (`select.w-full` in calculator card) has no associated `<label>`/`aria-label` (1 node).
- **County:** `link-in-text-block` — Freddie Mac link in assumptions `dd.text-xs` relies on color alone (contrast 2.56:1 vs surrounding text) and has no underline until hover; add underline or stronger style.

## Best Practices 77 (all templates)

- `third-party-cookies`: 3 cookies found (Journey/Mediavine/Grow/analytics stack). This is a business/tracking choice; document/consent as needed rather than breaking ads.
- `inspector-issues`: issues logged in Chrome DevTools Issues panel — inspect full JSON/DevTools for exact messages (likely third-party script/COOP/CSP/cookie warnings).
- Manual security items remain: CSP, HSTS, COOP, XFO/CSP clickjacking, Trusted Types. Note `www` currently returns Cloudflare 522 (see baseline summary) — fix redirect before HSTS enforcement.

## Performance notes

All templates Performance 100. Non-blocking opportunities:
- Cache lifetimes (`cache-insight`, est. ~113 KiB savings)
- Render-blocking requests (~100–170 ms)
- Unused JavaScript (~327–337 KiB; largely third-party/ad/analytics payload)
- Time to Interactive ~5.8–6.3s despite TBT 20–40ms (third-party hydration)
- Agentic Browsing 50 on sales state is due to the unlabeled `<select>` (accessibility/form labeling); fix select label and re-run.
