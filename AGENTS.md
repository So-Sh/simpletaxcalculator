<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# AGENTS.md — simpletaxcalculator.app

This file is the source of truth for AI-assisted development on this project. Read it before writing code, adding data, or proposing architecture or SEO changes.

Related files:
- `CONTENT.md` — blog/content strategy, author assignment, SEO/content rules
- `TEAM.md` — team bios, roles, credentials, byline rules
- `SEO-ROADMAP.md` — GSC baseline, known SEO issues, prioritised roadmap

Last updated: December 29, 2026

## Project overview

simpletaxcalculator.app is a US-focused tax calculator suite monetised through display ads on high-intent tax tool pages. No user accounts, no database, no backend — all calculation logic runs in the browser from static JSON data.

- Legal entity: Kobina AB (Sweden)
- Target market: United States
- Monetisation: Journey by Mediavine live (scriptwrapper + Grow); Mediavine at 50K sessions/mo. AdSense is commented out.
- Historical goal: $500/month in ad revenue within 12 months of launch
- Current GSC baseline (last 3 months ending 2026-12-27): 323 indexed / 54 not indexed; Google knows of only 377 of 667 live canonical URLs; 309 clicks / 72,649 impressions / 0.43% CTR (last 28 days: 56 clicks / 23,903 impressions / 0.23%). The 1,000-row query CSV undercounts clicks (42); use page/chart totals. Full snapshot: `seo/baseline/2026-12-29/baseline-summary.md`; roadmap: `SEO-ROADMAP.md`.

## Tax types — current status (Dec 2026)

| Tax type | Status | Live URLs | Notes |
|---|---|---|---|
| Sales Tax | Live | `/sales-tax` + 46 state pages | State files are per-state JSON. Delaware has a 0% page. AK/MT/NH/OR state files do not exist yet; pillar lists no-sales-tax states separately. Data lastUpdated August 2026. |
| Gas Tax | Live | `/gas-tax` + 51 jurisdiction pages (50 states + DC) | All-states JSON. `gas-tax-news.json` carries temporary suspensions/rate changes with `until` dates (check expiry). Rates lastUpdated October 27, 2026; EIA baseline Jan 1, 2026. |
| Capital Gains Tax | Live | `/capital-gains` + 51 jurisdiction pages | All-states JSON. Includes federal long/short-term rules, NIIT, 2026 standard deduction. lastUpdated August 2026. |
| Property Tax Estimator | Live | `/property-tax` + 51 jurisdiction pages | Branded **Estimator** (median effective rate, not statutory mill rate). 2024 ACS 1-year estimates via Tax Foundation. No standalone county URLs yet. |
| Inheritance Tax | Live | `/inheritance-tax` + 5 state pages (PA, NJ, KY, NE, MD) | Deliberately does **not** generate ~44 no-tax state pages; pillar covers no-tax states and cross-state exposure. Includes federal estate tax layer. |
| Home Affordability Estimator | Live | `/home-affordability` + 6 state pages (CA, FL, NJ, TX, NY, AZ) + 466 county pages | County rollout batch: TX 243, FL 67, NY 62, CA 58, NJ 21, AZ 15. Zillow ZHVI (`dataAsOf` 2026-09-30) + county property tax rate + Freddie Mac PMMS assumption. |
| Self-Employment Tax | Not built | `/self-employment-tax` + 51 state placeholders | Placeholder "Coming soon" pages are `noindex, follow` and excluded from sitemap/RelatedTools until real tool ships. |

Also live:
- Blog: `/blog` + 8 MDX posts under `content/blog/` (Talha/Ray), author pages `/authors/[slug]` (3 authors)
- Trust/legal: `/about`, `/editorial-policy`, `/contact`, `/privacy`, `/terms`
- State hubs: all 50 states + District of Columbia (`/dc`) now live via `src/data/meta/states-index.json` (51 entries); DC uses canonical slug `dc` (old `/district-of-columbia*` URLs 301 to `/dc*`).

Not built (planned / under evaluation):
- `/research/[slug]` digital-PR data pages (highest-priority content play in `CONTENT.md`)
- `/compare/[state]-vs-[state]` state comparison pages
- City pages like `/[state]/sales-tax/[city]` and standalone county property-tax URLs
- Transfer tax calculator/pages (GSC shows demand for CA counties/CO)
- Home value estimator / home insurance content (GSC shows demand; no product/data yet)
- ZIP-code-level sales tax lookup
- `lastAudited.json` global audit log (rule exists; mechanism not implemented)
- `/team` page (team bios currently live on `/about` and `/authors/[slug]`)
- Legacy redirects: `/sales-tax-by-state` → 301 `/sales-tax`; `/tip-calculator` and `/gal` → 410; no-sales-tax `/*/sales-tax` paths → 301 to state hub; `www` → apex redirect still pending Cloudflare access

## Domain and URL structure

Primary domain: `simpletaxcalculator.app` (`.app`, HTTPS only). Never use subdomains.

Current URL hierarchy — state-first, explicit subfolders (not a dynamic `[taxType]` segment):

```
/                                          ← homepage
/sales-tax                                 ← national pillar
/property-tax
/gas-tax
/capital-gains
/inheritance-tax
/home-affordability
/[state]                                   ← state hub (46 live)
/[state]/sales-tax                         ← explicit route folder
/[state]/property-tax
/[state]/gas-tax
/[state]/capital-gains
/[state]/inheritance-tax                   ← only 5 states generate
/[state]/home-affordability                ← only 4 states generate
/[state]/home-affordability/[county]       ← 389 published counties
/[state]/self-employment-tax               ← ComingSoon placeholder (46 states)
/blog, /blog/[slug]
/authors/[slug]
/about, /editorial-policy, /contact, /privacy, /terms
```

Route generation is page-by-page: `generateStaticParams()` reads the relevant lib/data source, not one shared dynamic `[taxType]` route. When adding tax types or states, update the route page, `lib/{tax-type}.ts`, `states-index.json` (for hubs/related links), and `sitemap.ts`.

Slug convention: state name only (`/ohio`, never `/ohio-sales-tax-calculator`). H1/title carry the keyword signal. City/county slugs are lowercase-hyphenated (e.g. `los-angeles-county`).

## Naming conventions — "Calculator" vs "Estimator"

Use **Calculator** only for deterministic exact formulas with clean inputs (Sales Tax, Gas Tax).

Use **Estimator** where the result is necessarily approximate — medians, averages, brackets, assumptions (Property Tax Estimator, Home Affordability Estimator). Capital Gains and Inheritance Tax currently ship branded "Calculator" but involve assumptions (filing status, holding period, beneficiary class); the retroactive naming review from the previous instructions is still open. If changed, carry the label consistently through H1, meta title, URL context, calculator copy, formula wording ("≈ estimated" vs "= owed"), and disclaimer addendum.

Formula sections must show the actual math, phrased honestly for estimators (e.g. "Median effective rate × home value ≈ estimated annual property tax", not "= tax owed").

## Tech stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js 16.4.5 (App Router) | Source lives under `src/app`; React 19.2.4; TypeScript |
| Styling | Tailwind CSS v4 | `@theme inline` in `src/app/globals.css` maps semantic tokens to CSS variables; no `tailwind.config.ts`. Light/dark themes toggle via `.dark` class on `<html>`, `theme-init` script in `layout.tsx`, and `ThemeToggle.tsx`; use tokens (`bg-bg`, `bg-surface`, `text-primary`, `text-body`, `text-muted`, `text-accent`, `border-border`, `bg-brand`) rather than hardcoded colors. |
| UI | shadcn/ui + Radix primitives | `src/components/ui`; lucide icons |
| Data | JSON + MDX | Static imports; no database/API |
| Blog | MDX + generated manifest | `scripts/generate-blog-manifest.mjs` runs on `prebuild` → `src/generated/blog-posts.json` |
| Hosting | Cloudflare Workers via OpenNext | `@opennextjs/cloudflare` + Wrangler (`wrangler.jsonc`, `open-next.config.ts`). **Not Vercel.** |
| Analytics | GA4 + Umami + Simple Analytics | GA4 via `@next/third-parties`; GSC is mandatory for feedback loop |
| Ads | Journey by Mediavine | `scripts.scriptwrapper.com` tag + Grow (`faves.grow.me`); `/ads.txt` 301s to Journey adstxt |
| Package manager | pnpm 10.28.0 | Use `pnpm` commands |
| Images | `next/image` with `images.unoptimized = true` | External badge images allowed in `next.config.ts` |

Commands:
```bash
pnpm dev                      # local dev
pnpm build                    # prebuild blog manifest + next build
pnpm lint
pnpm preview                  # opennextjs-cloudflare build && preview
pnpm deploy                   # opennextjs-cloudflare build && deploy
pnpm cf-typegen               # wrangler types
```
Data build scripts live in `src/scripts/`:
- `src/scripts/build_property_tax_json.py` — Tax Foundation CSV → `src/data/rates/property-tax-2024.json`
- `src/scripts/affordability/build_home_values_json.py` — Zillow ZHVI → `src/data/home-values.json` + county index

## Data architecture

Core rule: file structure follows data density/refresh pattern, not tax type.

**Per-state JSON — editorial-heavy (Sales Tax)**
`src/data/states/{slug}.json` (46 files). Each state's `taxTypes` object holds rich per-state prose, counties, scenarios, tax-free weekends, FAQs, related tools. Edits are scoped to one state.

**All-jurisdiction JSON — uniform/numeric**
`src/data/rates/`:
- `gas-tax.json` — 51 jurisdictions; federal rates, metadata, notes, corrections, FAQs
- `capital-gains.json` — 51 jurisdictions; federal brackets/NIIT/standard deduction + state treatment
- `property-tax-2024.json` — 51 jurisdictions; county `fips`, `medianTaxPaid`, `isFloorValue`, `medianEffectiveRate`, `pctChangeInflationAdjusted`
- `inheritance-tax.json` — 5 states; beneficiary classes/brackets, exemptions, federal estate tax data

**Other data files**
- `src/data/home-values.json` — 3,071 counties, Zillow ZHVI latest/1yr/5yr fields + metadata
- `src/data/mortgage-assumptions.json` — global mortgage rate, insurance/PMI assumptions, down-payment options, DTI ratio
- `src/data/gas-tax-news.json` — temporary gas tax suspensions/rate changes with `until` expiry dates
- `src/data/meta/states-index.json` — lightweight state index (`slug`, `name`, `abbreviation`, `availableTaxTypes`) used for hubs/route directories/sitemap (currently out of sync with live routes — see roadmap)
- `src/data/meta/home-affordability-counties-index.json` — 389 published county route entries (subset of `home-values.json`)

Rules:
- Never add `average_combined` back to state JSON or `TaxTypeData`. County/city dropdowns give precise rates; averages are misleading on a YMYL tool. Only national pillar comparison tables may use hardcoded representative rates.
- `availableTaxTypes` must never list incomplete data, and must be kept in sync with pages that actually generate.
- Don't load full all-states files just to render a list; use meta indexes where a lightweight index exists.
- Keep FIPS codes as zero-padded strings — never cast to number.
- Missing values are `null`, rendered as "Data not available" — never `0` or blank.
- Top-coded/floor values (e.g. property tax `isFloorValue` below $200) must render distinct copy, never the literal floor as precise.

### Data sourcing & vintage rules

1. Separate `dataAsOf` (when underlying data was collected, e.g. "2024 ACS 1-year estimates", "2026-09-30" ZHVI, "2026-09-17" PMMS) from `lastUpdated` (when the file/page changed). Show real vintage to users; never let a "2026" title imply current-year survey data when the file is 2024 ACS.
2. Trace the full sourcing chain: cite primary source and compiler (e.g. "U.S. Census Bureau ACS via Tax Foundation analysis"; property tax uses tables B25103/B25082/B25090).
3. Distinguish statutory rates (exact/deterministic: sales, gas excise) from empirical/derived rates (property median effective rate from survey data). Explain this in notes and estimator copy.
4. Before publishing content tied to a dataset, check whether a newer release exists (ACS 1-year ~September for prior year; 5-year ~December; Zillow/Freddie updates monthly). Don't assume "latest" without checking.
5. `lastUpdated` and `lastAudited` are different claims. The global `lastAudited.json` mechanism described in old docs is **not implemented**; if adding it, update every quarterly audit regardless of rate movement and render "verified as of" copy distinctly from rate-change dates.
6. `gas-tax-news.json` entries are time-bound. Ensure expired temporary notices disappear from pages (`until >= today`) and refresh stale blog claims that hard-code old dates.

### Current home affordability assumptions (must stay in sync with code/JSON)

`src/data/mortgage-assumptions.json` currently: mortgage rate **6.95%** (Freddie Mac PMMS, `dataAsOf` 2026-09-17, `lastUpdated` 2026-09-24); insurance assumption **0.50%** of home value/year; PMI **0.75%** of loan/year; down payment options **[3.5%, 5%, 10%, 20%]**; DTI/housing-cost ratio **36%** of gross income. `src/lib/home-affordability.ts` and components must read these values; do not hardcode old 20%/10%/28% assumptions.

## App router file structure

```
src/app/
  layout.tsx                     ← metadata, fonts, Navbar/Footer, analytics + ad scripts
  page.tsx                       ← homepage
  globals.css
  sitemap.ts                     ← full canonical sitemap (672 URLs incl. counties/blog/authors/trust)
  [state]/
    page.tsx                     ← state hub (51 generated via states-index)
    sales-tax/page.tsx
    property-tax/page.tsx
    gas-tax/page.tsx
    capital-gains/page.tsx
    inheritance-tax/page.tsx     ← only 5 states return data
    home-affordability/page.tsx  ← only 4 states listed in index
    home-affordability/[county]/page.tsx
    self-employment-tax/page.tsx ← ComingSoon placeholder
  sales-tax/page.tsx
  property-tax/page.tsx
  gas-tax/page.tsx
  capital-gains/page.tsx
  inheritance-tax/page.tsx
  home-affordability/page.tsx
  self-employment-tax/page.tsx   ← ComingSoon placeholder
  blog/page.tsx
  blog/[slug]/page.tsx           ← MDXRemote, dynamicParams=false
  authors/[slug]/page.tsx
  about/, editorial-policy/, contact/, privacy/, terms/
src/components/
  layout/ Navbar, Footer, ToolPageLayout, Breadcrumbs
  tax/    TaxCalculator, PropertyTaxEstimator, GasTaxCalculator, CapitalGainsCalculator,
          InheritanceTaxCalculator, HomeAffordabilityCalculator, CountyAffordabilityContent,
          DisclaimerBanner, LastUpdatedBadge, FormulaExplainer, RateTable, ExampleScenarios,
          TaxFreeWeekends, FaqAccordion, RelatedTools, AssumptionsBanner, GasTaxNewsBox,
          TemporaryTaxChanges
  blog/   TableOfContents, ExampleBlock, Callout, SoftCTA, DataTable, KeyFindings, HeroStat, FaqAccordion
  ui/     ComingSoon, PolicyLayout, button
src/lib/
  rates.ts, gas-tax.ts, capital-gains.ts, property-tax.ts, inheritance-tax.ts
  home-affordability.ts, home-affordability-math.ts
  schema.ts, breadcrumb-schema.ts, authors.ts, types.ts, text-utils.ts, utils.ts
src/data/ ... (see Data architecture)
src/generated/blog-posts.json
content/blog/*.mdx
public/ (robots.txt, ads.txt redirect target, favicons, og-image, team photos, blog images)
scripts/generate-blog-manifest.mjs
src/scripts/ (Python data builders)
```

### Core TypeScript shapes (reference)

```ts
// src/lib/types.ts
export interface StateMeta {
  slug: string
  name: string
  abbreviation: string
  availableTaxTypes: string[]
}

export interface TaxTypeData {
  stateName: string       // injected by lib/rates.ts
  stateSlug: string
  taxType: string
  customIntro: string
  officialSourceUrl: string   // required, never empty
  officialSourceLabel: string
  rates: { state: number }    // state-only rate; never average_combined
  counties: { name: string; rate: number }[]
  lastUpdated: string
  formula: string
  example: { price: number; tax: number; total: number }
  scenarios: { label: string; price: number; tax: number }[]
  taxFreeWeekends: { name: string; dates: string; items: string }[]
  faqs: { question: string; answer: string }[]
  relatedTools: { label: string; href: string }[]
}

export interface StateFile {
  slug: string
  name: string
  abbreviation: string
  taxTypes: Record<string, Omit<TaxTypeData, 'stateName' | 'stateSlug' | 'taxType'>>
}
```
Dedicated types/interfaces for gas, property, capital gains, inheritance, and home affordability live in their respective `src/lib/*.ts` files. Do not force non-statutory tax types into `rates.state`.

## Component architecture

- Pages are layouts; components are logic. No business logic in page files; pages compose reusable components from JSON-derived props.
- Every tool page section should be a standalone reusable component accepting props. Same components render national pillar and state pages; Calculator vs Estimator differences are props/copy, not duplicated components.
- Home affordability split is intentional: `HomeAffordabilityCalculator` is pure math (income → price and price → required income) and knows nothing about Zillow; `CountyAffordabilityContent` merges county ZHVI, property tax rate, benchmark comparison, and cross-links.
- `src/lib/home-affordability-math.ts` is pure algebra (linear in price; no iterative solver in MVP).

## Home Affordability Estimator — contract

- Per-county "how much house can I afford" pages: income is input, affordable home price is output. ZHVI is a comparison benchmark, **never** the primary calculation input.
- Core model:
  - Monthly housing cost components all proportional to price: P&I on `P×(1−D)`, property tax `P×T/12`, insurance `P×I/12`, PMI `P×(1−D)×M/12` only when `D < 20%`.
  - Solve `A×d/12 = P × [(1−D)×mortgageFactor + T/12 + I/12 + (1−D)×M/12]` algebraically for P.
  - Secondary benchmark: run same cost formula forward on county ZHVI → required annual income = monthly cost × 12 / d.
- MVP scope boundary: no debt input, no custom DTI modelling; the current JSON options (3.5%, 5%, 10%, 20% down) are the supported toggles. Do not add scope creep without a deliberate decision and updating JSON/UI/docs.
- URLs: `/[state]/home-affordability` and `/[state]/home-affordability/[county]`. Only counties in `meta/home-affordability-counties-index.json` get pages; publish in batches, not all 3,071 at once.
- Wording (YMYL): "Estimated affordable home price", never "you can afford $X"; never frame ZHVI as an affordability threshold; name the mortgage rate source/date and assumptions, never "today's rate"; show `*AssumptionLabel` text on-page; state MVP scope/methodology in formula section.
- Data files: `home-values.json` (Zillow ZHVI, smoothed/seasonally adjusted, 35th–65th percentile mid-tier, attribution required), `mortgage-assumptions.json` (global assumptions), county meta index (route generation only). Missing counties → null/"Data not available", never 0.
- No comparative accuracy claims against named competitors; defensible framing is county-specific property-tax input and internal links to state property-tax pages.

## SEO / YMYL rules

YMYL compliance is non-negotiable on tool pages:
- `DisclaimerBanner` immediately below the calculator — never only in footer.
- `lastUpdated`/data-vintage info near the Calculate button; show official source label/URL.
- JSON-LD: `WebApplication` + `FAQPage` on every tool/pillar page (implemented via `src/lib/schema.ts`). `webApplicationSchema` includes author Organization Kobina AB and reviewedBy Talha Mansoor, FCCA, FMVA.
- Exact disclaimer copy:
  > This calculator is for informational purposes only and does not constitute tax advice. Consult a qualified tax professional for your specific situation.
- Estimator pages may add a tax-type-specific addendum explaining why the result is an estimate (e.g. county median data, national assumptions) rather than relying only on the generic disclaimer.
- Trust pages live: `/about`, `/editorial-policy` (sources, update frequency, correction policy, full sourcing chain), `/contact`, `/privacy`, `/terms`, `/authors/[slug]`. About reflects founder/team framing per `TEAM.md`.
- Author bylines follow `TEAM.md`/`CONTENT.md`; don't invent a fourth voice or assign advisory content to Saeed.

Schema status and gaps (fix per roadmap):
- Existing: `WebApplication`, `FAQPage` on tool/pillar pages; `Person` on author pages; `BreadcrumbList` only on home-affordability pages.
- Missing: self-referencing canonicals on most pages, breadcrumb schema on other route types, `Article`/`BlogPosting` schema on blog posts, Organization/WebSite sitewide schema, real sitemap coverage.
- Root layout uses `title.template: '%s — simpletaxcalculator.app'`. Child pages should not append the site name manually (several currently do, producing duplicate suffixes); add `alternates.canonical` on every page.

Sitemap guidance (current implementation incomplete — see `SEO-ROADMAP.md`):
- `src/app/sitemap.ts` must include every canonical, indexable URL (all live pillars, state hubs, state tax pages, home-affordability counties, blog index/posts, author pages, trust pages) and exclude ComingSoon/noindex pages.
- Use real `lastModified` dates, not `new Date()` on every build.
- `public/robots.txt` points to `https://simpletaxcalculator.app/sitemap.xml`; keep it in sync.
- Don't generate near-duplicate pages just to inflate page count; quality/data gate applies.

Internal linking rules:
- Every live tool must be discoverable from Navbar/Footer (currently Navbar/Footer only surface 3 tools — fix per roadmap).
- `[state]/[taxType]` links to `/[state]` hub and `/[taxType]` national pillar; state hubs link all available tax types for that state.
- Hub coverage must match live tax-type pages (currently AK/MT/NH/OR/DC pages lack hubs; see roadmap).
- RelatedTools links geographically/hierarchically logical pages, never ComingSoon/placeholder pages.
- Never orphan a page — every canonical page reachable within 2 clicks from homepage.
- Blog posts link to relevant calculator/estimator pages; calculator pages link back to relevant posts once published (CONTENT.md). State-specific data posts link to specific state pages, not just pillars.

Backlink/content strategy:
- Calculator pages structurally earn few links; blog/research content exists to earn links and raise authority so pSEO pages climb from positions 30–90. Read `CONTENT.md`.
- `/research/` digital-PR pages are the highest-priority content play in `CONTENT.md` but are **not yet built**. Build from existing JSON, clear pitchable finding, author Ray, link back into tools.
- Blog lives under `content/blog/*.mdx`; run `pnpm build` (prebuild manifest) after adding/editing posts. Frontmatter fields: title, description, author, publishedAt, readingTimeMinutes, tags, canonicalUrl, ogImage. Authors in `src/lib/authors.ts` must stay in sync with `TEAM.md`.

Meta title/description conventions:
- Root template adds `— simpletaxcalculator.app`; don't duplicate it in child metadata.
- Meta title pattern example: `[State] [Tax] 2026 — ...`; avoid claiming current-year data when the underlying data vintage differs. Match informational query intent in descriptions/direct-answer sections (e.g. "How much is the gas tax in Indiana?"), not just calculator phrasing.

## Ad placement strategy

Journey by Mediavine is live via script tags; manual ad slot components are not currently active (sidebar slot in `ToolPageLayout` is commented out). If manual units are re-enabled, use the existing policy:
- Above tool: leaderboard (728×90), desktop only
- Below disclaimer: rectangle (300×250)
- Sticky sidebar: 300×600, desktop only
- Below FAQ: rectangle (300×250)
- Never mobile interstitial; never place ads above calculator on mobile.

## Performance requirements

- Calculator/estimator interactive within 1 second of page load.
- All rate data imported from static JSON; no API calls on page load.
- Third-party scripts currently in use: GA4, Journey/Mediavine + Grow, Umami, Simple Analytics, Google Fonts. Do not add more without a clear need.
- Core Web Vitals green on PageSpeed Insights.

## Content quality rules

- `customIntro` unique per state per tax type — empty string is a deploy blocker.
- Formula section shows actual math; estimators use "≈ estimated" framing.
- FAQ questions grounded in real "People Also Ask"/GSC query language where possible; add direct-answer copy for high-impression informational queries.
- County tables need at least 5 rows where real data supports it; check null coverage before launch (small-sample counties may be missing).
- Scenarios use realistic local prices; data vintage stated plainly.
- Copy accuracy: don't say "all 50 states" when data/routes cover 46/51 jurisdictions; align coverage copy with actual data.

## Known gaps / roadmap

See `SEO-ROADMAP.md` for the full data-driven plan. Known technical/content gaps at Dec 2026:
- Pre-Phase-1 GSC baseline (Dec 2026): 323 indexed / 54 not indexed vs 667 live canonical URLs at the time; Google knew of only 377 URLs; sitemap had 242 (now fixed to 672).
- Pre-Phase-1 index errors: 8×404, 6× duplicate without user-selected canonical, 1×5xx, 1×redirect; 27 crawled-not-indexed, 11 discovered-not-indexed. `www` domain still returns Cloudflare 522 (needs Cloudflare access); no-tax-state hubs + legacy routes fixed in code (`/sales-tax-by-state` 301, `/tip-calculator`+`/gal` 410, missing state hubs built).
- Phase 1 fixes applied in code (not yet deployed at baseline time): 51 state hubs (AK/MT/NH/OR/DC), full 672-URL sitemap with real dates, self-canonicals + removed duplicate title suffixes, server-rendered JSON-LD + sitewide Organization/WebSite + blog BlogPosting, expanded Navbar/Footer, placeholder noindex, redirects.
- Still open: Cloudflare Always Use HTTPS (`http://www` still 522, `http://apex` returns 200; `https://www` 301 works); breadcrumb schema beyond home-affordability; accessibility contrast (`#06d6a0` on white) + select label + link underline; stale data/copy refresh; GSC re-crawl/index request after deploy.
- Duplicate-canonical GSC examples confirmed: all 6 are homepage `?ref`/`?utm_*` variants + `http://simpletaxcalculator.app/`; root cause was missing homepage canonical (now added). GSC rich results: 5 CA home-affordability county pages valid.
- GSC shows gas pages are the proven click driver (135 clicks / 19,728 imp across state pages + 76/3,684 on `/gas-tax`), but page-1 CTR on Indiana/Nevada is only ~0.5%; sales state pages have 26,274 imp with 25 clicks (0.10%); capital-gains pillar 4,466 imp/3 clicks; home-affordability county pages 8,729 imp/26 clicks; property/inheritance low CTR.
- Blog temporary gas suspension text hard-codes October 2026 dates; data/vintage copy needs refresh cadence.
- `/research/`, `/compare/`, city/county property pages, transfer tax, home value/insurance, ZIP lookup not built.

## What not to build (year 1)

- ❌ Income tax calculator (brackets + filing status complexity)
- ❌ User accounts, saved calculations, email capture/newsletter, social sharing
- ❌ Backend API for rates — flat JSON only
- ❌ Subdomains
- ❌ Master cross-state aggregate JSON for editorial-heavy tax types (keep per-state files)
- ❌ 50 near-duplicate pages for tax types with no real state variance (self-employment ships as one national page; no-tax inheritance states handled on pillar unless data/content justifies real pages)
- ❌ Thin ComingSoon pages left indexable or linked internally
- ❌ Unsourced/hand-picked assumptions or unverifiable comparative accuracy claims
