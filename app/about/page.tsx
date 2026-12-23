import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/public/Navbar'
import { Footer } from '@/components/public/ContactFooter'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import { getPublicContent } from '@/lib/content'
import { buildMetadata } from '@/lib/metadata'
import { SERVICE_PAGES } from '@/lib/services'
import {
  BUSINESS_ADDRESS,
  BUSINESS_EMAIL,
  BUSINESS_HOURS,
  PHONE_DISPLAY,
  PHONE_TEL,
  SITE_NAME,
  WHATSAPP_NUMBER,
  whatsappHref,
  getSiteUrl,
} from '@/lib/site'
import { visibleServices } from '@/utils/seo'

export const revalidate = 300

export const metadata: Metadata = buildMetadata({
  title: 'About OSL Waterproofing in Patna, Bihar | OSL Waterproofing',
  description:
    'About OSL Waterproofing Solution & Chemicals, a Patna-based waterproofing contractor serving Bihar, Jharkhand and UP. Services, address, hours and contact.',
  path: '/about',
})

export default async function AboutPage() {
  const content = await getPublicContent()
  const { company } = content
  const site = getSiteUrl()
  const breadcrumbs = [
    { name: 'Home', url: `${site}/` },
    { name: 'About', url: `${site}/about` },
  ]

  return (
    <div className="service-page-wrap">
      <Navbar />
      <main className="service-page" id="main-content">
        <BreadcrumbSchema items={breadcrumbs} />
        <header className="service-header">
          <div className="section-lbl">About Us</div>
          <h1>About {SITE_NAME}</h1>
          <p className="service-lead">
            {company.about ||
              'OSL Waterproofing Solution & Chemicals is a waterproofing contractor based in Patna, Bihar, providing roof and terrace waterproofing, bathroom and toilet waterproofing, basement, foundation and expansion joint waterproofing, injection grouting and leakage repair for homes, apartments, commercial and industrial buildings across Bihar, Jharkhand and Uttar Pradesh.'}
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
            <Link href="/contact" className="btn btn-outline clickable">
              Contact Us
            </Link>
          </div>
        </header>

        {(company.vision || company.mission) && (
          <section aria-label="Our vision and mission">
            {company.vision && (
              <>
                <h2>Our Vision</h2>
                <p className="service-lead">{company.vision}</p>
              </>
            )}
            {company.mission && (
              <>
                <h2>Our Mission</h2>
                <p className="service-lead">{company.mission}</p>
              </>
            )}
          </section>
        )}

        <section aria-label="Waterproofing services">
          <h2>What We Do</h2>
          <p className="service-lead">
            We inspect the site first, explain the repair options and the materials we plan to
            use, and share a clear scope before work begins. Explore our services:
          </p>
          <ul>
            {SERVICE_PAGES.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`}>
                  {service.name} — {service.location}
                </Link>
              </li>
            ))}
          </ul>
          <p className="service-lead">
            We also supply waterproofing chemicals and construction materials. See our{' '}
            <Link href="/products">waterproofing products</Link> and{' '}
            <Link href="/projects">recent projects</Link>.
          </p>
        </section>

        <section aria-label="Business details">
          <h2>Visit or Contact Us</h2>
          <p className="service-lead">
            <strong>{SITE_NAME}</strong>
            <br />
            {company.address || BUSINESS_ADDRESS}
            <br />
            Phone:{' '}
            <a href={PHONE_TEL}>+91-{PHONE_DISPLAY}</a>
            <br />
            Email:{' '}
            <a href={`mailto:${company.email || BUSINESS_EMAIL}`}>
              {company.email || BUSINESS_EMAIL}
            </a>
            <br />
            Hours: {BUSINESS_HOURS}
          </p>
        </section>
      </main>
      <Footer company={company} services={visibleServices(content.services)} />
    </div>
  )
}
