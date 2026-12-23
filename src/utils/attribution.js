// First-touch attribution capture. Stores only non-personal marketing
// parameters (UTM tags, click-id presence, referrer host, landing path).
// Never store names, phone numbers, emails or free-text form values here.
const STORAGE_KEY = 'osl_attribution_v1'
const MAX = 120

const clean = (value, max = MAX) => {
  const text = String(value ?? '').trim().replace(/\s+/g, ' ')
  return text ? text.slice(0, max) : ''
}

/**
 * Normalise an attribution object from any source (URL params, storage,
 * or a form payload). Unknown/oversized values are dropped or truncated.
 * @param {Record<string, unknown>} [input]
 */
export function sanitizeAttribution(input = {}) {
  if (!input || typeof input !== 'object') return {}
  const out = {}
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'landing_page', 'referrer_host']) {
    const value = clean(input[key], key === 'landing_page' ? 200 : MAX)
    if (value) out[key] = value
  }
  // Click IDs themselves are identifiers; record presence only.
  if (input.gclid_present === true || input.gclid_present === 'true' || clean(input.gclid)) out.gclid_present = true
  if (input.fbclid_present === true || input.fbclid_present === 'true' || clean(input.fbclid)) out.fbclid_present = true
  const capturedAt = clean(input.captured_at, 40)
  if (capturedAt) out.captured_at = capturedAt
  return out
}

/**
 * Build attribution from a landing URL + referrer. Pure function (testable).
 * @param {{ search?: string, pathname?: string, referrer?: string, now?: string }} args
 */
export function attributionFromLanding({ search = '', pathname = '/', referrer = '', now = '' } = {}) {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search)
  let referrerHost = ''
  try {
    if (referrer) referrerHost = new URL(referrer).hostname
  } catch {
    referrerHost = ''
  }
  // Same-site navigation is not a referral source.
  if (referrerHost.endsWith('waterproofingoslservices.com')) referrerHost = ''
  return sanitizeAttribution({
    utm_source: params.get('utm_source') || '',
    utm_medium: params.get('utm_medium') || '',
    utm_campaign: params.get('utm_campaign') || '',
    utm_term: params.get('utm_term') || '',
    utm_content: params.get('utm_content') || '',
    gclid_present: params.has('gclid'),
    fbclid_present: params.has('fbclid'),
    landing_page: pathname || '/',
    referrer_host: referrerHost,
    captured_at: now || new Date().toISOString(),
  })
}

/** Coarse lead-source label for GA4/admin. No personal data. */
export function leadSource(attribution = {}) {
  const a = sanitizeAttribution(attribution)
  const source = (a.utm_source || '').toLowerCase()
  const medium = (a.utm_medium || '').toLowerCase()
  const campaign = (a.utm_campaign || '').toLowerCase()
  const host = (a.referrer_host || '').toLowerCase()
  if (campaign.includes('gbp') || source === 'google-business-profile') return 'gbp'
  if (source.includes('justdial') || host.includes('justdial')) return 'justdial'
  if (source.includes('indiamart') || host.includes('indiamart')) return 'indiamart'
  if (a.gclid_present || medium === 'cpc' || medium === 'ppc') return 'paid_search'
  if (source === 'google' || host.includes('google.')) return 'organic_search'
  if (host) return 'referral'
  if (source || medium) return 'campaign'
  return 'direct'
}

/** Human-readable source block appended to the stored inquiry message. */
export function attributionLines(attribution = {}) {
  const a = sanitizeAttribution(attribution)
  const lines = [`Lead source: ${leadSource(a)}`]
  if (a.utm_source) lines.push(`UTM source: ${a.utm_source}`)
  if (a.utm_medium) lines.push(`UTM medium: ${a.utm_medium}`)
  if (a.utm_campaign) lines.push(`UTM campaign: ${a.utm_campaign}`)
  if (a.utm_term) lines.push(`UTM term: ${a.utm_term}`)
  if (a.utm_content) lines.push(`UTM content: ${a.utm_content}`)
  if (a.gclid_present) lines.push('Google click ID: present')
  if (a.fbclid_present) lines.push('Meta click ID: present')
  if (a.referrer_host) lines.push(`Referrer: ${a.referrer_host}`)
  if (a.landing_page) lines.push(`Landing page: ${a.landing_page}`)
  return lines
}

function storage() {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null
  } catch {
    return null
  }
}

/**
 * Capture first-touch attribution once per browser. Later visits keep the
 * original source unless the new landing carries explicit UTM/click IDs,
 * in which case the tagged campaign wins (it is the measurable one).
 */
export function captureAttribution() {
  if (typeof window === 'undefined' || window.location.pathname.startsWith('/admin')) return {}
  const store = storage()
  const current = attributionFromLanding({
    search: window.location.search,
    pathname: window.location.pathname,
    referrer: document.referrer || '',
  })
  let existing = {}
  try {
    existing = sanitizeAttribution(JSON.parse(store?.getItem(STORAGE_KEY) || '{}'))
  } catch {
    existing = {}
  }
  const currentIsTagged = Boolean(current.utm_source || current.gclid_present || current.fbclid_present)
  const chosen = currentIsTagged || !existing.landing_page ? current : existing
  try {
    store?.setItem(STORAGE_KEY, JSON.stringify(chosen))
    window.sessionStorage?.setItem(STORAGE_KEY, JSON.stringify(chosen))
  } catch {
    // Storage may be unavailable (private mode); attribution is best-effort.
  }
  return chosen
}

export function getAttribution() {
  if (typeof window === 'undefined') return {}
  try {
    const raw = window.localStorage?.getItem(STORAGE_KEY) || window.sessionStorage?.getItem(STORAGE_KEY)
    if (raw) return sanitizeAttribution(JSON.parse(raw))
  } catch {
    // fall through to a fresh capture
  }
  return captureAttribution()
}
