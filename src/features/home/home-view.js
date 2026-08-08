import { FloatingHeader } from '@/components/layout/floating-header'
import { ScrollArea } from '@/components/layout/scroll-area'
import SlotMachineText from '@/features/home/components/slot-machine-text'
import { Terminal } from '@/features/home/components/terminal'

export function HomeView() {
  // const { items } = await fetchData()
  const words = ['a software engineer', 'an HCI researcher', 'a tech enthusiast', 'a lifelong learner']
  const terminalLines = [
    'stats sadat.current',
    ' location: Seoul, South Korea',
    ' hobbies: weightlifting, music, travelling, reading books',
    ' currently: full stack AI Engineer at Gudo Investment Advisory'
  ]

  return (
    <ScrollArea useScrollAreaId>
      <FloatingHeader scrollTitle="Sadat Chowdhury" />
      <div className="content-wrapper">
        <div className="content">
          <div className="mb-8">
            <p className="w-full text-xl font-bold md:text-3xl">
              Hi👋 I'm Sadat, &nbsp;
              <SlotMachineText interval={2200} words={words} />
            </p>
          </div>
          <div className="mb-8">
            <Terminal lines={terminalLines} className="min-h-48" />
          </div>

          <div className="text-md mb-8 text-gray-600 md:text-lg">
            {/* Researcher section */}
            <div className="">
              <p className="">
                As an <span className="font-semibold text-gray-800">HCI researcher</span> I'm interested in complex
                interfaces used by domains experts and cognition in high stakes digital environments.
                <br />
                My research goals are to support domain experts through interfaces and interactive tools that augment
                their decision-making.
              </p>
            </div>
            {/* Software engineer section */}
            <div className="mt-4">
              <p className="">
                As a <span className="font-semibold text-gray-800">sofware engineer</span> I design, build and deploy
                data-critical web applications with a focus on backend architecture and DevOps.
                <br />I have a strong interest in building scalable and maintainable systems, and I enjoy working with
                modern technologies to create efficient solutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </ScrollArea>
  )
}
