import { FloatingHeader } from '@/components/floating-header'
import { PageTitle } from '@/components/page-title'
import { ScrollArea } from '@/components/scroll-area'
import { AnnotatedMap } from '@/components/travels/map'

export const metadata = {
  title: 'Travels',
  description: 'The places I have been to',
}

// Special locations
const CURRENT = 'KOR';     // South Korea

// Structure: { countryCode: { name: string, visits: number[] } }
const visited = {
  'BGD': { name: 'Bangladesh', visits: [2000] },
  'JPN': { name: 'Japan', visits: [2025] },
  'IND': { name: 'India', visits: [2008, 2010, 2012, 2014, 2018, 2020, 2022] },
  'MYS': { name: 'Malaysia', visits: [2012, 2020] },
  'SGP': { name: 'Singapore', visits: [2012] },
  'SAU': { name: 'Saudi Arabia', visits: [2016] },
  'LKA': { name: 'Sri Lanka', visits: [2014, 2015] },
  'MDV': { name: 'Maldives', visits: [2015] },
  'NPL': { name: 'Nepal', visits: [2010] },
  'KOR': { name: 'South Korea', visits: [2022] },
  'THA': { name: 'Thailand', visits: [2013, 2016] }
};

export default function Travels() {
  return (
    <ScrollArea useScrollAreaId>
      <FloatingHeader scrollTitle="Travels" />
      <div className="content-wrapper">
        <div className="content">
          <PageTitle title="Travels" />
          <AnnotatedMap 
            currentLat={37.7749} 
            currentLon={-122.4194} 
            visited={visited}
            currentCountry={CURRENT}
          />
        </div>
      </div>
    </ScrollArea>
  )
}
