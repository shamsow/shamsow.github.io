import { SideMenu } from '@/components/layout/side-menu'
import { RssIcon } from '@/components/ui/huge-icon'
import { WritingList } from '@/features/writing/components/writing-list'
import { getPostSummaries, getWritingTree } from '@/features/writing/lib/posts'
import { withBasePath } from '@/lib/utils'

export function WritingShell({ children }) {
  const tree = getWritingTree(getPostSummaries())

  return (
    <>
      <SideMenu
        title="Writing"
        isInner
        headerAction={
          <a
            href={withBasePath('/writing.xml')}
            className="-my-1 flex items-center gap-1.5 rounded-md border bg-white px-2 py-1 text-xs font-medium hover:bg-gray-100"
            target="_blank"
            rel="noopener noreferrer"
          >
            <RssIcon size={13} aria-hidden="true" />
            RSS feed
          </a>
        }
      >
        <WritingList tree={tree} />
      </SideMenu>
      <div className="lg:bg-dots flex min-w-0 flex-1">{children}</div>
    </>
  )
}
