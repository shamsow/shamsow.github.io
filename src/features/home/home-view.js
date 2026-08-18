import { FloatingHeader } from '@/components/layout/floating-header'
import { ScrollArea } from '@/components/layout/scroll-area'
import { HomeWritingList } from '@/features/home/components/home-writing-list'
import { MinimalTerminal } from '@/features/home/components/minimal-terminal'
import { getPostSummaries } from '@/features/writing/lib/posts'

export function HomeView() {
  // const { items } = await fetchData()
  const posts = getPostSummaries().filter((post) => post.kind !== 'collection')
  const terminalLines = [
    'stats sadat.current',
    ' location: Seoul, South Korea',
    ' hobbies: weightlifting, music, travelling, reading books',
    ' stack: backend / frontend / AI / cloud Ops ',
    ' currently: full stack AI Engineer at Gudo Investment Advisory'
  ]

  return (
    <ScrollArea useScrollAreaId>
      <FloatingHeader scrollTitle="Sadat Chowdhury" />
      <div className="content-wrapper">
        <div className="content">
          <div className="mb-8">
            <p className="w-full text-xl font-bold md:text-3xl">Hi 👋 I'm Sadat.</p>
          </div>
          <div className="mb-8">
            <MinimalTerminal lines={terminalLines} />
          </div>

          <HomeWritingList posts={posts} />
        </div>
      </div>
    </ScrollArea>
  )
}
