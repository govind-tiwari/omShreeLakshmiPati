import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/public/Navbar'
import { Footer } from '@/components/public/ContactFooter'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import { getPublicContent } from '@/lib/content'
import { buildMetadata } from '@/lib/metadata'
import { SERVICE_PAGES } from '@/lib/services'
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_NUMBER, getSiteUrl, whatsappHref } from '@/lib/site'
import { visibleServices } from '@/utils/seo'
import StickyContactCta from '@/components/public/StickyContactCta'

export const revalidate = 300

export const metadata: Metadata = buildMetadata({
  title: 'Waterproofing Services in Patna & Bihar | OSL',
  description:
    'Terrace, bathroom, basement, wall seepage & tank waterproofing in Patna and Bihar. Compare OSL services, process & materials. Call 7070996655 (24×7).',
  path: '/services',
})

export default async function ServicesPage() {
  const content = await getPublicContent()
  const site = getSiteUrl()
  const services = visibleServices(content.services)
  const breadcrumbs = [
    { name: 'Home', url: `${site}/` },
    { name: 'Services', url: `${site}/services` },
  ]

  return (
    <div className="service-page-wrap">
      <Navbar />
      <main className="service-page" id="main-content">
        <BreadcrumbSchema items={breadcrumbs} />
        <header className="service-header">
          <div className="section-lbl">Our Services</div>
          <h1>Waterproofing Services in Patna, Bihar, Jharkhand &amp; Uttar Pradesh</h1>
          <p className="service-lead">
            Compare our core waterproofing services for homes, apartments, offices and commercial
            buildings. Each service page explains the problem, our process, the materials we use
            and how to request a site inspection.
          </p>
          <div className="service-cta-row">
            <a className="btn btn-primary clickable" href={PHONE_TEL}>Call Now: {PHONE_DISPLAY}</a>
            <a className="btn btn-wa clickable" href={whatsappHref('waterproofing service enquiry')} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
            <a className="btn btn-outline clickable" href="#service-list">Browse Services</a>
            <Link href="/products" className="btn btn-outline clickable">View Products</Link>
            <Link href="/waterproofing-cost-in-patna" className="btn btn-outline clickable">Waterproofing Cost / Rates</Link>
          </div>
        </header>

        <section id="service-list" aria-label="Waterproofing service pages">
          <div className="services-directory-grid">
            {SERVICE_PAGES.map((service, index) => (
              <article className="service-directory-card" key={service.slug}>
                <span className="service-icon" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="service-location">{service.location}</div>
                <h2>{service.name}</h2>
                <p>{service.summary}</p>
                <Link href={`/services/${service.slug}`}>View service details →</Link>
              </article>
            ))}
          </div>
        </section>

        <section className="service-cta-panel" aria-label="Request a waterproofing quote">
          <h2>Not sure which service you need?</h2>
          <p>
            Tell us where the leak or dampness appears. We will discuss the site and recommend the
            right inspection and repair scope.
          </p>
          <div className="service-cta-row">
            <a className="btn btn-primary clickable" href={PHONE_TEL}>Call Now: {PHONE_DISPLAY}</a>
            <a
              className="btn btn-wa clickable"
              href={whatsappHref('waterproofing service enquiry')}
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer company={content.company} services={services} />
      <StickyContactCta context="waterproofing service enquiry" />
    </div>
  )
}
