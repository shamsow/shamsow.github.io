export function Steps({ children }) {
  return <ol className="not-prose my-8 flex list-none flex-col gap-0 p-0 [counter-reset:step]">{children}</ol>
}

export function Step({ children, title }) {
  return (
    <li className="relative grid grid-cols-[1.75rem_1fr] gap-3 pb-6 pl-0 [counter-increment:step] before:absolute before:top-7 before:bottom-0 before:left-[13px] before:border-l before:border-gray-200 last:pb-0 last:before:hidden">
      <span className="relative z-1 grid size-7 place-items-center rounded-full border bg-white text-xs font-semibold text-gray-700 before:content-[counter(step)]" />
      <div className="block min-w-0 pt-0.5">
        <div className="mb-1 leading-5 font-semibold text-gray-950">{title}</div>
        <div className="block text-[17px] text-gray-700 [&_p]:leading-[1.6] [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
          {children}
        </div>
      </div>
    </li>
  )
}
