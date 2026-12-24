// Google Analytics 4 loads only when NEXT_PUBLIC_GA_ID is set at build time.
// Events carry no personal data (no name, phone, email or message text).
// Business phone numbers are public; we still send only primary/secondary.
import { captureAttribution } from './attribution.js'

const GA_ID = process.env.NEXT_PUBLIC_GA_ID
let listenerAttached = false

function isGaDebugEnabled() {
  try {
    if (new URLSearchParams(window.location.search).get('debug_mode') === 'true') {
      window.sessionStorage.setItem('osl_ga_debug', '1')
    }
    return window.sessionStorage.getItem('osl_ga_debug') === '1'
  } catch {
    return false
  }
}

export function track(name, params = {}) {
  if (typeof window === 'undefined') return
  const eventParams = isGaDebugEnabled() ? { ...params, debug_mode: true } : params
  window.gtag?.('event', name, eventParams)
}

const PRIMARY_DIGITS = '7070996655'
const SECONDARY_DIGITS = '8521703311'

function phoneNumberType(href) {
  const digits = String(href || '').replace(/\D/g, '')
  if (digits.endsWith(PRIMARY_DIGITS)) return 'primary'
  if (digits.endsWith(SECONDARY_DIGITS)) return 'secondary'
  return 'other'
}

function serviceSlug(pathname, link) {
  const explicit = link?.dataset?.analyticsService
  if (explicit) return explicit.slice(0, 80)
  const match = String(pathname || '').match(/^\/services\/([^/]+)/)
  return match ? decodeURIComponent(match[1]).slice(0, 80) : undefined
}

function linkLocation(link) {
  const explicit = link?.dataset?.analyticsLocation
  if (explicit) return explicit.slice(0, 40)
  if (link.closest('.navbar')) return 'navbar'
  if (link.closest('.hero')) return 'hero'
  if (link.closest('footer, .footer')) return 'footer'
  if (link.closest('#contact, .contact-info, .contact-grid')) return 'contact'
  if (link.closest('.service-header')) return 'service_header'
  if (link.closest('article, .blog-content, .post-content')) return 'in_copy'
  if (link.closest('main')) return 'page_body'
  return 'other'
}

export function initAnalytics() {
  if (typeof window === 'undefined' || window.location.pathname.startsWith('/admin')) return
  // Attribution capture runs even if GA4 is not configured, so form leads
  // still carry their source into the admin panel.
  captureAttribution()
  if (!GA_ID) return
  window.dataLayer = window.dataLayer || []
  window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments) }

  if (listenerAttached) return
  listenerAttached = true

  // One listener covers every call, WhatsApp, email and Google review link, including
  // links inside post text.
  document.addEventListener('click', (e) => {
    const target = e.target
    const link = target instanceof Element
      ? target.closest('a[href^="tel:"], a[href*="wa.me/"], a[href^="mailto:"], a[href*="g.page/r/"]')
      : null
    if (!link || link.closest('.admin-layout')) return
    const page_path = window.location.pathname
    const base = { page_path, link_location: linkLocation(link) }
    const slug = serviceSlug(page_path, link)
    if (slug) base.service_slug = slug
    if (link.href.includes('g.page/r/')) {
      track('review_click', { ...base, placement: base.link_location })
    } else if (link.href.startsWith('tel:')) {
      track('phone_click', { ...base, phone_number_type: phoneNumberType(link.href) })
    } else if (link.href.startsWith('mailto:')) {
      track('email_click', base)
    } else {
      let prefilled = false
      try {
        prefilled = Boolean(new URL(link.href).searchParams.get('text'))
      } catch {
        prefilled = link.href.includes('text=')
      }
      track('whatsapp_click', { ...base, phone_number_type: phoneNumberType(link.href), prefilled })
    }
  })
}
