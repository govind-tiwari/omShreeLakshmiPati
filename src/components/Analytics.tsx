'use client'

import { useEffect, useRef } from 'react'
import Script from 'next/script'
import { usePathname } from 'next/navigation'
import { initAnalytics, track } from '@/utils/analytics'

export default function Analytics() {
  const pathname = usePathname()
  const gaId = process.env.NEXT_PUBLIC_GA_ID
  const isAdmin = pathname?.startsWith('/admin') ?? false
  const enabled = Boolean(gaId) && !isAdmin
  const firstPath = useRef<string | null>(null)

  // Attribution capture must run even when GA4 is not configured, so form
  // leads still carry source data into the admin panel.
  useEffect(() => {
    if (!isAdmin) initAnalytics()
  }, [isAdmin])

  // SPA page_view: gtag('config') covers the initial load; client-side
  // route changes need an explicit event. Skip the first pathname to
  // avoid double-counting the initial pageview.
  useEffect(() => {
    if (!enabled || !pathname) return
    if (firstPath.current === null) {
      firstPath.current = pathname
      return
    }
    if (firstPath.current === pathname) return
    firstPath.current = pathname
    track('page_view', { page_path: pathname, page_title: document.title })
  }, [enabled, pathname])

  if (!enabled || !gaId) return null

  return (
    <>
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || []; window.gtag = window.gtag || function gtag(){window.dataLayer.push(arguments);}; var oslDebug = false; try { if (new URLSearchParams(window.location.search).get('debug_mode') === 'true') { window.sessionStorage.setItem('osl_ga_debug', '1'); } oslDebug = window.sessionStorage.getItem('osl_ga_debug') === '1'; } catch (e) {} window.gtag('js', new Date()); window.gtag('config', ${JSON.stringify(gaId)}, oslDebug ? { debug_mode: true } : {});`}
      </Script>
      <Script
        id="ga4-script"
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
        strategy="afterInteractive"
      />
    </>
  )
}
