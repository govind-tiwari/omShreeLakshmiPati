import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/public/Navbar'
import { Footer } from '@/components/public/ContactFooter'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import FAQSchema, { FAQSection } from '@/components/seo/FAQSchema'
import { getPublicContent } from '@/lib/content'
import { COST_RATES } from '@/lib/cost-rates'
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
  const faqs = [
    {
      question: 'Waterproofing ka starting rate kitna hai?',
      answer:
        'Owner-confirmed starting rates: wall seepage ₹30, terrace/chhat ₹35, water tank ₹40, bathroom ₹45, basement ₹60 aur brick-bat coba ₹85 per sq ft. Expansion joint aur injection grouting ₹100 per running ft se shuru hote hain. Final quote site inspection ke baad milta hai.',
    },
    {
      question: 'Kya rate me material aur labour shamil hain?',
      answer:
        'Rates me material aur labour aam taur par shamil hote hain. GST extra lagta hai, jaisa applicable ho. Extra kaam ho to quotation me pehle clear kiya jata hai.',
    },
    {
      question: 'Site inspection free hai kya?',
      answer:
        'Patna aur aas-paas ke primary service area me site inspection free hai. Door ke districts me suitable project size, minimum job value aur schedule pehle phone par confirm hota hai.',
    },
    {
      question: 'Quotation aur warranty ke terms kya hain?',
      answer:
        'Quotation 15 din valid rehta hai. Eligible projects par agreed work ke liye written warranty di jati hai; warranty service/treatment aur written terms par depend karti hai.',
    },
    {
      question: 'OSL kin areas me waterproofing karta hai?',
      answer:
        'OSL Patna based hai aur Bihar, Jharkhand aur Uttar Pradesh ke sabhi districts me suitable project size par kaam karta hai. Call/WhatsApp 7070996655 par apna area aur kaam batayein.',
    },
  ]

  return (
    <div className="service-page-wrap">
      <Navbar />
      <main className="service-page" id="main-content">
        <BreadcrumbSchema items={breadcrumbs} />
        <FAQSchema items={faqs} />
        <header className="service-header">
          <div className="section-lbl">Our Services</div>
          <h1>Waterproofing Services in Patna, Bihar, Jharkhand &amp; Uttar Pradesh</h1>
          <p className="service-lead">
            OSL Waterproofing Solution &amp; Chemicals Patna based hai (since 2014), Lucknow branch ke saath, aur terrace,
            bathroom, basement, wall seepage, water tank, expansion joint, injection grouting aur
            brick-bat coba ka kaam karta hai. Starting rates ₹30 per sq ft se hain; material aur
            labour aam taur par shamil, GST extra. Patna aur aas-paas inspection free hai, aur
            Bihar, Jharkhand aur Uttar Pradesh me suitable project size par service milti hai.
            Call/WhatsApp {PHONE_DISPLAY}, open 24×7.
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
            {SERVICE_PAGES.map((service, index) => {
              const rate = COST_RATES.find((item) => item.serviceHref === `/services/${service.slug}`)
              const location =
                service.slug === 'basement-waterproofing-jharkhand'
                  ? 'Patna, Bihar, Jharkhand & Uttar Pradesh'
                  : service.location
              return (
                <article className="service-directory-card" key={service.slug}>
                  <span className="service-icon" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="service-location">{location}</div>
                  <h2>{service.name}</h2>
                  <p>{service.summary}</p>
                  {rate ? <p><strong>Starting rate: {rate.unitLabel}</strong></p> : null}
                  <Link href={`/services/${service.slug}`}>
                    {service.name} in {location} — process, rates and enquiry →
                  </Link>
                </article>
              )
            })}
            <article className="service-directory-card">
              <span className="service-icon" aria-hidden="true">
                {String(SERVICE_PAGES.length + 1).padStart(2, '0')}
              </span>
              <div className="service-location">Patna, Bihar, Jharkhand &amp; Uttar Pradesh</div>
              <h2>Brick-Bat Coba Waterproofing</h2>
              <p>
                Terrace par slope aur waterproofing layer ke liye brick-bat coba, site condition
                aur thickness ke hisaab se final quote ke saath.
              </p>
              <p><strong>Starting rate: ₹85 per sq ft</strong></p>
              <Link href="/waterproofing-cost-in-patna#service-cost-heading">
                Brick-bat coba waterproofing cost and rate details →
              </Link>
            </article>
          </div>
        </section>

        <section className="service-section" aria-labelledby="service-process-heading">
          <h2 id="service-process-heading">Waterproofing Kaam Kaise Hota Hai?</h2>
          <ol>
            <li><strong>Inspection:</strong> leakage/seepage ka kaaran, area aur surface condition check hoti hai.</li>
            <li><strong>Scope clear:</strong> treatment, material, extra kaam aur exclusions pehle bataye jate hain.</li>
            <li><strong>Written quotation:</strong> final quote inspection ke baad milta hai aur 15 din valid rehta hai.</li>
            <li><strong>Work aur warranty:</strong> agreed scope par kaam hota hai; eligible projects par written warranty terms diye jate hain.</li>
          </ol>
          <p>
            Poori rate list aur starting estimate ke liye{' '}
            <Link href="/waterproofing-cost-in-patna">waterproofing cost in Patna</Link> dekhein.
            Quote compare karne se pehle{' '}
            <Link href="/blog/waterproofing-quote-compare-kaise-karein">
              waterproofing quote compare checklist
            </Link>{' '}
            bhi padhein.
          </p>
        </section>

        <FAQSection items={faqs} />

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
