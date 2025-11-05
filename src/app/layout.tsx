import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Next.js Blog MDX',
  description: 'Blog sederhana pakai Next + MDX + Tags + Search + RSS',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen">
        <header className="border-b sticky top-0 z-10 bg-white/70 dark:bg-gray-900/70 backdrop-blur">
          <nav className="container-max py-3 flex items-center justify-between">
            <Link href="/" className="font-bold text-lg">✍️ BlogMDX</Link>
            <div className="flex items-center gap-4 text-sm">
              <Link href="/blog" className="hover:underline">Blog</Link>
              <Link href="/tags" className="hover:underline">Tags</Link>
              <Link href="/about" className="hover:underline">About</Link>
            </div>
          </nav>
        </header>
        <main className="container-max py-8">{children}</main>
        <footer className="container-max py-10 border-t mt-10 text-sm opacity-80">
          <p>© {new Date().getFullYear()} BlogMDX. Dibuat dengan Next.js.</p>
        </footer>
      </body>
    </html>
  )
}
