import { next } from '@million/lint'
import createMDX from '@next/mdx'

const withMDX = createMDX({
  options: {
    remarkPlugins: [],
    rehypePlugins: []
  }
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: process.env.NODE_ENV === 'production' ? '/' : '',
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
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx']
}

export default next({ rsc: true })(withMDX(nextConfig))
