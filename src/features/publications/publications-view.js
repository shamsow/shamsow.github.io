import { FloatingHeader } from '@/components/layout/floating-header'
import { ScrollArea } from '@/components/layout/scroll-area'
import { GradientBg4 } from '@/components/shared/gradient-bg'
import { PageTitle } from '@/components/shared/page-title'
import { PublicationCard } from '@/features/publications/components/publication-card'

import publicationsData from './data/publications.json'

export function PublicationsView() {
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
          <div className="mx-auto max-w-4xl">
            {typeOrder.map((type) => {
              const typePublications = groupedPublications[type]
              if (!typePublications) return null

              return (
                <section key={type} className="mb-12">
                  <h2 className="mb-6 text-2xl font-bold text-gray-900">{type}</h2>
                  <div className="space-y-8">
                    {typePublications.map((pub) => (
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
