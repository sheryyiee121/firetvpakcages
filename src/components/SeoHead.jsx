import { useEffect } from 'react'
import {
  SITE_NAME,
  OG_IMAGE,
} from '../seo/seoConfig'
import { getSeoMetadata, createSeoJsonLd } from '../seo/seoMetadata'

function upsertMeta(attrName, key, content) {
  let el = document.querySelector(`meta[${attrName}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attrName, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href) {
  let el = document.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export default function SeoHead({ title: titleProp, description: descProp, path: pathProp, extraSchema = [] } = {}) {
  useEffect(() => {
    const path = pathProp || window.location.pathname
    const metadata = getSeoMetadata(path, titleProp, descProp)
    const { canonical, title, description, image, blogPost } = metadata

    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1')
    upsertMeta('name', 'author', SITE_NAME)

    upsertMeta('property', 'og:type', blogPost ? 'article' : 'website')
    upsertMeta('property', 'og:url', canonical)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:image', image || OG_IMAGE)
    upsertMeta('property', 'og:image:width', '1200')
    upsertMeta('property', 'og:image:height', '800')
    upsertMeta('property', 'og:image:alt', title)
    upsertMeta('property', 'og:site_name', SITE_NAME)
    upsertMeta('property', 'og:locale', 'en_GB')

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', image || OG_IMAGE)
    upsertMeta('name', 'twitter:image:alt', title)
    if (blogPost) {
      upsertMeta('property', 'article:published_time', blogPost.date)
    }

    upsertLink('canonical', canonical)

    let script = document.getElementById('seo-jsonld')
    if (!script) {
      script = document.createElement('script')
      script.id = 'seo-jsonld'
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(createSeoJsonLd(metadata, extraSchema))

    return () => {
      // keep meta on unmount for SPA; optional cleanup omitted so refresh/HMR keeps tags
    }
  }, [titleProp, descProp, pathProp, extraSchema])

  return null
}
