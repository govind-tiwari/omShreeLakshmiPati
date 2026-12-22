import { useState } from 'react'
import Image from 'next/image'
import { Toast } from '../shared'
import { SiteOverview, AdmCompany, AdmHero, AdmSiteProducts, AdmServices, AdmTestimonials, AdmBlogs } from './website/WebsiteEditors'
import { BizDashboard, BizClients, BizOrders, BizInquiries } from './business/BizPages1'
import { BizEmployees, BizSalaries, BizNotify } from './business/BizPages2'
import { BizInventory } from './business/Inventory'

const NAV = [
  { sep: 'Website' },
  { id: 'w-overview',      label: 'Site Overview',    icon: '🌐' },
  { id: 'w-company',       label: 'Company Info',     icon: '🏢' },
  { id: 'w-hero',          label: 'Hero Slides',      icon: '🎠' },
  { id: 'w-products',      label: 'Website Products', icon: '🧪' },
  { id: 'w-services',      label: 'Services',         icon: '⚙️' },
  { id: 'w-testimonials',  label: 'Testimonials',     icon: '💬' },
  { id: 'w-blogs',         label: 'Blogs & SEO',      icon: '📝' },
  { sep: 'Business' },
  { id: 'biz-dashboard',   label: 'Dashboard',        icon: '📊' },
  { id: 'biz-inquiries',   label: 'Requests',         icon: '🔔' },
  { id: 'biz-clients',     label: 'Clients',          icon: '👥' },
  { id: 'biz-orders',      label: 'Invoices & Orders',icon: '📋' },
  { id: 'biz-inventory',   label: 'Inventory',        icon: '📦' },
  { id: 'biz-employees',   label: 'Employees',        icon: '👷' },
  { id: 'biz-salaries',    label: 'Salary Manager',   icon: '💰' },
  { id: 'biz-notify',      label: 'Notifications',    icon: '📣' },
]

const PAGE_TITLE = {
  'w-overview':     'Site Overview',
  'w-company':      'Company Info',
  'w-hero':         'Hero Slides',
  'w-products':     'Website Products',
  'w-services':     'Services',
  'w-testimonials': 'Testimonials',
  'w-blogs':        'Blogs & SEO',
  'biz-dashboard':  'Business Dashboard',
  'biz-inquiries':  'Requests & Inquiries',
  'biz-clients':    'Clients',
  'biz-orders':     'Invoices & Orders',
  'biz-inventory':  'Inventory',
  'biz-employees':  'Employees',
  'biz-salaries':   'Salary Manager',
  'biz-notify':     'Notifications',
}

export default function AdminPanel({ dbContext, onBack, onLogout }) {
  const [page, setPage] = useState('biz-dashboard')
  const [toastMsg, setToastMsg] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const toast = (msg) => setToastMsg(msg)

  // Pass everything pages need
  const shared = { dbContext, toast, setPage }

  // Auto-close sidebar on mobile when navigating
  const navTo = (id) => {
    setPage(id)
    setSidebarOpen(false)
  }

  return (
    <div className="admin-layout">
      {toastMsg && <Toast msg={toastMsg} onDone={() => setToastMsg(null)} />}

      {/* OVERLAY for mobile */}
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      {/* SIDEBAR */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-head">
          <div className="sidebar-logo">
            <Image src="/oslLogo.jpeg" alt="OSL Waterproofing Solution & Chemicals logo" width={40} height={40} style={{ height: '40px', width: 'auto', display: 'block' }} />
          </div>
          <div className="sidebar-sub">Admin Panel</div>
        </div>
        <nav className="sidebar-nav">
          {NAV.map((item, i) =>
            item.sep
              ? <div key={i} className="sidebar-sep">{item.sep}</div>
              : (
                <button
                  key={item.id}
                  className={`nav-item${page === item.id ? ' active' : ''}`}
                  onClick={() => navTo(item.id)}
                >
                  <span className="nav-item-icon">{item.icon}</span>
                  {item.label}
                </button>
              )
          )}
          <div style={{ flex: 1 }} />
          <div className="sidebar-sep">Actions</div>
          <button className="nav-item" onClick={onBack}>
            <span className="nav-item-icon">🌐</span>View Website
          </button>
          <button className="nav-item" onClick={onLogout} style={{ color: 'var(--danger)', marginTop: '0.5rem' }}>
            <span className="nav-item-icon">🚪</span>Logout
          </button>
        </nav>
        <div style={{ padding: '1rem', borderTop: '1px solid var(--border)', fontSize: '.68rem', color: 'var(--steel)', textAlign: 'center' }}>
          OSL Waterproofing S&C © 2025
        </div>
      </aside>

      {/* MAIN */}
      <div className="admin-main">
        <div className="admin-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button 
              className="btn btn-ghost btn-icon mobile-only" 
              onClick={() => setSidebarOpen(true)}
              style={{ padding: '0.4rem', color: 'var(--amber)' }}
            >
              ☰
            </button>
            <h1 style={{ margin: 0, fontSize: '1.25rem' }}>{PAGE_TITLE[page] || 'Admin'}</h1>
          </div>
          <div style={{ display: 'flex', gap: '.55rem', alignItems: 'center' }}>
            <span className="hide-mobile" style={{ fontSize: '.75rem', color: 'var(--steel)' }}>+91-7070996655</span>
            <button className="btn btn-ghost btn-sm" onClick={onBack}>← Website</button>
          </div>
        </div>
        <div className="page-content">
          {page === 'w-overview'     && <SiteOverview    {...shared} />}
          {page === 'w-company'      && <AdmCompany      {...shared} />}
          {page === 'w-hero'         && <AdmHero         {...shared} />}
          {page === 'w-products'     && <AdmSiteProducts {...shared} />}
          {page === 'w-services'     && <AdmServices     {...shared} />}
          {page === 'w-testimonials' && <AdmTestimonials {...shared} />}
          {page === 'w-blogs'        && <AdmBlogs        {...shared} />}
          {page === 'biz-dashboard'  && <BizDashboard    {...shared} />}
          {page === 'biz-inquiries'  && <BizInquiries    {...shared} />}
          {page === 'biz-clients'    && <BizClients      {...shared} />}
          {page === 'biz-orders'     && <BizOrders       {...shared} />}
          {page === 'biz-inventory'  && <BizInventory    {...shared} />}
          {page === 'biz-employees'  && <BizEmployees    {...shared} />}
          {page === 'biz-salaries'   && <BizSalaries     {...shared} />}
          {page === 'biz-notify'     && <BizNotify       {...shared} />}
        </div>
      </div>
    </div>
  )
}
