import { getAllPosts } from '@/lib/posts'

export async function GET() {
  const posts = await getAllPosts()
  const items = posts.map(p => `
    <item>
      <title>${p.title}</title>
      <link>http://localhost:3000/blog/${p.slug}</link>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
      <description>${p.summary}</description>
    </item>
  `).join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <rss version="2.0">
    <channel>
      <title>BlogMDX Feed</title>
      <link>http://localhost:3000/</link>
      <description>RSS Feed</description>
      ${items}
    </channel>
  </rss>`

  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } })
}
