// Google Analytics 4. Loads only when VITE_GA_ID (the owner's GA4 measurement ID, "G-…") is set at build time,
// so builds without it send nothing. Events carry no personal data (no name, phone or email).
const GA_ID = import.meta.env.VITE_GA_ID

export function track(name, params = {}) {
  window.gtag?.('event', name, params)
}

export function initAnalytics() {
  // The admin panel is the owner's own use, not visitor traffic.
  if (!GA_ID || window.location.pathname.startsWith('/admin')) return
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
    const link = e.target.closest?.('a[href^="tel:"], a[href*="wa.me/"]')
    if (!link || link.closest('.admin-layout')) return
    track(link.href.startsWith('tel:') ? 'click_to_call' : 'click_whatsapp', { page_path: window.location.pathname })
  })
}
