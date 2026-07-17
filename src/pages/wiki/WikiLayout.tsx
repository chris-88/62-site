import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { LogOut, Menu } from 'lucide-react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import AdminAddMember from '@/features/admin/AdminAddMember'
import { buildNav, fetchPages, type WikiPage, type WikiSection } from '@/lib/pages'
import { supabase } from '@/lib/supabase'
import { cn } from '@/lib/utils'

type NavGroup = { section: WikiSection; pages: WikiPage[] }

function NavContent({ nav, onNavigate }: { nav: NavGroup[]; onNavigate?: () => void }) {
  return (
    <nav className="space-y-6">
      {nav.map(({ section, pages }) => (
        <div key={section.slug}>
          <p className="text-muted-foreground mb-2 px-3 text-xs font-medium tracking-wider uppercase">
            {section.title}
          </p>
          <ul className="space-y-0.5">
            {pages.map((page) => (
              <li key={page.slug}>
                <NavLink
                  to={`/wiki/${page.slug}`}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    cn(
                      'block rounded-md px-3 py-1.5 text-sm transition-colors',
                      isActive
                        ? 'bg-accent text-accent-foreground font-medium'
                        : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground',
                    )
                  }
                >
                  {page.title}
                  {page.draft && (
                    <span className="text-brand ml-2 text-[10px] tracking-wide uppercase">
                      draft
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}

export default function WikiLayout() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const { data: pages } = useQuery({ queryKey: ['pages'], queryFn: fetchPages })
  const nav = pages ? buildNav(pages) : []

  async function handleSignOut() {
    await supabase.auth.signOut()
    navigate('/')
  }

  return (
    <div className="bg-background min-h-screen">
      {/* Mobile top bar */}
      <header className="flex h-14 items-center justify-between border-b px-4 md:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className="text-muted-foreground hover:text-foreground">
            <Menu className="h-5 w-5" />
          </SheetTrigger>
          <SheetContent side="left" className="w-72 overflow-y-auto">
            <SheetHeader>
              <SheetTitle className="text-left text-sm tracking-[0.2em] uppercase">
                62 Lower
              </SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <NavContent nav={nav} onNavigate={() => setOpen(false)} />
            </div>
            <div className="mt-6">
              <AdminAddMember />
            </div>
          </SheetContent>
        </Sheet>
        <Link to="/wiki/home" className="text-sm font-semibold tracking-[0.2em] uppercase">
          62 Lower
        </Link>
        <button onClick={handleSignOut} className="text-muted-foreground hover:text-foreground">
          <LogOut className="h-5 w-5" />
        </button>
      </header>

      <div className="mx-auto flex w-full max-w-6xl">
        {/* Desktop sidebar */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r px-4 py-6 md:flex">
          <Link
            to="/wiki/home"
            className="text-foreground px-3 text-sm font-semibold tracking-[0.2em] uppercase"
          >
            62 Lower
          </Link>
          <div className="mt-8 flex-1 overflow-y-auto">
            <NavContent nav={nav} />
          </div>
          <AdminAddMember />
          <button
            onClick={handleSignOut}
            className="text-muted-foreground hover:text-foreground mt-4 flex items-center gap-2 px-3 py-2 text-sm"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </aside>

        <main className="min-w-0 flex-1 px-6 py-10 md:px-12">
          <div className="mx-auto max-w-2xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
