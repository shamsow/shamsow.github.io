export const dynamic = 'force-static'

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/'
    },
    sitemap: 'https://shamsow.github.io/sitemap.xml',
    host: 'https://shamsow.github.io'
  }
}
