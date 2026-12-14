import type { SiteContent } from '@/content/site'
import { Column, button } from './ui'
import { Wordmark } from './Wordmark'

export function SiteHeader({ wordmark, nav }: { wordmark: string; nav: SiteContent['nav'] }) {
  return (
    <header>
      <Column className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-4 pb-2 sm:pt-6">
        <a href="#top" aria-label={wordmark} className="inline-flex min-h-11 items-center">
          <Wordmark className="h-[1.375rem] w-auto sm:h-6" />
        </a>

        <nav
          aria-label={nav.label}
          className="order-last w-full md:order-none md:ml-auto md:w-auto"
        >
          <ul className="flex flex-wrap justify-between gap-x-4 md:justify-end md:gap-x-7">
            {nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-ink-soft hover:text-ink inline-flex min-h-11 items-center text-[0.875rem] underline-offset-[0.3em] transition-colors duration-150 hover:underline motion-reduce:transition-none sm:text-[0.9375rem]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href={nav.action.href} className={button('secondary', 'compact')}>
          {nav.action.label}
        </a>
      </Column>
    </header>
  )
}
