import { FloatingHeader } from '@/components/layout/floating-header'
import { ScrollArea } from '@/components/layout/scroll-area'
import { PencilLineIcon } from '@/components/ui/huge-icon'
import { WritingList } from '@/features/writing/components/writing-list'
import { getPostSummaries, getWritingTree } from '@/features/writing/lib/posts'

export function WritingIndexView() {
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
