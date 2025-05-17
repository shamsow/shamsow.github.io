import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const writingDirectory = path.join(process.cwd(), 'src/content/writing')

export function getWritingBySlug(slug) {
  const realSlug = slug.replace(/\.mdx$/, '')
  const fullPath = path.join(writingDirectory, `${realSlug}.mdx`)
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)

  return {
    slug: realSlug,
    frontmatter: {
      ...data,
      date: data.date.toString()
    },
    content
  }
}

export function getAllWritings() {
  const files = fs.readdirSync(writingDirectory)
  const writings = files.map((fileName) => {
    const slug = fileName.replace(/\.mdx$/, '')
    const { frontmatter } = getWritingBySlug(slug)

    return {
      slug,
      ...frontmatter
    }
  })

  return writings.sort((a, b) => (a.date < b.date ? 1 : -1))
} 