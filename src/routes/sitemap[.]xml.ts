import { createFileRoute } from '@tanstack/react-router'
import { SITE_URL, blogPath } from '#/lib/seo'
import { escapeXml } from '#/lib/xml'
import { getBlogs } from '#/models/blog'

const pages = ['/', '/blog', '/project', '/project/barakah-days', '/talk']

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async () => {
        try {
          const blogs = await getBlogs()
          const paths = new Set([
            ...pages,
            ...blogs.map((blog) => blogPath(blog.slug)),
          ])
          const urls = Array.from(
            paths,
            (path) => `  <url><loc>${escapeXml(SITE_URL + path)}</loc></url>`,
          ).join('\n')

          return new Response(
            `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`,
            {
              headers: {
                'Content-Type': 'application/xml; charset=utf-8',
                'Cache-Control':
                  'public, max-age=3600, s-maxage=3600, stale-if-error=86400',
              },
            },
          )
        } catch (error) {
          console.error('[sitemap] Failed to generate sitemap', error)
          return new Response('Sitemap temporarily unavailable', {
            status: 503,
            headers: { 'Cache-Control': 'no-store', 'Retry-After': '300' },
          })
        }
      },
    },
  },
})
