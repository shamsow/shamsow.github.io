import { cn } from '@/lib/utils'

const styles = {
  note: 'border-blue-200 bg-blue-50 text-blue-950',
  tip: 'border-emerald-200 bg-emerald-50 text-emerald-950',
  warning: 'border-amber-200 bg-amber-50 text-amber-950'
}

export function Callout({ children, title, type = 'note' }) {
  return (
    <aside className={cn('my-6 rounded-lg border px-4 py-3', styles[type] ?? styles.note)}>
      {title && <div className="mb-1 font-semibold">{title}</div>}
      <div className="[&>*:last-child]:mb-0">{children}</div>
    </aside>
  )
}
