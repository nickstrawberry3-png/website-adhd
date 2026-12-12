// Puts each page's full text into the built HTML, so crawlers that never run
// JavaScript (GPTBot, ClaudeBot, PerplexityBot) still read the page.
import { build } from 'vite'
import { readFile, writeFile, rm } from 'node:fs/promises'
import { execSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const ssrDir = path.join(root, '.ssr')

const pages = [
  { entry: 'src/new/home/server.tsx', name: 'home', html: 'dist/index.html', url: '/', src: ['src/new', 'index.html'] },
  // The old homepage, kept as a backup at /old/ (noindex, not in the sitemap).
  { entry: 'src/home/server.tsx', name: 'old', html: 'dist/old/index.html', url: '/old/', src: ['src/home', 'old/index.html'], sitemap: false },
  { entry: 'src/new/programme/server.tsx', name: 'programme', html: 'dist/work-with-me/index.html', url: '/work-with-me/', src: ['src/new', 'work-with-me/index.html'] },
  // The old coaching page, kept as a backup at /old/work-with-me/ (noindex, not in the sitemap).
  { entry: 'src/programme/server.tsx', name: 'oldProgramme', html: 'dist/old/work-with-me/index.html', url: '/old/work-with-me/', src: ['src/programme', 'old/work-with-me/index.html'], sitemap: false },
  { entry: 'src/quiz/server.tsx', name: 'quiz', html: 'dist/quiz/index.html', url: '/quiz/', src: ['src/quiz', 'quiz/index.html', 'src/components/Quiz.tsx'] },
  { entry: 'src/free/server.tsx', name: 'free', html: 'dist/free/index.html', url: '/free/', src: ['src/free', 'free/index.html'] },
  { entry: 'src/practitioners/server.tsx', name: 'practitioners', html: 'dist/recommended-practitioners/index.html', url: '/recommended-practitioners/', src: ['src/practitioners', 'recommended-practitioners/index.html'] },
  // Preview of the redesign: prerendered, but kept out of the sitemap.
  { entry: 'src/new/home/server.tsx', name: 'newHome', html: 'dist/new/index.html', url: '/new/', src: ['src/new'], sitemap: false },
  { entry: 'src/new/programme/server.tsx', name: 'newProgramme', html: 'dist/new/work-with-me/index.html', url: '/new/work-with-me/', src: ['src/new'], sitemap: false },
]

// Static pages that are not built by React but still belong in the sitemap.
const extraPages = [
  { url: '/dopamine-audit.html', src: ['public/dopamine-audit.html'] },
  { url: '/media-kit/', src: ['public/media-kit/index.html'] },
]

// The real date each page's source last changed, taken from git history.
function lastmod(src) {
  try {
    const d = execSync(`git log -1 --format=%cs -- ${src.join(' ')}`, { cwd: root }).toString().trim()
    if (d) return d
  } catch {}
  return new Date().toISOString().slice(0, 10)
}

await build({
  root,
  logLevel: 'warn',
  build: {
    ssr: true,
    outDir: ssrDir,
    emptyOutDir: true,
    copyPublicDir: false,
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p.name, path.join(root, p.entry)])),
      output: { entryFileNames: '[name].mjs' },
    },
  },
})

for (const p of pages) {
  const { render } = await import(pathToFileURL(path.join(ssrDir, `${p.name}.mjs`)).href)
  const file = path.join(root, p.html)
  const html = await readFile(file, 'utf8')
  const marker = '<div id="root"></div>'
  if (!html.includes(marker)) throw new Error(`No empty root in ${p.html}`)
  await writeFile(file, html.replace(marker, `<div id="root">${render()}</div>`))
  console.log(`prerendered ${p.html}`)
}

await rm(ssrDir, { recursive: true, force: true })

const entries = [...pages, ...extraPages]
  .filter((p) => p.sitemap !== false)
  .map((p) => `  <url>\n    <loc>https://drnickstraw.com${p.url}</loc>\n    <lastmod>${lastmod(p.src)}</lastmod>\n  </url>`)
  .join('\n')
await writeFile(
  path.join(root, 'dist/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
)
console.log('wrote dist/sitemap.xml')
