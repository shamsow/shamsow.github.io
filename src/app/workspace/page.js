import Image from 'next/image'

import { FloatingHeader } from '@/components/floating-header'
import { GradientBg4 } from '@/components/gradient-bg'
import { Link } from '@/components/link'
import { PageTitle } from '@/components/page-title'
import { ScrollArea } from '@/components/scroll-area'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { isExternalLink } from '@/lib/utils'

// Static workspace items
const WORKSPACE_ITEMS = [
  {
    title: 'MacBook Pro 16"',
    specs: 'M1 Pro, 16GB RAM, 512GB SSD',
    url: 'https://www.apple.com/macbook-pro'
  },
  {
    title: 'Dell U2723QE',
    specs: '27" 4K UHD Monitor',
    url: 'https://www.dell.com/en-us/shop/monitors-monitor-accessories/ar/4009'
  },
  {
    title: 'Keychron K2',
    specs: 'Mechanical Keyboard',
    url: 'https://www.keychron.com/products/keychron-k2-wireless-mechanical-keyboard'
  }
]

export default async function Workspace() {
  return (
    <ScrollArea>
      <GradientBg4 />
      <FloatingHeader title="Workspace" />
      <div className="content-wrapper">
        <div className="content">
          <PageTitle title="Workspace" />
          <figure>
            <Image
              src="/assets/workspace.avif"
              alt="Workspace"
              className="animate-reveal w-full object-cover"
              width={766}
              height={901}
              loading="eager"
              priority
            />
            <figcaption className="mt-2 text-center text-xs font-light break-all text-gray-500">Workspace</figcaption>
          </figure>
          <div className="mt-2 overflow-hidden rounded-lg border bg-white md:mt-8">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-[300px] px-4">Product</TableHead>
                  <TableHead className="min-w-[300px] px-4">Specs</TableHead>
                  <TableHead className="min-w-[70px] px-4 text-right"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {WORKSPACE_ITEMS.map((item, itemIndex) => {
                  const isExternal = isExternalLink(item.url)

                  return (
                    <TableRow key={`workspace-item-${itemIndex}`}>
                      <TableCell className="px-4 py-3 font-medium">{item.title}</TableCell>
                      <TableCell className="px-4 py-3">{item.specs}</TableCell>
                      <TableCell className="px-4 py-3 font-medium">
                        <Link href={item.url}>{isExternal ? 'Buy' : 'Read'}</Link>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
              <TableCaption className="py-3">
                For other cool stuff, check{' '}
                <a
                  href="https://some.wtf"
                  className="link break-words after:content-['_↗']"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  some.wtf
                </a>
              </TableCaption>
            </Table>
          </div>
        </div>
      </div>
    </ScrollArea>
  )
}

export async function generateMetadata() {
  const title = 'Workspace'
  const description = 'My workspace setup and equipment.'
  const siteUrl = '/workspace'

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: siteUrl
    },
    alternates: {
      canonical: siteUrl
    }
  }
}
