// app/blog/page.tsx

import type { Metadata } from 'next'
import Link from 'next/link'
import { getAuthor } from '@/lib/authors'
import postsData from '@/generated/blog-posts.json'

export const metadata: Metadata = {
  title: 'Tax Insights',
  description:
    'Original research and clear explainers on sales tax, property tax, inheritance tax, and more. Sourced from official state and federal data.',
  alternates: { canonical: '/blog' },
}

interface PostSummary {
  slug: string
  title: string
  description: string
  authorSlug: string
  publishedAt: string
  readingTimeMinutes?: number
  tags?: string[]
}

function getAllPosts(): PostSummary[] {
  const posts = (postsData as PostSummary[]).map((post) => ({
    slug: post.slug,
    title: post.title,
    description: post.description,
    authorSlug: post.authorSlug,
    publishedAt: post.publishedAt,
    readingTimeMinutes: post.readingTimeMinutes,
    tags: post.tags,
  }))

  // Most recent first
  return posts.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )
}

export default async function BlogIndexPage() {
  const posts = getAllPosts()

  return (
    <div className="min-h-screen bg-bg">
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-14 sm:py-16">

        {/* Header */}
        <div className="mb-12">
          <p className="section-label mb-3">Tax Insights</p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-primary leading-tight mb-3">
            Tax data, explained clearly
          </h1>
          <p className="text-base text-muted leading-relaxed max-w-xl">
            Original research and plain-language explainers on sales tax, property tax,
            inheritance tax, and more, sourced from official state and federal data.
          </p>
        </div>

        {/* Empty state */}
        {posts.length === 0 && (
          <div className="tool-card text-center py-12">
            <p className="text-sm text-muted">No posts published yet. Check back soon.</p>
          </div>
        )}

        {/* Post grid */}
        {posts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {posts.map((post) => {
              const author = post.authorSlug ? getAuthor(post.authorSlug) : null
              return (
                <Link
                  prefetch={false}
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="tool-card flex flex-col h-full group transition-all duration-200
                             hover:border-accent/40 hover:shadow-md"
                >
                  {post.tags && post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-3">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-bold tracking-wider text-accent
                                     bg-accent/10 px-2 py-0.5 rounded-full uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <h2 className="text-base font-semibold text-primary mb-2 leading-snug
                                 group-hover:text-accent transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-sm text-muted leading-relaxed flex-1 mb-4">
                    {post.description}
                  </p>

                  <div className="flex items-center gap-2 text-xs text-muted pt-3 border-t border-border">
                    {author && <span className="font-medium text-body">{author.name}</span>}
                    {author && post.publishedAt && <span className="text-border">·</span>}
                    {post.publishedAt && (
                      <time dateTime={post.publishedAt}>
                        {new Date(post.publishedAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </time>
                    )}
                    {post.readingTimeMinutes && (
                      <>
                        <span className="text-border">·</span>
                        <span>{post.readingTimeMinutes} min read</span>
                      </>
                    )}
                  </div>
                </Link>
              )
            })}
          </div>
        )}

      </section>
    </div>
  )
}