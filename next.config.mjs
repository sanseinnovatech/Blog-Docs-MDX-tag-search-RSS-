import createMDX from '@next/mdx'

/** @type {import('next').NextConfig} */
const base = {
  experimental: { typedRoutes: true },
  reactStrictMode: true,
  pageExtensions: ['tsx', 'mdx', 'md']
}

const withMDX = createMDX({
  options: {
    remarkPlugins: [require('remark-gfm')],
    rehypePlugins: []
  }
})

export default withMDX(base)
