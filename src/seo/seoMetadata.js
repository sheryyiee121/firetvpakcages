import { blogPosts, getBlogPost } from '../data/blogPosts.js'
import { faqs } from '../data/faqs.js'
import {
  SITE_URL,
  SITE_NAME,
  SEO_TITLE,
  SEO_DESCRIPTION,
  OG_IMAGE,
  PAGE_SEO,
} from './seoConfig.js'

const REFUND_PATHS = new Set(['/refund', '/refund-policy', '/refunds-policy'])
const BREADCRUMB_NAMES = {
  '/about': 'About',
  '/blog': 'Blog',
  '/contact': 'Contact',
  '/faq': 'FAQ',
  '/pricing': 'Pricing',
  '/privacy': 'Privacy Policy',
  '/setup': 'Setup Guide',
  '/terms': 'Terms & Conditions',
}

function normalizePath(path) {
  return path.replace(/\/+$/, '') || '/'
}

export function getSeoMetadata(path, titleOverride, descriptionOverride) {
  const normalizedPath = normalizePath(path)
  const canonicalPath = REFUND_PATHS.has(normalizedPath) ? '/terms' : normalizedPath
  const articleSlug = canonicalPath.startsWith('/blog/')
    ? canonicalPath.slice('/blog/'.length)
    : ''
  const blogPost = articleSlug ? getBlogPost(articleSlug) : undefined
  const page = PAGE_SEO[canonicalPath] || PAGE_SEO[normalizedPath]
  const title =
    titleOverride || (blogPost ? blogPost.seoTitle || blogPost.title : page?.title) || SEO_TITLE
  const description =
    descriptionOverride || blogPost?.desc || page?.description || SEO_DESCRIPTION
  const canonical =
    canonicalPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${canonicalPath}`

  return {
    path: canonicalPath,
    canonicalPath,
    canonical,
    title,
    description,
    image: blogPost ? blogPost.img.replace('w=600', 'w=1200') : OG_IMAGE,
    blogPost,
  }
}

function breadcrumbNames(path, blogPost) {
  if (path === '/') return [{ name: 'Home', url: `${SITE_URL}/` }]

  const crumbs = [{ name: 'Home', url: `${SITE_URL}/` }]
  if (blogPost) {
    crumbs.push({ name: 'Blog', url: `${SITE_URL}/blog` })
    crumbs.push({ name: blogPost.title, url: `${SITE_URL}${path}` })
    return crumbs
  }

  const name = BREADCRUMB_NAMES[path] || SITE_NAME
  crumbs.push({ name, url: `${SITE_URL}${path}` })
  return crumbs
}

export function createSeoJsonLd(metadata, extraSchema = []) {
  const { path, canonical, title, description, blogPost } = metadata
  const blogSchemas = blogPosts.map((post) => {
    const articleUrl = `${SITE_URL}/blog/${post.slug}`
    return {
      '@type': 'BlogPosting',
      '@id': `${articleUrl}#article`,
      headline: post.title,
      description: post.desc,
      image: post.img,
      datePublished: post.date,
      author: { '@id': `${SITE_URL}/#organization` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl },
      inLanguage: 'en-GB',
      url: articleUrl,
    }
  })

  const breadcrumbs = breadcrumbNames(path, blogPost)
  const graph = [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      description: SEO_DESCRIPTION,
      inLanguage: 'en-GB',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      description: SEO_DESCRIPTION,
      areaServed: { '@type': 'Country', name: 'United Kingdom' },
    },
    {
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      name: title,
      description,
      url: canonical,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      inLanguage: 'en-GB',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: crumb.url,
      })),
    },
  ]

  if (path === '/blog') {
    graph.push({
      '@type': 'Blog',
      name: 'UK IPTV Guides',
      description: PAGE_SEO['/blog'].description,
      url: `${SITE_URL}/blog`,
      inLanguage: 'en-GB',
      blogPost: blogSchemas,
    })
  }

  if (blogPost) {
    graph.push(blogSchemas.find((article) => article.url === canonical))
  }

  if (path === '/faq') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    })
  }

  graph.push(...extraSchema)

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}
