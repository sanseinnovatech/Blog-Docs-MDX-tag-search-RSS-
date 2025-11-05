import { getAllPosts } from '@/lib/posts'

export async function GET() {
  const posts = await getAllPosts()
  const urls = [
    '/', '/blog', '/about', '/tags'
  ].concat(posts.map(p => `/blog/${p.slug}`))

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${urls.map(u => `<url><loc>http://localhost:3000${u}</loc></url>`).join('')}
  </urlset>`
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } })
}
