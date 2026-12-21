'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const LINKS = [
  ['home', 'Home'], ['about', 'About'], ['products', 'Products'],
  ['services', 'Services'], ['projects', 'Projects'], ['contact', 'Contact'],
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'
  const isBlog = pathname?.startsWith('/blog') ?? false

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])
  
  const go = (id) => {
    setMenuOpen(false)
    if (!isHome) {
      window.location.href = `/#${id}`
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`navbar${scrolled ? ' scrolled' : ''}`}
        aria-label="Main"
      >
        <a
          className="navbar-logo"
          href="/"
          aria-label="OSL Waterproofing home"
          onClick={(e) => {
            if (isHome) {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }
          }}
        >
          <Image src="/logo-80.webp" width={40} height={40} alt="OSL Waterproofing Solution & Chemicals logo" style={{ height: '40px', width: 'auto', display: 'block' }} priority />
        </a>
        
        <ul className="navbar-links">
          {LINKS.map(([id, label]) => (
            <li key={id}>
              <a href={isHome ? `#${id}` : `/#${id}`} onClick={(e) => {
                if (isHome) { e.preventDefault(); go(id) }
              }} className="clickable">{label}</a>
            </li>
          ))}
          <li><a href="/blogs" aria-current={isBlog ? 'page' : undefined} className="clickable" style={{ fontWeight: isBlog ? 700 : 500, color: isBlog ? 'var(--amber)' : '' }}>Blog</a></li>
        </ul>

        <button type="button" className="navbar-cta clickable" onClick={() => go('contact')}>Get Quote</button>
        
        <button type="button" className="mobile-menu-btn" aria-label="Open menu" aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(true)}>
          <Menu size={28} />
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="mobile-menu-overlay"
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <button 
              type="button"
              className="mobile-menu-btn"
              aria-label="Close menu"
              style={{ position: 'absolute', top: '20px', right: '5%' }}
              onClick={() => setMenuOpen(false)}
            >
              <X size={32} />
            </button>
            <ul className="mobile-menu-links">
              {LINKS.map(([id, label], index) => (
                <motion.li 
                  key={id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                >
                  <a href={isHome ? `#${id}` : `/#${id}`} onClick={(e) => {
                    if (isHome) { e.preventDefault(); go(id) }
                  }}>{label}</a>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + LINKS.length * 0.05 }}
              >
                <a href="/blogs" aria-current={isBlog ? 'page' : undefined} style={{ color: 'var(--amber)' }}>Blog</a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
