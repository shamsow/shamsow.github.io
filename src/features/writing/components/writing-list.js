'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { ChevronRightIcon, FileTextIcon, FolderIcon, FolderOpenIcon } from '@/components/ui/huge-icon'
import { cn } from '@/lib/utils'

function formatDate(date) {
  return new Intl.DateTimeFormat('en', {
    dateStyle: 'medium',
    timeZone: 'UTC'
  }).format(new Date(`${date}T00:00:00Z`))
}

function getPathSlugs(pathname) {
  const slug = pathname.replace(/^\/writing\/?/, '')
  if (!slug) return []
  const segments = slug.split('/')
  return segments.map((_, index) => segments.slice(0, index + 1).join('/'))
}

export function WritingList({ tree, isMobile = false }) {
  const pathname = usePathname()
  const [expanded, setExpanded] = useState(() => new Set(getPathSlugs(pathname)))

  useEffect(() => {
    setExpanded((current) => new Set([...current, ...getPathSlugs(pathname)]))
  }, [pathname])

  function toggle(slug) {
    setExpanded((current) => {
      const next = new Set(current)
      if (next.has(slug)) next.delete(slug)
      else next.add(slug)
      return next
    })
  }

  function renderNodes(nodes, reserveToggleSpace = true) {
    return nodes.map((node) => {
      const hasChildren = node.children.length > 0
      const isFolder = hasChildren || node.kind === 'collection' || node.isSynthetic
      const isExpanded = expanded.has(node.slug)
      const isActive = pathname === `/writing/${node.slug}`
      const label = node.navigationTitle ?? node.title
      const FolderStateIcon = isExpanded ? FolderOpenIcon : FolderIcon

      const labelContent = (
        <>
          {isFolder ? (
            <FolderStateIcon size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
          ) : (
            <FileTextIcon size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
          )}
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="truncate">{label}</span>
            {!node.isSynthetic && (
              <span className={cn('text-xs font-normal', isActive ? 'text-gray-400' : 'text-gray-500')}>
                <time dateTime={node.publishedAt}>{formatDate(node.publishedAt)}</time>
                <span aria-hidden="true"> · </span>
                <span>{node.readingTime} min read</span>
                {node.draft && (
                  <>
                    <span aria-hidden="true"> · </span>
                    <span>Draft</span>
                  </>
                )}
              </span>
            )}
          </span>
        </>
      )

      return (
        <div key={node.slug}>
          <div
            className={cn(
              'group flex min-h-8 items-start gap-0.5 rounded-md px-1 text-sm transition-colors',
              isActive ? 'bg-black text-white' : 'text-gray-700 hover:bg-gray-200 hover:text-gray-950'
            )}
          >
            {hasChildren ? (
              <button
                type="button"
                onClick={() => toggle(node.slug)}
                className={cn(
                  'mt-1.5 grid h-5 w-6 shrink-0 place-items-center rounded-sm',
                  isActive ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-400 hover:bg-gray-300 hover:text-gray-700'
                )}
                aria-expanded={isExpanded}
                aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${label}`}
              >
                <ChevronRightIcon
                  size={14}
                  className={cn('transition-transform duration-150', isExpanded && 'rotate-90')}
                />
              </button>
            ) : reserveToggleSpace ? (
              <span className="w-6 shrink-0" aria-hidden="true" />
            ) : null}

            {node.isSynthetic ? (
              <button
                type="button"
                onClick={() => toggle(node.slug)}
                className="flex min-w-0 flex-1 items-start gap-2 py-1.5 pr-1 text-left font-medium"
              >
                {labelContent}
              </button>
            ) : (
              <Link
                href={`/writing/${node.slug}`}
                className="flex min-w-0 flex-1 items-start gap-2 py-1.5 pr-1 font-medium"
                title={node.title}
              >
                {labelContent}
              </Link>
            )}
          </div>

          {hasChildren && isExpanded && (
            <div className="ml-3.5 border-l border-gray-200 pl-1.5">{renderNodes(node.children)}</div>
          )}
        </div>
      )
    })
  }

  const individualPosts = tree.filter((node) => node.children.length === 0 && node.kind !== 'collection')
  const collections = tree.filter((node) => node.children.length > 0 || node.kind === 'collection' || node.isSynthetic)

  function renderSection(title, nodes, reserveToggleSpace) {
    if (nodes.length === 0) return null

    return (
      <section>
        <h2 className="mb-1 px-2 text-[11px] font-semibold tracking-wide text-gray-500 uppercase">{title}</h2>
        <div className="flex flex-col gap-0.5">{renderNodes(nodes, reserveToggleSpace)}</div>
      </section>
    )
  }

  return (
    <nav aria-label="Writing tree" className={cn(isMobile && 'p-2')}>
      <div className="flex flex-col gap-5">
        {renderSection('Posts', individualPosts, false)}
        {renderSection('Collections', collections, true)}
      </div>
    </nav>
  )
}
