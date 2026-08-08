import Link from 'next/link'

import { ChevronRightIcon } from '@/components/ui/huge-icon'

export function WritingBreadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 overflow-x-auto text-sm whitespace-nowrap text-gray-500">
      <ol className="flex min-w-max items-center gap-1.5">
        <li className="p-0">
          <Link href="/writing" className="hover:text-gray-900 hover:underline hover:underline-offset-4">
            Writing
          </Link>
        </li>
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1
          return (
            <li key={item.slug} className="flex items-center gap-1.5 p-0">
              <ChevronRightIcon size={14} className="shrink-0 text-gray-300" aria-hidden="true" />
              {isCurrent ? (
                <span className="font-medium text-gray-900" aria-current="page">
                  {item.title}
                </span>
              ) : (
                <Link
                  href={`/writing/${item.slug}`}
                  className="hover:text-gray-900 hover:underline hover:underline-offset-4"
                >
                  {item.title}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
