import { meta, pages } from '@/content/site'

// /sitemap.xml, built from the public pages.
export default function sitemap() {
  return pages.map((path) => ({
    url: new URL(path, meta.siteUrl).toString(),
    changeFrequency: 'monthly',
    priority: path === '/' ? 1 : 0.8,
  }))
}
