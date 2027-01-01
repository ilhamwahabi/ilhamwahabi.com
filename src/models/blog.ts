import { getTableData } from '#/lib/notion-client'

export type Blog = {
  id: string
  slug: string
  title: string
  keywords: string[]
  description: string
  date: string
  thumbnail?: Array<{ url?: string }>
}

const NOTION_PAGE_ID = '16f0a3444a684362a829f42b33db4ff0'

export async function getBlogs(): Promise<Array<Blog>> {
  const blogs = await getTableData<Blog>(NOTION_PAGE_ID)
  // An empty Notion response must not turn every published URL into a 404.
  if (!blogs.length) throw new Error('Blog index unavailable')
  return blogs
}
