# SEO Roadmap — simpletaxcalculator.app

Baseline: Google Search Console, last 3 months ending **2026-12-27** (files in `seo/baseline/2026-12-29/`): **323 indexed / 54 not indexed** (Dec 25 snapshot), **309 clicks**, **72,649 impressions**, **0.43% CTR**. Last 28 days (Nov 30–Dec 27): **56 clicks / 23,903 impressions / 0.23% CTR**. See `seo/baseline/2026-12-29/baseline-summary.md` for the full snapshot.

> Note on query data: the 1,000-row `Queries.csv` export only sums to 42 clicks / 17,333 impressions because GSC caps and anonymizes query rows. The earlier 250-query table was a slice of that file. Use page/chart totals for KPIs and query rows only for intent themes.

The site already has the content assets (6 pillars, 46 state hubs, 208 state/tax pages, 389 home-affordability county pages, 8 blog posts, trust pages). The bottleneck is **not page count**. It is:

1. A large share of live canonical URLs are not discoverable/indexed: sitemap covers only **242 of 667** live canonical URLs, Google knows of only **377** (323 indexed + 54 not indexed), leaving **~290 live URLs absent from the index report**.
2. Existing pages are mostly at weak positions on head terms and have low CTR; even page-1 gas pages convert at only ~0.5% (Indiana 0.52%, Nevada 0.53%) while the gas pillar does 2.06%.
3. The site is not yet connecting its own assets (nav/footer, state hubs, blog ↔ tools, county pages) and has weak authority/backlinks.
4. Several high-impression queries are informational/lookup intents that the calculator-first pages do not answer directly in title/H1/above-the-fold copy.
5. Site-side index errors: 8× 404, 6× duplicate without user-selected canonical, 1× 5xx, 1× redirect.

---

## 1. GSC baseline by cluster

Page-level clusters from GSC `Pages.csv` (3 months, 320 pages with impressions; 70 pages with ≥1 click, 250 with 0 clicks). This is the authoritative baseline; full data in `cluster-baseline.csv` and `gsc-page-metrics-mapped.csv`.

| Group | Pages with impressions | Clicks | Impressions | CTR | Avg position | Read |
|---|---:|---:|---:|---:|---:|---|
| Sales tax state pages | 45 | 25 | 26,274 | 0.10% | 27.8 | Biggest demand pool; rankings 25–40, very low CTR |
| Gas tax state pages | 50 | 135 | 19,728 | 0.68% | 11.1 | Proven click driver; page-1 CTR still low (~0.5–1%) |
| National pillars (5 of 6) | 5 | 80 | 9,100 | 0.88% | 29.0 | Gas pillar 76 clicks/2.06%; capital-gains 4,466 imp/3 clicks |
| Home-affordability county pages | 89 | 26 | 8,729 | 0.30% | 16.0 | 89/389 counties get impressions; LA County 1,071 imp/0 clicks |
| Property tax state pages | 44 | 5 | 3,266 | 0.15% | 18.5 | Texas 1,063 imp/0 clicks; low CTR |
| Blog | 6 | 25 | 1,930 | 1.30% | 12.0 | Gas changes post 24 clicks; only 6 of 9 blog URLs get impressions |
| State hubs | 25 | 1 | 1,633 | 0.06% | 39.3 | Mostly unused/no clicks; California hub 818 imp/0 clicks |
| Capital gains state pages | 44 | 2 | 1,021 | 0.20% | 16.6 | 44 pages but almost no clicks |
| Home-affordability state pages | 3 | 2 | 909 | 0.22% | 27.8 | 4 live, 3 with impressions |
| Inheritance state pages | 4 | 3 | 793 | 0.38% | 31.2 | Plus pillar 462 imp/0 clicks |
| Trust/legal | 3 | 2 | 79 | 2.53% | 8.1 | |
| Homepage | 2 | 4 | 61 | 6.56% | 20.2 | |

### Highest-signal findings

- **Gas is the proven click driver:** `/gas-tax` = 76 clicks / 3,684 imp / 2.06% / pos 17.57; `/california/gas-tax` 27 / 2,561 / 1.05%; `/indiana/gas-tax` 26 / 4,956 / **0.52%** / pos 9.52; `/blog/gas-tax-changes-by-state-2026` 24 / 1,439 / 1.67% / pos 8.3; `/illinois/gas-tax` 11 / 1,500; `/north-carolina/gas-tax` 11 / 1,118; `/nevada/gas-tax` 8 / 1,513 / **0.53%** / pos 7.83; `/tennessee/gas-tax` 9 / 1,854 / pos 9.72.
- **Indiana gas is the biggest CTR opportunity:** 4,956 impressions at avg position 9.52 but only 26 clicks (0.52%). Query rows show `how much is the gas tax in indiana` (242 imp, 2 clicks, pos 8.81), `how much is the indiana gas tax` (294 imp, 0 clicks, pos 9.39), plus 20+ variants. Query CSV undercounts clicks, but the page-level gap is real: page 1 ranking with calculator-framed title/snippet and low CTR. Nevada is the same pattern (1,513 imp, 8 clicks, 0.53%, pos 7.83).
- **Sales tax is the largest demand pool with weakest CTR:** 45 state pages = 26,274 imp, 25 clicks, 0.10%, avg pos 27.8. Top zero-click pages: `/pennsylvania/sales-tax` 1,462 imp/pos 20.8; `/florida/sales-tax` 1,192/27.9; `/nevada/sales-tax` 1,103/9.9; `/arizona/sales-tax` 2,999/34.1 (4 clicks); `/california/sales-tax` 6,630/41.0 (4 clicks); `/ohio/sales-tax` 2,563/24.7 (4 clicks); `/texas/sales-tax` 2,262/38.6 (2 clicks); `/minnesota/sales-tax` 2,347/27.5 (2 clicks). Query rows still show informational/lookup intent: `arkansas sales tax` (318 imp, pos 9.69), `ca sales tax lookup`, `ca sales tax by zip code`, `what is the sales tax in california/arizona`, etc.
- **Capital gains is one head intent spread over many queries:** `/capital-gains` = 4,466 imp, 3 clicks, 0.07%, pos 38.47; 44 state pages add only 1,021 imp / 2 clicks. Query rows: `capital gains tax calculator` 298 imp / pos 39.9, `capital gains calculator` 132 / 36.1, `calculate capital gains tax` 121 / 40.3, `capital gains tax estimator` 85 / 31.6. Needs one stronger canonical pillar + authority, not more variants.
- **Property tax:** 44 state pages = 3,266 imp, 5 clicks, 0.15%, pos 18.5. `/texas/property-tax` 1,063 imp / 0 clicks / pos 28.1; `/idaho/property-tax` 375/0/27.2; query rows show Texas rate/calculator + Santa Clarita/San Diego/LA property tax + **transfer tax queries** (Santa Clara 46, Alameda 45, Riverside 41, San Mateo 35, Orange County 16, Colorado 16) with no matching page/tool.
- **Home affordability has real traction on county pages:** 89 county pages = 8,729 imp, 26 clicks, 0.30%, pos 16.0; e.g. `/california/home-affordability/los-angeles-county` 1,071 imp/0 clicks/pos 17.1; San Diego 704/1/22.6; Orange County 620/1/15.3; Sacramento 348/4/12.3; Marin 141/3/9.6; NJ Bergen 349/0/8.5. State pages: CA 392 imp/0, NJ 354/2. Query rows also show adjacent intents (`how much mobile home i can afford with first time buyers california` pos 8.5, home value/insurance estimates) not served.
- **Inheritance:** 5 state pages + pillar = ~1,255 imp, 3 clicks, 0.24%. `/new-jersey/inheritance-tax` 452 imp/1 click/pos 28.3; `/maryland/inheritance-tax` 249/0/42.7; `/inheritance-tax` 462/0/28.7. Query rows show NJ/MD/PA terms; low effort but modest volume.

---

## 2. Technical and content audit — what is holding SEO back

### Page inventory vs indexation

| Asset group | Live canonical URLs | In current sitemap? |
|---|---:|---|
| Homepage | 1 | Yes |
| National pillars (sales, property, gas, capital, inheritance, home affordability) | 6 | Only 4 (inheritance + home affordability omitted) |
| State hubs | 46 | Yes (via `states-index.json`) |
| State tax pages (sales 46, property 51, gas 51, capital gains 51, inheritance 5, home affordability 4) | 208 | Only 191; 17 missing due to index drift |
| Home affordability county pages | 389 | **No** |
| Blog index + 8 posts | 9 | **No** |
| Author pages (`/authors/[slug]`) | 3 | **No** |
| Trust/legal (`about`, `editorial-policy`, `contact`, `privacy`, `terms`) | 5 | **No** |
| **Total canonical** | **667** | **242 (~36%)** |
| ComingSoon self-employment placeholders (national + 46 states) | 47 | No, but linked/indexable |

**323 indexed = ~48% of live canonical URLs.** Google's index report knows of only **377 URLs total** (323 indexed + 54 not indexed), leaving **~290 live canonical URLs completely absent from the index report**. The sitemap lists only 242 URLs and is actively hiding 425 live canonical URLs, including every county page and the entire blog.

Index-coverage breakdown (Dec 25 snapshot, 54 not indexed):
- Crawled – currently not indexed: **27** (Google systems, validation Failed)
- Discovered – currently not indexed: **11** (Google systems, validation Passed)
- Not found (404): **8** (Website, validation Not Started)
- Duplicate without user-selected canonical: **6** (Website, validation Not Started)
- Server error (5xx): **1** (Website, validation Not Started)
- Page with redirect: **1** (Website, validation Not Started)

Indexed history: Oct 4 = 243 indexed / 14 not indexed; peak 325 indexed Nov 17; dipped to 312 indexed / 56 not indexed Dec 1; stabilized at 323 / 54 Dec 22–25. Only 320 pages received impressions in 3 months (89 of 389 county pages, 187 of 204 state-tax pages, 25 of 46 hubs, 6 of 9 blog URLs, 5 of 6 pillars, 0 of 3 author pages).

### Concrete issues to fix

1. **`src/app/sitemap.ts` is incomplete and dishonest about freshness**
   - Missing: 389 home-affordability county URLs, blog index/8 posts, 3 author pages, 5 trust pages, 2 pillars (`/inheritance-tax`, `/home-affordability`), and 17 live state-tool URLs.
   - `lastModified: new Date()` on every entry makes every URL look modified on every build/crawl. Use real data/page update dates.
   - `states-index.json` is out of sync with live routes:
     - Missing states: `alaska`, `montana`, `new-hampshire`, `oregon` (no state files; no state hubs) and DC (no hub) — yet gas/property/capital-gains pages generate for all 51 jurisdictions.
     - `delaware` omits `sales-tax` in `availableTaxTypes` even though `src/data/states/delaware.json` has a live sales-tax page; property-tax pages exist for all 51 but `availableTaxTypes` only lists 45.
2. **47 ComingSoon URLs are indexable**
   - `/self-employment-tax` (linked from gas/capital-gains RelatedTools) and `/[state]/self-employment-tax` (46 generated routes) are thin "Coming soon" pages with full metadata and no `noindex`.
   - Add `robots: { index: false, follow: true }` or remove routes/links until the tool is real.
3. **Canonical tags missing on most pages**
   - Only blog posts (`frontmatter.canonicalUrl`) and author pages set `alternates.canonical`. Tool pages, state hubs, homepage, pillars, trust pages have none.
   - Root layout has `metadataBase`, so add self-referencing canonicals in shared metadata helpers / each `generateMetadata`.
4. **Double title suffixes**
   - Root `layout.tsx` applies `title.template: '%s — simpletaxcalculator.app'`, but most pages manually append `— simpletaxcalculator.app` (state pages, sales/property/gas/capital/inheritance hubs, contact/privacy/terms/blog index). Result: repeated site name in `<title>`, wasted SERP pixels and lower CTR.
   - Remove manual suffixes; let the template handle it. Keep `|`/`—` conventions consistent.
5. **Schema gaps**
   - Existing: `WebApplication` + `FAQPage` on tool/pillar pages; `Person` on authors; `BreadcrumbList` only on home-affordability.
   - Missing: `BreadcrumbList` on all state/tax/pillar/blog pages; `Article`/`BlogPosting` (with author, datePublished, dateModified, publisher, mainEntityOfPage, image) on blog posts; `WebSite` + `Organization` sitewide (root layout) with logo/sameAs/founder; `reviewedBy` currently only on WebApplication.
   - Validate all JSON-LD with Rich Results Test / Schema Markup Validator after changes.
6. **Data/copy accuracy and freshness**
   - "2026" titles on property tax pages whose data is 2024 ACS; `lastUpdated: August 2026` on several datasets; gas data `lastUpdated: October 27, 2026`; blog gas post still describes temporary suspensions "as of October 14, 2026" (some expired: Indiana through Dec 4, Georgia/NC through Nov 30; Ohio through Jan 2 2027; Illinois through Dec 31 2026). Refresh dated claims and show real `dataAsOf` prominently.
   - Many titles/descriptions say "All 50 states" while routes cover 46 hubs / 51 jurisdictions. Align claims with coverage.
7. **Internal linking / navigation**
   - Navbar and Footer only link 3 tools (sales, capital gains, gas). Property Tax, Inheritance Tax, Home Affordability are missing from global nav.
   - Gas/capital-gains RelatedTools link to ComingSoon `/self-employment-tax`; remove until built.
   - Blog posts have internal links to tools, but tool/pillar pages do not link to relevant blog posts; `/blog` only sits in footer.
   - State hubs only link `availableTaxTypes` from index, so live pages for missing combos (e.g. Delaware sales, 4 states' property pages, DC pages) are not reachable via hubs.
   - Every canonical page should be ≤2 clicks from homepage; county pages currently rely on 4 state pages and no sitemap.
8. **Content/intent mismatch on high-impression informational queries**
   - Calculator pages target "[state] [tax] calculator" while GSC shows many `what is / how much is / look up / by zip` queries.
   - Add an answer-first block above the calculator (state rate, combined range, county lookup note, direct answer to the top question) and include the question phrasing in H2s/FAQs/meta description. Don't promise ZIP lookup unless real ZIP data is added.
   - Some query clusters (`by zip code`, `sales tax lookup`, transfer tax, home value/insurance, home affordability mobile-home) are product/data gaps, not just metadata fixes.
9. **Authority/backlink ceiling**
   - Competitive head terms sit at 30–70 even for pages with good on-page basics; this is consistent with low domain authority. `CONTENT.md` already identifies `/research/` digital-PR pages as the highest-priority link play, but none exist yet. Only 8 blog posts are live and are not in the sitemap.

---

## 3. Prioritised opportunity matrix

| Priority | Opportunity | Evidence (3-mo GSC) | Action | Horizon | Effort |
|---|---|---|---|---|---|
| P0 | Sitemap/canonical/index hygiene | 323 indexed vs 667 live; only 377 URLs known to GSC; sitemap 242; 47 placeholders; 16 site-side errors (8×404, 6×duplicate, 1×5xx, 1×redirect) | Rewrite sitemap for all canonical URLs with real dates; add canonicals; noindex/remove ComingSoon; fix `states-index` drift; fix hub coverage for AK/MT/NH/OR/DC; identify and fix 404/5xx/redirect/duplicate URLs | Week 1–2 | Low |
| P0 | Title suffix + nav/footer + internal links | Duplicate suffix across most pages; nav/footer only 3 tools | Remove manual suffix; add all 6 tools to nav/footer; link blog↔tools; remove placeholder links | Week 1–2 | Low |
| P1 | Indiana + Nevada gas CTR | Indiana page: 4,956 imp, 26 clicks, 0.52% CTR, pos 9.52; Nevada: 1,513 imp, 8 clicks, 0.53%, pos 7.83 | Answer-forward meta title/description, direct-answer H2/paragraph above calculator ("Indiana's state gas tax is …"), FAQ schema, check SERP features; test snippet variant | Week 2 | Low |
| P1 | Gas pillar + gas-by-state cluster | `/gas-tax` 76 clicks / 3,684 imp / 2.06%; gas state pages 135 clicks / 19,728 imp / 0.68%; `gas tax by state 2026` pos 8.9 | Add 2026 state ranking/table module, "gas tax by state" H2 and internal links; refresh data/date badges; link blog gas guides | Week 2–3 | Low–Med |
| P1 | State sales near-wins | Sales states 26,274 imp / 25 clicks / 0.10% / pos 27.8; PA 1,462 imp/0 clicks; FL 1,192/0; NV 1,103/0; AR 863 imp/1 click/pos 13.7; KS 301/0; ME 261/0; VT 217/0 | Answer-first "what is the sales tax rate in [state]" block + metadata; direct answer/county lookup explanation; internal links from pillar/blog | Week 2–4 | Low |
| P1 | Capital gains pillar consolidation | `/capital-gains` 4,466 imp, 3 clicks, pos 38.5 + 44 state pages 1,021 imp/2 clicks; many query variants | Strengthen single national pillar: 2026 federal brackets, state table, examples, calculator UX, FAQ; internal links from capital gains blog post; build links | Month 1–3 | Med |
| P2 | Property tax Texas + county intent | Property states 3,266 imp / 5 clicks / 0.15% / pos 18.5; TX 1,063 imp/0 clicks/pos 28.1; ID 375/0; WI 287/0; transfer tax queries unserved | Add Texas rate/direct-answer content; add "assessed value" explainer section/tool entry; expand county/city pages for proven demand (Santa Clarita, San Diego, LA, Austin) | Month 1–2 | Med |
| P2 | Home affordability county/state titles + intent | County pages 8,729 imp / 26 clicks / 0.30% / pos 16.0; LA County 1,071 imp/0 clicks/pos 17.1; CA state 392/0; Bergen 349/0; mobile home CA pos 8.5 | Rewrite titles to "How Much House Can I Afford in [County]?"; add CA state answer block; add mobile-home FAQ to CA page; fix sitemap/internal links; add next-state counties | Week 2–4 | Low–Med |
| P2 | Transfer tax demand | CA county transfer tax queries ~199 imp; CO 16; no page | Scope decision: build CA/CO transfer tax estimator/data pages if reliable data available, else publish explainer with county tables | Month 2–3 | Med–High |
| P2 | Inheritance state pages + pillar | State pages 793 imp/3 clicks/0.38% + pillar 462 imp/0 clicks; NJ 452/1/pos 28.3; MD 249/0/42.7; query rows show MD/NJ/PA demand | Direct-answer blocks + metadata for 5 state pages/pillar; internal links from 2 inheritance blog posts; no need for 44 no-tax pages now | Month 1–2 | Low |
| P3 | Home value / home insurance adjacent intents | San Diego insurance 69/59.6; SF 33/43.7; San Mateo home value 35/25.3; Santa Cruz 18/33.7 | Evaluate data-backed home value estimator (ZHVI already in repo) and insurance content; only build if accurate sourcing/clear intent match | Month 3–6 | Med–High |
| P3 | Digital PR / research pages + blog | Authority ceiling at pos 30–70; `/research` not built | Build 3–5 `/research` data pages from existing JSON, pitch local/finance journalists; refresh/expand blog; add Article schema + sitemap | Month 2–4 | Med |
| P3 | City/county pSEO expansion | `phoenix tax rate`, `houston sales tax`, `los angeles sales tax calculator`, `bucks county`, `maple grove`, `dakota county`, property county queries | Build city/county pages only where Ahrefs/GSC demand validated; reuse data/lookup; avoid thin duplicates | Month 3–6 | Med–High |

---

## 4. Phased roadmap

### Phase 0 — Measurement & guardrails (Week 0–1)

- Export GSC: last 16 months by query/page, index coverage report, Core Web Vitals, rich results, Links report, Sitemaps report; save baseline snapshot (323 indexed / 54 not indexed / 309 clicks / 72,649 imp / 0.43% CTR for Sep 28–Dec 27; 28-day 56 clicks / 23,903 imp / 0.23%).
- Define weekly tracking sheet: segment by cluster (sales, gas, capital, property, housing, inheritance) + page group (pillar, state hub, state tax, county, blog). Track impressions, clicks, CTR, avg position, indexed count. Baseline CSVs are in `seo/baseline/2026-12-29/`.
- Audit which live URLs are indexed vs "Crawled – currently not indexed"/"Discovered – not indexed" (focus on county/blog/state pages missing from sitemap); retrieve exact URLs for 8×404, 6×duplicate canonical, 1×5xx, 1×redirect and run URL Inspection for priority/all canonical URLs.
- Freeze new page generation until sitemap/internal links/placeholders are fixed; avoid shipping more thin pages.

**Exit criteria:** baseline dashboard live; list of priority URLs to request indexing; clear owner (Saeed technical, Talha/Ray content).

### Phase 1 — Technical SEO foundation (Week 1–2)

**Owner: Saeed (technical), with content inputs from Talha/Ray.**

**Status (2026-12-29):** Code-side Phase 1 items implemented locally (not yet deployed): 51 state hubs incl. AK/MT/NH/OR/DC, 672-URL sitemap with real dates, self-canonicals + duplicate title suffix cleanup, server-rendered JSON-LD + sitewide Organization/WebSite + BlogPosting, expanded Navbar/Footer, placeholder noindex, legacy redirects (301/410), county title intent update. Remaining: Cloudflare `www` redirect/522, 6 duplicate-canonical URLs from GSC, breadcrumb schema outside home-affordability, accessibility contrast/labels.

Prerequisites/decisions needed before/during Phase 1:
- Cloudflare zone access (Saeed): fix `www.simpletaxcalculator.app` — currently `http://www` and `https://www` both return **HTTP 522**; add single 301 `https://www` → `https://simpletaxcalculator.app` and `http://www` → apex.
- Supply the remaining **6 "Duplicate without user-selected canonical" URLs** from GSC (UI example list or URL Inspection API); the other 48 issue examples are saved in `gsc-indexing/*.csv`.
- Decision: how to handle the four no-sales-tax states (`alaska`, `montana`, `new-hampshire`, `oregon`) + DC. Recommended: build real state hubs for them (linking live gas/property/capital-gains pages) and standardize DC slug; alternatives are 301s. GSC currently returns 404 for `/montana`, `/montana/sales-tax`, `/new-hampshire`, `/oregon`, `/oregon/sales-tax`.
- Decision/redirect map for legacy 404s: `/sales-tax-by-state` → `/sales-tax`; `/tip-calculator` and `/gal` → closest relevant page or 410.
- Approve navbar/footer expansion (currently only 3 tools) and internal-link additions to orphan pages (`/home-affordability` has 0 inbound links; `/authors/saeed` 0 inbound).

1. **Rewrite `src/app/sitemap.ts`**
   - Include: homepage, all 6 pillars, 46 state hubs (expand once no-tax-state hubs exist), all 208 live state tax URLs (not just `states-index.availableTaxTypes`), 389 home-affordability county URLs from `home-affordability-counties-index.json`, blog index + all posts from `blog-posts.json`, all 3 author pages, 5 trust/legal pages.
   - Exclude: all `/self-employment-tax` placeholders until built.
   - Use real `lastModified` from data (`lastUpdated`/`dataAsOf`/post `updatedAt`/`publishedAt`) where available; drop per-build `new Date()`.
   - Keep `robots.txt` pointing at `/sitemap.xml`; submit in GSC and request indexing for priority URLs in batches after fixes deploy.
   - Confirmed baseline: GSC sitemaps report shows 242 discovered pages from current sitemap.
2. **Fix `states-index.json`, hubs, and 404s**
   - Add missing state hubs for AK, MT, NH, OR and DC handling (live gas/property/capital-gains pages already exist); standardize DC slug (`dc` vs `district-of-columbia`).
   - Make `availableTaxTypes` match live pages (Delaware sales, property tax for all 51, gas/capital gains for all 51) so hubs/sitemap include them.
   - Ensure every state hub links all live tax tools for that state; ensure DC pages link to a valid parent/related path.
   - Add redirects/rewrites for `/sales-tax-by-state`, `/tip-calculator`, `/gal`, and the no-tax-state 404s if not built.
3. **Placeholder cleanup**
   - Remove or `noindex` national + 46 state self-employment placeholder pages; remove all links to them from gas/capital-gains RelatedTools and homepage commented entry.
4. **Canonicals + titles**
   - Add self-referencing `alternates.canonical` to every page (shared helper in `src/lib/metadata.ts` or per-route `generateMetadata`). Baseline: 656/667 missing (only 11 have canonicals).
   - Remove manual `— simpletaxcalculator.app` suffixes from page metadata (keep root template). Baseline: 254/667 duplicate suffix (204 state tax, 46 hubs, 3 trust, 1 blog index).
   - Fix any double-suffix on `about`, `editorial-policy`, etc. Trim 56 descriptions >160 chars if touching metadata.
5. **Structured data — render in raw HTML**
   - **Critical fix:** tool pages currently render `WebApplication` + `FAQPage` via `next/script` (`afterInteractive`), so JSON-LD is absent from server HTML (baseline: 660/667 pages have no detectable JSON-LD). Replace with server-rendered `<script type="application/ld+json" dangerouslySetInnerHTML=...>` (or equivalent inline/server output) so crawlers see it without JS.
   - Add `BreadcrumbList` schema + visible breadcrumbs to all state hubs, state tax pages, pillars, and blog posts.
   - Add `Article`/`BlogPosting` schema to `/blog/[slug]` (headline, description, image, datePublished, dateModified, author Person link, publisher Organization, mainEntityOfPage).
   - Add `WebSite` + `Organization` JSON-LD in root layout (name, url, logo, founder, sameAs).
   - Validate all pages with Rich Results Test / Schema Markup Validator.
6. **Navigation & internal linking**
   - Navbar + Footer: link all live tools (`/sales-tax`, `/property-tax`, `/gas-tax`, `/capital-gains`, `/inheritance-tax`, `/home-affordability`) + Blog. Currently only 3 tools; `/home-affordability` pillar is orphaned (0 inbound).
   - State hub pages: link all available tools; add "related guides"/blog links where relevant.
   - Pillars: link to relevant blog posts and state rankings; blog posts link back to relevant tools (verify every post has ≥1 tool link; state-specific posts link specific state pages).
   - County pages: currently each has only 1 inbound (state page); link from sitemap + state tables + related pages; ensure `/home-affordability` pillar reachable from homepage/footer.
   - Strengthen internal links to high-impression pages with only 1–3 inbound (e.g. `/indiana/gas-tax` 3 inbound; state hubs 4; 389 county pages 1).
   - Add `/authors/saeed` link from about/blog where relevant.
7. **Data/copy cleanup**
   - Fix "All 50 states" copy where coverage is 46 hubs / 51 jurisdictions; align with actual.
   - Expire/refresh `gas-tax-news.json` entries and stale blog temporary-suspension text; add data-as-of labels where "2026" implies current data.
   - Fix `lastUpdated` vs `dataAsOf` display on property tax pages (2024 ACS).
8. **Low-effort quality fixes found in Lighthouse**
   - Accessibility contrast token: `#06d6a0` accent on white = 1.88:1; darken text-accent usage and footer muted opacities; add label to sales state county `<select>`; underline Freddie Mac link. Use `lighthouse/*.report.json` failing-node selectors.

**Exit criteria:** sitemap 100% canonical (~667+ URLs after hub additions), no placeholders indexable, 0 site-side 404/5xx/redirect/duplicate errors, every page canonical + raw-HTML schema, all tools in nav/footer, orphan pages fixed, GSC sitemap submitted with 0 errors, Lighthouse scores preserved/improved.

### Phase 2 — CTR and striking-distance wins (Week 2–4)

**Owner: Saeed for templates/metadata; Talha for answer copy/accuracy.**

Work top-down by impressions and position; ship in 2-week batches and measure.

1. **Gas (protect + expand the only winner)**
   - Indiana: rewrite title/description/H1-adjacent copy to answer "how much is the gas tax in Indiana?"; add an above-the-fold direct-answer block with state gasoline/diesel rate and what it includes; keep calculator immediately below; link from blog `how-state-gas-taxes-work` and `gas-tax-changes-by-state-2026`; check snippet/H2 for featured snippet.
   - Nevada: same direct-answer treatment.
   - Add a "Gas tax by state 2026" ranking/table section on `/gas-tax` with links to state pages; ensure title/description target "gas tax by state" and "gas tax calculator"; keep `gas tax calculator` ranking protected (don't dilute title with too many keywords).
   - Review all top-impression state gas pages (CA, IL, IN, OH, TN, DE, KY, ME) for title/description match and internal links.
2. **Sales tax near-wins and intent blocks**
   - Add answer-first state-rate block on every `[state]/sales-tax` page above the calculator: "What is the sales tax rate in [State]? State rate X%; county rates range …; combined rates depend on locality." Include direct-answer FAQ and match query language.
   - Prioritise Arkansas (pos 9.7), Kansas (16), estimate sales tax/pillar (19.2), Florida (23.6), Arizona (23.4), Minnesota (26.6), California (28–66 — authority play), Ohio, Texas.
   - Add `sales tax lookup by county/city` explanation; don't claim ZIP lookup unless a real ZIP dataset is added.
   - Evaluate city pages for validated demand (Phoenix, Houston, LA, Las Vegas, Bucks County, Maple Grove, Dakota County) in Phase 4.
3. **Capital gains pillar**
   - Consolidate around `/capital-gains`: title "Capital Gains Tax Calculator 2026 — Federal + State"; above-the-fold explanation of short vs long term, rates, NIIT; state comparison table; worked examples; FAQs matching `capital gains tax estimator`, `calculate capital gains tax`, `how much capital gains tax`.
   - Ensure state pages link to pillar and pillar links to all state pages; add links from `/blog/how-capital-gains-tax-is-calculated` and vice versa; strengthen E-E-A-T (Talha review, sources, data date).
4. **Property tax + assessed value**
   - Texas: add direct-answer "Texas property tax rate" content/FAQ, target `how much is property tax in Texas`, `property tax rate in Texas`, `texas property tax bill calculator`; link to county/affordability pages where applicable.
   - Add an `assessed value` explainer section or sub-tool on property pillar/state pages to capture `assessed value calculator` (pos 10.2).
   - Title/meta fixes for Santa Clarita, San Diego, LA, Idaho, Minnesota, Colorado, Austin; decide whether standalone county/city property pages are worth building given data (currently only county dropdowns).
5. **Home affordability**
   - Change county page titles from "Home Affordability in [County], CA — 2026 Estimator" to target "How Much House Can I Afford in [County], [State]? | Estimator"; keep H1.
   - Add direct-answer/assumptions summary; add California-specific FAQ for mobile home/first-time buyer query (currently pos 8.5 with 38 imp).
   - Track `home affordability calculator california`/`how much house can i afford in los angeles` after sitemap/title fixes; add internal links from property tax pages.
6. **Inheritance**
   - Add answer-first snippets for Maryland, New Jersey, Pennsylvania (rates by beneficiary class, exemption, who pays); ensure title matches `Maryland Inheritance Tax`, `NJ Inheritance Tax Rates`, `PA Inheritance Tax Calculator`; link from both inheritance blog posts.

**Exit criteria:** priority pages updated and indexed; 28-day rolling impressions/clicks tracked by cluster; CTR improvement measurable on Indiana/Nevada/Arkansas; documented before/after for each batch.

### Phase 3 — Content flywheel, digital PR, and backlinks (Week 4–8)

**Owner: Ray (research/data), Talha (interpretive/methodology), Saeed (publishing/technical).**

1. **Build 3–5 `/research/` pages first** (per `CONTENT.md`, highest-priority backlink play; data already in repo):
   - e.g. States With the Highest Property Taxes, Ranked by County; Property Tax Increases by County; Gas Tax Changes / Highest Gas Tax States 2026; EV Registration Fees (existing blog research can be repackaged); Capital Gains Tax by State.
   - Each: clear ranking/finding, methodology/sources, tables, author Ray, links to relevant state/tool pages, `Article` schema, sitemap entry.
   - Pitch to local/finance journalists, data directories, Reddit communities; track earned links/mentions.
2. **Blog refresh & link-building**
   - Fix stale dated claims (gas temporary suspensions as of Oct 2026), add updatedAt where appropriate.
   - Add `Article` schema, sitemap inclusion, canonical (already), author links, related-post/tool CTA blocks.
   - Publish remaining high-intent pieces from `CONTENT.md` only when they have a data angle/link hook (not generic filler): inheritance vs estate already live; property tax methodology live; add capital gains real estate/crypto only if differentiated; update titles/years to match intent.
3. **Comparison / state ranking assets**
   - Evaluate `/compare/[state-a]-vs-[state-b]` and pillar comparison pages against GSC demand (`gas tax by state`, `sales tax by state`, `capital gains tax by state` at positions 38–62). Build only top state pairs/topics with demand; alphabetical slugs; link to both hubs.
4. **Internal link sprint**
   - Link every blog/research post to ≥1 money page and relevant state pages; add "Guides" links back on pillars and top state pages; verify no orphan pages.

**Exit criteria:** ≥3 research pages live + pitched; ≥5 quality referring domains/links earned (directional); blog fully in sitemap with Article schema; every post links to tools.

### Phase 4 — Scale and new page types (Month 3–6)

Only after Phases 1–3 show indexation/CTR/ranking lift.

1. **Home affordability expansion**
   - Current batch: 389 counties in CA/FL/NJ/TX (TX 243, FL 67, CA 58, NJ 21). GSC shows NY/Nassau, Miami, LA, Shasta, San Diego, Santa Clarita demand.
   - Validate next-state demand (NY, PA, OH, AZ, etc.) and publish next batches via `build_home_values_json.py`/county index, with quality gate (data coverage, unique content per county, no thin pages). Update sitemap + internal links per batch.
2. **City/county pages**
   - Sales tax city pages for validated demand: Phoenix, Houston, Los Angeles, Las Vegas, Philadelphia/Bucks, Minneapolis/Maple Grove/Dakota County, etc.
   - Property tax county/city pages for Texas, California, Idaho, Colorado, etc.; add transfer tax estimator/pages for CA counties + Colorado if data sourcing feasible.
3. **New tools/content gaps**
   - Evaluate home value estimator (ZHVI data already available), home insurance cost content (needs sourcing/data), ZIP-level sales tax lookup (needs dataset), self-employment tax national page (replace placeholders; one standalone page, not 46 state pages).
   - Inheritance: only add no-tax state pages if GSC demand/data supports unique content; current evidence does not justify 44 pages.
4. **Authority program**
   - Ongoing digital PR cadence (1–2 research/data pitches/month), guest/data citations, tool directories, Google Business/other profiles only if legitimate.
   - Track DR/referring domains in Ahrefs (if available) alongside GSC.

---

## 5. KPIs and targets

### Leading indicators (fix-first)

- Sitemap coverage: 242 → **100% of canonical URLs (~667)** within 2 weeks; 0 placeholder/ComingSoon URLs in sitemap.
- Indexed pages: 323 → **≥500 within 6–8 weeks**, **≥600 within 90 days** (monitor "Crawled – currently not indexed" for county/blog pages; if county pages fail quality/indexing, slow rollout rather than force).
- Canonicals/schema: 100% of pages self-canonical; Article/Breadcrumb/Organization schema live; Rich Results validation passes.
- Internal links: all 6 tools in Navbar/Footer; every canonical page ≤2 clicks from homepage; zero links to ComingSoon pages.
- Stale data/copy: 0 pages claiming "2026" for 2024 ACS property data without explicit vintage; expired temporary gas notices removed.

### Lagging indicators (traffic/rankings)

- Overall CTR: **0.43% (3-mo) / 0.23% (28-day) → ≥0.8–1.0%** on the same impression base within 60–90 days (e.g. ~580–730 clicks per 72.6k impressions vs 309 now). Also reverse the Dec CTR slide (Oct 0.59% → Nov 0.47% → Dec 0.22%).
- Gas cluster: protect `gas tax calculator` top-3; increase Indiana/Nevada page-1 CTR from ~0.5% to **2%+** (Indiana alone has 4,956 imp at pos 9.5); grow gas state pages from 135 clicks/quarter to **200+/quarter**.
- Striking-distance pages: move ≥10 priority pages/queries (Indiana/Nevada gas, PA/FL/NV/AR sales, gas-by-state, capital-gains pillar, Texas property, LA County/CA affordability, NJ/MD inheritance) toward top 5–10; prioritize pages with high impressions + low CTR first.
- Sales/capital/head terms: improve average position by ≥10 spots over 90 days (authority-dependent; don't judge on 2-week windows).
- 3-month clicks: baseline 309 → **500+ within 90 days**, **700+ within 6 months** as indexation + CTR + authority compound. 28-day clicks: baseline 56 → **100+ within 90 days**.
- Index coverage: 323 indexed / 377 known / 667 live → **≥500 indexed and ≥600 known** within 6–8 weeks; **≥600 indexed** within 90 days; 0 site-side 404/5xx/redirect/duplicate-canonical errors.
- Backlinks: ≥3 research assets live, ≥5–10 quality referring domains within 6 months; track referring domains monthly.

### Review cadence

- **Weekly:** GSC clicks/impressions/CTR/position by cluster; index coverage; new/lost indexed pages; deploy checks.
- **Bi-weekly:** one SEO batch shipped (technical or content); before/after snapshot.
- **Monthly:** refresh data/vintage claims, check expiring `gas-tax-news.json` entries, review top queries and add FAQs/direct answers; update `AGENTS.md`/this roadmap if decisions change.

---

## 6. Guardrails

- No mass thin-page generation to chase page count; 389 county pages are already live and not all indexed — fix discovery/quality first.
- No false current-year claims; show `dataAsOf` vs `lastUpdated`.
- No keyword-stuffed titles; root template handles the site suffix once.
- No noindex leaks: ComingSoon pages stay out of index/sitemap and internal links until real.
- Measure against the Dec 2026 baseline, not vanity page counts.
