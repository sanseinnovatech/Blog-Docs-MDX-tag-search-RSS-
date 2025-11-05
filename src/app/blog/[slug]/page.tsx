import { notFound } from 'next/navigation'
import { getAllPosts, getPostBySlug } from '@/lib/posts'
import { MDXRemote } from 'next-mdx-remote/rsc'

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map(p => ({ slug: p.slug }))
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug)
  if (!post) return notFound()

  return (
    <article className="prose dark:prose-invert max-w-none">
      <h1>{post.title}</h1>
      <p className="text-sm opacity-70">{post.date} • {post.readingTime} min • {post.tags.map(t => `#${t}`).join(' ')}</p>
      {/* Render MDX content */}
      <MDXRemote source={post.content} />
    </article>
  )
}
