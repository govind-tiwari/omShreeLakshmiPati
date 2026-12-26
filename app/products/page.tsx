import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Package } from 'lucide-react'
import Navbar from '@/components/public/Navbar'
import { Footer } from '@/components/public/ContactFooter'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import FAQSchema from '@/components/seo/FAQSchema'
import { getPublicContent } from '@/lib/content'
import { buildMetadata } from '@/lib/metadata'
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_NUMBER, getSiteUrl, whatsappHref } from '@/lib/site'

export const revalidate = 300

export const metadata: Metadata = buildMetadata({
  title: 'Waterproofing Chemical Supplier in Patna & Lucknow | OSL',
  description:
    'Waterproof chemical supplier in Patna & Lucknow — Sika, Fosroc, CICO, UltraTech latex, grouts & membranes in our list. Price on enquiry. WhatsApp 7070996655, 24x7.',
  path: '/products',
})

const PRODUCT_FAQS = [
  {
    question: 'Which waterproofing chemicals are available in Patna?',
    answer:
      'Our product list includes Sika Latex SBR, Sika Latex Power, Sika Grout-214, Sika Hardener, Sika Admixture, Cico Tapecrete, UltraTech Hi Flex, GP2 Fosroc, Fosroc Admixture and other bonding agents. Call or WhatsApp to confirm current stock.',
  },
  {
    question: 'Do you supply Sika and Fosroc products in Patna?',
    answer:
      'Yes. Our range includes selected Sika and Fosroc products. We can help you choose a suitable item for your surface, and we also use these systems in our waterproofing work. Call 7070996655 for availability.',
  },
  {
    question: 'Can OSL apply the products as well?',
    answer:
      'Yes. We supply materials and also provide waterproofing services for terraces, bathrooms, basements, walls, water tanks and expansion joints. If you only need the product, we can guide you on application.',
  },
  {
    question: 'What is the price of waterproofing chemicals?',
    answer:
      'Prices are shared on enquiry because stock and pack sizes change. Share the product name, quantity and your location on call or WhatsApp (7070996655, open 24x7) and we will confirm availability and price. We do not publish unverified product rates.',
  },
  {
    question: 'Do you deliver outside Patna?',
    answer:
      'You can enquire at our Patna base or Lucknow branch. For other locations in Bihar, Jharkhand or Uttar Pradesh, call to confirm product availability and delivery options for your requirement.',
  },
]

const CHEMICAL_CATEGORIES = [
  { name: 'Cementitious waterproofing', use: 'Two-component cement-polymer coatings for bathrooms, water tanks, basements and wet areas where a rigid-to-semi-flexible barrier is needed.' },
  { name: 'Acrylic waterproofing', use: 'Acrylic polymer coatings and latex modifiers for terraces, roofs and external walls; used with fibre mesh at cracks and corners.' },
  { name: 'PU (polyurethane) waterproofing', use: 'Polyurethane coatings and sealants for terraces, expansion joints and areas with movement, where elasticity matters.' },
  { name: 'Epoxy systems', use: 'Epoxy grouts, bonding agents and coatings for structural repair, tile fixing in wet areas and chemical-resistant floors.' },
  { name: 'Injection grouting materials', use: 'PU and cementitious grouts injected into cracks, honeycombs and construction joints to stop active leakage in basements and slabs.' },
  { name: 'Membranes & reinforcement', use: 'Waterproofing membranes, fibreglass mesh and joint tapes used under tiles, on terraces and at wall-floor junctions.' },
  { name: 'Admixtures & bonding agents', use: 'SBR latex, bonding agents, plasticisers and integral waterproofing admixtures for mortar, plaster and concrete.' },
]

export default async function ProductsPage() {
  const content = await getPublicContent()
  const site = getSiteUrl()
  const products = [...content.siteProducts].sort(
    (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0),
  )
  const brands = ['Sika', 'Fosroc', 'CICO', 'UltraTech'].filter((brand) =>
    products.some((product) => product.name.toLowerCase().includes(brand.toLowerCase())),
  )
  const breadcrumbs = [
    { name: 'Home', url: `${site}/` },
    { name: 'Products', url: `${site}/products` },
  ]

  return (
    <div className="service-page-wrap">
      <Navbar />
      <main className="service-page" id="main-content">
        <BreadcrumbSchema items={breadcrumbs} />
        <FAQSchema items={PRODUCT_FAQS} />
        <header className="service-header">
          <div className="section-lbl">Our Products</div>
          <h1>Waterproofing Chemical Supplier in Patna &amp; Lucknow</h1>
          <p className="service-lead">
            OSL Waterproofing Solution &amp; Chemicals supplies waterproofing chemicals and
            construction materials in Patna for roofs, terraces, bathrooms, basements, walls and
            water tanks, with enquiry support from our Lucknow branch as well. Our range includes
            bonding agents, latex admixtures, grouts, hardeners, plaster and tile-fixing products.
          </p>
          <div className="service-cta-row">
            <a className="btn btn-primary clickable" href={PHONE_TEL}>
              Call Now: {PHONE_DISPLAY}
            </a>
            <a
              className="btn btn-wa clickable"
              href={whatsappHref('waterproofing chemical enquiry')}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp Us
            </a>
          </div>
        </header>

        <section className="service-section" aria-labelledby="products-intro-heading">
          <h2 id="products-intro-heading">Waterproofing products supplied in Patna</h2>
          <p>
            Product choice depends on the surface, water load, leak source and the finish planned
            after repair. We help customers match the material to the job, and our team can also
            handle the waterproofing work where needed.
          </p>
          <p>
            Stock and pack sizes can change. Call or WhatsApp before you visit so we can confirm
            availability for your requirement. Brand names identify products in the list; this page
            does not claim authorised dealership for any brand.
            {brands.length > 0 ? ` Brands in our current list include ${brands.join(', ')}.` : ''}
          </p>
        </section>

        <section className="service-section" aria-labelledby="chemical-categories-heading">
          <h2 id="chemical-categories-heading">Waterproofing chemical categories we supply in Patna, Bihar &amp; Lucknow</h2>
          <p>
            We supply and apply waterproofing chemicals across Patna and Bihar, and take up
            suitable projects in Jharkhand and Uttar Pradesh. Product selection depends on the
            surface, water load and leak source — share your requirement on call or WhatsApp
            (7070996655, open 24×7) and we will confirm availability. Prices are shared on
            enquiry as pack sizes and stock change; we do not publish unverified rates.
          </p>
          <ul className="service-materials">
            {CHEMICAL_CATEGORIES.map((cat) => (
              <li key={cat.name}>
                <strong>{cat.name}</strong> — {cat.use}
              </li>
            ))}
          </ul>
          <p>
            Planning the full job? See our{' '}
            <Link href="/waterproofing-cost-in-patna">waterproofing cost in Patna</Link> rate list,
            or read the <Link href="/blog/chhat-se-paani-tapak-raha-hai-pehle-kya-karein">chhat leakage guide</Link>{' '}
            before buying material.
          </p>
        </section>

        <section className="service-section" aria-labelledby="product-list-heading">
          <h2 id="product-list-heading">Waterproofing chemicals and materials</h2>
          {products.length === 0 ? (
            <p>
              Our product list is being updated. Call 7070996655 to ask about waterproofing
              chemicals, bonding agents, grouts and repair materials in Patna.
            </p>
          ) : (
            <div className="products-grid">
              {products.map((product) => (
                <article className="product-card" key={product.id}>
                  {product.image_url ? (
                    <div
                      style={{
                        width: '100%',
                        height: 140,
                        borderRadius: 'var(--r)',
                        overflow: 'hidden',
                        marginBottom: '.85rem',
                      }}
                    >
                      <Image
                        src={product.image_url}
                        alt={`${product.name}${product.category ? ` - ${product.category}` : ''} waterproofing product`}
                        width={280}
                        height={140}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                  ) : (
                    <div className="product-icon" aria-hidden="true">
                      <Package size={34} />
                    </div>
                  )}
                  {product.category ? <div className="product-cat">{product.category}</div> : null}
                  <h3 className="product-name">{product.name}</h3>
                  {product.description ? (
                    <div className="product-desc">{product.description}</div>
                  ) : null}
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="service-section" aria-labelledby="product-choose-heading">
          <h2 id="product-choose-heading">How to choose the right waterproofing product</h2>
          <ul className="service-materials">
            <li>Find the leak source first. A coating will not solve a plumbing leak or a blocked drain.</li>
            <li>Match the product to the surface, water load and the finish planned after repair.</li>
            <li>Seal joints, corners and pipe penetrations before applying a full surface coating.</li>
            <li>Follow the manufacturer&apos;s mixing, application and curing instructions.</li>
            <li>Before enquiry, note the surface, approximate area, leak source, existing coating or tiles, planned finish and your location. Photos help, but final material choice may need inspection.</li>
            <li>Do not use a coating to hide an active plumbing leak, structural crack or blocked drain; repair that cause first.</li>
          </ul>
        </section>

        <section className="service-cta-panel" aria-label="Need help choosing a waterproofing product">
          <h2>Need help choosing a waterproofing product?</h2>
          <p>
            Share the surface, leak type and area. We will suggest a suitable product and explain
            whether a site inspection is needed.
          </p>
          <div className="service-cta-row">
            <a className="btn btn-primary clickable" href={PHONE_TEL}>
              Call Now: {PHONE_DISPLAY}
            </a>
            <a
              className="btn btn-wa clickable"
              href={whatsappHref('waterproofing chemical enquiry')}
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp
            </a>
            <Link href="/services" className="btn btn-outline clickable">
              Browse Waterproofing Services
            </Link>
          </div>
        </section>

        <nav className="service-section" aria-label="Related waterproofing services">
          <h2>Need application help?</h2>
          <ul className="service-links">
            <li>
              <Link href="/services/terrace-waterproofing-bihar">Terrace &amp; roof waterproofing in Bihar</Link>
            </li>
            <li>
              <Link href="/services/bathroom-waterproofing-patna">Bathroom &amp; toilet waterproofing in Patna</Link>
            </li>
            <li>
              <Link href="/services/wall-seepage-treatment">Wall seepage treatment in Patna</Link>
            </li>
            <li>
              <Link href="/services/water-tank-waterproofing">Water tank waterproofing in Patna</Link>
            </li>
            <li>
              <Link href="/services/injection-grouting">Injection grouting for leakage repair</Link>
            </li>
          </ul>
        </nav>

        <section className="service-section" aria-labelledby="product-faq-heading">
          <h2 id="product-faq-heading">Frequently asked questions about waterproofing products</h2>
          <div className="faq-list">
            {PRODUCT_FAQS.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer company={content.company} services={content.services} />
    </div>
  )
}
