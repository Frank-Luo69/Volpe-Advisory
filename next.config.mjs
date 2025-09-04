// @ts-check
const isGithubPages = process.env.GITHUB_PAGES === 'true'
const baseSegment = process.env.NEXT_PUBLIC_BASE_PATH || ''
const computedBasePath = isGithubPages && baseSegment ? `/${baseSegment}` : ''
const computedAssetPrefix = computedBasePath ? `${computedBasePath}/` : ''

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  basePath: computedBasePath,
  assetPrefix: computedAssetPrefix,
  experimental: {
    optimizePackageImports: ['react', 'react-dom']
  }
}

export default nextConfig
