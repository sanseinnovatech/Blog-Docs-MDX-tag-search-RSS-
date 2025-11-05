'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import type { PostMeta } from '@/lib/types'

export default function BlogIndex() {
  const [posts, setPosts] = useState<PostMeta[]>([])
  const [q, setQ] = useState('')

  useEffect(() => {
    fetch('/api/index').then(r => r.json()).then(setPosts)
  }, [])

  const filtered = useMemo(() => {
    const k = q.toLowerCase()
    return posts.filter(p =>
      p.title.toLowerCase().includes(k) ||
      p.summary.toLowerCase().includes(k) ||
      p.tags.some(t => t.toLowerCase().includes(k))
    )
  }, [posts, q])

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Semua Tulisan</h1>

      <input
        className="border rounded-xl px-3 py-2 w-full"
        placeholder="Cari judul, ringkas, atau tag..."
        value={q} onChange={e=>setQ(e.target.value)} />

      <ul className="grid md:grid-cols-2 gap-4">
        {filtered.map(p => (
          <li key={p.slug} className="card">
            <h2 className="font-semibold text-lg">
              <Link href={`/blog/${p.slug}`} className="hover:underline">{p.title}</Link>
            </h2>
            <div className="text-xs opacity-70">{p.date} · {p.readingTime} min</div>
            <p className="opacity-80 mt-1">{p.summary}</p>
            <div className="mt-2 flex gap-2 flex-wrap">
              {p.tags.map(t => <Link key={t} href={`/tags/${t}`} className="tag">#{t}</Link>)}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
