import { Feed } from 'feed'

import { getSortedPosts } from '@/lib/utils'

// Static content data
const staticPosts = [
  {
    title: 'Welcome to My Website',
    slug: 'welcome',
    date: '2024-03-20',
    excerpt: 'Welcome to my personal website built with Next.js and hosted on GitHub Pages.',
    content: {
      json: {
        nodeType: 'document',
        data: {},
        content: [
          {
            nodeType: 'paragraph',
            data: {},
            content: [
              {
                nodeType: 'text',
                value: 'Welcome to my personal website!',
                marks: [],
                data: {}
              }
            ]
          }
        ]
      }
    }
  }
]

export const dynamic = 'force-static'

export async function GET() {
  const sortedPosts = getSortedPosts(staticPosts)
  const date = new Date()
  const siteURL = process.env.NEXT_PUBLIC_BASE_PATH ? `https://your-username.github.io${process.env.NEXT_PUBLIC_BASE_PATH}` : 'http://localhost:3000'
  const author = {
    name: 'Sadat Chowdhury',
    link: siteURL
  }

  const feed = new Feed({
    title: `Writings RSS feed by ${author.name}`,
    description: 'Stay up to date with my latest writings',
    id: siteURL,
    link: `${siteURL}/writing`,
    language: 'en',
    copyright: `All rights reserved ${date.getFullYear()}, ${author.name}`,
    author,
    feedLinks: {
      rss2: `${siteURL}/writing/rss.xml`
    }
  })

  sortedPosts.forEach((post) => {
    feed.addItem({
      id: post.slug,
      guid: post.slug,
      title: post.title,
      link: `${siteURL}/writing/${post.slug}`,
      date: new Date(post.date),
      updated: new Date(post.date),
      author: [author],
      contributor: [author]
    })
  })

  return new Response(feed.rss2(), {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      // Cache response for 2 days, revalidate once a day
      'Cache-Control': 'max-age=172800, stale-while-revalidate=86400'
    }
  })
}
