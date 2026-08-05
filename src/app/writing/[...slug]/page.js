import { ArrowRightIcon } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { sharedMetadata } from '@/app/shared-metadata'
import { FloatingHeader } from '@/components/floating-header'
import { PageTitle } from '@/components/page-title'
import { ScrollArea } from '@/components/scroll-area'
import { WritingBreadcrumbs } from '@/components/writing/breadcrumbs'
import { getBasePath } from '@/lib/utils'
import { getAllPosts, getBreadcrumbs, getChildPosts, getPost } from '@/lib/writing'

export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts().map(({ segments }) => ({ slug: segments }))
}

function formatDate(date) {
  return new Intl.DateTimeFormat('en', {
    dateStyle: 'long',
    timeZone: 'UTC'
  }).format(new Date(`${date}T00:00:00Z`))
}

async function loadPostContent(post) {
  if (post.isIndex) {
    return import(`@/content/writing/${post.slug}/index.mdx`).then((module) => module.default)
  }
  return import(`@/content/writing/${post.slug}.mdx`).then((module) => module.default)
}

export default async function WritingPostPage({ params }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const PostContent = await loadPostContent(post)
  const breadcrumbs = getBreadcrumbs(post)
  const children = getChildPosts(post.slug)
  const dateModified = post.updatedAt ?? post.publishedAt
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': post.kind === 'collection' ? 'CollectionPage' : 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified,
    author: {
      '@type': 'Person',
      name: 'Sadat Shams Chowdhury'
    },
    url: `${sharedMetadata.url}${getBasePath()}/writing/${post.slug}`
  }

  return (
    <>
      <ScrollArea className="bg-white" useScrollAreaId>
        <FloatingHeader scrollTitle={post.title} goBackLink="/writing" />
        <div className="content-wrapper">
          <article className="content lg:max-w-[760px]">
            <WritingBreadcrumbs items={breadcrumbs} />
            <PageTitle
              title={post.title}
              subtitle={
                <div className="mt-3 flex flex-wrap gap-2 text-sm text-gray-500">
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                  <span aria-hidden="true">·</span>
                  <span>{post.readingTime} min read</span>
                  {post.draft && <span className="font-medium text-amber-700">Draft preview</span>}
                </div>
              }
            />
            <div className="prose prose-gray prose-headings:font-sans prose-headings:text-gray-950 prose-h2:mt-10 prose-h2:mb-3 prose-h3:mt-8 prose-h3:mb-3 max-w-none font-sans text-[17px] text-gray-700 [&_:not(pre)>code]:inline-block [&_:not(pre)>code]:rounded-md [&_:not(pre)>code]:bg-gray-100 [&_:not(pre)>code]:px-0.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-sm [&_:not(pre)>code]:text-gray-900 [&_:not(pre)>code]:before:content-['`'] [&_:not(pre)>code]:after:content-['`']">
              <PostContent />
            </div>

            {children.length > 0 && (
              <section className="mt-12 border-t pt-8">
                <h2 className="mb-4">In this collection</h2>
                <div className="flex flex-col gap-2">
                  {children.map((child) => (
                    <Link
                      key={child.slug}
                      href={`/writing/${child.slug}`}
                      className="group flex items-center justify-between gap-4 rounded-lg border p-4 hover:bg-gray-50"
                    >
                      <span>
                        <span className="block font-medium">{child.title}</span>
                        <span className="mt-1 block text-sm text-gray-500">{child.readingTime} min read</span>
                      </span>
                      <ArrowRightIcon
                        size={16}
                        className="shrink-0 text-gray-400 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </article>
        </div>
      </ScrollArea>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return null

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    robots: post.draft ? { index: false, follow: false } : undefined,
    alternates: { canonical: `/writing/${post.slug}` },
    openGraph: {
      type: post.kind === 'collection' ? 'website' : 'article',
      title: post.title,
      description: post.description,
      publishedTime: post.kind === 'collection' ? undefined : post.publishedAt,
      modifiedTime: post.updatedAt,
      tags: post.tags,
      url: `/writing/${post.slug}`
    }
  }
}
