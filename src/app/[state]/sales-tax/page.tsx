import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ToolPageLayout from '@/components/layout/ToolPageLayout'
import TaxCalculator from '@/components/tax/TaxCalculator'
import DisclaimerBanner from '@/components/tax/DisclaimerBanner'
import FormulaExplainer from '@/components/tax/FormulaExplainer'
import RateTable from '@/components/tax/RateTable'
import ExampleScenarios from '@/components/tax/ExampleScenarios'
import TaxFreeWeekends from '@/components/tax/TaxFreeWeekends'
import FaqAccordion from '@/components/tax/FaqAccordion'
import RelatedTools from '@/components/tax/RelatedTools'
import { getTaxTypeData, getAllStates } from '@/lib/rates'
import { webApplicationSchema, faqSchema } from '@/lib/schema'

interface Props {
  params: Promise<{ state: string }>
}

export async function generateStaticParams() {
  return getAllStates()
    .filter((s) => s.availableTaxTypes.includes('sales-tax'))
    .map((s) => ({ state: s.slug }))
}

function formatPercent(n: number) {
  return (n * 100).toFixed(2).replace(/\.?0+$/, '') + '%'
}

function getCountyRateRange(counties: { rate: number }[]) {
  const rates = counties.map((c) => c.rate).filter((r) => Number.isFinite(r))
  if (rates.length === 0) return null
  return { min: Math.min(...rates), max: Math.max(...rates) }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state: slug } = await params
  const data = getTaxTypeData(slug, 'sales-tax')
  if (!data) return {}

  const rate = formatPercent(data.rates.state)
  const range = getCountyRateRange(data.counties)
  const rangeText =
    range && range.max > range.min
      ? ` Local combined: ${formatPercent(range.min)}–${formatPercent(range.max)}.`
      : ''

  return {
    title: `${data.stateName} Sales Tax Rate 2026: ${rate} + Calculator`,
    description: `What is the sales tax rate in ${data.stateName}? State: ${rate}.${rangeText} Look up county/city rates and calculate sales tax. Updated ${data.lastUpdated}.`,
    alternates: { canonical: `/${slug}/sales-tax` },
  }
}

export default async function StateSalesTaxPage({ params }: Props) {
  const { state: slug } = await params
  const data = getTaxTypeData(slug, 'sales-tax')
  if (!data) notFound()

  const rate = formatPercent(data.rates.state)
  const range = getCountyRateRange(data.counties)
  const localRateText = range
    ? range.max > range.min
      ? `Local county and city combined rates in our table range from ${formatPercent(range.min)} to ${formatPercent(range.max)}, so the rate you pay depends on where you buy.`
      : `Local combined rates in our table are ${formatPercent(range.min)}; select your county below to confirm.`
    : 'Local rates vary by county and city; select your county below for the combined rate.'

  const appSchema = webApplicationSchema(`${data.stateName} Sales Tax Calculator`)
  const faqSchemaData = faqSchema(data.faqs)

  return (
    <>
      <script id="schema-webapp" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script id="schema-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchemaData) }} />

      <ToolPageLayout>
        <p className="text-xs text-muted">
          <Link prefetch={false} href="/" className="hover:text-primary transition-colors">Home</Link>
          {' / '}
          <Link prefetch={false} href={`/${slug}`} className="hover:text-primary transition-colors">{data.stateName}</Link>
          {' / '}
          <span className="text-body">Sales Tax</span>
        </p>

        <div>
          <h1 className="text-3xl font-semibold text-primary mb-2">
            {data.stateName} Sales Tax Calculator
          </h1>
          <p className="text-sm text-muted leading-relaxed max-w-xl">{data.customIntro}</p>
        </div>

        {/* Direct answer — targets "what is the sales tax rate in [state]" / lookup */}
        <div className="tool-card border-accent/20 bg-accent/5">
          <h2 className="text-base font-semibold text-primary mb-1">
            What is the sales tax rate in {data.stateName}?
          </h2>
          <p className="text-sm text-body leading-relaxed">
            The {data.stateName} state sales tax rate is <strong>{rate}</strong>. {localRateText}{' '}
            Use the sales tax lookup and calculator below to select your county or city and
            calculate the exact combined rate on a purchase.
          </p>
          <p className="text-xs text-muted mt-2">
            Source: {data.officialSourceLabel}. Rates updated {data.lastUpdated}.
          </p>
        </div>

        <TaxCalculator
          rates={data.rates}
          counties={data.counties}
          stateName={data.stateName}
          lastUpdated={data.lastUpdated}
        />

        <DisclaimerBanner
          lastUpdated={data.lastUpdated}
          officialSourceUrl={data.officialSourceUrl}
          officialSourceLabel={data.officialSourceLabel}
        />

        <FormulaExplainer formula={data.formula} example={data.example} />

        <RateTable
          rows={data.counties}
          caption={`${data.stateName} sales tax rates by county`}
        />

        <ExampleScenarios scenarios={data.scenarios} stateName={data.stateName} />

        <TaxFreeWeekends stateName={data.stateName} events={data.taxFreeWeekends} />

        <FaqAccordion faqs={data.faqs} />

        <RelatedTools links={data.relatedTools} />
      </ToolPageLayout>
    </>
  )
}