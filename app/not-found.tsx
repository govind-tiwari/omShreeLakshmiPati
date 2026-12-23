import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/public/Navbar'
import { Footer } from '@/components/public/ContactFooter'
import { getPublicContent } from '@/lib/content'
import { buildMetadata } from '@/lib/metadata'
import { SITE_NAME } from '@/lib/site'
import { visibleServices } from '@/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: `Page not found | ${SITE_NAME}`,
  description: 'The page you requested does not exist.',
})

export default async function NotFound() {
  const content = await getPublicContent()
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#fff' }}>
      <Navbar />
      <main id="main-content" style={{ flex: 1, padding: '8rem 2rem', textAlign: 'center', minHeight: '60vh' }}>
        <h1 style={{ fontSize: '2rem', color: 'var(--navy)', marginBottom: '1rem' }}>Page not found</h1>
        <p style={{ color: 'var(--steel-ink)', marginBottom: '1.5rem' }}>The page you requested does not exist or has moved.</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/" style={{ display: 'inline-block', padding: '0.5rem 1rem', background: 'var(--amber)', textDecoration: 'none', borderRadius: '4px', color: '#fff', fontWeight: 'bold' }}>
            Go to Home
          </Link>
          <Link href="/blogs" style={{ display: 'inline-block', padding: '0.5rem 1rem', border: '1px solid var(--amber-ink)', textDecoration: 'none', borderRadius: '4px', color: 'var(--amber-ink)', fontWeight: 'bold' }}>
            Read the Blog
          </Link>
        </div>
      </main>
      <Footer company={content.company} services={visibleServices(content.services)} />
    </div>
  )
}
