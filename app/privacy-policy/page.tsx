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
  title: 'Privacy Policy | OSL Waterproofing, Patna',
  description:
    'How OSL Waterproofing Solution & Chemicals, Patna collects and uses enquiry details shared through this website, phone and WhatsApp.',
  path: '/privacy-policy',
})

export default async function PrivacyPolicyPage() {
  const content = await getPublicContent()
  const site = getSiteUrl()
  return (
    <div className="service-page-wrap">
      <Navbar />
      <main className="service-page" id="main-content">
        <BreadcrumbSchema
          items={[
            { name: 'Home', url: `${site}/` },
            { name: 'Privacy Policy', url: `${site}/privacy-policy` },
          ]}
        />
        <header className="service-header">
          <div className="section-lbl">Privacy</div>
          <h1>Privacy Policy</h1>
          <p className="service-lead">
            {SITE_NAME} is a waterproofing contractor based at {BUSINESS_ADDRESS}. This page
            explains what information we collect when you enquire with us and how we use it.
          </p>
        </header>

        <section className="service-section" aria-labelledby="privacy-collect">
          <h2 id="privacy-collect">Information we collect</h2>
          <p>
            When you submit the enquiry form on this website, we collect the details you provide —
            such as your name, phone number, email address (if given), location, the service you
            need and your message. If you call or message us on WhatsApp, we receive your phone
            number and whatever details or photos you choose to share. Our website also uses
            Google Analytics to understand visits in aggregate (pages viewed, approximate location
            and device type); enquiry links may carry campaign parameters (UTM tags) so we know
            which page an enquiry came from.
          </p>
        </section>

        <section className="service-section" aria-labelledby="privacy-use">
          <h2 id="privacy-use">How we use it</h2>
          <p>
            We use your details only to respond to your enquiry, arrange a site inspection,
            prepare a quotation and carry out agreed work. We do not sell your personal
            information. Details are shared only with our own team members who need them to serve
            you, and with service providers that host this website and analytics.
          </p>
        </section>

        <section className="service-section" aria-labelledby="privacy-retention">
          <h2 id="privacy-retention">Retention and your choices</h2>
          <p>
            Enquiry details are kept for as long as needed to handle your enquiry and maintain
            business records. You can ask us to correct or delete your details at any time by
            calling <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> or emailing{' '}
            <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>. Please note that messages
            sent over WhatsApp are also subject to WhatsApp&apos;s own privacy policy.
          </p>
        </section>

        <section className="service-section" aria-labelledby="privacy-contact">
          <h2 id="privacy-contact">Contact</h2>
          <p>
            {SITE_NAME}, {BUSINESS_ADDRESS}. Phone/WhatsApp:{' '}
            <a href={PHONE_TEL}>+91-{PHONE_DISPLAY}</a> (open 24×7). Email:{' '}
            <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>. See also our{' '}
            <Link href="/terms">terms &amp; conditions</Link> and{' '}
            <Link href="/contact">contact page</Link>.
          </p>
        </section>
      </main>
      <Footer company={content.company} services={visibleServices(content.services)} />
    </div>
  )
}
