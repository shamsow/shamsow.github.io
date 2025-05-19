import { Suspense } from 'react'

import { ScreenLoadingSpinner } from '@/components/screen-loading-spinner'
import { SideMenu } from '@/components/side-menu'
import { ProjectListLayout } from '@/components/projects/project-list-layout'
import { getSortedPosts } from '@/lib/utils'
import projectData from './projects.json'


async function fetchData() {
	const allPosts = projectData
	const sortedPosts = getSortedPosts(allPosts)
	return { sortedPosts }
}

export default async function ProjectLayout({ children }) {
	const { sortedPosts } = await fetchData()

	return (
		<>
			<SideMenu title="Projects" isInner>
				<Suspense fallback={<ScreenLoadingSpinner />}>
					<ProjectListLayout list={sortedPosts} />
				</Suspense>
			</SideMenu>
			<div className="lg:bg-dots flex-1">{children}</div>
		</>
	)
}
