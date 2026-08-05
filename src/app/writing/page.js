import { PencilLineIcon } from 'lucide-react'

import { FloatingHeader } from '@/components/floating-header'
import { ScrollArea } from '@/components/scroll-area'
import { WritingList } from '@/components/writing/writing-list'
import { getPostSummaries, getWritingTree } from '@/lib/writing'

export const metadata = {
  title: 'Writing',
  description: 'Notes on software engineering, AI, research, and building reliable systems.'
}

export default function WritingPage() {
  const posts = getPostSummaries()
  const tree = getWritingTree(posts)

  return (
    <ScrollArea className="lg:hidden">
      <FloatingHeader title="Writing" />
      {posts.length === 0 ? (
        <div className="p-4">
          <div className="rounded-xl border border-dashed p-8 text-center text-gray-500">
            <PencilLineIcon className="mx-auto mb-3" aria-hidden="true" />
            <p className="m-0">The first article is in progress.</p>
          </div>
        </div>
      ) : (
        <WritingList tree={tree} isMobile />
      )}
    </ScrollArea>
  )
}
