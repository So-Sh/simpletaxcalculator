import { readdir, readFile, writeFile, mkdir } from 'fs/promises'
import path from 'path'
import matter from 'gray-matter'

const CONTENT_DIR = path.join(process.cwd(), 'content/blog')
const OUT_FILE = path.join(process.cwd(), 'src/generated/blog-posts.json')

async function main() {
    const files = await readdir(CONTENT_DIR)
    const posts = await Promise.all(
        files
            .filter((f) => f.endsWith('.mdx'))
            .map(async (file) => {
                const raw = await readFile(path.join(CONTENT_DIR, file), 'utf-8')
                const { content, data } = matter(raw)
                return {
                    slug: file.replace(/\.mdx$/, ''),
                    title: data.title ?? '',
                    description: data.description ?? '',
                    authorSlug: data.author ?? '',
                    publishedAt: data.publishedAt ? String(data.publishedAt) : '',
                    readingTimeMinutes: data.readingTimeMinutes,
                    tags: data.tags ?? [],
                    frontmatter: data,
                    content,
                }
            })
    )

    posts.sort(
        (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )

    await mkdir(path.dirname(OUT_FILE), { recursive: true })
    await writeFile(OUT_FILE, JSON.stringify(posts, null, 2))
}

main()