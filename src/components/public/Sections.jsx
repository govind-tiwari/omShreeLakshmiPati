'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { blogHeading, blogPath, isPublishableBlog, serviceCardSummary, visibleServices } from '../../utils/seo'
import { serviceLinkFor } from '../../lib/services'
import { GOOGLE_REVIEW_URL } from '../../lib/site'

const FALLBACK_ICONS = ['🧪','🔵','🔩','🔨','⚗️','🕸️','🏺','🔧','🟡','⚙️','🔗','💊']

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
}

/* ── ABOUT ───────────────────────────────────────────────────── */
export function About({ company = {} }) {
  return (
    <section className="section" id="about">
      <div className="about-grid">
        <motion.div 
          className="about-img-wrap"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariant}
        >
          <div className="about-img-box">💧</div>
          <div className="about-badge">
            <div className="about-badge-num">2014</div>
            <div className="about-badge-lbl">Since</div>
          </div>
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeUpVariant} className="section-header">
            <div className="section-lbl">About Us</div>
            <h2 className="section-title" id="about-title">Welcome to <em>OSL Waterproofing</em></h2>
            <p className="section-sub">{company.about}</p>
          </motion.div>
          <motion.div variants={fadeUpVariant} className="about-features">
            {[
              'Inspection-first waterproofing',
              'Written quotation and terms',
              'Waterproofing since 2014',
              'Patna-based team',
            ].map(f => <div className="about-feature" key={f}>{f}</div>)}
          </motion.div>
          <motion.div variants={fadeUpVariant} className="vm-grid">
            <div className="vm-card"><h3>Our Vision</h3><p>{company.vision}</p></div>
            <div className="vm-card"><h3>Our Mission</h3><p>{company.mission}</p></div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* ── PRODUCTS ────────────────────────────────────────────────── */
export function Products({ products = [] }) {
  const sorted = [...products].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
  return (
    <section className="section section-alt" id="products">
      <motion.div 
        className="section-header center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUpVariant}
      >
        <div className="section-lbl">Our Products</div>
        <h2 className="section-title" id="products-title">Waterproofing Chemicals <em>in Patna</em></h2>
        <p className="section-sub">Waterproofing chemicals and construction materials — prices and availability on enquiry.</p>
      </motion.div>
      <motion.div 
        className="products-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        {sorted.map((p, i) => (
          <motion.div variants={fadeUpVariant} className="product-card clickable" key={p.id}>
            {p.image_url ? (
              <div style={{ width: '100%', height: 140, borderRadius: 'var(--r)', overflow: 'hidden', marginBottom: '.85rem' }}>
                <Image
                  src={p.image_url}
                  alt={`${p.name}${p.category ? ` — ${p.category}` : ''} waterproofing product`}
                  width={280}
                  height={140}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            ) : (
              <div className="product-icon">{FALLBACK_ICONS[i % FALLBACK_ICONS.length]}</div>
            )}
            <div className="product-cat">{p.category}</div>
            <h3 className="product-name">{p.name}</h3>
            <div className="product-desc">{p.description}</div>
          </motion.div>
        ))}
      </motion.div>
      {sorted.length > 0 && (
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link href="/products" className="btn btn-outline clickable">
            View all waterproofing products
          </Link>
        </div>
      )}
    </section>
  )
}

/* ── SERVICES ────────────────────────────────────────────────── */
export function Services({ services = [], blogs = [] }) {
  const sorted = [...visibleServices(services)].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
  // The home page links only to published posts with real content, same as the native sitemap.
  const guides = blogs.filter(isPublishableBlog)
  return (
    <section className="section" id="services">
      <motion.div 
        className="section-header center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUpVariant}
      >
        <div className="section-lbl">Our Services</div>
        <h2 className="section-title" id="services-title">Waterproofing Services in <em>Patna, Bihar</em></h2>
        <p className="section-sub">Terrace, bathroom, basement, wall seepage, water tank and joint waterproofing services.</p>
      </motion.div>
      <motion.div 
        className="services-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        {sorted.map(s => {
          const href = serviceLinkFor(s)
          return (
            <motion.div variants={fadeUpVariant} className="service-card" key={s.id}>
              <span className="service-icon" aria-hidden="true">{s.icon || '🔧'}</span>
              <h3 className="service-name">{s.name}</h3>
              <div className="service-desc">{serviceCardSummary(s)}</div>
              <Link
                href={href}
                className="service-card-link clickable"
                aria-label={href === '/services' ? `View all waterproofing services for ${s.name}` : `Learn more about ${s.name}`}
              >
                {href === '/services' ? 'View all waterproofing services →' : `${s.name} in detail →`}
              </Link>
            </motion.div>
          )
        })}
      </motion.div>
      <div className="service-directory-cta">
        <Link href="/services" className="btn btn-outline clickable">Explore All Waterproofing Services →</Link>
      </div>
      {guides.length > 0 && (
        <nav className="service-guides" aria-label="Service guides">
          <h3>Read more about each service</h3>
          <ul>
            {guides.slice(0, 6).map(b => <li key={b.id}><a href={blogPath(b.slug)}>{blogHeading(b)}</a></li>)}
            <li><a href="/blogs">All waterproofing guides and service areas →</a></li>
          </ul>
        </nav>
      )}
    </section>
  )
}

/* ── FEATURES (static) ───────────────────────────────────────── */
const FEATURES = [
  ['🏆', 'Since 2014',          'Patna-based waterproofing contractor, established in 2014.'],
  ['🎯', 'Inspection First',    'Leakage ka kaaran aur surface condition check karke treatment scope clear kiya jata hai.'],
  ['💎', 'Written Terms',       'Quotation 15 din valid; eligible projects par written warranty terms diye jate hain.'],
  ['💰', 'Clear Starting Rates','Starting rates ₹30 per sq ft se; material+labour aam taur par shamil, GST extra.'],
]
export function Features() {
  return (
    <section className="section section-alt">
      <motion.div 
        className="section-header center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUpVariant}
      >
        <div className="section-lbl">Why Choose Us</div>
        <h2 className="section-title" id="features-title">Quality Work That Meets Your <em>Expectations</em></h2>
      </motion.div>
      <motion.div 
        className="features-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        {FEATURES.map(([icon, title, desc]) => (
          <motion.div variants={fadeUpVariant} className="feature-card" key={title}>
            <div className="feature-icon">{icon}</div>
            <h3>{title}</h3>
            <p>{desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

/* ── PROJECTS ────────────────────────────────────────────────── */
export function Projects({ projects = [] }) {
  const sorted = [...projects].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
  return (
    <section className="section" id="projects">
      <motion.div 
        className="section-header center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUpVariant}
      >
        <div className="section-lbl">Successful Projects</div>
        <h2 className="section-title" id="projects-title">Our Latest <em>Projects</em></h2>
      </motion.div>
      <motion.div 
        className="projects-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        {sorted.map(p => (
          <motion.div variants={fadeUpVariant} className="project-card clickable" key={p.id}>
            <div className="project-emoji">{p.icon || '🏠'}</div>
            <h3 className="project-name">{p.name}</h3>
            <div className="project-desc">{p.description}</div>
          </motion.div>
        ))}
      </motion.div>
      <div className="service-directory-cta">
        <Link href="/projects" className="btn btn-outline clickable">View All Projects →</Link>
      </div>
    </section>
  )
}

/* ── TESTIMONIALS ────────────────────────────────────────────── */
export function Testimonials({ testimonials = [] }) {
  return (
    <section className="section section-alt" id="testimonials">
      <motion.div 
        className="section-header center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUpVariant}
      >
        <div className="section-lbl">Testimonials</div>
        <h2 className="section-title" id="testimonials-title">What Our Customers <em>Say</em></h2>
      </motion.div>
      <motion.div 
        className="testimonials-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        {testimonials.map(t => (
          <motion.div variants={fadeUpVariant} className="testi-card clickable" key={t.id}>
            <div className="testi-quote">"</div>
            <div className="testi-stars">{'★'.repeat(t.rating || 5)}</div>
            <p className="testi-text">{t.text}</p>
            <div className="testi-name">{t.name}</div>
            <div className="testi-role">{t.role}</div>
          </motion.div>
        ))}
      </motion.div>
      <div className="service-directory-cta" style={{ textAlign: 'center', marginTop: '1.5rem' }}>
        <p style={{ marginBottom: '.75rem' }}>Work done by OSL? Share your honest experience.</p>
        <a
          href={GOOGLE_REVIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline clickable"
          data-analytics-location="homepage_testimonials"
        >
          Review us on Google
        </a>
      </div>
    </section>
  )
}

