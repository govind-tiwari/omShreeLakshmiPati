import { useState } from 'react'
import { fmt, fmtDate, grandTotal, sendWA, sendMail, buildInvoiceText, buildReminderText } from '../../../utils/helpers'
import { useIsMobile } from '../../../utils/hooks'
import { Confirm } from '../../shared'
import { InvoiceView, WarrantyView, QuoteView } from './PrintViews'

/* ── DASHBOARD ────────────────────────────────── */
export function BizDashboard({ dbContext, setPage }) {
  const isMobile = useIsMobile()
  const { db } = dbContext
  const orders = db.orders || []
  const rev  = orders.filter(o => o.paid).reduce((s, o) => s + grandTotal(o), 0)
  const pend = orders.filter(o => !o.paid).reduce((s, o) => s + grandTotal(o), 0)
  const unpaidSal = (db.salaries || []).filter(s => !s.paid).reduce((t, s) => t + Number(s.amount), 0)
  const overdue = orders.filter(o => o.status === 'Overdue')
  const lowStock = (db.inventory || []).filter(i => Number(i.stock_qty) <= Number(i.low_stock_alert) && Number(i.low_stock_alert) > 0)

  return (
    <div>
      <div className="stats-grid">
        <div className="stat-card"><div className="stat-value">{db.clients?.length ?? 0}</div><div className="stat-label">Total Clients</div><div className="stat-sub">Active accounts</div></div>
        <div className="stat-card"><div className="stat-value">{fmt(rev)}</div><div className="stat-label">Revenue Collected</div></div>
        <div className="stat-card"><div className="stat-value" style={{ color: 'var(--yellow)' }}>{fmt(pend)}</div><div className="stat-label">Pending Payments</div><div className="stat-sub">{orders.filter(o => !o.paid).length} invoices</div></div>
        <div className="stat-card"><div className="stat-value" style={{ color: 'var(--red)' }}>{fmt(unpaidSal)}</div><div className="stat-label">Salary Pending</div></div>
      </div>

      {/* Low stock warning */}
      {lowStock.length > 0 && (
        <div style={{ background: 'rgba(234,179,8,.07)', border: '1px solid rgba(234,179,8,.25)', borderRadius: 'var(--rl)', padding: '.9rem 1.25rem', marginBottom: '1.25rem', display: 'flex', gap: '.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ color: 'var(--yellow)', fontWeight: 700, fontSize: '.85rem' }}>⚠️ Low Stock:</span>
          {lowStock.map(i => <span key={i.id} style={{ background: 'var(--yellow-d)', color: 'var(--yellow)', padding: '.18rem .6rem', borderRadius: '20px', fontSize: '.7rem', fontWeight: 700 }}>{i.name} ({i.stock_qty} left)</span>)}
          <button className="btn btn-ghost btn-xs" onClick={() => setPage('biz-inventory')} style={{ marginLeft: 'auto' }}>Manage Inventory →</button>
        </div>
      )}

      {/* Quick actions */}
      <div className="section-label" style={{ marginBottom: '.6rem' }}>Quick Actions</div>
      <div className="qa-grid">
        {[['📋','New Invoice','biz-orders'],['👤','Add Client','biz-clients'],['💰','Pay Salary','biz-salaries'],['📣','Notifications','biz-notify'],['📦','Inventory','biz-inventory'],['👷','Add Employee','biz-employees']].map(([ic, lb, pg]) => (
          <div className="qa-card" key={lb} onClick={() => setPage(pg)}>
            <div className="qa-icon">{ic}</div>
            <div className="qa-label">{lb}</div>
          </div>
        ))}
      </div>

      {/* Overdue */}
      {overdue.length > 0 && (
        <div className="card" style={{ marginBottom: '1.25rem', borderColor: 'rgba(239,68,68,.3)' }}>
          <div className="card-header" style={{ borderColor: 'rgba(239,68,68,.18)' }}>
            <span className="card-title" style={{ color: 'var(--red)' }}>⚠️ Overdue Invoices</span>
          </div>
          {isMobile ? (
            <div className="mobile-list" style={{ padding: '0 1rem 1rem' }}>
              {overdue.map(o => (
                <div className="mobile-card" key={o.id}>
                  <div className="mobile-card-row">
                    <span className="mobile-card-title">{o.invoice_no}</span>
                    <span className="mobile-card-hl" style={{ color: 'var(--red)' }}>{fmt(grandTotal(o))}</span>
                  </div>
                  <div className="mobile-card-sub">
                    {o.clients?.name} <br/> Due: <span style={{ color: 'var(--red)' }}>{fmtDate(o.due_date)}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table">
                <thead><tr><th>Invoice</th><th>Client</th><th>Due Date</th><th>Amount</th></tr></thead>
                <tbody>
                  {overdue.map(o => (
                    <tr key={o.id}>
                      <td><strong>{o.invoice_no}</strong></td>
                      <td>{o.clients?.name}</td>
                      <td style={{ color: 'var(--red)' }}>{fmtDate(o.due_date)}</td>
                      <td>{fmt(grandTotal(o))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Recent orders */}
      <div className="card">
        <div className="card-header"><span className="card-title">Recent Orders</span></div>
        {isMobile ? (
          <div className="mobile-list" style={{ padding: '0 1rem 1rem' }}>
            {orders.slice(0, 6).map(o => (
              <div className="mobile-card" key={o.id}>
                <div className="mobile-card-row">
                  <span className="mobile-card-title">{o.invoice_no}</span>
                  <span className="mobile-card-hl">{fmt(grandTotal(o))}</span>
                </div>
                <div className="mobile-card-row">
                  <span className="mobile-card-sub">{o.clients?.name} <br/> {fmtDate(o.date)}</span>
                  <span className={`badge badge-${o.status === 'Paid' ? 'green' : o.status === 'Overdue' ? 'red' : 'yellow'}`}>{o.status}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table">
              <thead><tr><th>Invoice</th><th>Client</th><th>Date</th><th>Total</th><th>Status</th></tr></thead>
              <tbody>
                {orders.slice(0, 6).map(o => (
                  <tr key={o.id}>
                    <td><strong>{o.invoice_no}</strong></td>
                    <td>{o.clients?.name}</td>
                    <td>{fmtDate(o.date)}</td>
                    <td>{fmt(grandTotal(o))}</td>
                    <td><span className={`badge badge-${o.status === 'Paid' ? 'green' : o.status === 'Overdue' ? 'red' : 'yellow'}`}>{o.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

/* ── CLIENTS ──────────────────────────────────── */
export function BizClients({ dbContext, toast }) {
  const isMobile = useIsMobile()
  const { db, saveClient, deleteClient } = dbContext
  const [q, setQ] = useState('')
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({})
  const [del, setDel] = useState(null)
  const [saving, setSaving] = useState(false)

  const empty = { name: '', phone: '', email: '', address: '', type: 'Residential', join_date: new Date().toISOString().slice(0, 10), notes: '', gstin: '' }
  const open = (c) => { setForm(c ? { ...c } : { ...empty }); setModal(true) }

  const save = async () => {
    setSaving(true)
    try { await saveClient(form); toast(form.id ? 'Client updated ✓' : 'Client added ✓'); setModal(false) }
    catch (e) { toast('Error: ' + e.message) }
    finally { setSaving(false) }
  }
  const remove = async () => {
    try { await deleteClient(del); toast('Client removed'); setDel(null) }
    catch (e) { toast('Error: ' + e.message) }
  }

  const filtered = (db.clients || []).filter(c =>
    c.name.toLowerCase().includes(q.toLowerCase()) ||
    (c.phone || '').includes(q) ||
    (c.email || '').toLowerCase().includes(q.toLowerCase())
  )

  return (
    <div>
      {del && <Confirm msg="Remove this client?" onYes={remove} onNo={() => setDel(null)} />}
      {modal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setModal(false)}>
          <div className="modal-box">
            <div className="modal-head">
              <span className="modal-title">{form.id ? 'Edit Client' : 'New Client'}</span>
              <button className="modal-close" onClick={() => setModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Full Name *</label><input className="form-input-modal" value={form.name || ''} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Phone</label><input className="form-input-modal" value={form.phone || ''} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Email</label><input className="form-input-modal" type="email" value={form.email || ''} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
                <div className="grid-2">
                <div className="form-group"><label className="form-label">Type</label>
                  <select className="form-input-modal" value={form.type || 'Residential'} onChange={e => setForm({ ...form, type: e.target.value })}>
                    {['Residential','Commercial','Corporate','Government'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="form-group"><label className="form-label">GSTIN Number</label><input className="form-input-modal" value={form.gstin || ''} onChange={e => setForm({ ...form, gstin: e.target.value })} placeholder="Optional" /></div>
              </div>
                <div className="form-group col-full"><label className="form-label">Address</label><input className="form-input-modal" value={form.address || ''} onChange={e => setForm({ ...form, address: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Join Date</label><input className="form-input-modal" type="date" value={form.join_date || ''} onChange={e => setForm({ ...form, join_date: e.target.value })} /></div>
                <div className="form-group col-full"><label className="form-label">Notes</label><textarea className="form-input-modal" value={form.notes || ''} onChange={e => setForm({ ...form, notes: e.target.value })} /></div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost btn-sm" onClick={() => setModal(false)}>Cancel</button>
              <button className="btn btn-amber btn-sm" onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save Client'}</button>
            </div>
          </div>
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <span className="card-title">Clients ({filtered.length})</span>
          <div style={{ display: 'flex', gap: '.55rem' }}>
            <input className="search-input" placeholder="Search…" value={q} onChange={e => setQ(e.target.value)} />
            <button className="btn btn-amber btn-sm" onClick={() => open(null)}>+ Add Client</button>
          </div>
        </div>
        {isMobile ? (
          <div className="mobile-list" style={{ padding: '0 1rem 1rem' }}>
            {filtered.map(c => {
              const clientOrders = (db.orders || []).filter(o => o.client_id === c.id)
              const revenue = clientOrders.reduce((s, o) => s + grandTotal(o), 0)
              return (
                <div className="mobile-card" key={c.id}>
                  <div className="mobile-card-row">
                    <span className="mobile-card-title">{c.name}</span>
                    <span className="badge badge-steel">{c.type}</span>
                  </div>
                  <div className="mobile-card-sub">
                    <a href={`tel:${c.phone}`} style={{ color: 'var(--amber)', textDecoration: 'none' }}>{c.phone}</a>
                    <br/>{c.address}
                  </div>
                  <div className="mobile-card-row" style={{ marginTop: '0.4rem' }}>
                    <span className="mobile-card-sub">Orders: <strong>{clientOrders.length}</strong></span>
                    <span className="mobile-card-hl" style={{ color: 'var(--green)' }}>{fmt(revenue)}</span>
                  </div>
                  <div className="mobile-card-actions">
                    <button className="btn btn-ghost btn-xs" onClick={() => open(c)}>✏️ Edit</button>
                    <button className="btn btn-wa btn-xs" onClick={() => sendWA(c.phone, `Dear ${c.name}, greetings from OSL Waterproofing Salutation & Chemicals! 🙏`)}>💬</button>
                    <button className="btn btn-mail btn-xs" onClick={() => sendMail(c.email, 'Greetings', `Dear ${c.name},\n\nThank you for being our valued client.\n\n📞 +91-7070996655\n\nOSL Waterproofing Salutation & Chemicals`)}>📧</button>
                    <button className="btn btn-danger btn-xs" onClick={() => setDel(c.id)}>🗑️</button>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table">
              <thead><tr><th>Name</th><th>Phone</th><th>Email</th><th>Type</th><th>Orders</th><th>Actions</th></tr></thead>
              <tbody>
                {filtered.map(c => {
                  const clientOrders = (db.orders || []).filter(o => o.client_id === c.id)
                  const revenue = clientOrders.reduce((s, o) => s + grandTotal(o), 0)
                  return (
                    <tr key={c.id}>
                      <td><strong>{c.name}</strong><br /><span style={{ fontSize: '.7rem', color: 'var(--steel)' }}>{c.address}</span></td>
                      <td><a href={`tel:${c.phone}`} style={{ color: 'var(--amber)', textDecoration: 'none' }}>{c.phone}</a></td>
                      <td style={{ fontSize: '.8rem' }}>{c.email}</td>
                      <td><span className="badge badge-steel">{c.type}</span></td>
                      <td><strong>{clientOrders.length}</strong> orders<br /><span style={{ fontSize: '.73rem', color: 'var(--green)' }}>{fmt(revenue)}</span></td>
                      <td>
                        <div className="action-row">
                          <button className="btn btn-ghost btn-xs" onClick={() => open(c)}>✏️</button>
                          <button className="btn btn-wa btn-xs" onClick={() => sendWA(c.phone, `Dear ${c.name}, greetings from OSL Waterproofing Salutation & Chemicals! 🙏`)}>💬</button>
                          <button className="btn btn-mail btn-xs" onClick={() => sendMail(c.email, 'Greetings', `Dear ${c.name},\n\nThank you for being our valued client.\n\n📞 +91-7070996655\n\nOSL Waterproofing Salutation & Chemicals`)}>📧</button>
                          <button className="btn btn-danger btn-xs" onClick={() => setDel(c.id)}>🗑️</button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

/* ── ORDERS / INVOICES ────────────────────────── */
export function BizOrders({ dbContext, toast }) {
  const isMobile = useIsMobile()
  const { db, saveOrder, deleteOrder, markOrderPaid, getNextInvoiceNo } = dbContext
  const [q, setQ] = useState('')
  const [modal, setModal] = useState(false)
  const [viewOrder, setViewOrder] = useState(null)
  const [viewWarranty, setViewWarranty] = useState(null)
  const [del, setDel] = useState(null)
  const [saving, setSaving] = useState(false)

  const blankItem = () => ({ inventory_id: '', name: '', qty: 1, price: 0, unit: '', hsn: '' })
  const [form, setForm] = useState({ invoice_no: '', client_id: '', date: new Date().toISOString().slice(0, 10), due_date: '', status: 'Pending', items: [blankItem()], notes: '' })

  const openNew = async () => {
    const inv = await getNextInvoiceNo()
    setForm({ invoice_no: inv, client_id: '', date: new Date().toISOString().slice(0, 10), due_date: '', status: 'Pending', items: [blankItem()], notes: '', warranty: '', place_of_supply: '10-Bihar' })
    setModal(true)
  }
  const openEdit = (o) => {
    setForm({ ...o, client_id: o.client_id, items: (o.order_items || []).map(i => ({ ...i })) })
    setModal(true)
  }
  const onClientChange = (clientId) => {
    const client = (db.clients || []).find(c => c.id === clientId)
    let newForm = { ...form, client_id: clientId }
    if (client) {
      if (client.quoted_price && form.items.length === 1 && !form.items[0].price) {
        newForm.items = [{ ...form.items[0], price: client.quoted_price }]
      }
      if (client.quoted_warranty && !form.warranty) {
        newForm.warranty = client.quoted_warranty
      }
    }
    setForm(newForm)
  }
  const setItem = (idx, k, v) => setForm(f => ({ ...f, items: f.items.map((it, i) => i === idx ? { ...it, [k]: v } : it) }))

  const pickInventory = (idx, invId) => {
    const inv = (db.inventory || []).find(i => i.id === invId)
    if (inv) {
      setForm(f => ({ ...f, items: f.items.map((it, i) => i === idx ? { ...it, inventory_id: invId, name: inv.name, price: inv.price, unit: inv.unit || '', hsn: inv.hsn || '' } : it) }))
    } else {
      setForm(f => ({ ...f, items: f.items.map((it, i) => i === idx ? { ...it, inventory_id: '', name: '', price: 0, unit: '', hsn: '' } : it) }))
    }
  }

  const save = async () => {
    if (!form.client_id) { toast('Please select a client'); return }
    setSaving(true)
    try {
      const oldItems = viewOrder ? (viewOrder.order_items || []) : []
      await saveOrder(form, oldItems)
      toast(form.id ? 'Invoice updated ✓' : 'Invoice created ✓')
      setModal(false)
    } catch (e) { toast('Error: ' + e.message) }
    finally { setSaving(false) }
  }

  const remove = async () => {
    try { await deleteOrder(del); toast('Invoice deleted'); setDel(null) }
    catch (e) { toast('Error: ' + e.message) }
  }

  const doPay = async (id) => {
    try { await markOrderPaid(id); toast('Marked as paid ✓') }
    catch (e) { toast('Error: ' + e.message) }
  }

  const formSub = form.items.reduce((t, i) => t + (i.qty * i.price), 0)
  const formGst = Math.round(formSub * 0.18)

  const filtered = (db.orders || []).filter(o => {
    return (o.invoice_no || '').toLowerCase().includes(q.toLowerCase()) ||
           (o.clients?.name || '').toLowerCase().includes(q.toLowerCase())
  })

  return (
    <div>
      {del && <Confirm msg="Delete this invoice? Stock will be restored." onYes={remove} onNo={() => setDel(null)} />}

      {viewOrder && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setViewOrder(null)}>
          <div className="modal-box modal-lg">
            <div className="modal-head">
              <span className="modal-title">Invoice — {viewOrder.invoice_no}</span>
              <button className="modal-close" onClick={() => setViewOrder(null)}>×</button>
            </div>
            <div className="modal-body">
              <InvoiceView order={viewOrder} client={viewOrder.clients || {}} />
            </div>
          </div>
        </div>
      )}

      {viewWarranty && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setViewWarranty(null)}>
          <div className="modal-box modal-lg">
            <div className="modal-head">
              <span className="modal-title">Warranty — {viewWarranty.invoice_no}</span>
              <button className="modal-close" onClick={() => setViewWarranty(null)}>×</button>
            </div>
            <div className="modal-body">
              <WarrantyView order={viewWarranty} client={viewWarranty.clients || {}} />
            </div>
          </div>
        </div>
      )}

      {modal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setModal(false)}>
          <div className="modal-box modal-lg">
            <div className="modal-head">
              <span className="modal-title">{form.id ? 'Edit Invoice' : 'New Invoice'}</span>
              <button className="modal-close" onClick={() => setModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="grid-3">
                <div className="form-group"><label className="form-label">Invoice No</label><input className="form-input-modal" value={form.invoice_no || ''} onChange={e => setForm({ ...form, invoice_no: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Client *</label>
                  <select className="form-input-modal" value={form.client_id || ''} onChange={e => onClientChange(e.target.value)}>
                    <option value="">Select client…</option>
                    {(db.clients || []).map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div className="form-group"><label className="form-label">Status</label>
                  <select className="form-input-modal" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                    {['Pending','Paid','Overdue','Cancelled'].map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group"><label className="form-label">Place of Supply</label><input className="form-input-modal" value={form.place_of_supply || ''} onChange={e => setForm({ ...form, place_of_supply: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Invoice Date</label><input className="form-input-modal" type="date" value={form.date || ''} onChange={e => setForm({ ...form, date: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Due Date</label><input className="form-input-modal" type="date" value={form.due_date || ''} onChange={e => setForm({ ...form, due_date: e.target.value })} /></div>
              </div>

              <div className="divider" />
              <div className="section-label">Line Items (stock deducted automatically)</div>

              {form.items.map((it, idx) => (
                <div key={idx} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr auto', gap: '.45rem', alignItems: 'end', marginBottom: '.45rem' }}>
                  <div className="form-group">
                    {idx === 0 && <label className="form-label">Product / Service</label>}
                    <select className="form-input-modal" value={it.inventory_id || ''} onChange={e => pickInventory(idx, e.target.value)}>
                      <option value="">Custom / Select…</option>
                      {(db.inventory || []).map(i => (
                        <option key={i.id} value={i.id}>
                          {i.name} — {fmt(i.price)} | Stock: {i.stock_qty} {i.unit}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    {idx === 0 && <label className="form-label">HSN</label>}
                    <input className="form-input-modal" value={it.hsn || ''} onChange={e => setItem(idx, 'hsn', e.target.value)} />
                  </div>
                  <div className="form-group">
                    {idx === 0 && <label className="form-label">Qty</label>}
                    <input className="form-input-modal" type="number" min="0.01" step="0.01" value={it.qty} onChange={e => setItem(idx, 'qty', +e.target.value)} />
                  </div>
                  <div className="form-group">
                    {idx === 0 && <label className="form-label">Unit</label>}
                    <input className="form-input-modal" value={it.unit || ''} onChange={e => setItem(idx, 'unit', e.target.value)} placeholder="Bag/sqft" />
                  </div>
                  <div className="form-group">
                    {idx === 0 && <label className="form-label">Rate (₹)</label>}
                    <input className="form-input-modal" type="number" value={it.price} onChange={e => setItem(idx, 'price', +e.target.value)} />
                  </div>
                  <button className="btn btn-danger btn-xs" style={{ marginBottom: 1 }} onClick={() => setForm(f => ({ ...f, items: f.items.filter((_, i) => i !== idx) }))}>✕</button>
                </div>
              ))}
              <button className="btn btn-ghost btn-sm" onClick={() => setForm(f => ({ ...f, items: [...f.items, blankItem()] }))}>+ Add Line</button>

              {form.items.length > 0 && (
                <div style={{ background: 'var(--panel)', padding: '1rem', borderRadius: 'var(--r)', fontSize: '.85rem', marginTop: '.6rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--steel-l)', marginBottom: '.25rem' }}><span>Subtotal</span><span>{fmt(formSub)}</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--steel-l)', marginBottom: '.25rem' }}><span>GST 18%</span><span>{fmt(formGst)}</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: 'var(--amber)', fontSize: '1rem' }}><span>Grand Total</span><span>{fmt(formSub + formGst)}</span></div>
                </div>
              )}
              <div className="form-group"><label className="form-label">Warranty / Guarantee</label><input className="form-input-modal" value={form.warranty || ''} onChange={e => setForm({ ...form, warranty: e.target.value })} placeholder="e.g. 5 Years" /></div>
              <div className="form-group"><label className="form-label">Notes</label><textarea className="form-input-modal" value={form.notes || ''} onChange={e => setForm({ ...form, notes: e.target.value })} /></div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost btn-sm" onClick={() => setModal(false)}>Cancel</button>
              <button className="btn btn-amber btn-sm" onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save Invoice'}</button>
            </div>
          </div>
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <span className="card-title">Invoices & Orders ({filtered.length})</span>
          <div style={{ display: 'flex', gap: '.55rem' }}>
            <input className="search-input" placeholder="Search…" value={q} onChange={e => setQ(e.target.value)} />
            <button className="btn btn-amber btn-sm" onClick={openNew}>+ New Invoice</button>
          </div>
        </div>
        {isMobile ? (
          <div className="mobile-list" style={{ padding: '0 1rem 1rem' }}>
            {filtered.map(o => (
              <div className="mobile-card" key={o.id}>
                <div className="mobile-card-row">
                  <span className="mobile-card-title">{o.invoice_no}</span>
                  <span className="mobile-card-hl">{fmt(grandTotal(o))}</span>
                </div>
                <div className="mobile-card-row">
                  <span className="mobile-card-sub">
                    {o.clients?.name} <br/> {o.clients?.phone}
                  </span>
                  <span className={`badge badge-${o.status === 'Paid' ? 'green' : o.status === 'Overdue' ? 'red' : 'yellow'}`}>{o.status}</span>
                </div>
                <div className="mobile-card-sub">
                  Date: {fmtDate(o.date)} <br/>
                  Due: <span style={{ color: o.status === 'Overdue' ? 'var(--red)' : 'inherit' }}>{fmtDate(o.due_date)}</span>
                </div>
                <div className="mobile-card-actions">
                  <button className="btn btn-ghost btn-xs" onClick={() => setViewOrder(o)}>👁️ View</button>
                  <button className="btn btn-ghost btn-xs" onClick={() => { openEdit(o); setViewOrder(o) }}>✏️ Edit</button>
                  {!o.paid && <button className="btn btn-success btn-xs" onClick={() => doPay(o.id)}>✓ Paid</button>}
                  {o.clients && <button className="btn btn-wa btn-xs" onClick={() => sendWA(o.clients.phone, buildInvoiceText(o, o.clients, o.order_items || []))}>💬</button>}
                  {o.clients && <button className="btn btn-mail btn-xs" onClick={() => sendMail(o.clients.email, `Invoice ${o.invoice_no}`, buildInvoiceText(o, o.clients, o.order_items || []))}>📧</button>}
                  {o.warranty && <button className="btn btn-primary btn-xs" onClick={() => { setViewWarranty(o); setTimeout(() => document.getElementById('print-cert-btn')?.click(), 100) }}>📜 Cert</button>}
                  <button className="btn btn-danger btn-xs" onClick={() => setDel(o.id)}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table">
              <thead><tr><th>Invoice</th><th>Client</th><th>Date</th><th>Due</th><th>Total</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {filtered.map(o => (
                  <tr key={o.id}>
                    <td><strong>{o.invoice_no}</strong></td>
                    <td>{o.clients?.name}<br /><span style={{ fontSize: '.7rem', color: 'var(--steel)' }}>{o.clients?.phone}</span></td>
                    <td>{fmtDate(o.date)}</td>
                    <td style={{ color: o.status === 'Overdue' ? 'var(--red)' : 'inherit' }}>{fmtDate(o.due_date)}</td>
                    <td><strong>{fmt(grandTotal(o))}</strong></td>
                    <td><span className={`badge badge-${o.status === 'Paid' ? 'green' : o.status === 'Overdue' ? 'red' : 'yellow'}`}>{o.status}</span></td>
                    <td>
                      <div className="action-row">
                        <button className="btn btn-ghost btn-xs" onClick={() => setViewOrder(o)}>👁️</button>
                        <button className="btn btn-ghost btn-xs" onClick={() => { openEdit(o); setViewOrder(o) }}>✏️</button>
                        {!o.paid && <button className="btn btn-success btn-xs" onClick={() => doPay(o.id)}>✓ Paid</button>}
                        {o.clients && <button className="btn btn-wa btn-xs" onClick={() => sendWA(o.clients.phone, buildInvoiceText(o, o.clients, o.order_items || []))}>💬</button>}
                        {o.clients && <button className="btn btn-mail btn-xs" onClick={() => sendMail(o.clients.email, `Invoice ${o.invoice_no}`, buildInvoiceText(o, o.clients, o.order_items || []))}>📧</button>}
                        {o.warranty && <button className="btn btn-primary btn-xs" onClick={() => { setViewWarranty(o); setTimeout(() => document.getElementById('print-cert-btn')?.click(), 100) }}>📜 Cert</button>}
                        <button className="btn btn-danger btn-xs" onClick={() => setDel(o.id)}>🗑️</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

/* ── INQUIRIES / REQUESTS ───────────────────── */
export function BizInquiries({ dbContext, toast, setPage }) {
  const isMobile = useIsMobile()
  const { db, saveClient, deleteInquiry, saveInquiry } = dbContext
  const [q, setQ] = useState('')
  const [del, setDel] = useState(null)
  const [quoteModal, setQuoteModal] = useState(null)
  const [quotePrice, setQuotePrice] = useState('')
  const [quoteSqft, setQuoteSqft] = useState('')
  const [quoteWarranty, setQuoteWarranty] = useState('')
  const [quoteDetails, setQuoteDetails] = useState('')

  const remove = async () => {
    try { await deleteInquiry(del); toast('Inquiry deleted'); setDel(null) }
    catch (e) { toast('Error: ' + e.message) }
  }

  const convertToClient = async (inq) => {
    try {
      const form = {
        name: inq.name,
        phone: inq.phone || '',
        email: inq.email || '',
        address: '',
        type: 'Residential',
        join_date: new Date().toISOString().slice(0, 10),
        notes: `Converted from Inquiry. Service requested: ${inq.service}\nMessage: ${inq.message || ''}`,
        quoted_price: inq.quoted_price || null,
        quoted_warranty: inq.quoted_warranty || ''
      }
      await saveClient(form)
      await deleteInquiry(inq.id)
      toast('Converted to Client successfully! You can now generate a quote/invoice.')
      setPage('biz-clients')
    } catch (e) {
      toast('Error converting: ' + e.message)
    }
  }

  const openQuote = (inq) => {
    setQuoteModal(inq)
    setQuotePrice(inq.quoted_price || '')
    setQuoteSqft('')
    setQuoteWarranty(inq.quoted_warranty || '')
    setQuoteDetails(inq.quoted_details || `Waterproofing for ${inq.service || 'your property'}`)
  }

  const quoteTotal = quotePrice && quoteSqft ? Number(quotePrice) * Number(quoteSqft) : Number(quotePrice || 0)

  const doSendQuoteWA = async () => {
    if (!quoteModal.phone) return toast('No phone number')
    try { await saveInquiry({ id: quoteModal.id, quoted_price: quotePrice, quoted_warranty: quoteWarranty }) } catch(e) {}
    const sqftInfo = quoteSqft ? ` (${quoteSqft} sqft × Rs. ${quotePrice}/sqft)` : ''
    const msg = `Hi ${quoteModal.name},\n\nThank you for contacting OSL Waterproofing Salutation & Chemicals regarding ${quoteModal.service || 'our services'}.\n\nBased on your request, our estimated quote is *Rs. ${quoteTotal.toLocaleString('en-IN')}*${sqftInfo}.\n\nDetails: ${quoteDetails}${quoteWarranty ? `\nWarranty: ${quoteWarranty}` : ''}\n\nPlease let us know if you'd like to proceed! 🙏`
    sendWA(quoteModal.phone, msg)
    setQuoteModal(null)
  }

  const doSendQuoteMail = async () => {
    if (!quoteModal.email) return toast('No email')
    try { await saveInquiry({ id: quoteModal.id, quoted_price: quotePrice, quoted_warranty: quoteWarranty }) } catch(e) {}
    const sqftInfo = quoteSqft ? ` (${quoteSqft} sqft × Rs. ${quotePrice}/sqft)` : ''
    const msg = `Hi ${quoteModal.name},\n\nThank you for contacting OSL Waterproofing Salutation & Chemicals regarding ${quoteModal.service || 'our services'}.\n\nBased on your request, our estimated quote is Rs. ${quoteTotal.toLocaleString('en-IN')}${sqftInfo}.\n\nDetails: ${quoteDetails}${quoteWarranty ? `\nWarranty: ${quoteWarranty}` : ''}\n\nPlease let us know if you'd like to proceed!\n\nBest Regards,\nOSL Waterproofing Salutation & Chemicals`
    sendMail(quoteModal.email, 'Quote from OSL Waterproofing Salutation & Chemicals', msg)
    setQuoteModal(null)
  }
  const printQuote = () => {
    const w = window.open('', '_blank')
    w.document.write(`<!DOCTYPE html><html><head><title>Quotation</title>
    <style>body{margin:0;padding:2rem;font-family:sans-serif}</style></head><body>`)
    w.document.write(document.getElementById('quote-print-area').innerHTML)
    w.document.write('</body></html>')
    w.document.close()
    w.focus()
    setTimeout(() => w.print(), 300)
  }

  const filtered = (db.inquiries || []).filter(i =>
    (i.name || '').toLowerCase().includes(q.toLowerCase()) ||
    (i.phone || '').includes(q) ||
    (i.email || '').toLowerCase().includes(q.toLowerCase())
  )

  return (
    <div>
      {del && <Confirm msg="Delete this request?" onYes={remove} onNo={() => setDel(null)} />}
      
      {quoteModal && (
        <div className="modal-overlay" style={{ alignItems: 'flex-start', paddingTop: '2rem' }}>
          <div className="modal" style={{ maxWidth: '800px', width: '100%', maxHeight: '90vh', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3>Quotation: {quoteModal.name}</h3>
              <button className="btn btn-ghost" onClick={() => setQuoteModal(null)}>✕ Close</button>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Rate / sqft (Rs.)</label>
                <input className="form-input" type="number" value={quotePrice} onChange={e => setQuotePrice(e.target.value)} placeholder="e.g. 45" />
              </div>
              <div className="form-group">
                <label className="form-label">Quantity (sqft)</label>
                <input className="form-input" type="number" value={quoteSqft} onChange={e => setQuoteSqft(e.target.value)} placeholder="e.g. 500" />
              </div>
              <div className="form-group">
                <label className="form-label">Warranty / Guarantee</label>
                <input className="form-input" value={quoteWarranty} onChange={e => setQuoteWarranty(e.target.value)} placeholder="e.g. 5 Years" />
              </div>
              <div className="form-group">
                <label className="form-label">Scope / Details</label>
                <input className="form-input" value={quoteDetails} onChange={e => setQuoteDetails(e.target.value)} placeholder="Service description" />
              </div>
            </div>

            {quotePrice && quoteSqft && (
              <div style={{ background: 'rgba(234,179,8,.08)', border: '1px solid rgba(234,179,8,.25)', borderRadius: '8px', padding: '.65rem 1rem', marginBottom: '1rem', fontSize: '.85rem', display: 'flex', gap: '2rem', alignItems: 'center' }}>
                <span style={{ color: 'var(--steel-l)' }}>{quoteSqft} sqft × Rs. {quotePrice}/sqft</span>
                <span style={{ fontWeight: 700, color: 'var(--amber)', fontSize: '1rem' }}>= Rs. {quoteTotal.toLocaleString('en-IN')}</span>
              </div>
            )}

            <div style={{ flex: 1, overflowY: 'auto', background: '#f5f7fa', padding: '1rem', borderRadius: '4px' }}>
              <div id="quote-print-area">
                <QuoteView inquiry={quoteModal} quotePrice={quotePrice} quoteSqft={quoteSqft} quoteTotal={quoteTotal} quoteDetails={quoteDetails} />
              </div>
            </div>

            <div className="modal-actions" style={{ marginTop: '1.5rem', justifyContent: 'flex-end', display: 'flex', gap: '.5rem' }}>
              {quoteModal.phone && <button className="btn btn-wa" onClick={doSendQuoteWA} disabled={!quotePrice}>WhatsApp Quote</button>}
              {quoteModal.email && <button className="btn btn-mail" onClick={doSendQuoteMail} disabled={!quotePrice}>Email Quote</button>}
              <button className="btn btn-primary" onClick={printQuote} disabled={!quotePrice}>🖨️ Print PDF</button>
            </div>
          </div>
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <span className="card-title">Website Requests ({filtered.length})</span>
          <div style={{ display: 'flex', gap: '.55rem' }}>
            <input className="search-input" placeholder="Search…" value={q} onChange={e => setQ(e.target.value)} />
          </div>
        </div>
        {isMobile ? (
          <div className="mobile-list" style={{ padding: '0 1rem 1rem' }}>
            {filtered.length === 0 && <div style={{ textAlign: 'center', color: 'var(--steel)' }}>No requests found.</div>}
            {filtered.map(i => (
              <div className="mobile-card" key={i.id}>
                <div className="mobile-card-row">
                  <span className="mobile-card-title">{i.name}</span>
                  <span className="badge badge-steel">{i.service || 'General'}</span>
                </div>
                <div className="mobile-card-sub">
                  Date: {fmtDate(i.created_at)} <br/>
                  <span style={{ color: 'var(--amber)' }}>{i.phone}</span> {i.email && `| ${i.email}`}
                </div>
                <div className="mobile-card-sub" style={{ fontStyle: 'italic', background: 'var(--panel)', padding: '0.5rem', borderRadius: '4px' }}>
                  "{i.message}"
                </div>
                <div className="mobile-card-actions">
                  {i.phone && <a href={`tel:${i.phone}`} className="btn btn-ghost btn-xs" style={{ textDecoration: 'none' }}>📞 Call</a>}
                  {i.phone && <button className="btn btn-wa btn-xs" onClick={() => sendWA(i.phone, `Hi ${i.name}, we received your request for ${i.service || 'our services'}. How can we help you?`)}>💬 WA</button>}
                  {i.email && <a href={`mailto:${i.email}`} className="btn btn-mail btn-xs" style={{ textDecoration: 'none' }}>📧 Email</a>}
                  <button className="btn btn-primary btn-xs" onClick={() => openQuote(i)}>📄 Quote</button>
                  <button className="btn btn-success btn-xs" onClick={() => convertToClient(i)}>➕ Client</button>
                  <button className="btn btn-danger btn-xs" onClick={() => setDel(i.id)}>🗑️ Del</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table">
              <thead><tr><th>Date</th><th>Name & Contact</th><th>Service</th><th>Message</th><th>Actions</th></tr></thead>
              <tbody>
                {filtered.length === 0 && <tr><td colSpan="5" style={{ textAlign: 'center', color: 'var(--steel)' }}>No requests found.</td></tr>}
                {filtered.map(i => (
                  <tr key={i.id}>
                    <td style={{ fontSize: '.8rem', color: 'var(--steel)' }}>{fmtDate(i.created_at)}</td>
                    <td>
                      <strong>{i.name}</strong><br/>
                      <span style={{ fontSize: '.75rem', color: 'var(--amber)' }}>{i.phone}</span>
                      {i.email && <><br/><span style={{ fontSize: '.75rem', color: 'var(--steel)' }}>{i.email}</span></>}
                    </td>
                    <td><span className="badge badge-steel">{i.service || 'General'}</span></td>
                    <td style={{ maxWidth: '250px', whiteSpace: 'pre-wrap', fontSize: '.8rem', color: 'var(--steel-l)' }}>{i.message}</td>
                    <td>
                      <div className="action-row">
                        {i.phone && <a href={`tel:${i.phone}`} className="btn btn-ghost btn-xs" style={{ textDecoration: 'none', padding: '0.2rem' }}>📞</a>}
                        {i.phone && <button className="btn btn-wa btn-xs" style={{ padding: '0.2rem' }} onClick={() => sendWA(i.phone, `Hi ${i.name}, we received your request for ${i.service || 'our services'}. How can we help you?`)}>💬</button>}
                        {i.email && <a href={`mailto:${i.email}`} className="btn btn-mail btn-xs" style={{ textDecoration: 'none', padding: '0.2rem' }}>📧</a>}
                        <button className="btn btn-primary btn-xs" onClick={() => openQuote(i)}>📄 Quote</button>
                        <button className="btn btn-success btn-xs" onClick={() => convertToClient(i)}>➕ Client</button>
                        <button className="btn btn-danger btn-xs" style={{ padding: '0.2rem' }} onClick={() => setDel(i.id)}>🗑️</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
