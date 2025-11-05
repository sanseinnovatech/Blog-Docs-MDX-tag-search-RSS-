import Link from 'next/link'
import { getAllPosts } from '@/lib/posts'

export default async function TagsPage() {
  const posts = await getAllPosts()
  const counts = posts.reduce<Record<string, number>>((acc, p) => {
    p.tags.forEach(t => acc[t] = (acc[t] ?? 0) + 1)
    return acc
  }, {})

  const tags = Object.entries(counts).sort((a,b)=>b[1]-a[1])

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Tags</h1>
      <div className="flex gap-2 flex-wrap">
        {tags.map(([t,n]) => (
          <Link key={t} href={`/tags/${t}`} className="tag">#{t} ({n})</Link>
        ))}
      </div>
    </div>
  )
}
