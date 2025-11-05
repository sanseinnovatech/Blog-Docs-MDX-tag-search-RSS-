import { NextRequest } from 'next/server'
import { getAllPosts } from '@/lib/posts'

export async function GET(req: NextRequest) {
  const posts = await getAllPosts()
  return Response.json(posts)
}
