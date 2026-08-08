export function Aside({ children, title }) {
  return (
    <aside className="my-6 border-l border-gray-300 pl-4 text-gray-600">
      {title && <div className="mb-1 text-sm leading-5 font-semibold text-gray-900">{title}</div>}
      <div className="text-sm [&_p]:leading-[1.55] [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">{children}</div>
    </aside>
  )
}
