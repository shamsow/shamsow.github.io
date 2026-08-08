export function Comparison({ children }) {
  return <div className="my-8 grid gap-3 md:grid-cols-2">{children}</div>
}

export function Option({ children, label, title }) {
  return (
    <section className="rounded-lg border bg-white p-4">
      <div className="mb-2 flex items-start justify-between gap-3">
        <h3 className="m-0 text-base leading-5 font-semibold tracking-tight text-gray-950">{title}</h3>
        {label && <span className="rounded bg-gray-100 px-1.5 py-0.5 text-xs font-medium text-gray-600">{label}</span>}
      </div>
      <div className="text-sm text-gray-600 [&_p]:leading-[1.6] [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
        {children}
      </div>
    </section>
  )
}
