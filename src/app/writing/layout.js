import { RssIcon } from 'lucide-react'

import { SideMenu } from '@/components/side-menu'
import { WritingList } from '@/components/writing/writing-list'
import { withBasePath } from '@/lib/utils'
import { getPostSummaries, getWritingTree } from '@/lib/writing'

export default function WritingLayout({ children }) {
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
      <div className="lg:bg-dots flex flex-1">{children}</div>
    </>
  )
}
