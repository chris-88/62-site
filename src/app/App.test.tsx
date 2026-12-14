import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { site } from '@/content/site'
import App from './App'

describe('the page', () => {
  it('has one h1, the hero heading', () => {
    render(<App />)
    const h1s = screen.getAllByRole('heading', { level: 1 })
    expect(h1s).toHaveLength(1)
    expect(h1s[0]).toHaveTextContent(site.hero.heading)
  })

  it('renders every section', () => {
    render(<App />)
    for (const heading of [
      site.why.heading,
      site.offer.heading,
      site.steps.heading,
      site.fit.heading,
      site.questions.heading,
      site.contact.heading,
    ]) {
      expect(screen.getByRole('heading', { level: 2, name: heading })).toBeInTheDocument()
    }
    for (const block of site.offer.blocks) {
      expect(screen.getByRole('heading', { level: 3, name: block.title })).toBeInTheDocument()
      expect(screen.getByText(block.text)).toBeInTheDocument()
    }
    for (const step of site.steps.steps) {
      expect(screen.getByRole('heading', { level: 3, name: step.title })).toBeInTheDocument()
    }
    for (const point of site.fit.points) {
      expect(screen.getByText(point)).toBeInTheDocument()
    }
    expect(screen.getByText(site.hero.note)).toBeInTheDocument()
    expect(screen.getByText(site.footer.privacy)).toBeInTheDocument()
  })

  it('has the landmarks a screen reader expects', () => {
    render(<App />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    const nav = screen.getByRole('navigation', { name: site.nav.label })
    for (const link of site.nav.links) {
      expect(within(nav).getByRole('link', { name: link.label })).toHaveAttribute('href', link.href)
    }
  })

  it('points every in-page link at a section that exists', () => {
    const { container } = render(<App />)
    const hrefs = [...container.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href'))
    expect(hrefs.length).toBeGreaterThan(0)
    for (const href of hrefs) {
      expect(container.querySelector(href ?? '')).not.toBeNull()
    }
  })

  it('names the site in the header, though the wordmark is drawn', () => {
    render(<App />)
    const header = screen.getByRole('banner')
    expect(within(header).getByRole('link', { name: site.wordmark })).toHaveAttribute(
      'href',
      '#top',
    )
  })

  it('sends the header button to the contact section', () => {
    render(<App />)
    const header = screen.getByRole('banner')
    expect(within(header).getByRole('link', { name: site.nav.action.label })).toHaveAttribute(
      'href',
      '#contact',
    )
  })

  it('has no form, no sign-in link and no scripts of its own', () => {
    const { container } = render(<App />)
    expect(container.querySelector('form, input, iframe, script')).toBeNull()
    expect(screen.queryByRole('link', { name: /sign in/i })).toBeNull()
  })
})

describe('the questions', () => {
  // jsdom does not toggle <details> from the keyboard, so Enter and Space are
  // checked in a real browser by the Playwright smoke test. Here: each question
  // is reachable with Tab and opens and closes.
  it('are reachable with Tab and open and close', async () => {
    const user = userEvent.setup()
    render(<App />)
    const first = site.questions.items[0]
    if (!first) throw new Error('expected at least one question')

    const answer = screen.getByText(first.answer)
    expect(answer).not.toBeVisible()

    const summary = screen.getByText(first.question).closest('summary')
    if (!summary) throw new Error('expected the question inside a summary')
    for (let i = 0; i < 20 && document.activeElement !== summary; i++) {
      await user.tab()
    }
    expect(summary).toHaveFocus()

    await user.click(summary)
    expect(answer).toBeVisible()
    await user.click(summary)
    expect(answer).not.toBeVisible()
  })

  it('lists every question', () => {
    render(<App />)
    for (const item of site.questions.items) {
      expect(screen.getByText(item.question)).toBeInTheDocument()
    }
  })
})

describe('contact details', () => {
  it('shows the fallback line when no details are set', () => {
    render(<App config={{}} />)
    const contact = screen.getByRole('region', { name: site.contact.heading })
    expect(within(contact).getByText(site.contact.fallback)).toBeInTheDocument()
    expect(within(contact).queryByRole('link')).toBeNull()
  })

  it('ships with the contact address for owners', () => {
    render(<App />)
    const contact = screen.getByRole('region', { name: site.contact.heading })
    expect(within(contact).getByRole('link', { name: 'contact@62lower.ie' })).toHaveAttribute(
      'href',
      'mailto:contact@62lower.ie',
    )
  })

  it('shows the email and phone when they are set', () => {
    render(<App config={{ email: 'hello@example.ie', phone: '01 234 5678' }} />)
    const contact = screen.getByRole('region', { name: site.contact.heading })
    expect(within(contact).queryByText(site.contact.fallback)).toBeNull()
    expect(within(contact).getByRole('link', { name: 'hello@example.ie' })).toHaveAttribute(
      'href',
      'mailto:hello@example.ie',
    )
    expect(within(contact).getByRole('link', { name: '01 234 5678' })).toHaveAttribute(
      'href',
      'tel:012345678',
    )
  })

  it('shows only the detail that is set', () => {
    render(<App config={{ phone: '01 234 5678' }} />)
    const contact = screen.getByRole('region', { name: site.contact.heading })
    expect(within(contact).queryByText(site.contact.emailLabel)).toBeNull()
    expect(within(contact).getByRole('link', { name: '01 234 5678' })).toBeInTheDocument()
  })
})

describe('company details', () => {
  it('are hidden when unset', () => {
    render(<App />)
    expect(screen.queryByText(new RegExp(site.footer.companyNumberLabel))).toBeNull()
    expect(screen.queryByText(new RegExp(site.footer.registeredOfficeLabel))).toBeNull()
  })

  it('show in the footer when set', () => {
    render(<App config={{ companyNumber: '123456', registeredOffice: '1 Main Street, Dublin' }} />)
    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByText(/123456/)).toBeInTheDocument()
    expect(within(footer).getByText(/1 Main Street, Dublin/)).toBeInTheDocument()
  })
})
