'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { visibleHeroSlides } from '../../utils/seo'

export default function Hero({ slides = [], company = {} }) {
  const sorted = [...visibleHeroSlides(slides)].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    if (sorted.length <= 1) return
    const t = setInterval(() => setIdx(i => (i + 1) % sorted.length), 4000)
    return () => clearInterval(t)
  }, [sorted.length])

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  const slide = sorted[idx] || { title: 'Expert Waterproofing Contractors', subtitle: 'Serving Patna, Bihar since 2014' }

  return (
    <section className="hero" id="home">
      <div className="hero-grid" />
      <motion.div 
        className="hero-orb hero-orb-1" 
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="hero-orb hero-orb-2" 
        animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <div className="hero-content">
        <div className="hero-badge">
          Trusted Since {company.founded || '2014'} · Patna & Lucknow branch
        </div>
        
        <div style={{ position: 'relative', height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
          <h1 className="hero-title" style={{ position: 'absolute', margin: 0 }}>
            <em>{slide.title}</em>
          </h1>
        </div>

        <p className="hero-subtitle">{slide.subtitle}</p>
        <p className="hero-definition">
          OSL Waterproofing Solution &amp; Chemicals is a Patna-based waterproofing contractor
          established in 2014, with a Lucknow branch, serving Bihar, Jharkhand and Uttar Pradesh for suitable project
          sizes. We treat terrace, bathroom, basement, wall seepage, water tank, expansion joint
          and injection grouting problems, with starting rates from ₹30 per sq ft and 24×7
          call/WhatsApp support.
        </p>

        <div className="hero-actions">
          <button
            className="btn btn-primary clickable"
            style={{ padding: '.85rem 2rem', fontSize: '.9rem' }}
            onClick={() => go('contact')}
          >
            Get a Quote
          </button>
          <button
            className="btn btn-outline clickable"
            style={{ padding: '.85rem 2rem', fontSize: '.9rem' }}
            onClick={() => go('services')}
          >
            Our Services
          </button>
        </div>

        <div className="hero-stats">
          <div>
            <div className="hero-stat-num">{'Since 2014'}</div>
            <div className="hero-stat-lbl">Waterproofing</div>
          </div>
          <div>
            <div className="hero-stat-num">{'3 States'}</div>
            <div className="hero-stat-lbl">Bihar · Jharkhand · UP</div>
          </div>
          <div>
            <div className="hero-stat-num">{'24×7'}</div>
            <div className="hero-stat-lbl">Call / WhatsApp</div>
          </div>
        </div>
      </div>
      
      <div className="hero-scroll">scroll ↓</div>
    </section>
  )
}
