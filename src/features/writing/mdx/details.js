import { ChevronRightIcon } from '@/components/ui/huge-icon'

export function Details({ children, open = false, title }) {
  return (
    <details open={open} className="group my-6 rounded-lg border bg-white">
      <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 font-semibold text-gray-950 [&::-webkit-details-marker]:hidden">
        <ChevronRightIcon
          size={15}
          className="shrink-0 text-gray-400 transition-transform group-open:rotate-90"
          aria-hidden="true"
        />
        {title}
      </summary>
      <div className="border-t px-4 py-3 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">{children}</div>
    </details>
  )
}
