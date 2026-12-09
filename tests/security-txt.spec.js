import { test, expect } from '@playwright/test'

test('the built site serves security.txt with a contact, expiring more than 30 days out so it gets renewed before it lapses', async ({ request }) => {
  const response = await request.get('/.well-known/security.txt')
  expect(response.status()).toBe(200)
  const text = await response.text()
  expect(text).toMatch(/^Contact: https:\/\//m)
  const expires = new Date(text.match(/^Expires: (.+)$/m)[1])
  expect(expires - Date.now(), `security.txt expires ${expires.toISOString()}; move it a year out`).toBeGreaterThan(30 * 86_400_000)
})
