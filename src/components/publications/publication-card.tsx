'use client';

import { 
  Newspaper, 
  Github, 
  Trophy, 
  Link as LinkIcon,
  FileText
} from 'lucide-react'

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
      return <Newspaper className="w-4 h-4" />
    case 'arxiv':
      return <FileText className="w-4 h-4" />
    case 'github':
      return <Github className="w-4 h-4" />
    case 'award':
      return <Trophy className="w-4 h-4" />
    default:
      return <LinkIcon className="w-4 h-4" />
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
    <h2 className="text-xl font-semibold text-gray-600 mb-2">
      {publication.title}
    </h2>
    
    <div className="text-gray-600 mb-2">
      {publication.authors.map((author, i) => (
        <span key={author}>
          {author === 'Sadat Shams Chowdhury' ? (
            <span className="font-bold text-indigo-800">{author}</span>
          ) : (
            author
          )}
          {i < publication.authors.length - 1 ? ', ' : ''}
        </span>
      ))}
    </div>

    <div className="text-gray-600 mb-4 italic">
      {publication.venue} ({publication.year})
    </div>

    <div className="flex flex-wrap gap-2">
      {publication.links?.map((link) => (
        <a
          key={link.url}
          href={link.url}
          target={link.type === 'award' ? '_self' : '_blank'}
          rel="noopener noreferrer"
          className={`
            inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm
            transition-colors duration-200
            ${getLinkColor(link.type)}
          `}
        >
          {getLinkIcon(link.type)}
          {link.label}
        </a>
      ))}
    </div>
  </article>
)
