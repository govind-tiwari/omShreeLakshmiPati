import { useState, useEffect, useCallback } from 'react'
import * as DB from '../lib/db'
import { uploadImage, deleteImage } from '../lib/supabase'

const EMPTY = {
  company: {}, heroSlides: [], siteProducts: [], services: [],
  testimonials: [], siteProjects: [], clients: [], inventory: [],
  orders: [], employees: [], inquiries: [],
}

// Public content embedded in the page by scripts/prerender.mjs at build time.
const PRELOADED = typeof window !== 'undefined' ? window.__OSL_DATA__ : undefined

export function useDB() {
  const [db, setDB] = useState(PRELOADED ? { ...EMPTY, ...PRELOADED } : EMPTY)
  const [loading, setLoading] = useState(!PRELOADED)
  const [error, setError] = useState(null)

  // ── Initial load ──────────────────────────────────────────
  // silent: refresh embedded content in the background; on failure keep showing it instead of an error screen.
  const reload = useCallback(async ({ silent = false } = {}) => {
    try {
      if (!silent) setLoading(true)
      const data = await DB.loadPublic()
      setDB(prev => ({ ...prev, ...data }))
      setError(null)
    } catch (e) {
      if (silent) console.warn('Background content refresh failed:', e)
      else setError(e.message)
    } finally {
      if (!silent) setLoading(false)
    }
  }, [])
  
  const loadAdminData = useCallback(async () => {
    try {
      const adminData = await DB.loadAdmin()
      setDB(prev => ({ ...prev, ...adminData }))
    } catch (e) {
      console.error('Failed to load admin data:', e)
    }
  }, [])

  useEffect(() => { reload({ silent: !!PRELOADED }) }, [reload])

  // ── Generic patcher ───────────────────────────────────────
  const patch = (key, fn) => setDB(prev => ({ ...prev, [key]: fn(prev[key]) }))

  // ══════════════════════════════════════════════════════════
  //  WEBSITE ACTIONS
  // ══════════════════════════════════════════════════════════

  const saveCompany = async (vals) => {
    const updated = await DB.updateCompany(db.company.id, vals)
    patch('company', () => updated)
  }

  // Hero slides
  const saveHeroSlide = async (form) => {
    const { id, ...rest } = form
    const existing = db.heroSlides.find(s => s.id === id)
    if (existing) {
      const updated = await DB.updateHeroSlide(id, rest)
      patch('heroSlides', (list) => list.map(s => s.id === id ? updated : s))
    } else {
      const created = await DB.createHeroSlide(rest)
      patch('heroSlides', (list) => [...list, created])
    }
  }
  const deleteHeroSlide = async (id) => {
    await DB.deleteHeroSlide(id)
    patch('heroSlides', (list) => list.filter(s => s.id !== id))
  }

  // Site products (with optional image upload)
  const saveSiteProduct = async (form, imageFile) => {
    let { id, ...rest } = form
    if (imageFile) rest.image_url = await uploadImage(imageFile)
    const existing = db.siteProducts.find(p => p.id === id)
    if (existing) {
      if (imageFile && existing.image_url) await deleteImage(existing.image_url)
      const updated = await DB.updateSiteProduct(id, rest)
      patch('siteProducts', (list) => list.map(p => p.id === id ? updated : p))
    } else {
      const created = await DB.createSiteProduct(rest)
      patch('siteProducts', (list) => [...list, created])
    }
  }
  const deleteSiteProduct = async (id) => {
    const item = db.siteProducts.find(p => p.id === id)
    if (item?.image_url) await deleteImage(item.image_url)
    await DB.deleteSiteProduct(id)
    patch('siteProducts', (list) => list.filter(p => p.id !== id))
  }

  // Services
  const saveService = async (form) => {
    const { id, ...rest } = form
    const existing = db.services.find(s => s.id === id)
    if (existing) {
      const updated = await DB.updateService(id, rest)
      patch('services', (list) => list.map(s => s.id === id ? updated : s))
    } else {
      const created = await DB.createService(rest)
      patch('services', (list) => [...list, created])
    }
  }
  const deleteService = async (id) => {
    await DB.deleteService(id)
    patch('services', (list) => list.filter(s => s.id !== id))
  }

  // Testimonials
  const saveTestimonial = async (form) => {
    const { id, ...rest } = form
    const existing = db.testimonials.find(t => t.id === id)
    if (existing) {
      const updated = await DB.updateTestimonial(id, rest)
      patch('testimonials', (list) => list.map(t => t.id === id ? updated : t))
    } else {
      const created = await DB.createTestimonial(rest)
      patch('testimonials', (list) => [...list, created])
    }
  }
  const deleteTestimonial = async (id) => {
    await DB.deleteTestimonial(id)
    patch('testimonials', (list) => list.filter(t => t.id !== id))
  }

  // ══════════════════════════════════════════════════════════
  //  BLOGS & SEO
  // ══════════════════════════════════════════════════════════

  const saveBlog = async (form) => {
    const { id, ...rest } = form
    const existing = db.blogs?.find(b => b.id === id)
    if (existing) {
      const updated = await DB.updateBlog(id, rest)
      patch('blogs', (list) => list.map(b => b.id === id ? updated : b))
    } else {
      const created = await DB.createBlog(rest)
      patch('blogs', (list) => [created, ...(list || [])])
    }
  }
  const deleteBlog = async (id) => {
    await DB.deleteBlog(id)
    patch('blogs', (list) => list.filter(b => b.id !== id))
  }

  // ══════════════════════════════════════════════════════════
  //  CLIENTS
  // ══════════════════════════════════════════════════════════

  const saveClient = async (form) => {
    const { id, ...rest } = form
    const existing = db.clients.find(c => c.id === id)
    if (existing) {
      const updated = await DB.updateClient(id, rest)
      patch('clients', (list) => list.map(c => c.id === id ? updated : c))
    } else {
      const created = await DB.createClient(rest)
      patch('clients', (list) => [...list, created])
    }
  }
  const deleteClient = async (id) => {
    await DB.deleteClient(id)
    patch('clients', (list) => list.filter(c => c.id !== id))
  }

  // ══════════════════════════════════════════════════════════
  //  INQUIRIES
  // ══════════════════════════════════════════════════════════

  const saveInquiry = async (form) => {
    const { id, ...rest } = form
    const existing = db.inquiries.find(i => i.id === id)
    if (existing) {
      const updated = await DB.updateInquiry(id, rest)
      patch('inquiries', (list) => list.map(i => i.id === id ? updated : i))
    } else {
      // The insert returns no row (see createInquiry); admins see new enquiries on the next admin load.
      await DB.createInquiry(rest)
    }
  }
  const deleteInquiry = async (id) => {
    await DB.deleteInquiry(id)
    patch('inquiries', (list) => list.filter(i => i.id !== id))
  }


  // ══════════════════════════════════════════════════════════
  //  INVENTORY
  // ══════════════════════════════════════════════════════════

  const saveInventoryItem = async (form, imageFile) => {
    let { id, ...rest } = form
    if (imageFile) rest.image_url = await uploadImage(imageFile)
    const existing = db.inventory.find(i => i.id === id)
    if (existing) {
      if (imageFile && existing.image_url) await deleteImage(existing.image_url)
      const updated = await DB.updateInventoryItem(id, rest)
      patch('inventory', (list) => list.map(i => i.id === id ? updated : i))
    } else {
      const created = await DB.createInventoryItem(rest)
      patch('inventory', (list) => [...list, created])
    }
  }
  const deleteInventoryItem = async (id) => {
    const item = db.inventory.find(i => i.id === id)
    if (item?.image_url) await deleteImage(item.image_url)
    await DB.deleteInventoryItem(id)
    patch('inventory', (list) => list.filter(i => i.id !== id))
  }
  const restockItem = async (id, qty, note) => {
    await DB.restockItem(id, qty, note)
    patch('inventory', (list) => list.map(i => i.id === id ? { ...i, stock_qty: Number(i.stock_qty) + Number(qty) } : i))
  }

  // ══════════════════════════════════════════════════════════
  //  ORDERS
  // ══════════════════════════════════════════════════════════

  const saveOrder = async (form, oldItems = []) => {
    const { id, ...rest } = form
    const existing = db.orders.find(o => o.id === id)
    if (existing) {
      await DB.updateOrder(id, rest, oldItems)
    } else {
      await DB.createOrder(rest)
    }
    // Reload orders + inventory (stock changed)
    const [orders, inventory] = await Promise.all([DB.getOrders(), DB.getInventory()])
    setDB(prev => ({ ...prev, orders, inventory }))
  }

  const deleteOrder = async (id) => {
    await DB.deleteOrder(id)
    const [orders, inventory] = await Promise.all([DB.getOrders(), DB.getInventory()])
    setDB(prev => ({ ...prev, orders, inventory }))
  }

  const markOrderPaid = async (id) => {
    await DB.markOrderPaid(id)
    patch('orders', (list) => list.map(o => o.id === id ? { ...o, status: 'Paid', paid: true } : o))
  }

  const getNextInvoiceNo = DB.getNextInvoiceNo

  // ══════════════════════════════════════════════════════════
  //  EMPLOYEES & SALARIES
  // ══════════════════════════════════════════════════════════

  const saveEmployee = async (form) => {
    const { id, ...rest } = form
    const existing = db.employees.find(e => e.id === id)
    if (existing) {
      const updated = await DB.updateEmployee(id, rest)
      patch('employees', (list) => list.map(e => e.id === id ? updated : e))
    } else {
      const created = await DB.createEmployee(rest)
      patch('employees', (list) => [...list, created])
    }
  }
  const deleteEmployee = async (id) => {
    await DB.deleteEmployee(id)
    patch('employees', (list) => list.filter(e => e.id !== id))
  }

  const generatePayroll = async (month, year) => {
    await DB.generatePayroll(db.employees, month, year)
    const sals = await DB.getSalaries(month, year)
    return sals
  }

  const paySalary = async (empId, month, year, amount, mode) => {
    const updated = await DB.upsertSalary({ emp_id: empId, month, year, amount, paid: true, paid_date: new Date().toISOString().slice(0, 10), mode })
    return updated
  }

  return {
    db, loading, error, reload, loadAdminData,
    // website
    saveCompany, saveHeroSlide, deleteHeroSlide,
    saveSiteProduct, deleteSiteProduct,
    saveService, deleteService,
    saveTestimonial, deleteTestimonial,
    saveBlog, deleteBlog,
    // business
    saveClient, deleteClient,
    saveInquiry, deleteInquiry,
    saveInventoryItem, deleteInventoryItem, restockItem,
    saveOrder, deleteOrder, markOrderPaid, getNextInvoiceNo,
    saveEmployee, deleteEmployee,
    generatePayroll, paySalary,
    getSalaries: DB.getSalaries,
    getInventoryTransactions: DB.getInventoryTransactions,
  }
}
