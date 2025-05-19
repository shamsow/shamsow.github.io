import { domAnimation, LazyMotion } from 'framer-motion'
import Link from 'next/link'

import { cn, getDateTimeFormat } from '@/lib/utils'

export const ProjectLink = ({ post, isMobile, isActive }) => {
  return (
    <LazyMotion features={domAnimation}>
      <Link
        key={post.link}
        href={`/projects/${post.link}`}
        className={cn(
          'flex flex-col gap-1 transition-colors duration-300',
          !isMobile && isActive ? 'bg-black text-white' : 'hover:bg-gray-200',
          isMobile ? 'border-b px-4 py-3 text-sm hover:bg-gray-100' : 'rounded-lg p-2'
        )}
      >
        <span className="font-medium">{post.name}</span>
        <span className={cn('transition-colors duration-300', isActive ? 'text-slate-400' : 'text-slate-500')}>
          <time dateTime={post.date}>{post.date}</time>
        </span>
      </Link>
    </LazyMotion>
  )
}
