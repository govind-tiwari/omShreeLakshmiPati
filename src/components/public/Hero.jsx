'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  }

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
      
      <motion.div 
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="hero-badge">
          Trusted Since {company.founded || '2014'} · Patna, Bihar
        </motion.div>
        
        <div style={{ position: 'relative', height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
          <AnimatePresence mode="wait">
            <motion.h1 
              key={idx}
              className="hero-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              style={{ position: 'absolute', margin: 0 }}
            >
              <em>{slide.title}</em>
            </motion.h1>
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          <motion.p 
            key={idx + 'sub'}
            className="hero-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {slide.subtitle}
          </motion.p>
        </AnimatePresence>

        <motion.div variants={itemVariants} className="hero-actions">
          <button
            className="btn btn-primary clickable"
            style={{ padding: '.85rem 2rem', fontSize: '.9rem' }}
            onClick={() => go('contact')}
          >
            Get Free Quote
          </button>
          <button
            className="btn btn-outline clickable"
            style={{ padding: '.85rem 2rem', fontSize: '.9rem' }}
            onClick={() => go('services')}
          >
            Our Services
          </button>
        </motion.div>

        <motion.div variants={itemVariants} className="hero-stats">
          <div>
            <div className="hero-stat-num">{company.projects || '500+'}</div>
            <div className="hero-stat-lbl">Projects Done</div>
          </div>
          <div>
            <div className="hero-stat-num">{company.clients || '300+'}</div>
            <div className="hero-stat-lbl">Happy Clients</div>
          </div>
          <div>
            <div className="hero-stat-num">{company.experience || '10+'}yrs</div>
            <div className="hero-stat-lbl">Experience</div>
          </div>
        </motion.div>
      </motion.div>
      
      <div className="hero-scroll">scroll ↓</div>
    </section>
  )
}
