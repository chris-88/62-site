import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import { Markdown } from '@/components/Markdown'
import { fetchPages } from '@/lib/pages'

export default function WikiPageView() {
  const { slug } = useParams()
  const { data: pages, isLoading, error } = useQuery({ queryKey: ['pages'], queryFn: fetchPages })

  if (isLoading) return <p className="text-muted-foreground text-sm">Loading…</p>
  if (error) {
    return (
      <p className="text-destructive text-sm">
        Could not load this page. Try signing out and back in.
      </p>
    )
  }

  const page = pages?.find((p) => p.slug === slug)
  if (!page) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-semibold">Page not found</h1>
        <p className="text-muted-foreground mt-2">This page does not exist yet.</p>
        <Link to="/wiki/home" className="text-brand mt-4 inline-block underline underline-offset-4">
          Back to start
        </Link>
      </div>
    )
  }

  return (
    <article>
      {page.draft && (
        <span className="text-brand border-brand/40 mb-5 inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide uppercase">
          Draft, not yet ratified
        </span>
      )}
      <Markdown>{page.markdown}</Markdown>
    </article>
  )
}
