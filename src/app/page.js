import Link from 'next/link'
import { Suspense } from 'react'

import { FloatingHeader } from '@/components/floating-header'
import { PageTitle } from '@/components/page-title'
import { ScreenLoadingSpinner } from '@/components/screen-loading-spinner'
import { ScrollArea } from '@/components/scroll-area'
import { Button } from '@/components/ui/button'
import { WritingList } from '@/components/writing-list'
import { Terminal } from '@/components/ui/terminal'
import { getItemsByYear, getSortedPosts } from '@/lib/utils'

// async function fetchData() {
//   const sortedPosts = getSortedPosts(staticPosts)
//   const items = getItemsByYear(sortedPosts)
//   return { items }
// }

export const dynamic = 'force-static'

export default async function Home() {
  // const { items } = await fetchData()

  return (
    <ScrollArea useScrollAreaId>
      <FloatingHeader scrollTitle="Sadat Chowdhury" />
      <div className="content-wrapper">
        <div className="content">
          <PageTitle title="Home" className="lg:hidden" />
          <p>Hi! I'm Sadat 👋</p>
          {/* <p>I'm a software engineer and HCI researcher based in Seoul, South Korea.</p> */}
          <Terminal />
          
        </div>
      </div>
    </ScrollArea>
  )
}
