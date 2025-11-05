import Link from 'next/link'
import { getAllPosts } from '@/lib/posts'

export default async function TagDetail({ params }: { params: { tag: string } }) {
  const posts = await getAllPosts()
  const filtered = posts.filter(p => p.tags.includes(params.tag))

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Tag: #{params.tag}</h1>
      {filtered.length === 0 ? <p>Tidak ada tulisan.</p> : (
        <ul className="space-y-3">
          {filtered.map(p => (
            <li key={p.slug} className="card">
              <Link href={`/blog/${p.slug}`} className="hover:underline font-semibold">{p.title}</Link>
              <div className="text-xs opacity-70">{p.date}</div>
              <p className="opacity-80">{p.summary}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
