import { Link } from '@/components/link'
import { Callout } from '@/components/writing/callout'
import { CodeBlock } from '@/components/writing/code-block'
import { withBasePath } from '@/lib/utils'

function MdxImage({ alt = '', src, title, ...props }) {
  const imageSrc = typeof src === 'string' && src.startsWith('/') ? withBasePath(src) : src

  return (
    <figure className="my-8">
      <img src={imageSrc} alt={alt} className="w-full" loading="lazy" {...props} />
      {title && <figcaption className="mt-2 text-center text-sm text-gray-500">{title}</figcaption>}
    </figure>
  )
}

export const mdxComponents = {
  a: (props) => (
    <Link {...props} className="break-words text-inherit no-underline hover:underline hover:underline-offset-4" />
  ),
  Callout,
  img: MdxImage,
  p: (props) => <p className="mb-5 leading-[1.78] last:mb-0" {...props} />,
  blockquote: (props) => (
    <blockquote className="mb-4 rounded-r-lg border-l-2 border-gray-200 px-4 font-medium text-gray-500" {...props} />
  ),
  ul: (props) => <ul className="mb-4 flex list-disc flex-col gap-0.5 pl-6" {...props} />,
  ol: (props) => <ol className="mb-4 flex list-decimal flex-col gap-2 pl-6" {...props} />,
  hr: () => <hr className="my-12" />,
  table: (props) => (
    <div className="my-6 overflow-x-auto rounded-lg border">
      <table className="w-full border-collapse text-left text-sm" {...props} />
    </div>
  ),
  th: (props) => <th className="border-b bg-gray-50 px-4 py-3 font-semibold" {...props} />,
  td: (props) => <td className="border-b px-4 py-3 last:border-b-0" {...props} />,
  pre: CodeBlock
}
