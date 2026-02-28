/**
 * Jest global setup — runs before every test file.
 *
 * jest-environment-jsdom does not expose crypto.randomUUID() in all versions.
 * Node's built-in crypto module does, so we delegate to that so the stores
 * work exactly as they do in the browser.
 */
const { randomUUID } = require('crypto')

Object.defineProperty(globalThis, 'crypto', {
  value: { randomUUID },
  writable: true,
})
