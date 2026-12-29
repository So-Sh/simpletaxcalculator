import type { Metadata } from 'next'
import Link from 'next/link'
import ToolPageLayout from '@/components/layout/ToolPageLayout'
import CapitalGainsCalculator from '@/components/tax/CapitalGainsCalculator'
import DisclaimerBanner from '@/components/tax/DisclaimerBanner'
import FaqAccordion from '@/components/tax/FaqAccordion'
import RelatedTools from '@/components/tax/RelatedTools'
import {
    getAllCapitalGainsStates,
    getCapitalGainsMeta,
    getTreatmentLabel,
} from '@/lib/capital-gains'
import { webApplicationSchema, faqSchema } from '@/lib/schema'

export const metadata: Metadata = {
    title: 'Capital Gains Tax Calculator 2026 — Federal & State Rates',
    description:
        'Calculate capital gains tax for 2026: federal 0%/15%/20% long-term rates, 3.8% NIIT, short-term rates, and state rates for all 50 states. Free estimator with examples.',
    alternates: { canonical: '/capital-gains' },
    openGraph: {
        title: 'Capital Gains Tax Calculator 2026 — Federal & State Rates',
        description:
            'Free capital gains tax calculator. 2026 federal brackets, NIIT, and state rates for all 50 states.',
    },
}

const RELATED_TOOLS = [
    { label: 'How Capital Gains Tax Is Calculated (Guide)', href: '/blog/how-capital-gains-tax-is-calculated' },
    { label: 'Property Tax Estimator', href: '/property-tax' },
    { label: 'Sales Tax Calculator', href: '/sales-tax' },
    { label: 'Home Affordability Estimator', href: '/home-affordability' },
]

function formatPercent(n: number) {
    return (n * 100).toFixed(2).replace(/\.?0+$/, '') + '%'
}

function formatCurrency(n: number) {
    return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
}

// Treatment badge colors
function treatmentColor(treatment: string) {
    switch (treatment) {
        case 'no_tax': return 'bg-accent/10 text-accent'
        case 'flat': return 'bg-primary/8 text-primary'
        case 'ordinary_income': return 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-300'
        case 'preferential': return 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300'
        case 'special': return 'bg-yellow-50 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-300'
        default: return 'bg-bg text-muted'
    }
}

export default function CapitalGainsPillarPage() {
    const states = getAllCapitalGainsStates()
    const meta = getCapitalGainsMeta()
    const { federal } = meta

    const appSchema = webApplicationSchema('Capital Gains Tax Calculator 2026')

    // Sort states: no_tax first, then by rate ascending
    const sortedStates = [...states].sort((a, b) => {
        if (a.topRate === 0 && b.topRate > 0) return -1
        if (b.topRate === 0 && a.topRate > 0) return 1
        return a.topRate - b.topRate
    })

    const noTaxStates = states.filter((s) => s.treatment === 'no_tax')
    const taxedStates = states.filter((s) => s.treatment !== 'no_tax')
        .sort((a, b) => b.topRate - a.topRate)

    const highestState = [...states].sort(
        (a, b) => (b.topRateWithSurcharge ?? b.topRate) - (a.topRateWithSurcharge ?? a.topRate)
    )[0]
    const highestRate = highestState.topRateWithSurcharge ?? highestState.topRate

    const pageFaqs = [
        ...meta.faqs,
        {
            question: 'How do I calculate capital gains tax?',
            answer:
                'Subtract your adjusted cost basis from the sale proceeds to get your capital gain. If you held the asset for more than 12 months, apply the federal long-term rate (0%, 15%, or 20%) based on your taxable income and filing status; if held 12 months or less, apply your ordinary income tax rate. Then add any state capital gains tax. The calculator above does this for your numbers and state.',
        },
        {
            question: 'How much capital gains tax do I pay on a $50,000 gain?',
            answer:
                'It depends on your holding period, other income, filing status, and state. For example, a $50,000 long-term gain for a single filer whose total taxable income is $100,000 falls in the 15% federal bracket, or about $7,500 in federal tax (before state tax or NIIT). A short-term gain is taxed at ordinary income rates instead — for example, 22% would be $11,000. Use the calculator above for your exact inputs.',
        },
    ]
    const faqSchemaData = faqSchema(pageFaqs)

    return (
        <>
            <script id="schema-webapp" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
            <script id="schema-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchemaData) }} />

            <ToolPageLayout>

                {/* Header */}
                <div>
                    <h1 className="text-3xl font-semibold text-primary mb-2">
                        Capital Gains Tax Calculator
                    </h1>
                    <p className="text-sm text-muted leading-relaxed max-w-xl">
                        Estimate your federal and state capital gains tax for 2026. Enter your purchase
                        price, sale price, holding period, and income to calculate your tax liability.
                        Covers long-term and short-term rates, NIIT, and all 50 state rates.
                    </p>
                </div>

                {/* Direct answer — targets "how much / capital gains tax calculator" intent */}
                <div className="tool-card border-accent/20 bg-accent/5">
                    <h2 className="text-base font-semibold text-primary mb-1">
                        How much is capital gains tax in 2026?
                    </h2>
                    <p className="text-sm text-body leading-relaxed">
                        Federal long-term capital gains tax is <strong>0%, 15%, or 20%</strong> depending
                        on your taxable income and filing status. Short-term gains (assets held 12 months
                        or less) are taxed at ordinary income rates of 10%–37%. High earners may also owe
                        the 3.8% Net Investment Income Tax (NIIT). State capital gains taxes range from{' '}
                        <strong>0%</strong> in {noTaxStates.length} states with no state capital gains tax
                        to <strong>{formatPercent(highestRate)}</strong> at the top {highestState.name} rate.
                    </p>
                    <p className="text-xs text-muted mt-2">
                        Use the calculator below for federal and state estimates. See our{' '}
                        <Link href="/blog/how-capital-gains-tax-is-calculated" className="text-accent hover:underline underline-offset-2">
                            guide to how capital gains tax is calculated
                        </Link>{' '}
                        for cost basis and holding-period details. Rates last updated {meta.lastUpdated}.
                    </p>
                </div>

                {/* Calculator */}
                <CapitalGainsCalculator lastUpdated={meta.lastUpdated} />

                {/* Disclaimer */}
                <DisclaimerBanner
                    lastUpdated={meta.lastUpdated}
                    officialSourceUrl={meta.officialSourceUrl}
                    officialSourceLabel={meta.officialSourceLabel}
                />

                {/* 2026 Federal brackets table */}
                <div className="tool-card">
                    <h2 className="text-base font-semibold text-primary mb-1">
                        2026 federal long-term capital gains tax brackets
                    </h2>
                    <p className="text-sm text-muted mb-4">
                        Source: IRS Revenue Procedure 2025-32. Thresholds are based on taxable income
                        after deductions, not gross income.
                    </p>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-border">
                                    {['Rate', 'Single', 'Married Jointly', 'Head of Household'].map((h) => (
                                        <th key={h} className="text-left py-2 pr-4 last:pr-0 text-xs font-semibold
                                           text-muted uppercase tracking-wider">
                                            {h}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b border-border">
                                    <td className="py-2.5 pr-4 font-semibold text-accent">0%</td>
                                    <td className="py-2.5 pr-4 text-body">Up to {formatCurrency(49450)}</td>
                                    <td className="py-2.5 pr-4 text-body">Up to {formatCurrency(98900)}</td>
                                    <td className="py-2.5 text-body">Up to {formatCurrency(66200)}</td>
                                </tr>
                                <tr className="border-b border-border bg-bg/60">
                                    <td className="py-2.5 pr-4 font-semibold text-primary">15%</td>
                                    <td className="py-2.5 pr-4 text-body">{formatCurrency(49451)} – {formatCurrency(545500)}</td>
                                    <td className="py-2.5 pr-4 text-body">{formatCurrency(98901)} – {formatCurrency(613700)}</td>
                                    <td className="py-2.5 text-body">{formatCurrency(66201)} – {formatCurrency(545500)}</td>
                                </tr>
                                <tr>
                                    <td className="py-2.5 pr-4 font-semibold text-red-500 dark:text-red-300">20%</td>
                                    <td className="py-2.5 pr-4 text-body">Over {formatCurrency(545500)}</td>
                                    <td className="py-2.5 pr-4 text-body">Over {formatCurrency(613700)}</td>
                                    <td className="py-2.5 text-body">Over {formatCurrency(545500)}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p className="text-xs text-muted mt-3 leading-relaxed">
                        High-income earners may also owe the 3.8% Net Investment Income Tax (NIIT)
                        when MAGI exceeds $200,000 (single) or $250,000 (married jointly).
                        Short-term gains on assets held 12 months or less are taxed at ordinary income
                        rates of 10%–37%.
                    </p>
                </div>

                {/* Worked examples */}
                <div className="tool-card">
                    <h2 className="text-base font-semibold text-primary mb-1">
                        Capital gains tax examples
                    </h2>
                    <p className="text-sm text-muted mb-4">
                        Simplified federal examples only — they exclude state tax, NIIT, deductions,
                        credits, and other income effects. Use the calculator above for your situation.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {[
                            {
                                label: '$10,000 long-term gain',
                                detail: 'Single filer, $40,000 total taxable income',
                                result: '0% rate → $0 federal tax',
                            },
                            {
                                label: '$50,000 long-term gain',
                                detail: 'Single filer, $100,000 total taxable income',
                                result: '15% rate → $7,500 federal tax',
                            },
                            {
                                label: '$10,000 short-term gain',
                                detail: 'Single filer in the 22% ordinary-income bracket',
                                result: '22% rate → $2,200 federal tax',
                            },
                            {
                                label: '$100,000 long-term gain',
                                detail: 'Married filing jointly, $200,000 total taxable income',
                                result: '15% rate → $15,000 federal tax',
                            },
                        ].map((ex) => (
                            <div key={ex.label} className="rounded-lg border border-border bg-bg px-4 py-3">
                                <p className="text-sm font-semibold text-primary">{ex.label}</p>
                                <p className="text-xs text-muted mt-0.5">{ex.detail}</p>
                                <p className="text-sm font-medium text-accent mt-2">{ex.result}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-xs text-muted mt-3">
                        State capital gains tax is additional. For example, {highestState.name} taxes
                        gains as ordinary income at up to {formatPercent(highestRate)} including its
                        top-rate surcharge. See the state table below for all 50 states and D.C.
                    </p>
                </div>

                {/* States with no capital gains tax */}
                <div className="tool-card">
                    <h2 className="text-base font-semibold text-primary mb-1">
                        States with no capital gains tax
                    </h2>
                    <p className="text-sm text-muted mb-4">
                        These states have no state capital gains tax.
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {noTaxStates.map((state) => (
                            <Link
                                prefetch={false}
                                key={state.slug}
                                href={`/${state.slug}/capital-gains`}
                                className="flex items-center justify-between px-3 py-2.5 rounded-lg border
                           border-border hover:border-accent/40 hover:bg-bg transition-all group text-sm"
                            >
                                <span className="font-medium text-body group-hover:text-primary">{state.name}</span>
                                <span className="text-accent font-semibold">0%</span>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Full state comparison table */}
                <div className="tool-card">
                    <h2 className="text-base font-semibold text-primary mb-1">
                        Capital gains tax rates by state — 2026
                    </h2>
                    <p className="text-sm text-muted mb-4">
                        Sorted highest to lowest. Most states tax capital gains as ordinary income.
                        Select a state for a detailed breakdown and calculator.
                    </p>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-border">
                                    {['State', 'Top rate', 'Treatment', ''].map((h, i) => (
                                        <th key={i} className={`py-2 text-xs font-semibold text-muted uppercase
                                            tracking-wider ${i === 0 ? 'text-left pr-4' : 'text-right'}`}>
                                            {h}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {taxedStates.map((state, i) => (
                                    <tr key={state.slug}
                                        className={`border-b border-border last:border-0 ${i % 2 === 0 ? '' : 'bg-bg/60'}`}>
                                        <td className="py-2.5 pr-4">
                                            <Link prefetch={false} href={`/${state.slug}/capital-gains`}
                                                className="font-medium text-accent hover:underline underline-offset-2">
                                                {state.name}
                                            </Link>
                                        </td>
                                        <td className="py-2.5 pr-4 text-right font-mono font-semibold text-primary">
                                            {formatPercent(state.topRate)}
                                            {state.topRateWithSurcharge && (
                                                <span className="text-xs text-muted font-normal ml-1">
                                                    ({formatPercent(state.topRateWithSurcharge)} w/ surcharge)
                                                </span>
                                            )}
                                        </td>
                                        <td className="py-2.5 pr-4 text-right">
                                            <span className={`text-xs font-medium px-2 py-0.5 rounded-full
                                        ${treatmentColor(state.treatment)}`}>
                                                {getTreatmentLabel(state.treatment)}
                                            </span>
                                        </td>
                                        <td className="py-2.5 text-right">
                                            <Link prefetch={false} href={`/${state.slug}/capital-gains`}
                                                className="text-xs text-accent hover:underline">
                                                Calculate →
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* FAQ */}
                <FaqAccordion faqs={pageFaqs} />

                {/* Related tools */}
                <RelatedTools links={RELATED_TOOLS} />

            </ToolPageLayout>
        </>
    )
}