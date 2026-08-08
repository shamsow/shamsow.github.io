import { notFound } from 'next/navigation'

import { getWritingPostMetadata, WritingPostView } from '@/features/writing/components/writing-post-view'
import { getAllPosts, getPost } from '@/features/writing/lib/posts'

export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts().map(({ segments }) => ({ slug: segments }))
}

export default async function WritingPostPage({ params }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  return <WritingPostView post={post} />
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = getPost(slug)
  return post ? getWritingPostMetadata(post) : null
}
