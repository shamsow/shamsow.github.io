'use client'

import { usePathname } from 'next/navigation'
import { useMemo } from 'react'

import { ProjectLink } from '@/components/projects/project-link'
import { cn } from '@/lib/utils'

export const ProjectListLayout = ({ list, isMobile }) => {
  const pathname = usePathname()

  const memoizedList = useMemo(() => {
    return list.map((post) => {
      const isActive = pathname === `/projects/${post.link}`

      return <ProjectLink key={post.link} post={post} isMobile={isMobile} isActive={isActive} />
    })
  }, [list, pathname, isMobile])

  return <div className={cn(!isMobile && 'flex flex-col gap-1 text-sm')}>{memoizedList}</div>
}
