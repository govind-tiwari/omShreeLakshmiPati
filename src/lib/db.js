import { getBrowserSupabase } from './supabase/client'

// ── Helpers ──────────────────────────────────────────────────
const handle = async (promise) => {
  const { data, error } = await promise
  if (error) { throw new Error(error.message || 'Database operation failed') }
  return data
}

// ══════════════════════════════════════════════════════════════
//  WEBSITE
// ══════════════════════════════════════════════════════════════

// Company
export const getCompany         = () => handle(getBrowserSupabase().from('company').select('*').single())
export const updateCompany      = (id, vals) => handle(getBrowserSupabase().from('company').update({ ...vals, updated_at: new Date().toISOString() }).eq('id', id).select().single())

// Hero slides
export const getHeroSlides      = () => handle(getBrowserSupabase().from('hero_slides').select('*').order('sort_order'))
export const createHeroSlide    = (v) => handle(getBrowserSupabase().from('hero_slides').insert(v).select().single())
export const updateHeroSlide    = (id, v) => handle(getBrowserSupabase().from('hero_slides').update(v).eq('id', id).select().single())
export const deleteHeroSlide    = (id) => handle(getBrowserSupabase().from('hero_slides').delete().eq('id', id))

// Site products
export const getSiteProducts    = () => handle(getBrowserSupabase().from('site_products').select('*').order('sort_order'))
export const createSiteProduct  = (v) => handle(getBrowserSupabase().from('site_products').insert(v).select().single())
export const updateSiteProduct  = (id, v) => handle(getBrowserSupabase().from('site_products').update(v).eq('id', id).select().single())
export const deleteSiteProduct  = (id) => handle(getBrowserSupabase().from('site_products').delete().eq('id', id))

// Services
export const getServices        = () => handle(getBrowserSupabase().from('services').select('*').order('sort_order'))
export const createService      = (v) => handle(getBrowserSupabase().from('services').insert(v).select().single())
export const updateService      = (id, v) => handle(getBrowserSupabase().from('services').update(v).eq('id', id).select().single())
export const deleteService      = (id) => handle(getBrowserSupabase().from('services').delete().eq('id', id))

// Testimonials
export const getTestimonials    = () => handle(getBrowserSupabase().from('testimonials').select('*').order('created_at'))
export const createTestimonial  = (v) => handle(getBrowserSupabase().from('testimonials').insert(v).select().single())
export const updateTestimonial  = (id, v) => handle(getBrowserSupabase().from('testimonials').update(v).eq('id', id).select().single())
export const deleteTestimonial  = (id) => handle(getBrowserSupabase().from('testimonials').delete().eq('id', id))

// Site projects
export const getSiteProjects    = () => handle(getBrowserSupabase().from('site_projects').select('*').order('sort_order'))

// ══════════════════════════════════════════════════════════════
//  BUSINESS — CLIENTS
// ══════════════════════════════════════════════════════════════

export const getClients         = () => handle(getBrowserSupabase().from('clients').select('*').order('created_at'))
export const createClient       = (v) => handle(getBrowserSupabase().from('clients').insert(v).select().single())
export const updateClient       = (id, v) => handle(getBrowserSupabase().from('clients').update(v).eq('id', id).select().single())
export const deleteClient       = (id) => handle(getBrowserSupabase().from('clients').delete().eq('id', id))

// ══════════════════════════════════════════════════════════════
//  BUSINESS — INQUIRIES
// ══════════════════════════════════════════════════════════════

export const getInquiries       = () => handle(getBrowserSupabase().from('inquiries').select('*').order('created_at', { ascending: false }))
// No .select(): visitors may insert enquiries but not read them (schema.sql RLS), and reading the new row back would fail the insert.
export const createInquiry      = (v) => handle(getBrowserSupabase().from('inquiries').insert(v))
export const updateInquiry      = (id, v) => handle(getBrowserSupabase().from('inquiries').update(v).eq('id', id).select().single())
export const deleteInquiry      = (id) => handle(getBrowserSupabase().from('inquiries').delete().eq('id', id))

// ══════════════════════════════════════════════════════════════
//  BUSINESS — INVENTORY
// ══════════════════════════════════════════════════════════════

export const getInventory       = () => handle(getBrowserSupabase().from('inventory').select('*').order('category').order('name'))
export const createInventoryItem = (v) => handle(getBrowserSupabase().from('inventory').insert(v).select().single())
export const updateInventoryItem = (id, v) => handle(getBrowserSupabase().from('inventory').update(v).eq('id', id).select().single())
export const deleteInventoryItem = (id) => handle(getBrowserSupabase().from('inventory').delete().eq('id', id))

export const getInventoryTransactions = (inventoryId) =>
  handle(getBrowserSupabase().from('inventory_transactions').select('*, orders(invoice_no)').eq('inventory_id', inventoryId).order('created_at', { ascending: false }))

// Restock an item
export const restockItem = async (id, qty, note = '') => {
  const item = await handle(getBrowserSupabase().from('inventory').select('stock_qty').eq('id', id).single())
  const newQty = Number(item.stock_qty) + Number(qty)
  await handle(getBrowserSupabase().from('inventory').update({ stock_qty: newQty }).eq('id', id))
  await handle(getBrowserSupabase().from('inventory_transactions').insert({
    inventory_id: id, type: 'restock', qty,
    stock_before: item.stock_qty, stock_after: newQty, note
  }))
  return newQty
}

// Deduct stock when order is created — called internally
const deductStock = async (inventoryId, qty, orderId) => {
  if (!inventoryId) return
  const { data: item } = await getBrowserSupabase().from('inventory').select('stock_qty, name').eq('id', inventoryId).single()
  if (!item) return
  const newQty = Math.max(0, Number(item.stock_qty) - Number(qty))
  await getBrowserSupabase().from('inventory').update({ stock_qty: newQty }).eq('id', inventoryId)
  await getBrowserSupabase().from('inventory_transactions').insert({
    inventory_id: inventoryId, order_id: orderId,
    type: 'deduct', qty,
    stock_before: item.stock_qty, stock_after: newQty,
    note: `Deducted for order`
  })
}

// Restore stock when order is deleted or status reverted
const restoreStock = async (orderId) => {
  const items = await handle(getBrowserSupabase().from('order_items').select('*').eq('order_id', orderId))
  for (const item of items) {
    if (!item.inventory_id) continue
    const { data: inv } = await getBrowserSupabase().from('inventory').select('stock_qty').eq('id', item.inventory_id).single()
    if (!inv) continue
    const newQty = Number(inv.stock_qty) + Number(item.qty)
    await getBrowserSupabase().from('inventory').update({ stock_qty: newQty }).eq('id', item.inventory_id)
    await getBrowserSupabase().from('inventory_transactions').insert({
      inventory_id: item.inventory_id, order_id: orderId,
      type: 'restock', qty: item.qty,
      stock_before: inv.stock_qty, stock_after: newQty,
      note: 'Restored — order deleted'
    })
  }
}

// ══════════════════════════════════════════════════════════════
//  BUSINESS — ORDERS / INVOICES
// ══════════════════════════════════════════════════════════════

export const getOrders = () =>
  handle(getBrowserSupabase().from('orders').select('*, clients(id,name,phone,email,address,gstin,state), order_items(*)').order('created_at', { ascending: false }))

export const createOrder = async ({ items, ...orderData }) => {
  // 1. Insert order
  const order = await handle(getBrowserSupabase().from('orders').insert(orderData).select().single())
  // 2. Insert line items
  const lineItems = items.map(i => ({ order_id: order.id, inventory_id: i.inventory_id || null, name: i.name, qty: i.qty, price: i.price, hsn: i.hsn || '', unit: i.unit || '' }))
  await handle(getBrowserSupabase().from('order_items').insert(lineItems))
  // 3. Deduct inventory for each item
  for (const i of items) {
    if (i.inventory_id) await deductStock(i.inventory_id, i.qty, order.id)
  }
  return order
}

export const updateOrder = async (id, { items, ...orderData }, oldItems = []) => {
  // 1. Restore stock for old items
  for (const oi of oldItems) {
    if (!oi.inventory_id) continue
    const { data: inv } = await getBrowserSupabase().from('inventory').select('stock_qty').eq('id', oi.inventory_id).single()
    if (inv) {
      const restored = Number(inv.stock_qty) + Number(oi.qty)
      await getBrowserSupabase().from('inventory').update({ stock_qty: restored }).eq('id', oi.inventory_id)
    }
  }
  // 2. Update order
  await handle(getBrowserSupabase().from('orders').update(orderData).eq('id', id))
  // 3. Replace line items
  await handle(getBrowserSupabase().from('order_items').delete().eq('order_id', id))
  const lineItems = items.map(i => ({ order_id: id, inventory_id: i.inventory_id || null, name: i.name, qty: i.qty, price: i.price, hsn: i.hsn || '', unit: i.unit || '' }))
  await handle(getBrowserSupabase().from('order_items').insert(lineItems))
  // 4. Deduct new stock
  for (const i of items) {
    if (i.inventory_id) await deductStock(i.inventory_id, i.qty, id)
  }
}

export const deleteOrder = async (id) => {
  await restoreStock(id)
  await handle(getBrowserSupabase().from('orders').delete().eq('id', id))
}

export const markOrderPaid = (id) =>
  handle(getBrowserSupabase().from('orders').update({ status: 'Paid', paid: true }).eq('id', id).select().single())

export const getNextInvoiceNo = async () => {
  const { data } = await getBrowserSupabase().from('orders').select('invoice_no').order('created_at', { ascending: false }).limit(1)
  if (!data || data.length === 0) return 'INV-2025-001'
  const last = data[0].invoice_no
  const num = parseInt(last.split('-').pop(), 10) + 1
  return `INV-2025-${String(num).padStart(3, '0')}`
}

// ══════════════════════════════════════════════════════════════
//  BUSINESS — EMPLOYEES & SALARIES
// ══════════════════════════════════════════════════════════════

export const getEmployees       = () => handle(getBrowserSupabase().from('employees').select('*').order('created_at'))
export const createEmployee     = (v) => handle(getBrowserSupabase().from('employees').insert(v).select().single())
export const updateEmployee     = (id, v) => handle(getBrowserSupabase().from('employees').update(v).eq('id', id).select().single())
export const deleteEmployee     = (id) => handle(getBrowserSupabase().from('employees').delete().eq('id', id))

export const getSalaries        = (month, year) =>
  handle(getBrowserSupabase().from('salaries').select('*, employees(*)').eq('month', month).eq('year', year))

export const upsertSalary       = (v) => handle(getBrowserSupabase().from('salaries').upsert(v, { onConflict: 'emp_id,month,year' }).select().single())

export const generatePayroll = async (employees, month, year) => {
  const rows = employees.map(e => ({ emp_id: e.id, month, year, amount: e.salary, paid: false, paid_date: null, mode: '' }))
  return handle(getBrowserSupabase().from('salaries').upsert(rows, { onConflict: 'emp_id,month,year', ignoreDuplicates: true }).select())
}

// ══════════════════════════════════════════════════════════════
//  BLOGS & SEO
// ══════════════════════════════════════════════════════════════

export const getBlogs           = () => handle(getBrowserSupabase().from('blogs').select('*').order('created_at', { ascending: false }))
export const createBlog         = (v) => handle(getBrowserSupabase().from('blogs').insert(v).select().single())
export const updateBlog         = (id, v) => handle(getBrowserSupabase().from('blogs').update(v).eq('id', id).select().single())
export const deleteBlog         = (id) => handle(getBrowserSupabase().from('blogs').delete().eq('id', id))

// ══════════════════════════════════════════════════════════════
//  LOAD ALL — called once on app start
// ══════════════════════════════════════════════════════════════

export async function loadPublic() {
  const [company, heroSlides, siteProducts, services, testimonials, siteProjects, blogs] = await Promise.all([
    getCompany(),
    getHeroSlides(),
    getSiteProducts(),
    getServices(),
    getTestimonials(),
    getSiteProjects(),
    getBlogs(),
  ])
  return { company, heroSlides, siteProducts, services, testimonials, siteProjects, blogs }
}

export async function loadAdmin() {
  // blogs again: signed in, RLS also returns drafts that the public site and sitemap leave out.
  const [clients, inventory, orders, employees, inquiries, blogs] = await Promise.all([
    getClients(),
    getInventory(),
    getOrders(),
    getEmployees(),
    getInquiries(),
    getBlogs(),
  ])
  return { clients, inventory, orders, employees, inquiries, blogs }
}
