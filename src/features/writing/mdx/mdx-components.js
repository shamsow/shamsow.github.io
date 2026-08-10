import { Link } from '@/components/shared/link'
import { Aside } from '@/features/writing/mdx/aside'
import { Callout } from '@/features/writing/mdx/callout'
import { CodeBlock } from '@/features/writing/mdx/code-block'
import { Comparison, Option } from '@/features/writing/mdx/comparison'
import { Details } from '@/features/writing/mdx/details'
import { Diagram, DiagramArrow, DiagramBranch, DiagramBranchItem, DiagramNode } from '@/features/writing/mdx/diagram'
import { Figure } from '@/features/writing/mdx/figure'
import { File, FileTree, Folder } from '@/features/writing/mdx/file-tree'
import { KeyValue } from '@/features/writing/mdx/key-value'
import { Step, Steps } from '@/features/writing/mdx/steps'

export const mdxComponents = {
  a: (props) => (
    <Link {...props} className="break-words text-inherit no-underline hover:underline hover:underline-offset-4" />
  ),
  Aside,
  Callout,
  Comparison,
  Details,
  Diagram,
  DiagramArrow,
  DiagramBranch,
  DiagramBranchItem,
  DiagramNode,
  Figure,
  File,
  FileTree,
  Folder,
  Image: Figure,
  KeyValue,
  Option,
  Step,
  Steps,
  img: Figure,
  p: (props) => <p className="mb-5 leading-[1.6] last:mb-0" {...props} />,
  blockquote: (props) => (
    <blockquote className="mb-4 rounded-r-lg border-l-2 border-gray-200 px-4 font-medium text-gray-500" {...props} />
  ),
  ul: (props) => <ul className="mb-4 flex list-disc flex-col gap-1 pl-6 [&>li]:my-0" {...props} />,
  ol: (props) => <ol className="mb-4 flex list-decimal flex-col gap-1 pl-6 [&>li]:my-0" {...props} />,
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
