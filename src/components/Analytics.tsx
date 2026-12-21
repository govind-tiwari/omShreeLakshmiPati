'use client'

import { useEffect } from 'react'
import Script from 'next/script'
import { usePathname } from 'next/navigation'
import { initAnalytics } from '@/utils/analytics'

export default function Analytics() {
  const pathname = usePathname()
  const gaId = process.env.NEXT_PUBLIC_GA_ID
  const isAdmin = pathname?.startsWith('/admin') ?? false
  const enabled = Boolean(gaId) && !isAdmin

  useEffect(() => {
    if (enabled) initAnalytics()
  }, [enabled])

  if (!enabled || !gaId) return null

  return (
    <>
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || []; window.gtag = window.gtag || function gtag(){window.dataLayer.push(arguments);}; window.gtag('js', new Date()); window.gtag('config', ${JSON.stringify(gaId)});`}
      </Script>
      <Script
        id="ga4-script"
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
        strategy="afterInteractive"
      />
    </>
  )
}
