import Link from 'next/link'
import Image from "next/image";
import type { Metadata } from 'next'
import { getAllStates } from '@/lib/rates'

export const metadata: Metadata = {
  title: 'Simple Tax Calculator — Free US Tax Tools 2026',
  description:
    'Free US tax calculators for sales tax, property tax, inheritance tax, gas tax, and self-employment tax. State-specific rates updated for 2026. No signup required.',
  alternates: { canonical: '/' },
}

// ---------------------------------------------------------------------------
// Pillar tools — show all 5, mark unbuilt ones as coming soon
// ---------------------------------------------------------------------------
const PILLARS = [
  {
    title: 'Sales Tax Calculator',
    description: 'Calculate sales tax by state and county. Includes all local combined rates.',
    href: '/sales-tax',
    live: true,
    tag: 'Most popular',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-accent">
        <path d="M3 4h14M3 8h9M3 12h11M3 16h7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Capital Gains Tax Calculator',
    description: 'Estimate federal and state capital gains tax on stocks, crypto, real estate, and other investments.',
    href: '/capital-gains',
    live: true,
    tag: null,
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-accent">
        <path
          d="M10 3v14M13 6.5c0-1.381-1.343-2.5-3-2.5s-3 1.119-3 2.5 1.343 2.5 3 2.5 3 1.119 3 2.5-1.343 2.5-3 2.5-3-1.119-3-2.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Gas Tax Calculator',
    description: 'Calculate state and federal gas tax per gallon and per fill-up, by state.',
    href: '/gas-tax',
    live: true,
    tag: null,
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-accent">
        <path d="M5 17V5a2 2 0 012-2h4a2 2 0 012 2v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M13 8h2a2 2 0 012 2v4a1 1 0 01-1 1h-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M5 17h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M7 8h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Property Tax Estimator',
    description: 'Estimate annual property tax based on assessed value and local mill rate.',
    href: '/property-tax',
    live: true,
    tag: null,
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-accent">
        <path d="M3 17V9l7-6 7 6v8M8 17v-5h4v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Inheritance Tax Calculator',
    description: 'Estimate inheritance tax liability by state based on estate value and heir relationship.',
    href: '/inheritance-tax',
    live: true,
    tag: null,
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-accent">
        <path d="M10 3v11M7 11l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5 17h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },

  {
    title: 'Home Affordability Estimator',
    description: 'Estimate how much house you can afford by county based on your income, local taxes, and home values.',
    href: '/home-affordability',
    live: true,
    tag: 'New',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-accent">
        <path d="M3 9.5 10 3l7 6.5V17H3V9.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M7.5 17v-4.5h5V17" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },

  /*   {
      title: 'Self-Employment Tax Calculator',
      description: 'Estimate self-employment tax and quarterly estimated payment amounts.',
      href: '/self-employment-tax',
      live: false,
      tag: null,
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-accent">
          <circle cx="10" cy="7" r="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4 17c0-3.314 2.686-5 6-5s6 1.686 6 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
    }, */
]


// Featured states — launch priority order
const FEATURED_STATE_SLUGS = ['ohio', 'arizona', 'pennsylvania', 'florida', 'texas', 'california']

export default function HomePage() {
  const allStates = getAllStates()
  const featuredStates = FEATURED_STATE_SLUGS
    .map((slug) => allStates.find((s) => s.slug === slug))
    .filter(Boolean) as typeof allStates

  return (
    <>
      {/* ------------------------------------------------------------------ */}
      {/* Hero                                                                */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-mesh" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-16 sm:pt-24 sm:pb-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-xs font-medium text-accent mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              Free US tax calculators · Updated for 2026
            </div>
            <h1 className="text-4xl sm:text-6xl font-semibold text-primary leading-[1.08] tracking-tight mb-5">
              US tax calculators
              <br />
              that <span className="text-accent">actually work.</span>
            </h1>
            <p className="text-lg text-muted leading-relaxed max-w-xl">
              State-specific sales tax, property tax, gas tax, capital gains, and home
              affordability tools. Every rate is sourced from official state sources and
              checked quarterly — no signup, no fluff.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/sales-tax"
                prefetch={false}
                className="btn-accent inline-flex items-center gap-2 text-sm"
              >
                Explore calculators
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link
                href="/gas-tax"
                prefetch={false}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface/80 px-5 py-3 text-sm font-medium text-body hover:border-accent/40 hover:text-primary transition-all"
              >
                Check gas tax by state
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-muted">
              <span className="inline-flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-accent" />Official state sources</span>
              <span className="inline-flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-accent" />51 jurisdictions covered</span>
              <span className="inline-flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-accent" />No signup required</span>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Pillar grid — all 5 tax types                                       */}
      {/* ------------------------------------------------------------------ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <p className="section-label mb-1.5">Tax calculators</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-primary">Pick a tool and get an answer.</h2>
          </div>
          <span className="hidden sm:inline-flex items-center rounded-full border border-border bg-surface/70 px-3 py-1 text-xs text-muted">
            6 free calculators
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {PILLARS.map((tool) => {
            const card = (
              <div className={`tool-card flex flex-col h-full overflow-hidden
                ${tool.live
                  ? 'group hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-xl cursor-pointer'
                  : 'opacity-60 cursor-default'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 ring-1 ring-accent/20 flex items-center justify-center">
                    {tool.icon}
                  </div>
                  {tool.tag && tool.live && (
                    <span className="text-2xs font-semibold tracking-wider text-accent
                                     bg-accent/10 border border-accent/20 px-2.5 py-1 rounded-full uppercase">
                      {tool.tag}
                    </span>
                  )}
                  {!tool.live && (
                    <span className="text-2xs font-semibold tracking-wider text-muted
                                     bg-bg border border-border px-2.5 py-1 rounded-full uppercase">
                      Coming soon
                    </span>
                  )}
                </div>
                <h2 className={`text-base font-semibold mb-1.5 transition-colors
                  ${tool.live ? 'text-primary group-hover:text-accent' : 'text-primary'}`}>
                  {tool.title}
                </h2>
                <p className="text-sm text-muted leading-relaxed flex-1">
                  {tool.description}
                </p>
                {tool.live && (
                  <div className="mt-5 flex items-center gap-1.5 text-sm font-medium text-accent">
                    Open calculator
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                      className="group-hover:translate-x-0.5 transition-transform">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5"
                        strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                )}
              </div>
            )

            return tool.live ? (
              <Link key={tool.href} href={tool.href} className="flex flex-col" prefetch={false}>
                {card}
              </Link>
            ) : (
              <div key={tool.href} className="flex flex-col">
                {card}
              </div>
            )
          })}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Featured states                                                     */}
      {/* ------------------------------------------------------------------ */}
      <section className="border-y border-border bg-surface/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <p className="section-label mb-1.5">Popular state calculators</p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-primary">Start with your state.</h2>
            </div>
            <Link href="/sales-tax"
              prefetch={false}
              className="text-xs font-medium text-accent hover:underline underline-offset-2 whitespace-nowrap">
              View all states →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {featuredStates.map((state) => (
              <Link
                prefetch={false}
                key={state.slug}
                href={`/${state.slug}/sales-tax`}
                className="tool-card flex flex-col items-center text-center gap-2.5 py-6
                           hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-lg transition-all duration-200 group"
              >
                <span className="w-11 h-9 rounded-xl bg-brand ring-1 ring-white/10 flex items-center justify-center
                                 text-white text-xs font-bold tracking-wide flex-shrink-0">
                  {state.abbreviation}
                </span>
                <span className="text-sm font-medium text-body group-hover:text-primary
                                 transition-colors leading-tight">
                  {state.name}
                </span>
                <span className="text-xs text-accent font-medium">
                  Sales Tax →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Trust section                                                       */}
      {/* ------------------------------------------------------------------ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="text-center mb-8">
          <p className="section-label mb-1.5">Why trust our rates</p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-primary">Built for accuracy, not guesswork.</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {[
            {
              title: 'Official sources only',
              body: 'Every rate is sourced directly from official state Department of Revenue websites — never from third-party aggregators. Each tool page links to the source.',
            },
            {
              title: 'Quarterly audits',
              body: 'We review all rates every quarter and update within 48 hours of any published change by a state authority.',
            },
            {
              title: 'Real humans, real checks',
              body: 'This site is maintained by a real person. See our editorial policy for the full rate verification process.',
            },
          ].map((item) => (
            <div key={item.title} className="tool-card p-5 sm:p-6">
              <div className="w-9 h-9 rounded-xl bg-accent/10 ring-1 ring-accent/20 flex items-center justify-center mb-4">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-accent" aria-hidden="true">
                  <path d="m3 8.5 3 3 7-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-primary mb-1.5">{item.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Disclaimer */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-8">
        <p className="text-xs text-muted text-center leading-relaxed border-t border-border pt-6">
          All calculators are for informational purposes only and do not constitute tax advice.
          Consult a qualified tax professional for your specific situation.
        </p>
      </div>

      {/* ── Featured badges ── */}
      <section aria-labelledby="featured-heading" className="pb-14">
        <div className="flex justify-center items-center gap-6 flex-wrap">
          <Link prefetch={false} href="https://wired.business/category/finance" target="_blank" rel="noopener noreferrer">
            <Image src="https://wired.business/badge0-white.svg" alt="Featured on Wired Business" width={200} height={54} />
          </Link>
          <Link prefetch={false} href="https://twelve.tools/simpletaxcalculator-app" target="_blank" rel="noopener noreferrer">
            <Image src="https://twelve.tools/badge0-white.svg" alt="Featured on Twelve Tools" width={200} height={54} />
          </Link>


          <Link prefetch={false} href="https://startupfa.me/s/simpletaxcalculator?utm_source=simpletaxcalculator.app" target="_blank" rel="noopener noreferrer">
            <Image src="https://startupfa.me/badges/featured-badge.webp" alt="Featured on Startup Fame" width={200} height={54} />
          </Link>

          <Link prefetch={false} href="https://neeed.directory/products/simple-tax-calculator?utm_source=simple-tax-calculator" target="_blank" rel="noopener noreferrer">
            <Image src="https://neeed.directory/badges/neeed-badge-light.svg" alt="Featured on neeed.directory" width={200} height={54} />
          </Link>

          <Link prefetch={false} href="https://apptooling.com/projects/simpletaxcalculator?utm_source=badge" target="_blank" rel="noopener noreferrer">
            <Image src="https://apptooling.com/apptooling/images/badges/featured-on-light.svg" alt="App Tooling" width={200} height={54} />
          </Link>


          {/*           <Link href="https://ufind.best/products/calctools?utm_source=ufind.best" target="_blank" rel="noopener noreferrer">
            <Image src="https://ufind.best/badges/ufind-best-badge-light.svg" alt="Featured on ufind.best" width={200} height={54} />
          </Link>
          <Link href="https://findly.tools/calctools?utm_source=calctools" target="_blank" rel="noopener noreferrer">
            <Image src="https://findly.tools/badges/findly-tools-badge-light.svg" alt="Featured on Findly.tools" width={200} height={54} />
          </Link>
          <Link href="https://besttoolvault.com" target="_blank" rel="noopener noreferrer">
            <Image src="https://besttoolvault.com/assets/images/badge.png" alt="Featured on Best Tool Vault" width={200} height={54} />
          </Link>
          <Link href="https://agentwork.tools" target="_blank" rel="noopener noreferrer">
            <Image src="https://agentwork.tools/badge/badge_transparent.svg" alt="Featured on AgentWork.Tools" width={200} height={54} />
          </Link> */}
        </div>
      </section>
    </>
  )
}