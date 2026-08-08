import { FileIcon, FolderIcon } from '@/components/ui/huge-icon'

export function FileTree({ children }) {
  return <div className="my-8 rounded-lg border bg-gray-50/60 p-3 font-mono text-sm text-gray-700">{children}</div>
}

export function Folder({ children, name, open = false }) {
  return (
    <details open={open} className="group/folder">
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded px-1 py-1 hover:bg-gray-100 [&::-webkit-details-marker]:hidden">
        <FolderIcon size={15} className="shrink-0 text-gray-500" aria-hidden="true" />
        <span>{name}</span>
      </summary>
      <div className="ml-2.5 border-l border-gray-200 pl-3">{children}</div>
    </details>
  )
}

export function File({ name }) {
  return (
    <div className="flex items-center gap-2 rounded px-1 py-1">
      <FileIcon size={15} className="shrink-0 text-gray-400" aria-hidden="true" />
      <span>{name}</span>
    </div>
  )
}
