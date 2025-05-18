export const dynamic = 'force-static'

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/'
    },
    host: 'https://shamsow.github.io'
  }
}
