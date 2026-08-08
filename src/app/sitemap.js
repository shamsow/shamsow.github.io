import { sharedMetadata } from '@/config/site'
import { getAllPosts } from '@/features/writing/lib/posts'
import { getBasePath } from '@/lib/utils'

export const dynamic = 'force-static'

export default function sitemap() {
  const siteUrl = `${sharedMetadata.url}${getBasePath()}`
  const staticRoutes = ['', '/journey', '/publications', '/travels', '/writing']
  const staticEntries = staticRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: route === '/writing' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.7
  }))
  const postEntries = getAllPosts({ includeDrafts: false }).map((post) => ({
    url: `${siteUrl}/writing/${post.slug}`,
    lastModified: post.updatedAt ?? post.publishedAt,
    changeFrequency: 'monthly',
    priority: 0.6
  }))

  return [...staticEntries, ...postEntries]
}
