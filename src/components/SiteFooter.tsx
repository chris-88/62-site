import type { SiteConfig } from '@/content/config'
import type { SiteContent } from '@/content/site'
import { Column } from './ui'

export function SiteFooter({
  footer,
  config,
}: {
  footer: SiteContent['footer']
  config: SiteConfig
}) {
  return (
    <footer className="text-muted text-[0.875rem] leading-relaxed sm:text-[0.9375rem]">
      <Column>
        <div className="border-rule space-y-1 border-t pt-8 pb-12 sm:pb-16">
          <p>
            {footer.company} {footer.registered}
          </p>
          {config.companyNumber ? (
            <p>
              {footer.companyNumberLabel}: {config.companyNumber}
            </p>
          ) : null}
          {config.registeredOffice ? (
            <p>
              {footer.registeredOfficeLabel}: {config.registeredOffice}
            </p>
          ) : null}
          <p>{footer.privacy}</p>
        </div>
      </Column>
    </footer>
  )
}
