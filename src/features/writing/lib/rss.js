import { sharedMetadata } from '@/config/site'
import { getAllPosts } from '@/features/writing/lib/posts'
import { getBasePath } from '@/lib/utils'

function escapeXml(value) {
  return value.replace(/[<>&'"]/g, (character) => {
    const entities = { '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }
    return entities[character]
  })
}

export function generateWritingRss() {
  const posts = getAllPosts({ includeDrafts: false }).filter((post) => post.kind !== 'collection')
  const siteUrl = `${sharedMetadata.url}${getBasePath()}`
  const items = posts
    .map(
      (post) => `<item>
  <title>${escapeXml(post.title)}</title>
  <description>${escapeXml(post.description)}</description>
  <link>${siteUrl}/writing/${post.slug}</link>
  <guid>${siteUrl}/writing/${post.slug}</guid>
  <pubDate>${new Date(`${post.publishedAt}T00:00:00Z`).toUTCString()}</pubDate>
</item>`
    )
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
<channel>
  <title>Writing by Sadat Shams Chowdhury</title>
  <description>Notes on software engineering, AI, research, and building reliable systems.</description>
  <link>${siteUrl}/writing</link>
  ${items}
</channel>
</rss>`
}
