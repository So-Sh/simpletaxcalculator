// app/[state]/home-affordability/page.tsx

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ToolPageLayout from '@/components/layout/ToolPageLayout'
import Breadcrumbs from '@/components/layout/Breadcrumbs'
import AssumptionsBanner from '@/components/tax/AssumptionsBanner'
import DisclaimerBanner from '@/components/tax/DisclaimerBanner'
import FaqAccordion from '@/components/tax/FaqAccordion'
import RelatedTools from '@/components/tax/RelatedTools'
import {
    getAllHomeAffordabilityStates,
    getCountyAffordabilityData,
    getHomeAffordabilityMeta,
    getMortgageAssumptions,
    getPublishedCountiesForState,
    getStateMeta,
} from '@/lib/home-affordability'
import {
    requiredIncomeForPrice,
    type AffordabilityAssumptions,
} from '@/lib/home-affordability-math'
import { webApplicationSchema, faqSchema } from '@/lib/schema'
import { breadcrumbSchema } from '@/lib/breadcrumb-schema'
import { article } from '@/lib/text-utils'

interface PageParams {
    state: string
}

export async function generateStaticParams() {
    // Gated by states-index.json's availableTaxTypes, same as every other
    // tax-type pillar — a state only appears here once deliberately flagged
    // as ready, per AGENTS.md's "never list a tax type as available if the
    // data object is incomplete" rule.
    return getAllHomeAffordabilityStates().map((s) => ({ state: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
    const { state } = await params
    const stateMeta = getStateMeta(state)
    if (!stateMeta) return {}

    const stateOverrides: Record<string, { title: string; description: string }> = {
        california: {
            title: 'California Home Affordability Estimator 2026 — How Much House Can I Afford?',
            description:
                'How much house can you afford in California? Estimate by county using your income, county property tax rates, and Zillow’s typical home value. Includes Los Angeles and San Diego.',
        },
        'new-york': {
            title: 'New York Home Affordability Estimator 2026 — How Much House Can I Afford?',
            description:
                'How much house can you afford in New York? Estimate by county using your income, county property tax rates, and Zillow’s typical home value. Includes Nassau, Suffolk, and NYC counties.',
        },
        arizona: {
            title: 'Arizona Home Affordability Estimator 2026 — How Much House Can I Afford?',
            description:
                'How much house can you afford in Arizona? Estimate by county using your income, county property tax rates, and Zillow’s typical home value. Includes Maricopa and Pima counties.',
        },
    }
    const override = stateOverrides[state]
    const title = override?.title ?? `${stateMeta.name} Home Affordability Estimator 2026 — By County`
    const description =
        override?.description ??
        `Estimate how much home you could afford in ${stateMeta.name}, by county, based on your income. Compare against Zillow's typical home value for each county.`

    return {
        title,
        description,
        alternates: { canonical: `/${state}/home-affordability` },
        openGraph: { title, description },
    }
}

function buildFaqs(stateName: string, dtiRatioPct: string, stateSlug?: string) {
    const faqs = [
        {
            question: `Is this ${article(stateName)} ${stateName} home affordability calculator or an estimator?`,
            answer:
                `This is an estimator, not a calculator. It applies a ${dtiRatioPct} housing-cost ratio to your gross annual income, then subtracts an assumed property tax, insurance, and (if applicable) PMI amount to work out an estimated affordable home price for the county you select. That's a simplified rule of thumb, not a lender's underwriting decision.`,
        },
        {
            question: 'Why is this an estimate instead of an exact number?',
            answer:
                `Each county's effective property tax rate is real, county-specific data. The mortgage rate, insurance, and PMI figures are national assumptions, and the ${dtiRatioPct} ratio applies to gross income only \u2014 existing debts aren't factored in.`,
        },
        {
            question: `Why don't I see every ${stateName} county listed?`,
            answer:
                `We're rolling this out county by county rather than publishing all of them at once, prioritizing counties with the most search demand first. If your county isn't listed yet, check back \u2014 more are added over time.`,
        },
    ]

    if (stateSlug === 'california') {
        faqs.push({
            question: 'How much mobile home can I afford in California as a first-time buyer?',
            answer:
                `Use the same income-based starting point as the calculator above: it applies a ${dtiRatioPct} housing-cost ratio to your gross annual income, then subtracts estimated property tax, insurance, and PMI (if applicable) to estimate an affordable home price. For a mobile home, remember that financing (often a chattel loan), park space rent, land ownership, and insurance can differ from a site-built home and are not modeled here. Estimate a range, then confirm the full monthly cost with a lender or park before making an offer.`,
        })
    }

    return faqs
}

function formatMoney(n: number) {
    return '$' + Math.round(n).toLocaleString()
}

function requiredIncomeForCounty(
    stateSlug: string,
    countySlug: string,
    price: number,
    assumptions: ReturnType<typeof getMortgageAssumptions>,
    downPaymentPct = 0.2
) {
    const county = getCountyAffordabilityData(stateSlug, countySlug)
    if (!county || county.propertyTaxRatePct === null) return null
    const mathAssumptions: AffordabilityAssumptions = {
        mortgageRate: assumptions.rate,
        propertyTaxRate: county.propertyTaxRatePct,
        insuranceAssumptionPct: assumptions.insuranceAssumptionPct,
        pmiAssumptionPct: assumptions.pmiAssumptionPct,
        dtiRatio: assumptions.dtiRatio,
    }
    return {
        county,
        requiredIncome: requiredIncomeForPrice(price, downPaymentPct, mathAssumptions).requiredAnnualIncome,
    }
}

function formatSignedPercent(n: number) {
    return (n >= 0 ? '+' : '') + (n * 100).toFixed(1) + '%'
}

export default async function StateHomeAffordabilityPage({ params }: { params: Promise<PageParams> }) {
    const { state } = await params
    const stateMeta = getStateMeta(state)
    if (!stateMeta) notFound()

    const meta = getHomeAffordabilityMeta()
    const assumptions = getMortgageAssumptions()
    const counties = getPublishedCountiesForState(state)
    const dtiRatioPct = `${(assumptions.dtiRatio * 100).toFixed(0)}%`
    const faqs = buildFaqs(stateMeta.name, dtiRatioPct, state)

    const answerConfigs: Record<string, { intro: string; countySlugs: string[] }> = {
        california: {
            intro:
                'There is no single California answer: home values and county property tax rates vary widely across the state. Use the estimator below to turn your household income into an estimated affordable home price for your county, then compare it with Zillow’s typical home value for that county.',
            countySlugs: ['los-angeles-county', 'san-diego-county'],
        },
        'new-york': {
            intro:
                'There is no single New York answer: home values and property tax rates vary sharply between New York City, Long Island, and upstate counties. Use the estimator below to turn your household income into an estimated affordable home price for your county, then compare it with Zillow’s typical home value. Start with Nassau County or Suffolk County on Long Island, or choose another county below.',
            countySlugs: ['nassau-county', 'suffolk-county', 'westchester-county', 'queens-county', 'kings-county'],
        },
        arizona: {
            intro:
                'There is no single Arizona answer: affordability varies by county, with Maricopa (Phoenix) and Pima (Tucson) the largest markets and smaller counties offering different home values and property tax rates. Use the estimator below to turn your household income into an estimated affordable home price for your county, then compare it with Zillow’s typical home value. Start with Maricopa County or Pima County, or choose another county below.',
            countySlugs: ['maricopa-county', 'pima-county', 'pinal-county', 'yavapai-county'],
        },
    }
    const answerConfig = answerConfigs[state]
    const highlightCounties = answerConfig
        ? counties
            .filter((c) => answerConfig.countySlugs.includes(c.slug))
            .sort((a, b) => answerConfig.countySlugs.indexOf(a.slug) - answerConfig.countySlugs.indexOf(b.slug))
        : []

    // State-specific FAQs where GSC shows query demand.
    if (state === 'new-york') {
        const nassau = requiredIncomeForCounty('new-york', 'nassau-county', 1_100_000, assumptions)
        if (nassau && nassau.county.propertyTaxRatePct !== null) {
            faqs.push({
                question: 'How much income do I need to afford a $1.1 million house in Nassau County, NY?',
                answer: `Using a 20% down payment, a ${(assumptions.rate * 100).toFixed(2)}% mortgage-rate assumption, Nassau County’s ${(nassau.county.propertyTaxRatePct * 100).toFixed(2)}% effective property tax rate, and a ${dtiRatioPct} housing-cost ratio, a $1.1 million home would require roughly ${formatMoney(nassau.requiredIncome)} in annual household income. Use the Nassau County estimator to adjust the down payment and see the full monthly breakdown; this is a simplified estimate, not a lender approval.`,
            })
        }
    }
    if (state === 'arizona') {
        const maricopaData = getCountyAffordabilityData('arizona', 'maricopa-county')
        if (maricopaData && maricopaData.zhvi.latestValue !== null && maricopaData.propertyTaxRatePct !== null) {
            const typical = requiredIncomeForPrice(maricopaData.zhvi.latestValue, 0.2, {
                mortgageRate: assumptions.rate,
                propertyTaxRate: maricopaData.propertyTaxRatePct,
                insuranceAssumptionPct: assumptions.insuranceAssumptionPct,
                pmiAssumptionPct: assumptions.pmiAssumptionPct,
                dtiRatio: assumptions.dtiRatio,
            }).requiredAnnualIncome
            faqs.push({
                question: 'What income do I need for a typical home in Maricopa County, AZ?',
                answer: `A typical Maricopa County home is about ${formatMoney(maricopaData.zhvi.latestValue)} (Zillow ZHVI, ${meta.dataAsOf}). At a 20% down payment, a ${(assumptions.rate * 100).toFixed(2)}% mortgage-rate assumption, Maricopa County’s ${(maricopaData.propertyTaxRatePct * 100).toFixed(2)}% effective property tax rate, and a ${dtiRatioPct} housing-cost ratio, a household would need roughly ${formatMoney(typical)} per year. Use the Maricopa County estimator page to run your own income and down payment.`,
            })
        }
    }

    const appSchema = webApplicationSchema(`Home Affordability Estimator — ${stateMeta.name}`)
    const faqSchemaData = faqSchema(faqs)
    const breadcrumbItems = [
        { label: 'Home', href: '/' },
        { label: stateMeta.name, href: `/${state}` },
        { label: 'Home Affordability' },
    ]
    const breadcrumbSchemaData = breadcrumbSchema(breadcrumbItems)

    return (
        <>
            <script id="schema-webapp" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
            <script id="schema-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchemaData) }} />
            <script id="schema-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchemaData) }} />

            <ToolPageLayout>

                <Breadcrumbs items={breadcrumbItems} />

                {/* Header */}
                <div>
                    <h1 className="text-3xl font-semibold text-primary mb-2">
                        {stateMeta.name} Home Affordability Estimator
                    </h1>
                    <p className="text-sm text-muted leading-relaxed max-w-xl">
                        Estimate how much home you could afford in {stateMeta.name}, by county, based
                        on your income and that county&apos;s property tax rate — then compare it
                        against Zillow&apos;s typical home value for the area.
                    </p>
                </div>

                {answerConfig && (
                    <div className="tool-card border-accent/20 bg-accent/5">
                        <h2 className="text-base font-semibold text-primary mb-1">
                            How much house can I afford in {stateMeta.name}?
                        </h2>
                        <p className="text-sm text-body leading-relaxed">
                            {answerConfig.intro}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                            {highlightCounties.map((county) => (
                                <Link
                                    key={county.fips}
                                    prefetch={false}
                                    href={`/${state}/home-affordability/${county.slug}`}
                                    className="text-accent hover:underline underline-offset-2 font-medium"
                                >
                                    {county.name} home affordability →
                                </Link>
                            ))}
                            <Link
                                prefetch={false}
                                href={`/${state}/property-tax`}
                                className="text-accent hover:underline underline-offset-2 font-medium"
                            >
                                {stateMeta.name} property tax rates by county →
                            </Link>
                        </div>
                        <p className="text-xs text-muted mt-3">
                            Based on Zillow ZHVI typical home values ({meta.dataAsOf}) and county
                            effective property tax rates. This is an estimate, not a lender approval.
                        </p>
                    </div>
                )}

                {/* County grid — no county pre-selected yet */}
                <div className="tool-card">
                    {counties.length > 0 ? (
                        <>
                            <p className="text-sm text-muted mb-4">
                                Select a county below to estimate home affordability.
                            </p>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                {counties.map((county) => (
                                    <Link prefetch={false}
                                        key={county.fips}
                                        href={`/${state}/home-affordability/${county.slug}`}
                                        className="flex items-center px-3 py-2.5 rounded-lg border
                               border-border hover:border-accent/40 hover:bg-bg transition-all group text-sm"
                                    >
                                        <span className="font-medium text-body group-hover:text-primary truncate">
                                            {county.name}
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </>
                    ) : (
                        <p className="text-sm text-muted">
                            County pages for {stateMeta.name} are coming soon.
                        </p>
                    )}
                </div>

                {/* Assumptions */}
                <AssumptionsBanner
                    mortgageRate={assumptions.rate}
                    rateSource={assumptions.rateSource}
                    rateSourceUrl={assumptions.rateSourceUrl}
                    rateDataAsOf={assumptions.dataAsOf}
                    insuranceAssumptionPct={assumptions.insuranceAssumptionPct}
                    insuranceAssumptionLabel={assumptions.insuranceAssumptionLabel}
                    pmiAssumptionPct={assumptions.pmiAssumptionPct}
                    pmiAssumptionLabel={assumptions.pmiAssumptionLabel}
                    dtiRatio={assumptions.dtiRatio}
                />

                {/* Standard YMYL disclaimer */}
                <DisclaimerBanner
                    lastUpdated={meta.lastUpdated}
                    officialSourceUrl={meta.officialSourceUrl}
                    officialSourceLabel={meta.officialSourceLabel}
                />

                {/* County table — typical home value, sorted by SizeRank (largest first) */}
                {counties.length > 0 && (
                    <div className="tool-card">
                        <h2 className="text-base font-semibold text-primary mb-1">
                            {stateMeta.name} counties by typical home value — Zillow ZHVI, {meta.dataAsOf}
                        </h2>
                        <p className="text-sm text-muted mb-4">
                            Source: {meta.officialSourceLabel}.
                        </p>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-border">
                                        {['County', 'Typical home value', '1-year change', ''].map((h, i) => (
                                            <th key={i} className={`py-2 text-xs font-semibold text-muted uppercase
                            tracking-wider pr-4 last:pr-0 ${i === 0 ? 'text-left' : i === 3 ? 'text-right' : 'text-right'}`}>
                                                {h}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {counties.map((county, i) => (
                                        <tr key={county.fips}
                                            className={`border-b border-border last:border-0 ${i % 2 === 0 ? '' : 'bg-bg/60'}`}>
                                            <td className="py-2.5 pr-4">
                                                <Link prefetch={false}
                                                    href={`/${state}/home-affordability/${county.slug}`}
                                                    className="font-medium text-accent hover:underline underline-offset-2">
                                                    {county.name}
                                                </Link>
                                            </td>
                                            <td className="py-2.5 pr-4 text-right font-mono text-body">
                                                {county.latestValue !== null ? formatMoney(county.latestValue) : 'N/A'}
                                            </td>
                                            <td className="py-2.5 pr-4 text-right font-mono text-body">
                                                {county.oneYearChangePct !== null
                                                    ? formatSignedPercent(county.oneYearChangePct)
                                                    : 'N/A'}
                                            </td>
                                            <td className="py-2.5 text-right">
                                                <Link prefetch={false}
                                                    href={`/${state}/home-affordability/${county.slug}`}
                                                    className="text-xs text-accent hover:underline">
                                                    Estimate →
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* FAQ */}
                <FaqAccordion faqs={faqs} />

                {/* Related tools */}
                <RelatedTools
                    links={[
                        { label: `${stateMeta.name} Property Tax Estimator`, href: `/${state}/property-tax` },
                        { label: 'Capital Gains Tax Calculator', href: '/capital-gains' },
                        ...highlightCounties.slice(0, 2).map((county) => ({
                            label: `${county.name} Home Affordability`,
                            href: `/${state}/home-affordability/${county.slug}`,
                        })),
                    ]}
                />

            </ToolPageLayout>
        </>
    )
}