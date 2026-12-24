import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/public/Navbar'
import { Contact, Footer } from '@/components/public/ContactFooter'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import { getPublicContent } from '@/lib/content'
import { buildMetadata } from '@/lib/metadata'
import {
  BUSINESS_ADDRESS,
  BUSINESS_EMAIL,
  BUSINESS_HOURS,
  GOOGLE_REVIEW_URL,
  LUCKNOW_BRANCH_ADDRESS,
  LUCKNOW_BRANCH_LANDMARKS,
  LUCKNOW_BRANCH_PATH,
  PHONE_DISPLAY,
  PHONE_TEL,
  SECONDARY_PHONE_DISPLAY,
  SECONDARY_PHONE_TEL,
  SITE_NAME,
  WHATSAPP_NUMBER,
  whatsappHref,
  getSiteUrl,
} from '@/lib/site'
import { visibleServices } from '@/utils/seo'

export const revalidate = 300

export const metadata: Metadata = buildMetadata({
  title: 'Contact OSL Waterproofing in Patna & Lucknow | Call 7070996655',
  description:
    'Contact OSL Waterproofing Solution & Chemicals in Patna and at our Lucknow branch for waterproofing inspection and quotes. Call +91-7070996655, open 24 hours.',
  path: '/contact',
})

export default async function ContactPage() {
  const content = await getPublicContent()
  const { company } = content
  const site = getSiteUrl()
  const breadcrumbs = [
    { name: 'Home', url: `${site}/` },
    { name: 'Contact', url: `${site}/contact` },
  ]

  return (
    <div className="service-page-wrap">
      <Navbar />
      <main className="service-page" id="main-content">
        <BreadcrumbSchema items={breadcrumbs} />
        <header className="service-header">
          <div className="section-lbl">Contact Us</div>
          <h1>Contact {SITE_NAME} in Patna &amp; Lucknow</h1>
          <p className="service-lead">
            Call or WhatsApp us with your property location and the leakage or seepage problem you
            see. We will discuss the site, arrange an inspection and share a clear scope and
            quote. You can also send the enquiry form below.
          </p>
          <p className="service-lead">
            <strong>{SITE_NAME}</strong>
            <br />
            {company.address || BUSINESS_ADDRESS}
            <br />
            Phone: <a href={PHONE_TEL}>+91-{PHONE_DISPLAY}</a>
            {' · '}
            <a href={SECONDARY_PHONE_TEL}>{SECONDARY_PHONE_DISPLAY}</a>
            <br />
            Email:{' '}
            <a href={`mailto:${company.email || BUSINESS_EMAIL}`}>
              {company.email || BUSINESS_EMAIL}
            </a>
            <br />
            Hours: {BUSINESS_HOURS}
          </p>
          <p className="service-lead" id="lucknow-branch">
            <strong>Lucknow branch</strong>
            <br />
            {LUCKNOW_BRANCH_ADDRESS}
            <br />
            Phone: <a href={PHONE_TEL}>+91-{PHONE_DISPLAY}</a>
            <br />
            Hours: {BUSINESS_HOURS}
            <br />
            {LUCKNOW_BRANCH_LANDMARKS}
            <br />
            <Link href={LUCKNOW_BRANCH_PATH}>Waterproofing services in Lucknow</Link>
          </p>
          <div className="service-cta-row">
            <a className="btn btn-primary clickable" href={PHONE_TEL}>
              Call Now: {PHONE_DISPLAY}
            </a>
            <a
              className="btn btn-wa clickable"
              href={whatsappHref('waterproofing enquiry')}
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp
            </a>
            <Link href="/services" className="btn btn-outline clickable">
              View Services
            </Link>
            <a
              className="btn btn-outline clickable"
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-location="contact"
            >
              Review us on Google
            </a>
          </div>
        </header>
      </main>
      <Contact company={company} services={content.services} />
      <Footer company={company} services={visibleServices(content.services)} />
    </div>
  )
}
