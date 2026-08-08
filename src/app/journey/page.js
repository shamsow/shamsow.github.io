import { JourneyView } from '@/features/journey/journey-view'

export default function JourneyPage() {
  return <JourneyView />
}

export async function generateMetadata() {
  const title = 'Journey'
  const description = 'A timeline of my personal and professional journey.'
  const siteUrl = '/journey'

  return {
    title,
    description,
    openGraph: { title, description, url: siteUrl },
    alternates: { canonical: siteUrl }
  }
}
