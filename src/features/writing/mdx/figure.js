import { cn, withBasePath } from '@/lib/utils'

export function Figure({ alt = '', caption, className, framed = false, label, src, title }) {
  const imageSrc = typeof src === 'string' && src.startsWith('/') ? withBasePath(src) : src
  const figureCaption = caption ?? title

  return (
    <figure className="my-8">
      <img src={imageSrc} alt={alt} className={cn('w-full', framed && 'bg-gray-50 p-3', className)} loading="lazy" />
      {(label || figureCaption) && (
        <figcaption className="mt-2 text-center text-sm text-gray-500">
          {label && <span className="font-medium text-gray-700">{label}</span>}
          {label && figureCaption && <span aria-hidden="true"> — </span>}
          {figureCaption}
        </figcaption>
      )}
    </figure>
  )
}
