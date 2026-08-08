import { Fragment } from 'react'

import { cn } from '@/lib/utils'

export function KeyValue({ items }) {
  const entries = Object.entries(items)

  return (
    <dl className="not-prose my-8 grid grid-cols-[auto_1fr] overflow-hidden rounded-lg border text-sm">
      {entries.map(([term, description], index) => (
        <Fragment key={term}>
          <dt
            className={cn(
              'border-r bg-gray-50 px-3 py-2 font-medium text-gray-600',
              index < entries.length - 1 && 'border-b'
            )}
          >
            {term}
          </dt>
          <dd className={cn('min-w-0 px-3 py-2 font-mono text-gray-900', index < entries.length - 1 && 'border-b')}>
            {description}
          </dd>
        </Fragment>
      ))}
    </dl>
  )
}
