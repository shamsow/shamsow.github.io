import { FloatingHeader } from '@/components/floating-header'
import { GradientBg4 } from '@/components/gradient-bg'
import { PageTitle } from '@/components/page-title'
import { ScrollArea } from '@/components/scroll-area'
import { PublicationCard } from '@/components/publications/publication-card'
import publicationsData from './publications.json'

export const metadata = {
  title: 'Publications | Sadat',
  description: 'Academic publications and research papers by Sadat Shams Chowdhury',
}


export default function PublicationsPage() {
  const { publications } = publicationsData

  // Group publications by type
  const groupedPublications = publications.reduce((acc, pub) => {
    if (!acc[pub.type]) {
      acc[pub.type] = []
    }
    acc[pub.type].push(pub)
    return acc
  }, {})

  // Define the order of publication types
  const typeOrder = ['Journal', 'Conference', 'Posters & Workshops']

  return (
    <ScrollArea useScrollAreaId>
      <GradientBg4 />
      <FloatingHeader scrollTitle="Publications" />
      <div className="content-wrapper">
        <div className="content">
          <PageTitle title="Publications" />
          <div className="max-w-4xl mx-auto">
            {typeOrder.map(type => {
              const typePublications = groupedPublications[type]
              if (!typePublications) return null

              return (
                <section key={type} className="mb-12">
                  <h2 className="text-2xl font-bold mb-6 text-gray-900">{type}</h2>
                  <div className="space-y-8">
                    {typePublications.map(pub => (
                      <PublicationCard key={pub.doi} publication={pub} />
                    ))}
                  </div>
                </section>
              )
            })}
          </div>
        </div>
      </div>
    </ScrollArea>
  )
}
