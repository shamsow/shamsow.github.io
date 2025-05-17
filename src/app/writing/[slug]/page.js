import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { MDXRemote } from 'next-mdx-remote/rsc'

import { FloatingHeader } from '@/components/floating-header'
import { GradientBg } from '@/components/gradient-bg'
import { PageTitle } from '@/components/page-title'
import { ScreenLoadingSpinner } from '@/components/screen-loading-spinner'
import { ScrollArea } from '@/components/scroll-area'
import { getWritingBySlug, getAllWritings } from '@/lib/mdx'
import { getDateTimeFormat } from '@/lib/utils'

export async function generateStaticParams() {
  const writings = getAllWritings()
  return writings.map((writing) => ({
    slug: writing.slug
  }))
}

async function fetchData(slug) {
  try {
    const writing = getWritingBySlug(slug)
    return { writing }
  } catch (error) {
    notFound()
  }
}

export const dynamic = 'force-static'

export default async function WritingSlug(props) {
  const params = await props.params
  const { slug } = params
  const { writing } = await fetchData(slug)

  const dateString = getDateTimeFormat(writing.frontmatter.date)
  const datePublished = new Date(writing.frontmatter.date).toISOString()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: writing.frontmatter.title,
    description: writing.frontmatter.excerpt,
    datePublished,
    author: {
      '@type': 'Person',
      name: 'Sadat Chowdhury'
    },
    url: `https://shamsow.github.io/writing/${slug}`
  }

  return (
    <>
      <ScrollArea useScrollAreaId>
        <GradientBg />
        <FloatingHeader scrollTitle={writing.frontmatter.title} goBackLink="/writing" />
        <div className="content-wrapper">
          <div className="content">
            <PageTitle
              title={writing.frontmatter.title}
              subtitle={
                <time dateTime={writing.frontmatter.date} className="text-gray-400">
                  {dateString}
                </time>
              }
              className="mb-6 flex flex-col gap-3"
            />
            <Suspense fallback={<ScreenLoadingSpinner />}>
              <article className="prose prose-gray max-w-none dark:prose-invert">
                <MDXRemote source={writing.content} />
              </article>
            </Suspense>
          </div>
        </div>
      </ScrollArea>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, null, 2) }} />
    </>
  )
}

export async function generateMetadata(props) {
  const params = await props.params
  const { slug } = params
  const writing = getWritingBySlug(slug)

  const title = writing.frontmatter.title
  const description = writing.frontmatter.excerpt
  const siteUrl = `https://shamsow.github.io/writing/${slug}`
  const publishedTime = new Date(writing.frontmatter.date).toISOString()

  return {
    title,
    description,
    keywords: ['Personal Website', 'Portfolio', 'Next.js'],
    openGraph: {
      title,
      description,
      type: 'article',
      publishedTime,
      url: siteUrl,
      images: siteUrl + '/og.png'
    },
    alternates: {
      canonical: siteUrl
    }
  }
}
