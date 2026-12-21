'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { validPhone } from '../../utils/helpers'
import { track } from '../../utils/analytics'
import { createInquiry } from '../../lib/db'
import { visibleServices } from '../../utils/seo'

const tel = (phone) => `tel:${String(phone).replace(/[^\d+]/g, '')}`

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

export function Contact({ company = {}, services = [] }) {
  const visible = visibleServices(services)
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' })

  const phoneOk = validPhone(form.phone)
  const canSend = form.name.trim() && phoneOk && !loading

  const handleSubmit = async () => {
    if (!canSend) return
    setLoading(true)
    try {
      await createInquiry({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        service: form.service,
        message: form.message.trim(),
      })
      setSent(true)
      track('generate_lead', { service: form.service || 'not selected' })
    } catch (error) {
      alert("Failed to send message. Please try again or call us.")
    } finally {
      setLoading(false)
    }
  }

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
              <a href={tel(company.phone1 || '+91-7070996655')} className="clickable" style={{ color: 'inherit' }}>{company.phone1 || '+91-7070996655'}</a>
              {company.phone2 && <><br /><a href={tel(company.phone2)} className="clickable" style={{ color: 'inherit' }}>{company.phone2}</a></>}
            </>],
            ['✉️', 'Email',   company.email],
            ['📍', 'Address', company.address],
            ['🕐', 'Hours',   'Mon–Sat: 9 AM – 7 PM'],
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
            href={`https://wa.me/${(company.phone1 || '917070996655').replace(/\D/g, '')}`}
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
              <button className="btn btn-ghost btn-sm clickable" onClick={() => setSent(false)}>Send another</button>
            </div>
          ) : (
            <div className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-name">Your Name *</label>
                  <input id="contact-name" className="form-input" autoComplete="name" required placeholder="Ramesh Kumar" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-phone">Phone *</label>
                  <input id="contact-phone" className="form-input" type="tel" inputMode="tel" autoComplete="tel" required placeholder="+91-" aria-invalid={!!form.phone && !phoneOk} aria-describedby="contact-phone-hint" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                  <div id="contact-phone-hint" aria-live="polite" style={{ fontSize: '.78rem', color: 'var(--amber-l)', marginTop: '.3rem', minHeight: '1em' }}>
                    {form.phone && !phoneOk ? 'Enter a 10-digit mobile number' : ''}
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-email">Email</label>
                <input id="contact-email" className="form-input" type="email" autoComplete="email" placeholder="your@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-service">Service Needed</label>
                <select id="contact-service" className="form-input clickable" value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}>
                  <option value="">Select a service…</option>
                  {[...visible].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)).map(s => (
                    <option key={s.id} value={s.name}>{s.name}</option>
                  ))}
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">Message</label>
                <textarea id="contact-message" className="form-input" rows={4} placeholder="Tell us about your project…" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
              </div>
              <button
                className="btn btn-primary clickable"
                style={{ padding: '.85rem 2rem' }}
                onClick={handleSubmit}
                disabled={!canSend}
              >
                {loading ? 'Sending…' : 'Send Message →'}
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </section>
  )
}

/** @param {{ company?: import('../../lib/types').Company, services?: import('../../lib/types').Service[] }} props */
export function Footer({ company = {}, services = [] }) {
  const visible = visibleServices(services)
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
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
          <p>Leading waterproofing service provider in Patna, Bihar — delivering cost-effective, durable solutions for every structure since {company.founded || '2014'}.</p>
        </motion.div>
        <motion.div variants={fadeUpVariant} className="footer-col">
          <h2>Services</h2>
          <ul>
            {[...visible].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)).slice(0, 6).map(s => (
              <li key={s.id}>
                <a href="#services" className="clickable" onClick={e => { e.preventDefault(); go('services') }}>{s.name}</a>
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div variants={fadeUpVariant} className="footer-col">
          <h2>Contact</h2>
          <ul>
            <li><a href={`tel:${company.phone1}`} className="clickable">{company.phone1}</a></li>
            <li><a href={`tel:${company.phone2}`} className="clickable">{company.phone2}</a></li>
            <li><a href={`mailto:${company.email}`} className="clickable">{company.email}</a></li>
            <li style={{ color: 'var(--steel)', fontSize: '.82rem', lineHeight: 1.6 }}>{company.address}</li>
          </ul>
        </motion.div>
      </motion.div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} OSL Waterproofing Solution & Chemicals. All rights reserved.</p>
        <a className="btn btn-ghost btn-xs clickable" style={{ color: 'var(--steel)' }} href="/admin">
          Admin Login
        </a>
      </div>
    </footer>
  )
}
