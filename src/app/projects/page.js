
import { Suspense } from 'react'
import { FloatingHeader } from '@/components/floating-header'
import { ScreenLoadingSpinner } from '@/components/screen-loading-spinner'
import { ScrollArea } from '@/components/scroll-area'
import { ProjectListLayout } from '@/components/projects/project-list-layout'
// import { getMDXPosts } from '@/lib/contentful'
import projectData from './projects.json'

async function fetchData() {
  return { allProjectData: projectData }
}

export const metadata = {
  title: 'Projects | Sadat Chowdhury',
  description: 'My experiments and projects',
}


export default async function Project() {
  // const posts = await getMDXPosts()
  const { allProjectData } = await fetchData()
  return (
    <ScrollArea className="lg:hidden">
      <FloatingHeader title="Projects" />
      <Suspense fallback={<ScreenLoadingSpinner />}>
        <ProjectListLayout list={allProjectData} isMobile />
      </Suspense>
    </ScrollArea>
  )
}