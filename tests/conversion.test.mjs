import { test } from 'node:test'
import assert from 'node:assert/strict'
import { attributionFromLanding, attributionLines, leadSource, sanitizeAttribution } from '../src/utils/attribution.js'
import { validateInquiry } from '../src/utils/inquiry.js'

test('attribution captures UTM and click-id presence without storing click IDs', () => {
  const a = attributionFromLanding({
    search: '?utm_source=google&utm_medium=organic&utm_campaign=gbp&gclid=SECRET123',
    pathname: '/services/terrace-waterproofing-bihar',
    referrer: 'https://www.google.com/search?q=waterproofing',
    now: '2026-12-23T00:00:00.000Z',
  })
  assert.equal(a.utm_source, 'google')
  assert.equal(a.gclid_present, true)
  assert.equal(JSON.stringify(a).includes('SECRET123'), false)
  assert.equal(a.referrer_host, 'www.google.com')
  assert.equal(leadSource(a), 'gbp')
})

test('leadSource classifies directories, paid and direct', () => {
  assert.equal(leadSource({ referrer_host: 'www.justdial.com' }), 'justdial')
  assert.equal(leadSource({ utm_source: 'indiamart' }), 'indiamart')
  assert.equal(leadSource({ gclid_present: true }), 'paid_search')
  assert.equal(leadSource({}), 'direct')
})

test('sanitizeAttribution truncates and drops junk', () => {
  const a = sanitizeAttribution({ utm_source: 'x'.repeat(500), evil: 'drop me', landing_page: '/contact' })
  assert.equal(a.utm_source.length, 120)
  assert.equal('evil' in a, false)
})

test('validateInquiry appends attribution lines and stays backward-compatible', () => {
  const base = { name: 'Test User', phone: '9876543210', location: 'Patna', enquiryType: 'Quotation' }
  const withAttr = validateInquiry({ ...base, attribution: { utm_source: 'google', utm_medium: 'organic', landing_page: '/' } })
  assert.equal(withAttr.ok, true)
  assert.match(withAttr.value.message, /Lead source: organic_search/)
  assert.match(withAttr.value.message, /UTM source: google/)
  assert.equal(withAttr.value.leadSource, 'organic_search')

  const legacy = validateInquiry(base)
  assert.equal(legacy.ok, true)
  assert.match(legacy.value.message, /Lead source: direct/)
})

test('attributionLines never include personal fields', () => {
  const lines = attributionLines({ utm_source: 'google', name: 'Nope', phone: '123' }).join('\n')
  assert.equal(lines.includes('Nope'), false)
})
