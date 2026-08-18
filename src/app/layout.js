import '@/globals.css'

// eslint-disable-next-line import/named -- geist exposes this entry through package exports at build time
import { GeistMono } from 'geist/font/mono'
// eslint-disable-next-line import/named -- geist exposes this entry through package exports at build time
import { GeistSans } from 'geist/font/sans'

import { MenuContent } from '@/components/layout/menu-content'
import { SideMenu } from '@/components/layout/side-menu'
import { TailwindIndicator } from '@/components/layout/tailwind-indicator'
import { sharedMetadata } from '@/config/site'

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        {/* eslint-disable-next-line react/no-unknown-property */}
        <main vaul-drawer-wrapper="" className="min-h-screen bg-white">
          <div className="lg:flex">
            <SideMenu className="relative hidden lg:flex">
              <MenuContent />
            </SideMenu>
            <div className="flex min-w-0 flex-1">{children}</div>
          </div>
        </main>
        <TailwindIndicator />
      </body>
    </html>
  )
}

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_PATH ? 'https://shamsow.github.io' : 'http://localhost:3000'),
  robots: {
    index: true,
    follow: true
  },
  title: {
    default: sharedMetadata.title,
    template: `%s — ${sharedMetadata.title}`
  },
  description: sharedMetadata.description,
  keywords: ['Sadat Chowdhury', 'Personal Website', 'Portfolio'],
  openGraph: {
    title: {
      default: sharedMetadata.title,
      template: `%s — ${sharedMetadata.title}`
    },
    description: sharedMetadata.description,
    alt: sharedMetadata.title,
    type: 'website',
    url: process.env.NEXT_PUBLIC_BASE_PATH ? 'https://shamsow.github.io' : 'http://localhost:3000',
    siteName: sharedMetadata.title,
    locale: 'en_US'
  },
  alternates: {
    canonical: '/'
  },
  other: {
    pinterest: 'nopin'
  }
}

export const viewport = {
  themeColor: 'white',
  colorScheme: 'only light',
  width: 'device-width',
  initialScale: 1
}
