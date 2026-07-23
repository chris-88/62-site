import { sections, type WikiSection } from '@/content/sections'
import { supabase } from '@/lib/supabase'

// Content is fetched from the Supabase `pages` table at runtime, under RLS, so
// only a signed-in family member ever receives it. Section titles come from the
// app-side config above.

export type { WikiSection }

export interface WikiPage {
  slug: string
  title: string
  section: string
  sortOrder: number
  markdown: string
  draft: boolean
}

export async function fetchPages(): Promise<WikiPage[]> {
  const { data, error } = await supabase
    .from('pages')
    .select('slug,title,section,sort_order,markdown,draft')
    .order('sort_order', { ascending: true })
  if (error) throw error
  return (data ?? []).map((row) => ({
    slug: row.slug,
    title: row.title,
    section: row.section,
    sortOrder: row.sort_order,
    markdown: row.markdown,
    draft: row.draft,
  }))
}

export function getSections(): WikiSection[] {
  return sections
}

// Group pages into sections in declared order, pages sorted within each section,
// skipping any section that has no pages.
export function buildNav(pages: WikiPage[]): { section: WikiSection; pages: WikiPage[] }[] {
  return sections
    .map((section) => ({
      section,
      pages: pages
        .filter((page) => page.section === section.slug)
        .sort((a, b) => a.sortOrder - b.sortOrder),
    }))
    .filter((group) => group.pages.length > 0)
}

// The linear reading order: the sidebar flattened, sections in declared order and
// pages ordered within each. Used to offer a "Next" link at the foot of a page.
export function getReadingOrder(pages: WikiPage[]): WikiPage[] {
  return buildNav(pages).flatMap((group) => group.pages)
}
