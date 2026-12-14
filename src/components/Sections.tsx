import type { SiteContent } from '@/content/site'
import { Section, SectionHeading } from './ui'

const body = 'text-ink-soft max-w-[36rem]'

export function Why({ why }: { why: SiteContent['why'] }) {
  const headingId = `${why.id}-heading`
  return (
    <Section id={why.id} labelledBy={headingId}>
      <SectionHeading id={headingId}>{why.heading}</SectionHeading>
      <p className={`${body} mt-6 sm:mt-8`}>{why.text}</p>
    </Section>
  )
}

export function Offer({ offer }: { offer: SiteContent['offer'] }) {
  const headingId = `${offer.id}-heading`
  return (
    <Section id={offer.id} labelledBy={headingId}>
      <h2 id={headingId} className="sr-only">
        {offer.heading}
      </h2>
      <div className="space-y-10 sm:space-y-12">
        {offer.blocks.map((block) => (
          <div
            key={block.title}
            className="grid gap-2 md:grid-cols-[13rem_minmax(0,1fr)] md:items-baseline md:gap-8"
          >
            <h3 className="text-[1.1875rem] leading-snug font-semibold tracking-[-0.01em] sm:text-[1.25rem]">
              {block.title}
            </h3>
            <p className={body}>{block.text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function Steps({ steps }: { steps: SiteContent['steps'] }) {
  const headingId = `${steps.id}-heading`
  return (
    <Section id={steps.id} labelledBy={headingId}>
      <SectionHeading id={headingId}>{steps.heading}</SectionHeading>
      <ol className="mt-10 sm:mt-14">
        {steps.steps.map((step, index) => (
          <li
            key={step.title}
            className="border-rule grid grid-cols-[2.25rem_minmax(0,1fr)] border-t py-6 first:border-t-0 first:pt-0 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:py-8"
          >
            <span
              aria-hidden="true"
              className="text-sage text-[1.1875rem] leading-snug font-medium tabular-nums sm:text-[1.25rem]"
            >
              {index + 1}
            </span>
            <div>
              <h3 className="text-[1.1875rem] leading-snug font-semibold tracking-[-0.01em] sm:text-[1.25rem]">
                {step.title}
              </h3>
              <p className={`${body} mt-2`}>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Fit({ fit }: { fit: SiteContent['fit'] }) {
  const headingId = `${fit.id}-heading`
  return (
    <Section id={fit.id} labelledBy={headingId}>
      <SectionHeading id={headingId}>{fit.heading}</SectionHeading>
      <ul className="mt-8 space-y-4 sm:mt-10">
        {fit.points.map((point) => (
          <li
            key={point}
            className="grid max-w-[36rem] grid-cols-[2.25rem_minmax(0,1fr)] sm:grid-cols-[3.5rem_minmax(0,1fr)]"
          >
            <span aria-hidden="true" className="bg-sage mt-[0.8em] block h-px w-4" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
      <p className="text-muted mt-8 sm:mt-10">{fit.note}</p>
    </Section>
  )
}

export function Questions({ questions }: { questions: SiteContent['questions'] }) {
  const headingId = `${questions.id}-heading`
  return (
    <Section id={questions.id} labelledBy={headingId}>
      <SectionHeading id={headingId}>{questions.heading}</SectionHeading>
      <div className="border-rule divide-rule mt-8 divide-y border-y sm:mt-10">
        {questions.items.map((item) => (
          <details key={item.question} className="group">
            <summary className="hover:text-sage-strong flex min-h-14 cursor-pointer items-center justify-between gap-6 py-4 font-medium transition-colors duration-150 motion-reduce:transition-none">
              <span className="min-w-0 [text-wrap:balance]">{item.question}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="text-sage size-4 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M2 8h12" />
                <path d="M8 2v12" className="group-open:hidden" />
              </svg>
            </summary>
            <p className={`${body} pb-6`}>{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
