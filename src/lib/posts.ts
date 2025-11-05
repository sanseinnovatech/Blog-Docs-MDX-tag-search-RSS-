import fs from 'node:fs/promises'
import path from 'node:path'
import matter from 'gray-matter'
import type { PostMeta } from './types'

const POSTS_DIR = path.join(process.cwd(), 'content', 'posts')

export async function getAllPosts(): Promise<PostMeta[]> {
  const files = await fs.readdir(POSTS_DIR)
  const posts: PostMeta[] = []
  for (const file of files) {
    if (!file.endsWith('.mdx') && !file.endsWith('.md')) continue
    const slug = file.replace(/\.(mdx|md)$/,'')
    const full = path.join(POSTS_DIR, file)
    const raw = await fs.readFile(full, 'utf-8')
    const { data, content } = matter(raw)
    const words = content.split(/\s+/).filter(Boolean).length
    const readingTime = Math.max(1, Math.round(words / 200))
    posts.push({
      slug,
      title: data.title ?? slug,
      date: data.date ?? new Date().toISOString().slice(0,10),
      summary: data.summary ?? '',
      tags: Array.isArray(data.tags) ? data.tags : [],
      readingTime
    })
  }
  posts.sort((a,b)=> b.date.localeCompare(a.date))
  return posts
}

export async function getPostBySlug(slug: string): Promise<{meta: PostMeta, content: string} | null> {
  const file = ['.mdx','.md'].map(ext => path.join(POSTS_DIR, slug+ext)).find(Boolean)
  const candidates = [path.join(POSTS_DIR, slug+'.mdx'), path.join(POSTS_DIR, slug+'.md')]
  let picked: string | null = null
  for (const c of candidates) {
    try { await fs.access(c); picked = c; break } catch {}
  }
  if (!picked) return null
  const raw = await fs.readFile(picked, 'utf-8')
  const { data, content } = matter(raw)
  const words = content.split(/\s+/).filter(Boolean).length
  const readingTime = Math.max(1, Math.round(words / 200))
  const meta: PostMeta = {
    slug,
    title: data.title ?? slug,
    date: data.date ?? new Date().toISOString().slice(0,10),
    summary: data.summary ?? '',
    tags: Array.isArray(data.tags) ? data.tags : [],
    readingTime
  }
  return { meta, content }
}
