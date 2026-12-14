import type { SiteContent } from '@/content/site'
import { Column, button } from './ui'

export function Hero({ hero }: { hero: SiteContent['hero'] }) {
  return (
    <section aria-labelledby="hero-heading">
      <Column className="pt-14 pb-20 sm:pt-24 sm:pb-28">
        <p className="text-sage flex items-start gap-3 text-[0.9375rem] font-medium">
          <span aria-hidden="true" className="bg-sage mt-[0.7em] inline-block h-px w-8 shrink-0" />
          {hero.eyebrow}
        </p>

        <h1
          id="hero-heading"
          className="mt-6 text-[2.375rem] leading-[1.06] font-semibold tracking-[-0.03em] sm:mt-8 sm:text-[3.5rem] lg:text-[4rem]"
        >
          {hero.heading}
        </h1>

        <p className="text-ink-soft mt-7 max-w-[36rem] text-[1.1875rem] leading-[1.6] sm:mt-9 sm:text-[1.3125rem]">
          {hero.text}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href={hero.primary.href} className={`${button('primary')} grow sm:grow-0`}>
            {hero.primary.label}
          </a>
          <a href={hero.secondary.href} className={`${button('secondary')} grow sm:grow-0`}>
            {hero.secondary.label}
          </a>
        </div>

        <p className="text-muted mt-6 text-[0.9375rem]">{hero.note}</p>
      </Column>
    </section>
  )
}
