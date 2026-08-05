import createMDX from '@next/mdx'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeSlug from 'rehype-slug'
import remarkFrontmatter from 'remark-frontmatter'
import remarkGfm from 'remark-gfm'

const withMDX = createMDX({
  options: {
    remarkPlugins: [remarkFrontmatter, remarkGfm],
    rehypePlugins: [rehypeSlug, [rehypeAutolinkHeadings, { behavior: 'wrap' }]]
  }
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Keep `next build` from invalidating chunks used by a running dev server.
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  logging: {
    fetches: {
      fullUrl: process.env.NODE_ENV === 'development'
    }
  },
  trailingSlash: false,
  images: {
    unoptimized: true,
    deviceSizes: [390, 435, 768, 1024, 1280],
    formats: ['image/avif']
  },
  experimental: {
    optimizePackageImports: ['framer-motion'],
    webVitalsAttribution: ['FCP', 'LCP', 'CLS', 'FID', 'TTFB', 'INP']
  },
  eslint: {
    ignoreDuringBuilds: true
  },
  transpilePackages: ['geist'],
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx']
}

export default withMDX(nextConfig)
