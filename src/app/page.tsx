import Link from 'next/link'
import { getAllPosts } from '@/lib/posts'

export default async function Home() {
  const posts = await getAllPosts()
  const latest = posts.slice(0, 3)

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <section className="card">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Blog MDX + Tags + Search</h1>
        <p className="text-gray-600 dark:text-gray-300">
          Mendukung MDX, tag, pencarian client-side, RSS feed, dan sitemap.
        </p>
        <div className="mt-4 flex gap-2">
          <Link href="/blog" className="btn btn-primary">Lihat Blog</Link>
          <Link href="/about" className="btn">Tentang</Link>
        </div>
      </section>

      <section className="card">
        <h2 className="text-xl font-semibold mb-2">Tulisan Terbaru</h2>
        <ul className="space-y-2">
          {latest.map(p => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="hover:underline">
                {p.title}
              </Link>
              <div className="text-xs opacity-70">{p.date} · {p.tags.join(', ')}</div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
