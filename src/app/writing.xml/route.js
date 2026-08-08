import { generateWritingRss } from '@/features/writing/lib/rss'

export const dynamic = 'force-static'

export function GET() {
  return new Response(generateWritingRss(), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' }
  })
}
