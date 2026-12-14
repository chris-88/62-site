import type { SiteConfig } from '@/content/config'
import type { SiteContent } from '@/content/site'
import { Section, SectionHeading } from './ui'

const link =
  'text-ink decoration-sage hover:text-sage-strong underline decoration-1 underline-offset-[0.25em] transition-colors duration-150 [overflow-wrap:anywhere] motion-reduce:transition-none'

export function Contact({
  contact,
  config,
}: {
  contact: SiteContent['contact']
  config: SiteConfig
}) {
  const headingId = `${contact.id}-heading`
  const { email, phone } = config
  const hasDetails = Boolean(email || phone)

  return (
    <Section id={contact.id} labelledBy={headingId}>
      <SectionHeading id={headingId}>{contact.heading}</SectionHeading>
      <p className="text-ink-soft mt-6 max-w-[36rem] sm:mt-8">{contact.text}</p>

      {hasDetails ? (
        <dl className="mt-10 grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-4 gap-y-3 sm:grid-cols-[5.5rem_minmax(0,1fr)]">
          {email ? (
            <>
              <dt className="text-muted">{contact.emailLabel}</dt>
              <dd>
                <a className={link} href={`mailto:${email}`}>
                  {email}
                </a>
              </dd>
            </>
          ) : null}
          {phone ? (
            <>
              <dt className="text-muted">{contact.phoneLabel}</dt>
              <dd>
                <a className={link} href={`tel:${phone.replace(/\s+/g, '')}`}>
                  {phone}
                </a>
              </dd>
            </>
          ) : null}
        </dl>
      ) : (
        <p className="text-muted mt-10">{contact.fallback}</p>
      )}
    </Section>
  )
}
