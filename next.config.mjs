// @ts-check
const repoName = 'volpe-advisory-site'
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  basePath: `/${repoName}`,
  assetPrefix: `/${repoName}/`,
  experimental: {
    optimizePackageImports: ['react', 'react-dom']
  }
}

export default nextConfig
