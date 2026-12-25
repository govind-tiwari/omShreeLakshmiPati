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
  LUCKNOW_BRANCH_ADDRESS,
  LUCKNOW_BRANCH_LANDMARKS,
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

        <section aria-label="How OSL works">
          <h2>How We Work</h2>
          <p className="service-lead">
            OSL Waterproofing Solution &amp; Chemicals Patna based hai aur 2014 se waterproofing
            kaam kar raha hai. Pehle site inspection me leakage ya seepage ka kaaran, area aur
            surface condition check hoti hai. Phir treatment scope, material, extra kaam aur
            exclusions clear karke written quotation diya jata hai. Quotation 15 din valid rehta
            hai. Eligible projects par agreed work ke liye written warranty di jati hai; warranty
            service, treatment aur written terms par depend karti hai.
          </p>
          <p className="service-lead">
            Starting rates wall seepage ₹30, terrace/chhat ₹35, water tank ₹40, bathroom ₹45,
            basement ₹60 aur brick-bat coba ₹85 per sq ft hain. Expansion joint aur injection
            grouting ₹100 per running ft se shuru hote hain. Material aur labour aam taur par
            shamil hote hain, GST extra lagta hai, aur final price inspection ke baad tay hoti hai.
            Poori jankari ke liye <Link href="/waterproofing-cost-in-patna">rate list</Link> dekhein.
          </p>
        </section>

        <section aria-label="Service area">
          <h2>Where We Work</h2>
          <p className="service-lead">
            Patna aur aas-paas hamara primary service area hai, jahan site inspection free hai.
            Bihar, Jharkhand aur Uttar Pradesh ke sabhi districts me suitable project size par
            kaam liya jata hai; door ke locations par minimum job value aur schedule pehle phone
            par confirm hota hai. Calls aur WhatsApp 24×7 available hain.
          </p>
          <ul>
            <li><Link href="/waterproofing-services-in-bihar">Waterproofing services in Bihar — all 38 districts</Link></li>
            <li><Link href="/waterproofing-services-in-jharkhand">Waterproofing services in Jharkhand — all 24 districts</Link></li>
            <li><Link href="/waterproofing-services-in-uttar-pradesh">Waterproofing services in Uttar Pradesh — all 75 districts</Link></li>
          </ul>
        </section>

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

        <section aria-label="Who publishes this website">
          <h2>Who, How and Why We Publish</h2>
          <p className="service-lead">
            This website and its guides are published by OSL Waterproofing Solution &amp; Chemicals.
            Rates shown are owner-confirmed starting rates, not final bills. Guides explain how to
            identify a leakage source, what to check before buying material, and which questions to
            ask before accepting a quotation. Project details are published only with confirmed
            problem, treatment, area and customer permission; see our{' '}
            <Link href="/projects">Lucknow bathroom case study</Link>.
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
            <br />
            <br />
            <strong>Lucknow branch</strong>
            <br />
            {LUCKNOW_BRANCH_ADDRESS}
            <br />
            {LUCKNOW_BRANCH_LANDMARKS}
          </p>
        </section>
      </main>
      <Footer company={company} services={visibleServices(content.services)} />
    </div>
  )
}
