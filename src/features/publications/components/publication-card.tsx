'use client'

import { FileTextIcon, GithubIcon, LinkIcon, NewspaperIcon, TrophyIcon } from '@/components/ui/huge-icon'

interface Link {
  type: 'paper' | 'arxiv' | 'github' | 'award' | 'link'
  url: string
  label: string
}

interface Publication {
  title: string
  authors: string[]
  venue: string
  year: number
  doi?: string
  abstract?: string
  type: string
  links?: Link[]
}

interface PublicationCardProps {
  publication: Publication
}

const getLinkIcon = (type: Link['type']) => {
  switch (type) {
    case 'paper':
      return <NewspaperIcon className="h-4 w-4" />
    case 'arxiv':
      return <FileTextIcon className="h-4 w-4" />
    case 'github':
      return <GithubIcon className="h-4 w-4" />
    case 'award':
      return <TrophyIcon className="h-4 w-4" />
    default:
      return <LinkIcon className="h-4 w-4" />
  }
}

const getLinkColor = (type: Link['type']) => {
  switch (type) {
    case 'paper':
      return 'bg-blue-100 text-blue-700 hover:bg-blue-200'
    case 'arxiv':
      return 'bg-orange-100 text-orange-700 hover:bg-orange-200'
    case 'github':
      return 'bg-gray-100 text-gray-700 hover:bg-gray-200'
    case 'award':
      return 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
    default:
      return 'bg-gray-100 text-gray-700 hover:bg-gray-200'
  }
}

export const PublicationCard = ({ publication }: PublicationCardProps) => (
  <article className="border-b border-gray-200 pb-8 last:border-b-0">
    <h2 className="mb-2 text-xl font-semibold text-gray-600">{publication.title}</h2>

    <div className="mb-2 text-gray-600">
      {publication.authors.map((author, i) => (
        <span key={author}>
          {author === 'Sadat Shams Chowdhury' ? <span className="font-bold text-indigo-800">{author}</span> : author}
          {i < publication.authors.length - 1 ? ', ' : ''}
        </span>
      ))}
    </div>

    <div className="mb-4 text-gray-600 italic">
      {publication.venue} ({publication.year})
    </div>

    <div className="flex flex-wrap gap-2">
      {publication.links?.map((link) => (
        <a
          key={link.url}
          href={link.url}
          target={link.type === 'award' ? '_self' : '_blank'}
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition-colors duration-200 ${getLinkColor(link.type)} `}
        >
          {getLinkIcon(link.type)}
          {link.label}
        </a>
      ))}
    </div>
  </article>
)
