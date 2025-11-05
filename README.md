# Next.js Blog MDX

Blog template: Next.js + MDX + Tags + Search + RSS + Sitemap

## Menjalankan
```bash
npm install
npm run dev
# buka http://localhost:3000
```

## Struktur
- `content/posts/*.mdx` — artikel
- `src/app/blog/[slug]` — halaman artikel
- `src/app/tags` — tag index & detail
- `src/app/api/index` — JSON index untuk pencarian client-side
- `src/lib/posts.ts` — loader MDX + frontmatter

## Tambah Artikel
Buat file `content/posts/judul-kamu.mdx` dengan frontmatter:
```md
---
title: Judul
date: 2025-11-05
summary: Ringkas artikel
tags: [tag1, tag2]
---
Konten MDX...
```
