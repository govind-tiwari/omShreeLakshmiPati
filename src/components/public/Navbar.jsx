import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const LINKS = [
  ['home', 'Home'], ['about', 'About'], ['products', 'Products'],
  ['services', 'Services'], ['projects', 'Projects'], ['contact', 'Contact'],
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const isBlog = window.location.pathname.startsWith('/blog')

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  
  const go = (id) => {
    setMenuOpen(false)
    if (isBlog) {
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
      >
        <div className="navbar-logo" onClick={() => go('home')}>
          <img src="/logo-80.webp" width="40" height="40" alt="OSL Waterproofing Solution & Chemicals logo" style={{ height: '40px', display: 'block' }} />
        </div>
        
        <ul className="navbar-links">
          {LINKS.map(([id, label]) => (
            <li key={id}>
              <a href={isBlog ? `/#${id}` : `#${id}`} onClick={(e) => { 
                if (!isBlog) { e.preventDefault(); go(id) } 
              }} className="clickable">{label}</a>
            </li>
          ))}
          <li><a href="/blogs" className="clickable" style={{ fontWeight: isBlog ? 700 : 500, color: isBlog ? 'var(--amber)' : '' }}>Blog</a></li>
        </ul>

        <button className="navbar-cta clickable" onClick={() => go('contact')}>Get Quote</button>
        
        <button className="mobile-menu-btn" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
          <Menu size={28} />
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            className="mobile-menu-overlay"
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <button 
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
                  <a href={isBlog ? `/#${id}` : `#${id}`} onClick={(e) => { 
                    if (!isBlog) { e.preventDefault(); go(id) } 
                  }}>{label}</a>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + LINKS.length * 0.05 }}
              >
                <a href="/blogs" style={{ color: 'var(--amber)' }}>Blog</a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
