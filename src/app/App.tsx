import { Contact } from '@/components/Contact'
import { Hero } from '@/components/Hero'
import { Fit, Offer, Questions, Steps, Why } from '@/components/Sections'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { siteConfig, type SiteConfig } from '@/content/config'
import { site, type SiteContent } from '@/content/site'

// One page, one route. Content and config come in as props so tests can vary
// them; the defaults are the real wording and the real (unset) details.
export default function App({
  content = site,
  config = siteConfig,
}: {
  content?: SiteContent
  config?: SiteConfig
}) {
  return (
    <div id="top">
      <SiteHeader wordmark={content.wordmark} nav={content.nav} />
      <main>
        <Hero hero={content.hero} />
        <Why why={content.why} />
        <Offer offer={content.offer} />
        <Steps steps={content.steps} />
        <Fit fit={content.fit} />
        <Questions questions={content.questions} />
        <Contact contact={content.contact} config={config} />
      </main>
      <SiteFooter footer={content.footer} config={config} />
    </div>
  )
}
