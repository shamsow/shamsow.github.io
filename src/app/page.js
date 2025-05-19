import Link from 'next/link'
import { Suspense } from 'react'

import { FloatingHeader } from '@/components/floating-header'
import { PageTitle } from '@/components/page-title'
import { ScreenLoadingSpinner } from '@/components/screen-loading-spinner'
import { ScrollArea } from '@/components/scroll-area'
import { Button } from '@/components/ui/button'
import { WritingList } from '@/components/writing-list'
import { Terminal } from '@/components/terminal'
import { getItemsByYear, getSortedPosts } from '@/lib/utils'
import SlotMachineText from '@/components/slot-machine-text'
import AnnotatedMap from '@/components/map'

// async function fetchData() {
//   const sortedPosts = getSortedPosts(staticPosts)
//   const items = getItemsByYear(sortedPosts)
//   return { items }
// }

export const dynamic = 'force-static'

export default async function Home() {
  // const { items } = await fetchData()
  const words = ['a software engineer', 'an HCI researcher', 'a tech enthusiast', 'a lifelong learner']
  const terminalLines = [
    'stats sadat.current',
    ' location: Seoul, South Korea',
    ' hobbies: weightlifting, music, travelling, reading books',
    ' currently: full stack software engineer at Autogeared'
  ] 

  return (
    <ScrollArea useScrollAreaId>
      <FloatingHeader scrollTitle="Sadat Chowdhury" />
      <div className="content-wrapper">
        <div className="content">
          <div className="mb-8">
            <p className="text-xl md:text-3xl font-bold w-full">Hi👋 I'm Sadat, &nbsp;<SlotMachineText interval={2200} words={words} /></p>
          </div>
          <div className="mb-8">
            <Terminal lines={terminalLines} className="min-h-48"/>
          </div>
          <div className="text-md mb-8 md:text-lg text-gray-600">
            <div className="">
              <p className="">As an <span className="font-semibold text-gray-800">HCI reasercher</span> I'm interested in complex interfaces used by domains experts and cognition in high stakes digital environments.
              <br />
              My research aims to support domain experts through interfaces and interactive tools that augment their decision-making.
              </p>
            </div>
            <div className="mt-4">
            <p className="">As a <span className="font-semibold text-gray-800">sofware engineer</span> I design, build and deploy data-critical web applications with a focus on backend architecture and DevOps.
            <br />
            I have a strong interest in building scalable and maintainable systems, and I enjoy working with modern technologies to create efficient solutions.
            </p>
            </div>
          </div>
        </div>

      </div>
    </ScrollArea>
  )
}
