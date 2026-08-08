import { AlertIcon, InfoIcon, LightbulbIcon } from '@/components/ui/huge-icon'

const variants = {
  note: {
    icon: InfoIcon,
    iconClassName: 'text-indigo-500'
  },
  tip: {
    icon: LightbulbIcon,
    iconClassName: 'text-emerald-600'
  },
  warning: {
    icon: AlertIcon,
    iconClassName: 'text-amber-600'
  }
}

export function Callout({ children, title, type = 'note' }) {
  const variant = variants[type] ?? variants.note
  const Icon = variant.icon

  return (
    <aside className="my-6 flex items-start gap-3 rounded-lg border-none bg-gray-100/70 px-4 py-3">
      <span className="flex h-5 shrink-0 items-center" aria-hidden="true">
        <Icon size={17} className={variant.iconClassName} />
      </span>
      <div className="min-w-0 flex-1">
        {title && <div className="mb-1 leading-5 font-semibold">{title}</div>}
        <div className="[&_p]:leading-[1.55] [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">{children}</div>
      </div>
    </aside>
  )
}
