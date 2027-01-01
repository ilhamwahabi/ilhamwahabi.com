import type { Blog } from '#/models/blog'

export const SITE_URL = 'https://www.ilhamwahabi.com'
export const BLOG_DESCRIPTION =
  'Articles by Ilham Wahabi about frontend development, software engineering, career growth and life, in English and Indonesian.'

const author = {
  '@type': 'Person',
  '@id': SITE_URL + '/#ilham',
  name: 'Ilham Wahabi',
  url: SITE_URL + '/',
}

export function blogPath(slug: string) {
  return '/blog/' + encodeURIComponent(slug)
}

export function blogLanguage(blog: Blog) {
  return blog.keywords.includes('id') ? 'id' : 'en'
}

function publicThumbnail(blog: Blog) {
  const src = blog.thumbnail?.[0]?.url
  if (!src || !URL.canParse(src)) return
  const { protocol, hostname, pathname } = new URL(src)
  // Notion's attachment references and private buckets aren't public previews.
  if (protocol !== 'https:') return
  if (
    hostname.startsWith('prod-files-secure.s3.') ||
    pathname.startsWith('/secure.notion-static.com/')
  )
    return
  return src
}

function breadcrumbs(title: string, path: string) {
  const items = [{ name: 'Home', path: '/' }]
  if (path.startsWith('/blog/')) items.push({ name: 'Blog', path: '/blog' })
  if (path.startsWith('/project/'))
    items.push({ name: 'Projects', path: '/project' })
  items.push({ name: title, path })

  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: SITE_URL + item.path,
    })),
  }
}

export function getSeoHead({
  title,
  description,
  path,
  article,
}: {
  title: string
  description: string
  path: string
  article?: Blog
}) {
  const home = path === '/'
  const metaTitle = home ? title : `${title} | ${author.name}`
  const url = SITE_URL + path
  const thumbnail = article && publicThumbnail(article)
  const image = thumbnail || 'https://i.ibb.co/6mzTs13/Google-Play-Header.png'
  const language = article ? blogLanguage(article) : 'en'
  const graph: Array<Record<string, unknown>> = home
    ? [
        { '@type': 'WebSite', name: author.name, url },
        {
          '@type': 'ProfilePage',
          url,
          mainEntity: {
            ...author,
            jobTitle: 'Frontend Engineer',
            alumniOf: {
              '@type': 'CollegeOrUniversity',
              name: 'Institut Teknologi Bandung',
            },
            sameAs: [
              'https://github.com/ilhamwahabi',
              'https://www.linkedin.com/in/ilhamwahabi',
              'https://x.com/ilhamwgx',
            ],
          },
        },
      ]
    : [breadcrumbs(title, path)]

  if (article) {
    graph.push({
      '@type': 'BlogPosting',
      headline: title,
      description,
      mainEntityOfPage: url,
      url,
      author,
      inLanguage: language,
      datePublished: article.date || undefined,
      image: thumbnail,
    })
  }

  return {
    meta: [
      { title: metaTitle },
      { name: 'description', content: description },
      { name: 'application-name', content: author.name },
      { name: 'apple-mobile-web-app-title', content: author.name },
      { property: 'og:title', content: metaTitle },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: image },
      { property: 'og:type', content: article ? 'article' : 'website' },
      { property: 'og:site_name', content: author.name },
      { property: 'og:locale', content: language === 'id' ? 'id_ID' : 'en_US' },
      ...(article?.date
        ? [{ property: 'article:published_time', content: article.date }]
        : []),
      { name: 'twitter:title', content: metaTitle },
      { name: 'twitter:description', content: description },
      { name: 'twitter:url', content: url },
      { name: 'twitter:image', content: image },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:creator', content: '@ilhamwgx' },
      {
        'script:ld+json': { '@context': 'https://schema.org', '@graph': graph },
      },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}
