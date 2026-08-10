import { ArrowLeftIcon, ArrowRightIcon } from '@/components/ui/huge-icon'
import { withBasePath } from '@/lib/utils'

export function Diagram({ alt = '', caption, children, src }) {
  const imageSrc = typeof src === 'string' && src.startsWith('/') ? withBasePath(src) : src

  return (
    <figure className="my-8">
      <div className="not-prose overflow-x-auto rounded-lg border bg-gray-50/60 p-4">
        {imageSrc ? (
          <img src={imageSrc} alt={alt} className="mx-auto max-w-none" loading="lazy" />
        ) : (
          <div className="flex min-w-max items-center justify-center py-4">{children}</div>
        )}
      </div>
      {caption && <figcaption className="mt-2 text-center text-sm text-gray-500">{caption}</figcaption>}
    </figure>
  )
}

export function DiagramNode({ children }) {
  return <div className="rounded-md border bg-white px-4 py-2 mx-1 text-sm font-medium text-gray-900">{children}</div>
}

function ArrowLine({ direction = 'right' }) {
  const pointsLeft = direction === 'left' || direction === 'both'
  const pointsRight = direction === 'right' || direction === 'both'

  return (
    <span className="flex w-full items-center" aria-hidden="true">
      {pointsLeft && <ArrowLeftIcon size={13} className="-mr-px shrink-0 text-gray-400" />}
      <span className="h-px flex-1 bg-gray-300" />
      {pointsRight && <ArrowRightIcon size={13} className="-ml-px shrink-0 text-gray-400" />}
    </span>
  )
}

export function DiagramArrow({ direction = 'right', label }) {
  return (
    <span className="relative mx-3 flex h-5 min-w-24 items-center text-xs text-gray-500">
      {label && <span className="absolute bottom-full left-1/2 mb-1 -translate-x-1/2 whitespace-nowrap">{label}</span>}
      <ArrowLine direction={direction} />
    </span>
  )
}

export function DiagramBranch({ children }) {
  return (
    <div className="relative flex flex-col gap-5 py-3 before:absolute before:top-[31px] before:bottom-[31px] before:left-0 before:border-l before:border-gray-300">
      {children}
    </div>
  )
}

export function DiagramBranchItem({ children, direction = 'right', label }) {
  return (
    <div className="relative flex items-center">
      <span className="relative flex h-5 min-w-28 items-center text-xs text-gray-500">
        {label && (
          <span className="absolute bottom-full left-1/2 mb-1 -translate-x-1/2 whitespace-nowrap">{label}</span>
        )}
        <ArrowLine direction={direction} />
      </span>
      {children}
    </div>
  )
}
