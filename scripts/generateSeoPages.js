import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve, sep } from 'node:path'
import { cwd } from 'node:process'
import { blogPosts } from '../src/data/blogPosts.js'
import { PAGE_SEO, SITE_NAME, SITE_URL } from '../src/seo/seoConfig.js'
import { createSeoJsonLd, getSeoMetadata } from '../src/seo/seoMetadata.js'

const root = cwd()
const outputDirectory = resolve(root, 'out')
const template = readFileSync(resolve(outputDirectory, 'index.html'), 'utf8')
const routes = [
  '/',
  ...Object.keys(PAGE_SEO),
  ...blogPosts.map((post) => `/blog/${post.slug}`),
]

function escapeAttribute(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
}

function setHeadElement(html, pattern, element) {
  if (pattern.test(html)) return html.replace(pattern, element)
  return html.replace('</head>', `    ${element}\n  </head>`)
}

function setMeta(html, attribute, key, content) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const pattern = new RegExp(
    `<meta\\b(?=[^>]*\\b${attribute}\\s*=\\s*["']${escapedKey}["'])[^>]*>`,
    'i',
  )
  const element = `<meta ${attribute}="${escapeAttribute(key)}" content="${escapeAttribute(content)}" />`
  return setHeadElement(html, pattern, element)
}

function renderSeoHtml(route) {
  const metadata = getSeoMetadata(route)
  const { blogPost, canonical, description, image, title } = metadata
  let html = template.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttribute(title)}</title>`)

  html = setMeta(html, 'name', 'description', description)
  html = setMeta(
    html,
    'name',
    'robots',
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  )
  html = setMeta(html, 'name', 'author', SITE_NAME)
  html = setMeta(html, 'property', 'og:type', blogPost ? 'article' : 'website')
  html = setMeta(html, 'property', 'og:url', canonical)
  html = setMeta(html, 'property', 'og:title', title)
  html = setMeta(html, 'property', 'og:description', description)
  html = setMeta(html, 'property', 'og:image', image)
  html = setMeta(html, 'property', 'og:image:alt', title)
  html = setMeta(html, 'property', 'og:site_name', SITE_NAME)
  html = setMeta(html, 'property', 'og:locale', 'en_GB')
  html = setMeta(html, 'name', 'twitter:card', 'summary_large_image')
  html = setMeta(html, 'name', 'twitter:title', title)
  html = setMeta(html, 'name', 'twitter:description', description)
  html = setMeta(html, 'name', 'twitter:image', image)
  html = setMeta(html, 'name', 'twitter:image:alt', title)

  const canonicalPattern = /<link\b(?=[^>]*\brel\s*=\s*["']canonical["'])[^>]*>/i
  html = setHeadElement(
    html,
    canonicalPattern,
    `<link rel="canonical" href="${escapeAttribute(canonical)}" />`,
  )

  if (blogPost) {
    html = setMeta(html, 'property', 'article:published_time', blogPost.date)
  }

  const jsonLd = JSON.stringify(createSeoJsonLd(metadata)).replace(/</g, '\\u003c')
  const schemaTag = `<script id="seo-jsonld" type="application/ld+json">${jsonLd}</script>`
  const schemaPattern = /<script\b(?=[^>]*\bid\s*=\s*["']seo-jsonld["'])[^>]*>[\s\S]*?<\/script>/i
  html = setHeadElement(html, schemaPattern, schemaTag)

  return html
}

const sitemap = readFileSync(resolve(root, 'public', 'sitemap.xml'), 'utf8')
const sitemapUrls = [...sitemap.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)].map((match) => match[1])
const duplicateUrls = sitemapUrls.filter((url, index) => sitemapUrls.indexOf(url) !== index)
const invalidUrls = sitemapUrls.filter((url) => !url.startsWith(`${SITE_URL}/`))
const missingUrls = routes
  .map((route) => (route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`))
  .filter((url) => !sitemapUrls.includes(url))
const seenTitles = new Map()
const seenDescriptions = new Map()
const duplicateMetadata = []

for (const route of routes) {
  const { title, description } = getSeoMetadata(route)
  if (seenTitles.has(title)) duplicateMetadata.push(`duplicate title on ${seenTitles.get(title)} and ${route}`)
  else seenTitles.set(title, route)
  if (seenDescriptions.has(description)) {
    duplicateMetadata.push(`duplicate description on ${seenDescriptions.get(description)} and ${route}`)
  } else {
    seenDescriptions.set(description, route)
  }
}

if (duplicateUrls.length || invalidUrls.length || missingUrls.length || duplicateMetadata.length) {
  throw new Error(
    `Invalid SEO routes: ${duplicateUrls.length} duplicate sitemap URL(s), ${invalidUrls.length} off-domain URL(s), ${missingUrls.length} required URL(s) missing; ${duplicateMetadata.join('; ')}.`,
  )
}

for (const route of routes) {
  const routeDirectory = route === '/' ? outputDirectory : resolve(outputDirectory, route.slice(1))
  const outputPath = route === '/'
    ? resolve(outputDirectory, 'index.html')
    : resolve(routeDirectory, 'index.html')
  const relativePath = outputPath.slice(outputDirectory.length + 1)

  if (!outputPath.startsWith(`${outputDirectory}${sep}`) && route !== '/') {
    throw new Error(`Generated route escaped output directory: ${route}`)
  }

  mkdirSync(dirname(outputPath), { recursive: true })
  writeFileSync(outputPath, renderSeoHtml(route), 'utf8')
  console.log(`Generated SEO metadata: /${relativePath.replace(/\\/g, '/')}`)
}
