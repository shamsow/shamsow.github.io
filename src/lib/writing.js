import fs from 'node:fs'
import path from 'node:path'

import matter from 'gray-matter'
import { z } from 'zod'

const WRITING_DIRECTORY = path.join(process.cwd(), 'src/content/writing')
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/
const SLUG_SEGMENT_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

const dateField = z.preprocess(
  (value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value),
  z.string().regex(DATE_PATTERN, 'Use an ISO date in YYYY-MM-DD format')
)

const frontmatterSchema = z.object({
  title: z.string().trim().min(1),
  navigationTitle: z.string().trim().min(1).optional(),
  description: z.string().trim().min(1),
  publishedAt: dateField,
  updatedAt: dateField.optional(),
  tags: z.array(z.string().trim().min(1)).default([]),
  kind: z.enum(['collection', 'post', 'entry']).optional(),
  order: z.number().finite().optional(),
  draft: z.boolean().default(false)
})

function getMdxFiles(directory = WRITING_DIRECTORY) {
  if (!fs.existsSync(directory)) return []

  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name)
    if (entry.isDirectory()) return getMdxFiles(entryPath)
    return entry.isFile() && entry.name.endsWith('.mdx') ? [entryPath] : []
  })
}

function getPostLocation(filePath) {
  const relativePath = path.relative(WRITING_DIRECTORY, filePath).split(path.sep).join('/')
  const withoutExtension = relativePath.replace(/\.mdx$/, '')
  const isIndex = withoutExtension.endsWith('/index')
  const slug = isIndex ? withoutExtension.slice(0, -'/index'.length) : withoutExtension
  const segments = slug.split('/')

  if (!slug || segments.some((segment) => !SLUG_SEGMENT_PATTERN.test(segment))) {
    throw new Error(`Invalid writing path "${relativePath}". Use lowercase kebab-case names.`)
  }

  return { relativePath, slug, segments, isIndex }
}

function parsePost(filePath) {
  const location = getPostLocation(filePath)
  const source = fs.readFileSync(filePath, 'utf8')
  const { content, data } = matter(source)
  const result = frontmatterSchema.safeParse(data)

  if (!result.success) {
    const details = result.error.issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`).join('; ')
    throw new Error(`Invalid frontmatter in ${location.relativePath}: ${details}`)
  }

  const wordCount = content.trim().split(/\s+/).filter(Boolean).length

  return {
    ...result.data,
    ...location,
    kind: result.data.kind ?? (location.isIndex ? 'collection' : 'post'),
    parentSlug: location.segments.length > 1 ? location.segments.slice(0, -1).join('/') : null,
    depth: location.segments.length - 1,
    content,
    readingTime: Math.max(1, Math.ceil(wordCount / 220))
  }
}

function parseAllPosts() {
  const posts = getMdxFiles().map(parsePost)
  const postsBySlug = new Map()

  for (const post of posts) {
    if (postsBySlug.has(post.slug)) {
      const existing = postsBySlug.get(post.slug)
      throw new Error(
        `Writing URL collision for "/writing/${post.slug}": ${existing.relativePath} and ${post.relativePath}`
      )
    }
    postsBySlug.set(post.slug, post)
  }

  return posts.map((post) => {
    const ancestorSlugs = post.segments.slice(0, -1).map((_, index) => post.segments.slice(0, index + 1).join('/'))
    const inheritedDraft = ancestorSlugs.some((slug) => postsBySlug.get(slug)?.draft)
    return { ...post, draft: post.draft || inheritedDraft }
  })
}

function sortPosts(posts) {
  return posts.sort((a, b) => {
    if (a.order != null || b.order != null)
      return (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER)
    return new Date(b.publishedAt) - new Date(a.publishedAt) || a.title.localeCompare(b.title)
  })
}

export function getAllPosts({ includeDrafts = process.env.NODE_ENV === 'development' } = {}) {
  return sortPosts(parseAllPosts().filter((post) => includeDrafts || !post.draft))
}

export function getPost(slug, options) {
  const segments = Array.isArray(slug) ? slug : slug.split('/')
  if (!segments.length || segments.some((segment) => !SLUG_SEGMENT_PATTERN.test(segment))) return null
  return getAllPosts(options).find((post) => post.slug === segments.join('/')) ?? null
}

export function getPostSummaries(options) {
  return getAllPosts(options).map(
    ({ slug, segments, parentSlug, title, navigationTitle, publishedAt, readingTime, draft, kind, order }) => ({
      slug,
      segments,
      parentSlug,
      title,
      navigationTitle,
      publishedAt,
      readingTime,
      draft,
      kind,
      order
    })
  )
}

function titleFromSegment(segment) {
  return segment.replace(/-/g, ' ').replace(/\b\w/g, (character) => character.toUpperCase())
}

export function getWritingTree(posts = getPostSummaries()) {
  const roots = []
  const nodes = new Map()

  for (const post of posts) {
    post.segments.forEach((segment, index) => {
      const slug = post.segments.slice(0, index + 1).join('/')
      let node = nodes.get(slug)

      if (!node) {
        node = {
          slug,
          segments: post.segments.slice(0, index + 1),
          title: titleFromSegment(segment),
          navigationTitle: null,
          isSynthetic: true,
          children: []
        }
        nodes.set(slug, node)

        if (index === 0) roots.push(node)
        else nodes.get(post.segments.slice(0, index).join('/')).children.push(node)
      }

      if (index === post.segments.length - 1) Object.assign(node, post, { isSynthetic: false })
    })
  }

  const sortNodes = (items) => {
    sortPosts(items)
    items.forEach((item) => sortNodes(item.children))
    return items
  }

  return sortNodes(roots)
}

export function getBreadcrumbs(post, posts = getPostSummaries()) {
  const postsBySlug = new Map(posts.map((item) => [item.slug, item]))

  return post.segments.map((segment, index) => {
    const slug = post.segments.slice(0, index + 1).join('/')
    const ancestor = postsBySlug.get(slug)
    return { slug, title: ancestor?.navigationTitle ?? ancestor?.title ?? titleFromSegment(segment) }
  })
}

export function getChildPosts(slug, options) {
  return getPostSummaries(options).filter((post) => post.parentSlug === slug)
}
