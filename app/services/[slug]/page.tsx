import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navbar from '@/components/public/Navbar'
import { Footer } from '@/components/public/ContactFooter'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import FAQSchema from '@/components/seo/FAQSchema'
import ServiceSchema from '@/components/seo/ServiceSchema'
import { getPublicContent, getPublishedBlogs } from '@/lib/content'
import { buildMetadata } from '@/lib/metadata'
import {
  SERVICE_FAQS,
  SERVICE_PAGES,
  getServicePage,
  relatedBlogsForService,
  type ServiceLanding,
} from '@/lib/services'
import { COST_RATES } from '@/lib/cost-rates'
import { PHONE_DISPLAY, PHONE_TEL, SITE_NAME, WHATSAPP_NUMBER, getSiteUrl } from '@/lib/site'
import StickyContactCta from '@/components/public/StickyContactCta'
import type { Testimonial } from '@/lib/types'
import { blogHeading, blogPath, visibleServices } from '@/utils/seo'
import { SERVICE_AREA_SERVED } from '@/utils/structured-data'

export const revalidate = 300
export const dynamicParams = false

type Props = {
  params: Promise<{ slug: string }>
}

function pickTestimonial(
  testimonials: Testimonial[],
  service: ServiceLanding,
): Testimonial | undefined {
  const available = testimonials.filter((item) => item.text?.trim())
  const matched = available.find((item) => {
    const text = `${item.text} ${item.role ?? ''}`.toLowerCase()
    return service.testimonialKeywords.some((keyword) => text.includes(keyword))
  })
  return matched ?? available[0]
}

export function generateStaticParams() {
  return SERVICE_PAGES.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = getServicePage(slug)

  if (!service) {
    return buildMetadata({
      title: `Service not found | ${SITE_NAME}`,
      description: 'The waterproofing service page you requested does not exist.',
      robots: { index: false, follow: false },
    })
  }

  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  })
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const service = getServicePage(slug)

  if (!service) notFound()

  const content = await getPublicContent()
  const site = getSiteUrl()
  const testimonial = pickTestimonial(content.testimonials, service)
  const relatedGuides = relatedBlogsForService(service, getPublishedBlogs(content))
  const otherServices = SERVICE_PAGES.filter((item) => item.slug !== service.slug)
  const faqs = SERVICE_FAQS[service.slug] ?? []
  const rate = COST_RATES.find((r) => r.serviceHref === `/services/${service.slug}`)
  const breadcrumbs = [
    { name: 'Home', url: `${site}/` },
    { name: 'Services', url: `${site}/services` },
    { name: service.breadcrumbName, url: `${site}/services/${service.slug}` },
  ]
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello OSL Waterproofing, I need help with ${service.name.toLowerCase()} in ${service.location}.`,
  )}`

  return (
    <div className="service-page-wrap">
      <Navbar />
      <main className="service-page" id="main-content">
        <BreadcrumbSchema items={breadcrumbs} />
        <ServiceSchema
          name={service.h1}
          serviceType={service.serviceType}
          description={`${service.summary} ${service.description[0]}`}
          url={`${site}/services/${service.slug}`}
          siteUrl={site}
          areaServed={SERVICE_AREA_SERVED}
          providerName={content.company.name}
          providerTelephone={content.company.phone1 || PHONE_DISPLAY}
          startingRate={rate ? { price: rate.rate, unit: rate.unit } : undefined}
        />
        <article className="service-article">
          <header className="service-header">
            <div className="section-lbl">{service.serviceType}</div>
            <h1>{service.h1}</h1>
            <p className="service-lead">{service.summary}</p>
            <div className="service-cta-row">
              <a className="btn btn-primary clickable" href={PHONE_TEL}>
                {`Call Now: ${PHONE_DISPLAY}`}
              </a>
              <a
                className="btn btn-wa clickable"
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp Us
              </a>
            </div>
          </header>

          <section className="service-section" aria-labelledby="service-details-heading">
            <h2 id="service-details-heading">What this service covers</h2>
            {service.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>

          {rate ? (
            <section className="service-section" aria-labelledby="service-rate-heading">
              <h2 id="service-rate-heading">{service.name} cost — starting rate</h2>
              <p><strong>{rate.unitLabel}</strong> ({rate.hindi}). {rate.note}</p>
              <p>Starting rate only; material and labour generally included, GST extra. Final quote after free site inspection in Patna &amp; nearby, valid 15 days. <Link href="/waterproofing-cost-in-patna">See full rate list and estimator</Link> or call/WhatsApp {PHONE_DISPLAY} (open 24×7).</p>
            </section>
          ) : null}

          <section className="service-section" aria-labelledby="service-causes-heading">
            <h2 id="service-causes-heading">Common causes we find on site</h2>
            <ul className="service-materials">
              {service.commonCauses.map((cause) => <li key={cause}>{cause}</li>)}
            </ul>
          </section>

          <section className="service-section" aria-labelledby="service-inspection-heading">
            <h2 id="service-inspection-heading">How we inspect and diagnose the problem</h2>
            <ul className="service-materials">
              {service.inspection.map((step) => <li key={step}>{step}</li>)}
            </ul>
          </section>

          <section className="service-section" aria-labelledby="service-materials-heading">
            <h2 id="service-materials-heading">Materials we use</h2>
            <ul className="service-materials">
              {service.materials.map((material) => (
                <li key={material.name}>
                  <strong>{material.name}</strong> — {material.use}
                </li>
              ))}
            </ul>
          </section>

          <section className="service-section" aria-labelledby="service-process-heading">
            <h2 id="service-process-heading">Our waterproofing process</h2>
            <ol className="service-process">
              {service.process.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </section>

          <section className="service-section" aria-labelledby="service-maintenance-heading">
            <h2 id="service-maintenance-heading">Maintenance advice after waterproofing</h2>
            <ul className="service-materials">
              {service.maintenance.map((tip) => <li key={tip}>{tip}</li>)}
            </ul>
          </section>

          <section className="service-section" aria-labelledby="service-property-types-heading">
            <h2 id="service-property-types-heading">Property types we work with</h2>
            <ul className="service-materials">
              {service.propertyTypes.map((type) => <li key={type}>{type}</li>)}
            </ul>
          </section>

          {testimonial ? (
            <figure className="service-testimonial">
              {testimonial.rating ? (
                <div className="testi-stars" aria-hidden="true">
                  {'★'.repeat(Math.max(1, Math.min(5, Math.round(testimonial.rating))))}
                </div>
              ) : null}
              <blockquote>“{testimonial.text}”</blockquote>
              <figcaption>
                {testimonial.name}{testimonial.role ? ` — ${testimonial.role}` : ''}
              </figcaption>
            </figure>
          ) : null}

          <section className="service-cta-panel" aria-label="Contact OSL Waterproofing">
            <h2>Need help with {service.name.toLowerCase()}?</h2>
            <p>
              Call or WhatsApp our Patna team with the property location and the problem you see.
              We will discuss the site, arrange an inspection and share a clear scope and quote.
            </p>
            <div className="service-cta-row">
              <a className="btn btn-primary clickable" href={PHONE_TEL}>
                {`Call Now: ${PHONE_DISPLAY}`}
              </a>
              <a
                className="btn btn-wa clickable"
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
              >
                Chat on WhatsApp
              </a>
              <Link href="/products" className="btn btn-outline clickable">
                View Waterproofing Products
              </Link>
            </div>
          </section>

          {relatedGuides.length > 0 ? (
            <nav className="service-section" aria-label="Related waterproofing guides">
              <h2>Related waterproofing guides</h2>
              <ul className="service-links">
                {relatedGuides.map((blog) => (
                  <li key={blog.id}>
                    <Link href={blogPath(blog.slug)}>{blogHeading(blog)}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}

          <nav className="service-section" aria-label="Cost, guides and service areas">
            <h2>Rates, guides &amp; service areas</h2>
            <ul className="service-links">
              <li><Link href="/waterproofing-cost-in-patna">Waterproofing cost in Patna — rate per sq ft</Link></li>
              <li><Link href="/blog/chhat-se-paani-tapak-raha-hai-pehle-kya-karein">Chhat se paani tapak raha hai — pehle kya karein?</Link></li>
              <li><Link href="/blog/deewar-me-seelan-ka-ilaaj-kaaran-aur-treatment">Deewar me seelan ka ilaaj</Link></li>
              <li><Link href="/blog/bathroom-leakage-band-kaise-kare-bina-tiles-tode">Bathroom leakage bina tiles tode</Link></li>
              <li><Link href="/waterproofing-services-in-bihar">Waterproofing services in Bihar — all districts</Link></li>
              <li><Link href="/waterproofing-services-in-jharkhand">Waterproofing services in Jharkhand</Link></li>
              <li><Link href="/waterproofing-services-in-uttar-pradesh">Waterproofing services in Uttar Pradesh</Link></li>
              <li><Link href="/products">Waterproofing chemicals in Patna</Link></li>
            </ul>
          </nav>

          <nav className="service-section" aria-label="Other waterproofing services">
            <h2>Other waterproofing services</h2>
            <ul className="service-links">
              {otherServices.map((other) => (
                <li key={other.slug}>
                  <Link href={`/services/${other.slug}`}>
                    {other.name} in {other.location}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services">View all waterproofing services</Link>
              </li>
            </ul>
          </nav>

          {faqs.length > 0 ? (
            <section className="service-section" aria-labelledby="service-faq-heading">
              <h2 id="service-faq-heading">{service.name} FAQs</h2>
              <div className="faq-list">
                {faqs.map((faq) => (
                  <details className="faq-item" key={faq.question}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          ) : null}

          <FAQSchema items={faqs} />
        </article>
      </main>
      <Footer company={content.company} services={visibleServices(content.services)} />
      <StickyContactCta context={`${service.name.toLowerCase()} enquiry in ${service.location}`} />
    </div>
  )
}
