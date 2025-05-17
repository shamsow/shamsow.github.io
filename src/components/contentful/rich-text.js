import { Link } from '@/components/link'
import { ShowInView } from '@/components/show-in-view'
import dynamic from 'next/dynamic'
import { dasherize } from '@/lib/utils'

// const TweetCard = dynamic(() => import('@/components/tweet-card/tweet-card').then((mod) => mod.TweetCard))
const CodeBlock = dynamic(() => import('@/components/contentful/code-block').then((mod) => mod.CodeBlock))
const DynamicIframe = dynamic(() => import('@/components/contentful/iframe').then((mod) => mod.Iframe))

// Simplified rich text renderer for static content
export const RichText = ({ content }) => {
  if (!content?.json) return null

  const renderNode = (node) => {
    switch (node.nodeType) {
      case 'document':
        return node.content.map((child, index) => <div key={index}>{renderNode(child)}</div>)
      
      case 'paragraph':
        return <div className="mb-4 leading-[1.75] last:mb-0 [&:has(+ul)]:mb-1">{node.content.map((child, index) => renderNode(child))}</div>
      
      case 'text':
        let text = node.value
        if (node.marks) {
          node.marks.forEach(mark => {
            switch (mark.type) {
              case 'bold':
                text = <span key={mark.type} className="font-semibold text-black">{text}</span>
                break
              case 'italic':
                text = <span key={mark.type} className="italic">{text}</span>
                break
              case 'code':
                text = <code key={mark.type} className="inline-code">{text}</code>
                break
            }
          })
        }
        return text

      case 'heading-2':
        const h2Id = dasherize(node.content[0].value)
        return (
          <h2
            id={`h2-${h2Id}`}
            className="group relative mt-6 mb-2 w-fit cursor-pointer before:absolute before:-left-4 hover:before:content-['#']"
          >
            <a href={`#h2-${h2Id}`} className="group-hover:underline group-hover:underline-offset-4">
              {node.content.map((child, index) => renderNode(child))}
            </a>
          </h2>
        )

      case 'heading-3':
        const h3Id = dasherize(node.content[0].value)
        return (
          <h3
            id={`h3-${h3Id}`}
            className="group relative mt-6 mb-2 w-fit cursor-pointer before:absolute before:-left-4 hover:before:content-['#']"
          >
            <a href={`#h3-${h3Id}`} className="group-hover:underline group-hover:underline-offset-4">
              {node.content.map((child, index) => renderNode(child))}
            </a>
          </h3>
        )

      case 'unordered-list':
        return <ul className="mb-4 flex list-disc flex-col gap-0.5 pl-6">{node.content.map((child, index) => renderNode(child))}</ul>

      case 'ordered-list':
        return <ol className="mb-4 flex list-inside list-[decimal-leading-zero] flex-col gap-2">{node.content.map((child, index) => renderNode(child))}</ol>

      case 'list-item':
        return <li>{node.content.map((child, index) => renderNode(child))}</li>

      case 'blockquote':
        return (
          <blockquote className="mb-4 rounded-r-lg border-l-2 border-gray-200 px-4 font-medium text-gray-500">
            {node.content.map((child, index) => renderNode(child))}
          </blockquote>
        )

      case 'hr':
        return <hr className="my-12" />

      default:
        return node.content?.map((child, index) => renderNode(child)) || null
    }
  }

  return renderNode(content.json)
}
