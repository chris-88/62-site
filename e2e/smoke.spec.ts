import { expect, test } from '@playwright/test'

test.describe('the built site', () => {
  test('loads with one h1 and keeps noindex', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow',
    )
  })

  test('has no sideways scroll', async ({ page }) => {
    await page.goto('/')
    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }))
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth)
  })

  test('the header button reaches the contact section', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('banner').getByRole('link', { name: 'Start a conversation' }).click()
    await expect(page).toHaveURL(/#contact$/)
    await expect(
      page.getByRole('heading', { level: 2, name: 'Start a conversation.' }),
    ).toBeInViewport()
  })

  test('a question opens and closes from the keyboard', async ({ page }) => {
    await page.goto('/')
    const question = page.locator('summary', { hasText: 'Is it confidential?' })
    const answer = page.getByText('We do not tell anyone that we have spoken to you')
    await expect(answer).toBeHidden()
    await question.focus()
    await page.keyboard.press('Enter')
    await expect(answer).toBeVisible()
    await page.keyboard.press('Space')
    await expect(answer).toBeHidden()
  })

  test('requests nothing from anywhere else', async ({ page, baseURL }) => {
    const elsewhere: string[] = []
    page.on('request', (request) => {
      const url = new URL(request.url())
      if (url.protocol !== 'data:' && url.origin !== new URL(baseURL ?? '').origin) {
        elsewhere.push(request.url())
      }
    })
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    expect(elsewhere).toEqual([])
    expect(await page.context().cookies()).toEqual([])
  })
})
