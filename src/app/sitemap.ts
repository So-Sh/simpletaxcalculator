import type { MetadataRoute } from 'next'
import { getAllStates, getStateData } from '@/lib/rates'
import { getAllGasTaxStates, getGasTaxMeta } from '@/lib/gas-tax'
import { getAllCapitalGainsStates, getCapitalGainsMeta } from '@/lib/capital-gains'
import { getAllPropertyTaxStates, getPropertyTaxMeta } from '@/lib/property-tax'
import { getAllInheritanceTaxStates, getInheritanceTaxMeta } from '@/lib/inheritance-tax'
import { getAllHomeAffordabilityStates, getHomeAffordabilityMeta } from '@/lib/home-affordability'
import countyIndex from '@/data/meta/home-affordability-counties-index.json'
import blogPosts from '@/generated/blog-posts.json'

const BASE = 'https://simpletaxcalculator.app'
const SITE_UPDATED = new Date('2026-12-29')

const NATIONAL_PILLARS = [
  '/sales-tax',
  '/property-tax',
  '/gas-tax',
  '/capital-gains',
  '/inheritance-tax',
  '/home-affordability',
]

const TRUST_PAGES = ['/about', '/editorial-policy', '/contact', '/privacy', '/terms']
const AUTHORS = ['talha', 'ray', 'saeed']

interface BlogPost {
  slug: string
  publishedAt: string
  frontmatter: { updatedAt?: string; publishedAt?: string }
}

function parseDate(value?: string | null): Date {
  if (!value) return SITE_UPDATED
  const parsed = new Date(value)
  return Number.isNaN(parsed.getTime()) ? SITE_UPDATED : parsed
}

export default function sitemap(): MetadataRoute.Sitemap {
  const states = getAllStates()
  const gasStates = getAllGasTaxStates()
  const capitalStates = getAllCapitalGainsStates()
  const propertyStates = getAllPropertyTaxStates()
  const inheritanceStates = getAllInheritanceTaxStates()
  const homeAffordabilityStates = getAllHomeAffordabilityStates()

  const gasMeta = getGasTaxMeta()
  const capitalMeta = getCapitalGainsMeta()
  const propertyMeta = getPropertyTaxMeta()
  const inheritanceMeta = getInheritanceTaxMeta()
  const homeAffordabilityMeta = getHomeAffordabilityMeta()

  const gasDate = parseDate(gasMeta.lastUpdated || gasMeta.dataAsOf)
  const capitalDate = parseDate(capitalMeta.lastUpdated)
  const propertyDate = parseDate(propertyMeta.lastUpdated || propertyMeta.dataAsOf)
  const inheritanceDate = parseDate(inheritanceMeta.lastUpdated || inheritanceMeta.dataAsOf)
  const homeAffordabilityDate = parseDate(homeAffordabilityMeta.lastUpdated || homeAffordabilityMeta.dataAsOf)

  const entries = new Map<string, MetadataRoute.Sitemap[number]>()

  function add(
    path: string,
    lastModified: Date,
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] = 'monthly',
    priority = 0.7
  ) {
    if (entries.has(path)) return
    entries.set(path, {
      url: `${BASE}${path}`,
      lastModified,
      changeFrequency,
      priority,
    })
  }

  add('/', SITE_UPDATED, 'weekly', 1.0)
  for (const path of NATIONAL_PILLARS) add(path, SITE_UPDATED, 'weekly', 0.9)

  // State hubs
  for (const state of states) {
    add(`/${state.slug}`, SITE_UPDATED, 'monthly', 0.7)
  }

  // State sales-tax pages (only states with actual sales-tax data)
  for (const state of states) {
    if (!state.availableTaxTypes.includes('sales-tax')) continue
    const data = getStateData(state.slug)
    const sales = data?.taxTypes['sales-tax']
    add(`/${state.slug}/sales-tax`, parseDate(sales?.lastUpdated), 'monthly', 0.8)
  }

  for (const state of gasStates) add(`/${state.slug}/gas-tax`, gasDate, 'monthly', 0.8)
  for (const state of capitalStates) add(`/${state.slug}/capital-gains`, capitalDate, 'monthly', 0.8)
  for (const state of propertyStates) add(`/${state.slug}/property-tax`, propertyDate, 'monthly', 0.8)
  for (const state of inheritanceStates) add(`/${state.slug}/inheritance-tax`, inheritanceDate, 'monthly', 0.8)
  for (const state of homeAffordabilityStates) {
    add(`/${state.slug}/home-affordability`, homeAffordabilityDate, 'monthly', 0.8)
  }

  // Home affordability county pages (published batch index)
  for (const county of countyIndex as Array<{ stateSlug: string; slug: string }>) {
    add(`/${county.stateSlug}/home-affordability/${county.slug}`, homeAffordabilityDate, 'monthly', 0.6)
  }

  // Blog index + posts
  const posts = blogPosts as unknown as BlogPost[]
  add('/blog', SITE_UPDATED, 'weekly', 0.7)
  for (const post of posts) {
    const postDate = parseDate(
      post.frontmatter?.updatedAt || post.frontmatter?.publishedAt || post.publishedAt
    )
    add(`/blog/${post.slug}`, postDate, 'monthly', 0.6)
  }

  for (const slug of AUTHORS) add(`/authors/${slug}`, SITE_UPDATED, 'yearly', 0.4)
  for (const path of TRUST_PAGES) add(path, SITE_UPDATED, 'yearly', 0.4)

  return Array.from(entries.values())
}
