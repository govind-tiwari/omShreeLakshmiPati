'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { validPhone } from '../../utils/helpers'
import { track } from '../../utils/analytics'
import { getAttribution, leadSource } from '../../utils/attribution'
import { ENQUIRY_TYPES, validateInquiry } from '../../utils/inquiry'
import { BUSINESS_ADDRESS, BUSINESS_EMAIL, BUSINESS_HOURS, GOOGLE_REVIEW_URL, LUCKNOW_BRANCH_ADDRESS, LUCKNOW_BRANCH_PATH, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_NUMBER } from '../../lib/site'
import { serviceLinkFor } from '../../lib/services'
import { visibleServices } from '../../utils/seo'

const tel = (phone) => `tel:${String(phone).replace(/[^\d+]/g, '')}`

const waNumber = (phone) => {
  const digits = String(phone || WHATSAPP_NUMBER).replace(/\D/g, '')
  return digits.length === 10 ? `91${digits}` : digits
}

const fieldErrorStyle = { fontSize: '.78rem', color: 'var(--red)', marginTop: '.3rem' }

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

/** @param {{ company?: import('../../lib/types').Company, services?: import('../../lib/types').Service[] }} props */
export function Contact({ company = {}, services = [] }) {
  const visible = visibleServices(services)
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [started, setStarted] = useState(false)
  const [error, setError] = useState('')
  const [errors, setErrors] = useState({})
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    location: '',
    enquiryType: 'Quotation',
    message: '',
    website: '',
  })

  const phoneOk = validPhone(form.phone)
  const primaryPhone = company.phone1 || PHONE_DISPLAY
  const primaryPhoneHref = company.phone1 ? tel(company.phone1) : PHONE_TEL
  const waHref = `https://wa.me/${waNumber(primaryPhone)}?text=${encodeURIComponent('Hello OSL Waterproofing, I have a waterproofing enquiry. Please share details.')}`

  const updateField = (field) => (event) => {
    if (!started) {
      setStarted(true)
      track('form_start', { page_path: window.location.pathname, form_location: window.location.pathname === '/contact' ? 'contact' : 'home' })
    }
    const value = event.target.value
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => (current[field] ? { ...current, [field]: undefined } : current))
    setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const check = validateInquiry(form)
    if (!check.ok) {
      setErrors(check.errors)
      track('form_error', { page_path: window.location.pathname, error_type: 'validation', error_fields: Object.keys(check.errors).join(',') })
      return
    }

    setLoading(true)
    setErrors({})
    setError('')

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, attribution: getAttribution() }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok || !data.ok) {
        if (data.errors) setErrors(data.errors)
        throw new Error(data.error || 'Failed to send message. Please try again or call us.')
      }
      setSent(true)
      // No personal data to GA4: service/type/source labels only.
      const eventParams = {
        page_path: window.location.pathname,
        form_location: window.location.pathname === '/contact' ? 'contact' : 'home',
        service: form.service || 'not selected',
        enquiry_type: form.enquiryType,
        lead_source: leadSource(getAttribution()),
      }
      track('form_submit', eventParams)
      if (form.enquiryType === 'Site inspection') track('inspection_request', eventParams)
      if (form.enquiryType === 'Quotation') track('quotation_request', eventParams)
    } catch (err) {
      track('form_error', { page_path: window.location.pathname, error_type: 'server' })
      setError(err instanceof Error ? err.message : 'Failed to send message. Please try again or call us.')
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setSent(false)
    setStarted(false)
    setError('')
    setErrors({})
  }

  const fieldError = (field) =>
    errors[field] ? (
      <div id={`contact-${field}-error`} role="alert" style={fieldErrorStyle}>
        {errors[field]}
      </div>
    ) : null

  return (
    <section className="section" id="contact">
      <motion.div 
        className="section-header center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUpVariant}
      >
        <div className="section-lbl">Contact Us</div>
        <h2 className="section-title">Feel Free to <em>Write</em></h2>
      </motion.div>
      <motion.div 
        className="contact-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        {/* Info */}
        <motion.div variants={fadeUpVariant} className="contact-info">
          {[
            ['📞', 'Phone',   <>
              <a href={primaryPhoneHref} className="clickable" style={{ color: 'inherit' }}>{primaryPhone}</a>
              {company.phone2 && <><br /><a href={tel(company.phone2)} className="clickable" style={{ color: 'inherit' }}>{company.phone2}</a></>}
            </>],
            ['✉️', 'Email',   <a href={`mailto:${company.email || BUSINESS_EMAIL}`} className="clickable" style={{ color: 'inherit' }}>{company.email || BUSINESS_EMAIL}</a>],
            ['📍', 'Address', company.address],
            ['🕐', 'Hours',   BUSINESS_HOURS],
          ].map(([icon, label, value]) => (
            <div className="contact-item" key={label}>
              <div className="contact-icon">{icon}</div>
              <div>
                <div className="contact-label">{label}</div>
                <div className="contact-value">{value}</div>
              </div>
            </div>
          ))}

          {/* WhatsApp CTA */}
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="btn btn-wa clickable"
            style={{ marginTop: '.5rem', justifyContent: 'center', textDecoration: 'none' }}
          >
            💬 Chat on WhatsApp
          </a>
        </motion.div>

        {/* Form */}
        <motion.div variants={fadeUpVariant}>
          {sent ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '3rem', color: 'var(--amber)', fontFamily: 'var(--fd)', fontSize: '1.25rem', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ fontSize: '3rem' }}>✓</div>
              <div>Message sent!<br />We'll get back to you soon.</div>
              <button type="button" className="btn btn-ghost btn-sm clickable" onClick={resetForm}>Send another</button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-name">Your Name *</label>
                  <input
                    id="contact-name"
                    className="form-input"
                    autoComplete="name"
                    required
                    maxLength={100}
                    placeholder="Ramesh Kumar"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    value={form.name}
                    onChange={updateField('name')}
                  />
                  {fieldError('name')}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-phone">Phone *</label>
                  <input
                    id="contact-phone"
                    className="form-input"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    maxLength={20}
                    placeholder="+91-"
                    aria-invalid={Boolean(errors.phone) || (!!form.phone && !phoneOk)}
                    aria-describedby={errors.phone ? 'contact-phone-error' : 'contact-phone-hint'}
                    value={form.phone}
                    onChange={updateField('phone')}
                  />
                  <div id="contact-phone-hint" aria-live="polite" style={{ fontSize: '.78rem', color: 'var(--amber-l)', marginTop: '.3rem', minHeight: '1em' }}>
                    {form.phone && !phoneOk && !errors.phone ? 'Enter a 10-digit mobile number' : ''}
                  </div>
                  {fieldError('phone')}
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-location">Location *</label>
                  <input
                    id="contact-location"
                    className="form-input"
                    autoComplete="address-level2"
                    required
                    maxLength={120}
                    placeholder="Area, city"
                    aria-invalid={Boolean(errors.location)}
                    aria-describedby={errors.location ? 'contact-location-error' : undefined}
                    value={form.location}
                    onChange={updateField('location')}
                  />
                  {fieldError('location')}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    className="form-input"
                    type="email"
                    autoComplete="email"
                    maxLength={200}
                    placeholder="your@email.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    value={form.email}
                    onChange={updateField('email')}
                  />
                  {fieldError('email')}
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-service">Service Needed</label>
                  <select
                    id="contact-service"
                    className="form-input clickable"
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? 'contact-service-error' : undefined}
                    value={form.service}
                    onChange={updateField('service')}
                  >
                    <option value="">Select a service…</option>
                    {[...visible].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)).map(s => (
                      <option key={s.id} value={s.name}>{s.name}</option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                  {fieldError('service')}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-enquiry-type">Enquiry Type</label>
                  <select
                    id="contact-enquiry-type"
                    className="form-input clickable"
                    value={form.enquiryType}
                    onChange={updateField('enquiryType')}
                  >
                    {ENQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  className="form-input"
                  rows={4}
                  maxLength={2000}
                  placeholder="Tell us about your project…"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  value={form.message}
                  onChange={updateField('message')}
                />
                {fieldError('message')}
              </div>
              <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm((current) => ({ ...current, website: e.target.value }))}
                />
              </div>
              {error ? <div role="alert" style={{ color: 'var(--red)', fontSize: '.85rem' }}>{error}</div> : null}
              <button
                type="submit"
                className="btn btn-primary clickable"
                style={{ padding: '.85rem 2rem' }}
                disabled={loading}
              >
                {loading ? 'Sending…' : 'Send Message →'}
              </button>
            </form>
          )}
        </motion.div>
      </motion.div>
    </section>
  )
}

/** @param {{ company?: import('../../lib/types').Company, services?: import('../../lib/types').Service[] }} props */
export function Footer({ company = {}, services = [] }) {
  const visible = visibleServices(services)
  const primaryPhone = company.phone1 || PHONE_DISPLAY
  const primaryPhoneHref = company.phone1 ? tel(company.phone1) : PHONE_TEL
  return (
    <footer className="footer">
      <motion.div 
        className="footer-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={staggerContainer}
      >
        <motion.div variants={fadeUpVariant} className="footer-brand">
          <div style={{ fontFamily: 'var(--fd)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--white)' }}>
            OSL <span style={{ color: 'var(--amber)' }}>Waterproofing Solution & Chemicals</span>
          </div>
          <p>Waterproofing contractor in Patna, Bihar, with a branch in Lucknow, Uttar Pradesh — terrace, bathroom, basement and seepage treatment since {company.founded || '2014'}.</p>
          <p style={{ marginTop: '.75rem' }}>
            Work done by OSL? Share your honest experience.{' '}
            <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer" className="clickable" data-analytics-location="footer" style={{ color: 'var(--amber)', fontWeight: 600 }}>
              Review us on Google
            </a>
          </p>
        </motion.div>
        <motion.div variants={fadeUpVariant} className="footer-col">
          <h2>Services</h2>
          <ul>
            {[...visible].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)).slice(0, 6).map(s => (
              <li key={s.id}>
                <a href={serviceLinkFor(s)} className="clickable">{s.name}</a>
              </li>
            ))}
            <li><a href="/services" className="clickable">All waterproofing services</a></li>
          </ul>
        </motion.div>
        <motion.div variants={fadeUpVariant} className="footer-col">
          <h2>Explore</h2>
          <ul>
            <li><a href="/about" className="clickable">About OSL Waterproofing</a></li>
            <li><a href="/services" className="clickable">Waterproofing services</a></li>
            <li><a href="/#patna-waterproofing" className="clickable">Waterproofing contractor in Patna</a></li>
            <li><a href="/waterproofing-cost-in-patna" className="clickable">Waterproofing cost in Patna</a></li>
            <li><a href="/waterproofing-services-in-bihar" className="clickable">Waterproofing in Bihar districts</a></li>
            <li><a href="/waterproofing-services-in-jharkhand" className="clickable">Waterproofing in Jharkhand</a></li>
            <li><a href="/waterproofing-services-in-uttar-pradesh" className="clickable">Waterproofing in Uttar Pradesh</a></li>
            <li><a href="/products" className="clickable">Waterproofing products</a></li>
            <li><a href="/projects" className="clickable">Our projects</a></li>
            <li><a href="/blogs" className="clickable">Waterproofing guides</a></li>
            <li><a href={LUCKNOW_BRANCH_PATH} className="clickable">Waterproofing in Lucknow</a></li>
            <li><a href="/contact#lucknow-branch" className="clickable">Lucknow branch</a></li>
            <li><a href="/contact" className="clickable">Contact us</a></li>
            <li><a href="/privacy-policy" className="clickable">Privacy policy</a></li>
            <li><a href="/terms" className="clickable">Terms &amp; conditions</a></li>
          </ul>
        </motion.div>
        <motion.div variants={fadeUpVariant} className="footer-col">
          <h2>Contact</h2>
          <ul>
            <li><a href={primaryPhoneHref} className="clickable">{primaryPhone}</a></li>
            {company.phone2 ? <li><a href={tel(company.phone2)} className="clickable">{company.phone2}</a></li> : null}
            <li><a href={`mailto:${company.email || BUSINESS_EMAIL}`} className="clickable">{company.email || BUSINESS_EMAIL}</a></li>
            <li style={{ color: 'var(--steel)', fontSize: '.82rem', lineHeight: 1.6 }}>{company.address || BUSINESS_ADDRESS}</li>
            <li style={{ color: 'var(--steel)', fontSize: '.82rem', lineHeight: 1.6 }}>Lucknow branch: {LUCKNOW_BRANCH_ADDRESS}</li>
            <li style={{ color: 'var(--steel)', fontSize: '.82rem', lineHeight: 1.6 }}>{BUSINESS_HOURS}</li>
          </ul>
        </motion.div>
      </motion.div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} OSL Waterproofing Solution & Chemicals. All rights reserved.</p>
      </div>
    </footer>
  )
}
