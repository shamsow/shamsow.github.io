import 'server-only'
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

import { cache } from 'react'

import { isDevelopment } from '@/lib/utils'

// Static content data
const staticContent = {
  posts: [
    // {
    //   title: "Welcome to My Blog",
    //   slug: "welcome",
    //   date: "2024-03-20",
    //   sys: {
    //     firstPublishedAt: "2024-03-20T00:00:00.000Z",
    //     publishedAt: "2024-03-20T00:00:00.000Z"
    //   },
    //   seo: {
    //     title: "Welcome to My Blog",
    //     description: "Welcome to my personal blog where I share my thoughts and experiences.",
    //     ogImageTitle: "Welcome",
    //     ogImageSubtitle: "My Personal Blog",
    //     keywords: ["blog", "welcome", "introduction"]
    //   },
    //   content: {
    //     json: {
    //       nodeType: "document",
    //       data: {},
    //       content: [
    //         {
    //           nodeType: "paragraph",
    //           data: {},
    //           content: [
    //             {
    //               nodeType: "text",
    //               value: "Welcome to my blog! This is a static version of my content.",
    //               marks: [],
    //               data: {}
    //             }
    //           ]
    //         }
    //       ]
    //     }
    //   }
    // }
  ],
  pages: [
    // {
    //   slug: "about",
    //   seo: {
    //     title: "About Me",
    //     description: "Learn more about me and my journey.",
    //     ogImageTitle: "About",
    //     ogImageSubtitle: "My Story",
    //     keywords: ["about", "bio", "profile"]
    //   }
    // }
  ]
}

// Commented out Contentful GraphQL integration
/*
const fetchGraphQL = cache(async (query, preview = isDevelopment) => {
  try {
    const res = await fetch(`https://graphql.contentful.com/content/v1/spaces/${process.env.CONTENTFUL_SPACE_ID}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${
          preview ? process.env.CONTENTFUL_PREVIEW_ACCESS_TOKEN : process.env.CONTENTFUL_ACCESS_TOKEN
        }`
      },
      body: JSON.stringify({ query })
    })

    if (!res.ok) return null
    return res.json()
  } catch (error) {
    console.info(error)
    return null
  }
})
*/

// Static data fetching functions
export const preloadGetAllPosts = () => {
  void getAllPosts()
}

export const getAllPosts = cache(async () => {
  return staticContent.posts
})

export const getPost = cache(async (slug) => {
  return staticContent.posts.find(post => post.slug === slug) ?? null
})

export const getWritingSeo = cache(async (slug) => {
  const post = staticContent.posts.find(post => post.slug === slug)
  return post ? {
    date: post.date,
    seo: post.seo,
    sys: post.sys
  } : null
})

export const getPageSeo = cache(async (slug) => {
  return staticContent.pages.find(page => page.slug === slug) ?? null
})

export const getAllPostSlugs = cache(async () => {
  return staticContent.posts.map(post => post.slug)
})

export const getAllPageSlugs = cache(async () => {
  return staticContent.pages.map(page => page.slug)
})

export const getPage = cache(async (slug) => {
  return staticContent.pages.find(page => page.slug === slug) ?? null
})

export const getAllLogbook = cache(async () => {
  // Return empty array for now, can be populated with static data if needed
  return []
})


export const getMDXPosts = cache(async () => {
  const postsDirectory = path.join(process.cwd(), 'src/content/writing')
  const files = fs.readdirSync(postsDirectory)
  
  const posts = files
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => {
      const filePath = path.join(postsDirectory, file)
      const fileContents = fs.readFileSync(filePath, 'utf8')
      const { data } = matter(fileContents)
      
      return {
        slug: file.replace(/\.mdx$/, ''),
        title: data.title,
        date: data.date,
        description: data.description,
        sys: {
          firstPublishedAt: data.date
        }
      }
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date))

  return posts
})
