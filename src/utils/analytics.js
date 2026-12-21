// Google Analytics 4 loads only when NEXT_PUBLIC_GA_ID is set at build time.
// Events carry no personal data (no name, phone or email).
const GA_ID = process.env.NEXT_PUBLIC_GA_ID

export function track(name, params = {}) {
  if (typeof window === 'undefined') return
  window.gtag?.('event', name, params)
}

export function initAnalytics() {
  // The admin panel is the owner's own use, not visitor traffic.
  if (typeof window === 'undefined' || !GA_ID || window.location.pathname.startsWith('/admin')) return
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID)
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`
  document.head.appendChild(script)

  // One listener covers every call and WhatsApp link, including links inside post text.
  document.addEventListener('click', (e) => {
    const target = e.target
    const link = target instanceof Element ? target.closest('a[href^="tel:"], a[href*="wa.me/"]') : null
    if (!link || link.closest('.admin-layout')) return
    track(link.href.startsWith('tel:') ? 'click_to_call' : 'click_whatsapp', { page_path: window.location.pathname })
  })
}
