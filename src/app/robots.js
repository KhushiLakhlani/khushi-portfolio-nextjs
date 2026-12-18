import { meta } from '@/content/site'

// /robots.txt: everything may be crawled; points at the sitemap.
export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', meta.siteUrl).toString(),
    host: meta.siteUrl,
  }
}
