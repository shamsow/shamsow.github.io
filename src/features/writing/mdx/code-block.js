import { isValidElement } from 'react'
import { highlight } from 'sugar-high'

import { CopyCodeButton } from '@/features/writing/mdx/copy-code-button'

export function CodeBlock({ children }) {
  const codeElement = isValidElement(children) ? children : null
  const rawCode = codeElement?.props?.children ?? ''
  const code = String(rawCode).replace(/\n$/, '')
  const language = codeElement?.props?.className?.replace('language-', '')
  const highlightedCode = highlight(code, { lineClassName: () => 'code-line' })

  return (
    <div className="not-prose my-6 overflow-hidden rounded-lg border border-gray-200 bg-white">
      <div className="flex min-h-10 items-center justify-between gap-3 border-b border-gray-200 bg-gray-50 px-4 py-2">
        <span className="inline-flex items-center gap-1.5" aria-hidden="true">
          <span className="size-3 rounded-full bg-gray-300" />
          <span className="size-3 rounded-full bg-gray-300" />
          <span className="size-3 rounded-full bg-gray-300" />
        </span>
        <span className="flex items-center gap-2">
          {language && <span className="font-mono text-xs text-gray-500">{language}</span>}
          <CopyCodeButton code={code} />
        </span>
      </div>
      <div className="overflow-x-auto">
        <pre className="m-0 min-w-max border-0 bg-white px-0 py-5 text-[13px]">
          <code
            className="grid text-left font-mono text-[13px] break-normal whitespace-pre [counter-reset:sh-line-number] [&_.code-line]:relative [&_.code-line]:min-w-max [&_.code-line]:px-4 [&_.code-line:before]:mr-6 [&_.code-line:before]:inline-block [&_.code-line:before]:w-5 [&_.code-line:before]:text-right [&_.code-line:before]:text-gray-400 [&_.code-line:before]:tabular-nums [&_.code-line:before]:[content:counter(sh-line-number)] [&_.code-line:before]:[counter-increment:sh-line-number_1]"
            dangerouslySetInnerHTML={{ __html: highlightedCode }}
          />
        </pre>
      </div>
    </div>
  )
}
