import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/public/Navbar'
import { Footer } from '@/components/public/ContactFooter'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import { getPublicContent } from '@/lib/content'
import { buildMetadata } from '@/lib/metadata'
import {
  BUSINESS_ADDRESS,
  BUSINESS_EMAIL,
  PHONE_DISPLAY,
  PHONE_TEL,
  SITE_NAME,
  getSiteUrl,
} from '@/lib/site'
import { visibleServices } from '@/utils/seo'

export const revalidate = 300

export const metadata: Metadata = buildMetadata({
  title: 'Terms & Conditions | OSL Waterproofing, Patna',
  description:
    'Quotation, starting-rate, inspection and warranty terms for OSL Waterproofing Solution & Chemicals, Patna, Bihar.',
  path: '/terms',
})

export default async function TermsPage() {
  const content = await getPublicContent()
  const site = getSiteUrl()
  return (
    <div className="service-page-wrap">
      <Navbar />
      <main className="service-page" id="main-content">
        <BreadcrumbSchema
          items={[
            { name: 'Home', url: `${site}/` },
            { name: 'Terms & Conditions', url: `${site}/terms` },
          ]}
        />
        <header className="service-header">
          <div className="section-lbl">Terms</div>
          <h1>Terms &amp; Conditions</h1>
          <p className="service-lead">
            These terms apply to enquiries, quotations and waterproofing work by {SITE_NAME},{' '}
            {BUSINESS_ADDRESS}. The written quotation for your project is the binding document for
            scope, price and warranty.
          </p>
        </header>

        <section className="service-section" aria-labelledby="terms-rates">
          <h2 id="terms-rates">Starting rates and quotations</h2>
          <p>
            Rates shown on this website are <strong>starting rates</strong> (for example terrace
            waterproofing from ₹35 per sq ft and bathroom waterproofing from ₹45 per sq ft).
            Material and labour are generally included; GST is charged extra as applicable. The
            final price depends on site condition, area, material and treatment method, and is
            confirmed in a written quotation after site inspection. Quotations are valid for 15
            days. Minimum job value depends on the service and location and is confirmed before
            work is scheduled. See the{' '}
            <Link href="/waterproofing-cost-in-patna">waterproofing cost page</Link> for the full
            starting-rate list.
          </p>
        </section>

        <section className="service-section" aria-labelledby="terms-inspection">
          <h2 id="terms-inspection">Site inspection and service area</h2>
          <p>
            Site inspection is free within our primary service area (Patna and nearby areas). We
            serve Bihar, Jharkhand and Uttar Pradesh for suitable project sizes; for distant
            locations, travel, scheduling and minimum job value are discussed and confirmed before
            inspection.
          </p>
        </section>

        <section className="service-section" aria-labelledby="terms-warranty">
          <h2 id="terms-warranty">Warranty</h2>
          <p>
            Eligible projects receive a written warranty. Warranty coverage depends on the service
            and treatment, and its terms are stated in writing before work begins. Warranty
            covers defects in the agreed waterproofing work subject to those written terms; it
            does not cover structural movement, physical damage, misuse, or work outside the
            agreed scope.
          </p>
        </section>

        <section className="service-section" aria-labelledby="terms-website">
          <h2 id="terms-website">Website content</h2>
          <p>
            Guides and rate information on this website are general information to help you
            understand waterproofing options; they are not a substitute for a site inspection of
            your property. Product suitability is confirmed for your specific surface and
            condition before application.
          </p>
        </section>

        <section className="service-section" aria-labelledby="terms-contact">
          <h2 id="terms-contact">Contact</h2>
          <p>
            Questions about these terms: call/WhatsApp <a href={PHONE_TEL}>+91-{PHONE_DISPLAY}</a>{' '}
            (open 24×7) or email <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>. See
            also our <Link href="/privacy-policy">privacy policy</Link>.
          </p>
        </section>
      </main>
      <Footer company={content.company} services={visibleServices(content.services)} />
    </div>
  )
}
