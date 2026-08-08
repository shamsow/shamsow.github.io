import { FloatingHeader } from '@/components/layout/floating-header'
import { ScrollArea } from '@/components/layout/scroll-area'
import { PageTitle } from '@/components/shared/page-title'
import { AnnotatedMap } from '@/features/travels/components/map'

// Special locations
const CURRENT = 'KOR' // South Korea

// Structure: { countryCode: { name: string, visits: number[] } }
const visited = {
  BGD: { name: 'Bangladesh', visits: [2000] },
  JPN: { name: 'Japan', visits: [2025] },
  IND: { name: 'India', visits: [2008, 2010, 2012, 2014, 2018, 2020, 2022] },
  MYS: { name: 'Malaysia', visits: [2012, 2020] },
  SGP: { name: 'Singapore', visits: [2012] },
  SAU: { name: 'Saudi Arabia', visits: [2016] },
  LKA: { name: 'Sri Lanka', visits: [2014, 2015] },
  MDV: { name: 'Maldives', visits: [2015] },
  NPL: { name: 'Nepal', visits: [2010] },
  KOR: { name: 'South Korea', visits: [2022] },
  THA: { name: 'Thailand', visits: [2013, 2016] },
  AUS: { name: 'Australia', visits: [2026] }
}

export function TravelsView() {
  return (
    <ScrollArea useScrollAreaId>
      <FloatingHeader scrollTitle="Travels" />
      <div className="content-wrapper">
        <div className="content">
          <PageTitle title="Travels" />
          <AnnotatedMap currentLat={37.7749} currentLon={-122.4194} visited={visited} currentCountry={CURRENT} />
        </div>
      </div>
    </ScrollArea>
  )
}
