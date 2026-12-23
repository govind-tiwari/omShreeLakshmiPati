import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/public/Navbar'
import { Footer } from '@/components/public/ContactFooter'
import CostEstimator from '@/components/public/CostEstimator'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import FAQSchema from '@/components/seo/FAQSchema'
import { getPublicContent } from '@/lib/content'
import { COST_FAQS, COST_RATES } from '@/lib/cost-rates'
import { buildMetadata } from '@/lib/metadata'
import { PHONE_DISPLAY, PHONE_TEL, getSiteUrl, whatsappHref } from '@/lib/site'
import { visibleServices } from '@/utils/seo'

export const revalidate = 300

export const metadata: Metadata = buildMetadata({
  title: 'Waterproofing Cost in Patna — Rate per Sq Ft | OSL',
  description:
    'Waterproofing cost in Patna: terrace ₹35, bathroom ₹45, basement ₹60 per sq ft se shuru. Material+labour included, GST extra, free inspection. Call/WhatsApp 7070996655.',
  path: '/waterproofing-cost-in-patna',
})

export default async function WaterproofingCostPage() {
  const content = await getPublicContent()
  const site = getSiteUrl()
  const breadcrumbs = [
    { name: 'Home', url: `${site}/` },
    { name: 'Waterproofing Cost in Patna', url: `${site}/waterproofing-cost-in-patna` },
  ]

  return (
    <div className="service-page-wrap">
      <Navbar />
      <main className="service-page" id="main-content">
        <BreadcrumbSchema items={breadcrumbs} />
        <FAQSchema items={COST_FAQS} />
        <header className="service-header">
          <div className="section-lbl">Rate List</div>
          <h1>Waterproofing Cost in Patna — Rate per Sq Ft</h1>
          <p className="service-lead">
            Patna me waterproofing ka kharcha service aur area par depend karta hai. Neeche OSL
            Waterproofing ke owner-confirmed <strong>starting rates</strong> diye gaye hain:
            terrace/chhat ₹35, bathroom ₹45, basement ₹60 per sq ft se shuru. Rates me material
            aur labour aam taur par shamil hote hain, GST extra lagta hai, aur Patna &amp;
            aas-paas me site inspection free hai. Final quotation inspection ke baad milta hai aur
            15 din valid rehta hai.
          </p>
          <div className="service-cta-row">
            <a className="btn btn-primary clickable" href={PHONE_TEL}>
              Call Now: {PHONE_DISPLAY}
            </a>
            <a
              className="btn btn-wa clickable"
              href={whatsappHref('waterproofing cost enquiry in Patna')}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp par rate puchein
            </a>
          </div>
        </header>

        <section className="service-section" aria-labelledby="rate-table-heading">
          <h2 id="rate-table-heading">Waterproofing Price List — Patna</h2>
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Starting rate</th>
                  <th>Unit</th>
                </tr>
              </thead>
              <tbody>
                {COST_RATES.map((rate) => (
                  <tr key={rate.slug}>
                    <td>
                      <strong>{rate.service}</strong>
                      <br />
                      {rate.hindi}
                    </td>
                    <td>₹{rate.rate} se shuru</td>
                    <td>per {rate.unit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Ye sab <strong>starting rates</strong> hain. Final price site condition, area,
            material aur treatment method par depend karti hai. Minimum job value service aur
            location ke hisaab se tay hoti hai.
          </p>
        </section>

        <section className="service-section" aria-labelledby="estimator-heading">
          <h2 id="estimator-heading">Waterproofing Cost Calculator — Starting Estimate</h2>
          <p>
            Service aur area chunein, shuruaati estimate turant dekhein. Ye calculator sirf
            starting rate se estimate deta hai; sahi quotation free site inspection ke baad hi
            milega.
          </p>
          <CostEstimator />
        </section>

        <section className="service-section" aria-labelledby="service-cost-heading">
          <h2 id="service-cost-heading">Service-wise Waterproofing Cost in Patna</h2>
          {COST_RATES.map((rate) => (
            <article key={rate.slug} style={{ marginBottom: '1.5rem' }}>
              <h3>
                {rate.service} cost — {rate.unitLabel} se shuru
              </h3>
              <p>{rate.note}</p>
              {rate.serviceHref ? (
                <p>
                  <Link href={rate.serviceHref}>{rate.service} ki poori jankari dekhein →</Link>
                </p>
              ) : null}
            </article>
          ))}
        </section>

        <section className="service-section" aria-labelledby="terms-heading">
          <h2 id="terms-heading">Rate Terms — Pehle Samajh Lein</h2>
          <ul>
            <li>Upar diye gaye rates starting rates hain, final bill nahi.</li>
            <li>Material aur labour aam taur par rate me shamil hote hain; GST extra, jaisa applicable ho.</li>
            <li>Patna aur aas-paas ke primary area me site inspection free hai.</li>
            <li>Final quotation site inspection ke baad diya jata hai aur 15 din valid rehta hai.</li>
            <li>Price site condition, area, material aur treatment method par depend karti hai.</li>
            <li>Minimum job value service aur location par depend karti hai; door ke shehron ke liye pehle discuss hota hai.</li>
          </ul>
          <p>
            Apne kaam ka sahi rate jaanne ke liye call/WhatsApp{' '}
            <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> karein ya{' '}
            <Link href="/services">hamari services</Link> dekhein.
          </p>
        </section>

        <section className="service-section" aria-labelledby="cost-faq-heading">
          <h2 id="cost-faq-heading">Waterproofing Cost — Aam Sawal</h2>
          <div className="faq-list">
            {COST_FAQS.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer company={content.company} services={visibleServices(content.services)} />
    </div>
  )
}
