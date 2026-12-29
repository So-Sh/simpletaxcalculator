// app/blog/[slug]/page.tsx

import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'

import { TableOfContents } from '@/components/blog/TableOfContents'
import { ExampleBlock } from '@/components/blog/ExampleBlock'
import { Callout } from '@/components/blog/Callout'
import { SoftCTA } from '@/components/blog/SoftCTA'
import { DataTable } from '@/components/blog/DataTable'
import { KeyFindings } from '@/components/blog/KeyFindings'
import { HeroStat } from '@/components/blog/HeroStat'
import { FaqAccordion } from '@/components/blog/FaqAccordion'
import { getAuthor } from '@/lib/authors'
import postsData from '@/generated/blog-posts.json'
import { POST_COMPONENTS } from '@/generated/post-registry'

const components = {
  TableOfContents,
  ExampleBlock,
  Callout,
  SoftCTA,
  DataTable,
  KeyFindings,
  HeroStat,
  FaqAccordion,
}

interface PageProps {
  params: Promise<{ slug: string }>
}

interface GeneratedPost {
  slug: string
  frontmatter: {
    title?: string
    description?: string
    canonicalUrl?: string
    publishedAt?: string
    updatedAt?: string
    ogImage?: string
    author?: string
    tags?: string[]
    readingTimeMinutes?: number
  }
}

const posts = postsData as GeneratedPost[]

function getPost(slug: string): GeneratedPost | null {
  return posts.find((p) => p.slug === slug) ?? null
}

export const dynamicParams = false

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}

  const { frontmatter: fm } = post

  return {
    title: fm.title,
    description: fm.description,
    alternates: {
      canonical: fm.canonicalUrl,
    },
    openGraph: {
      title: fm.title,
      description: fm.description,
      type: 'article',
      publishedTime: fm.publishedAt,
      modifiedTime: fm.updatedAt,
      images: fm.ogImage ? [{ url: `https://simpletaxcalculator.app${fm.ogImage}` }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: fm.title,
      description: fm.description,
      images: fm.ogImage ? [`https://simpletaxcalculator.app${fm.ogImage}`] : [],
    },
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = getPost(slug)
  const PostContent = POST_COMPONENTS[slug as keyof typeof POST_COMPONENTS]

  if (!post || !PostContent) notFound()

  const { frontmatter: fm } = post

  // Author lookup — pulls bio/credentials from TEAM.md-backed data so the
  // byline carries real E-E-A-T weight (FCCA credentials for Talha, data
  // research scope for Ray) rather than just a plain name string.
  const author = fm.author ? getAuthor(fm.author) : null
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: fm.title,
    description: fm.description,
    image: fm.ogImage ? `https://simpletaxcalculator.app${fm.ogImage}` : 'https://simpletaxcalculator.app/og-image.png',
    datePublished: fm.publishedAt,
    dateModified: fm.updatedAt || fm.publishedAt,
    author: author
      ? { '@type': 'Person', name: author.name, url: `https://simpletaxcalculator.app/authors/${author.slug}` }
      : { '@type': 'Organization', name: 'Simple Tax Calculator' },
    publisher: {
      '@type': 'Organization',
      name: 'Kobina AB',
      logo: { '@type': 'ImageObject', url: 'https://simpletaxcalculator.app/logo-512.png' },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': fm.canonicalUrl || `https://simpletaxcalculator.app/blog/${slug}`,
    },
  }

  return (
    <div className="min-h-screen bg-bg">
      <script
        id="schema-article"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }}
      />
      <article className="max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-16">

        {/* Meta header */}
        <header className="mb-10">
          {fm.tags && fm.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {fm.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="inline-block rounded-full bg-accent/10 text-accent text-[11px] font-semibold px-3 py-0.5 tracking-wide"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <h1 className="text-[1.9rem] sm:text-[2.4rem] font-semibold text-primary leading-tight tracking-tight mb-3">
            {fm.title}
          </h1>

          {fm.description && (
            <p className="text-base text-muted leading-relaxed mb-5">
              {fm.description}
            </p>
          )}

          <div className="flex items-center gap-3 text-[0.8rem] text-muted">
            {author && (
              <Link
                prefetch={false}
                href={`/authors/${author.slug}`}
                className="font-medium text-body hover:text-accent transition-colors"
              >
                {author.name}
              </Link>
            )}
            {author && fm.publishedAt && (
              <span className="text-border">·</span>
            )}
            {fm.publishedAt && (
              <time dateTime={fm.publishedAt}>
                {new Date(fm.publishedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            )}
            {fm.readingTimeMinutes && (
              <>
                <span className="text-border">·</span>
                <span>{fm.readingTimeMinutes} min read</span>
              </>
            )}
          </div>
        </header>

        {/* Pre-compiled MDX content — zero runtime eval */}
        <div
          className="
            prose prose-slate max-w-none

            prose-headings:font-semibold
            prose-headings:text-primary
            prose-headings:tracking-tight

            [&_h2]:text-[1.4rem]
            [&_h2]:mt-12
            [&_h2]:mb-5

            [&_h3]:text-[1.1rem]
            [&_h3]:mt-8
            [&_h3]:mb-3

            prose-p:text-body
            prose-p:leading-relaxed
            prose-p:text-[0.95rem]

            prose-a:text-accent
            prose-a:font-medium
            prose-a:no-underline
            hover:prose-a:underline

            prose-strong:text-primary
            prose-strong:font-semibold

            prose-ul:text-[0.95rem]
            prose-ol:text-[0.95rem]
            prose-li:text-body
            prose-li:leading-relaxed

            prose-hr:border-border
            prose-hr:my-10

            prose-table:block
            prose-table:overflow-x-auto
            prose-table:text-[0.875rem]

            prose-th:text-primary
            prose-th:font-semibold
            prose-th:bg-bg

            prose-td:text-body

            prose-img:rounded-xl

            prose-blockquote:border-l-accent
            prose-blockquote:text-muted
          "
        >
          <PostContent components={components} />
        </div>

        {/* Author bio footer — real credentials shown for E-E-A-T, per TEAM.md */}
        {author && (
          <footer className="mt-14 pt-8 border-t border-border">
            <div className="flex gap-4">
              <div className="flex-1">
                <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-1">
                  About the author
                </p>
                <p className="text-sm font-semibold text-primary mb-1">{author.name}</p>
                {author.title && (
                  <p className="text-xs text-muted mb-2">{author.title}</p>
                )}
                <p className="text-sm text-muted leading-relaxed">{author.shortBio}</p>
              </div>
            </div>
          </footer>
        )}

      </article>
    </div>
  )
}