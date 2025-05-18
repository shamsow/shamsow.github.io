
import { Suspense } from 'react'
import { FloatingHeader } from '@/components/floating-header'
import { ScreenLoadingSpinner } from '@/components/screen-loading-spinner'
import { ScrollArea } from '@/components/scroll-area'
import { WritingListLayout } from '@/components/writing/writing-list-layout'
// import { getMDXPosts } from '@/lib/contentful'

export const metadata = {
  title: 'Writing | Sadat Chowdhury',
  description: 'My thoughts, ideas, and experiences in software development and beyond.'
}


export default async function Writing() {
  // const posts = await getMDXPosts()
  const posts = [];
  return (
    <ScrollArea className="lg:hidden">
      <FloatingHeader title="Writing" />
      <Suspense fallback={<ScreenLoadingSpinner />}>
        <WritingListLayout list={posts} isMobile />
      </Suspense>
    </ScrollArea>
  )
}