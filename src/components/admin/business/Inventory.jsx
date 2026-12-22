import { useState, useRef } from 'react'
import Image from 'next/image'
import { fmt, fmtDate } from '../../../utils/helpers'
import { useIsMobile } from '../../../utils/hooks'
import { Confirm } from '../../shared'

import imageCompression from 'browser-image-compression'

/* ── IMAGE UPLOADER ──────────────────────────────────────────── */
function ImageUpload({ currentUrl, onFile }) {
  const ref = useRef()
  const [preview, setPreview] = useState(currentUrl || null)
  const pick = async (e) => {
    const f = e.target.files[0]
    if (!f) return
    
    try {
      const options = {
        maxSizeMB: 1,
        maxWidthOrHeight: 1200,
        useWebWorker: true
      }
      const compressedFile = await imageCompression(f, options)
      setPreview(URL.createObjectURL(compressedFile))
      onFile(compressedFile)
    } catch (error) {
      setPreview(URL.createObjectURL(f))
      onFile(f)
    }
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '.5rem' }}>
      <div
        onClick={() => ref.current.click()}
        style={{ width: '100%', height: 140, background: 'var(--panel)', border: '2px dashed var(--border)', borderRadius: 'var(--r)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', overflow: 'hidden', position: 'relative', transition: 'border-color .2s' }}
        onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--amber)'}
        onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
      >
        {preview
          ? <Image src={preview} alt="Selected inventory image preview" fill unoptimized style={{ objectFit: 'cover' }} />
          : <div style={{ textAlign: 'center', color: 'var(--steel)' }}><div style={{ fontSize: '1.8rem', marginBottom: '.3rem' }}>📷</div><div style={{ fontSize: '.78rem' }}>Click to upload image</div></div>
        }
      </div>
      <input ref={ref} type="file" accept="image/*" style={{ display: 'none' }} onChange={pick} />
      <div style={{ fontSize: '.68rem', color: 'var(--steel)' }}>Supports JPG, PNG, WebP · Max 5MB</div>
    </div>
  )
}

/* ── RESTOCK MODAL ───────────────────────────────────────────── */
function RestockModal({ item, onSave, onClose }) {
  const [qty, setQty] = useState('')
  const [note, setNote] = useState('')
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box modal-sm">
        <div className="modal-head"><span className="modal-title">Restock — {item.name}</span><button className="modal-close" onClick={onClose}>×</button></div>
        <div className="modal-body">
          <div style={{ background: 'var(--panel)', padding: '1rem', borderRadius: 'var(--r)', marginBottom: '.25rem' }}>
            <div style={{ fontSize: '.75rem', color: 'var(--steel)' }}>Current Stock</div>
            <div style={{ fontFamily: 'var(--fd)', fontSize: '1.6rem', color: 'var(--amber)' }}>{item.stock_qty} <span style={{ fontSize: '.9rem', color: 'var(--steel)' }}>{item.unit}</span></div>
          </div>
          <div className="form-group">
            <label className="form-label">Add Quantity ({item.unit})</label>
            <input className="form-input-modal" type="number" min="0" placeholder="0" value={qty} onChange={e => setQty(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Note (optional)</label>
            <input className="form-input-modal" placeholder="e.g. New stock from supplier" value={note} onChange={e => setNote(e.target.value)} />
          </div>
          {qty && <div style={{ background: 'var(--green-d)', border: '1px solid rgba(34,197,94,.2)', borderRadius: 'var(--r)', padding: '.7rem', fontSize: '.82rem', color: 'var(--green)' }}>
            New stock will be: <strong>{Number(item.stock_qty) + Number(qty)} {item.unit}</strong>
          </div>}
        </div>
        <div className="modal-footer">
          <button className="btn btn-ghost btn-sm" onClick={onClose}>Cancel</button>
          <button className="btn btn-success btn-sm" onClick={() => qty && onSave(Number(qty), note)}>+ Add Stock</button>
        </div>
      </div>
    </div>
  )
}

/* ── STOCK HISTORY MODAL ─────────────────────────────────────── */
function StockHistoryModal({ item, onClose, getTransactions }) {
  const isMobile = useIsMobile()
  const [txns, setTxns] = useState(null)
  useState(() => {
    getTransactions(item.id).then(setTxns).catch(() => setTxns([]))
  }, [])
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box modal-lg">
        <div className="modal-head"><span className="modal-title">Stock History — {item.name}</span><button className="modal-close" onClick={onClose}>×</button></div>
        <div className="modal-body" style={{ padding: 0 }}>
          {txns === null ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--steel)' }}>Loading…</div>
          ) : txns.length === 0 ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--steel)' }}>No transactions yet</div>
          ) : isMobile ? (
            <div className="mobile-list" style={{ padding: '1rem' }}>
              {txns.map(t => (
                <div className="mobile-card" key={t.id}>
                  <div className="mobile-card-row">
                    <span className="mobile-card-title">{fmtDate(t.created_at)}</span>
                    <span className={`badge badge-${t.type === 'restock' ? 'green' : 'red'}`}>{t.type}</span>
                  </div>
                  <div className="mobile-card-row" style={{ marginTop: '0.4rem' }}>
                    <span className="mobile-card-sub">Invoice: {t.orders?.invoice_no || '—'}<br/>{t.note || ''}</span>
                    <strong style={{ color: t.type === 'restock' ? 'var(--green)' : 'var(--red)' }}>{t.type === 'restock' ? '+' : '-'}{t.qty}</strong>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table">
                <thead><tr><th>Date</th><th>Type</th><th>Qty</th><th>Before</th><th>After</th><th>Invoice</th><th>Note</th></tr></thead>
                <tbody>
                  {txns.map(t => (
                    <tr key={t.id}>
                      <td>{fmtDate(t.created_at)}</td>
                      <td><span className={`badge badge-${t.type === 'restock' ? 'green' : 'red'}`}>{t.type}</span></td>
                      <td><strong style={{ color: t.type === 'restock' ? 'var(--green)' : 'var(--red)' }}>{t.type === 'restock' ? '+' : '-'}{t.qty}</strong></td>
                      <td>{t.stock_before}</td>
                      <td>{t.stock_after}</td>
                      <td style={{ fontSize: '.78rem' }}>{t.orders?.invoice_no || '—'}</td>
                      <td style={{ fontSize: '.78rem', color: 'var(--steel)' }}>{t.note || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* ── INVENTORY FORM MODAL ────────────────────────────────────── */
function InventoryFormModal({ item, onSave, onClose }) {
  const [form, setForm] = useState(item || { name: '', price: 0, unit: 'sqft', stock_qty: 0, low_stock_alert: 10, category: '', image_url: '' })
  const [imageFile, setImageFile] = useState(null)
  const [saving, setSaving] = useState(false)
  const save = async () => {
    setSaving(true)
    try { await onSave(form, imageFile) } finally { setSaving(false) }
  }
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box modal-lg">
        <div className="modal-head"><span className="modal-title">{item?.id ? 'Edit' : 'Add'} Inventory Item</span><button className="modal-close" onClick={onClose}>×</button></div>
        <div className="modal-body">
          <div className="grid-2">
            {/* Left column — fields */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '.85rem' }}>
              <div className="form-group"><label className="form-label">Product / Service Name *</label><input className="form-input-modal" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Price (₹)</label><input className="form-input-modal" type="number" value={form.price} onChange={e => setForm({ ...form, price: +e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Unit</label>
                  <select className="form-input-modal" value={form.unit} onChange={e => setForm({ ...form, unit: e.target.value })}>
                    {['sqft','job','can','roll','day','visit','piece','kg','litre','bag'].map(u => <option key={u}>{u}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group"><label className="form-label">Category</label>
                <select className="form-input-modal" value={form.category || ''} onChange={e => setForm({ ...form, category: e.target.value })}>
                  <option value="">Select…</option>
                  {['Service','Chemical','Material','Labour','Equipment','Other'].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Current Stock</label><input className="form-input-modal" type="number" value={form.stock_qty} onChange={e => setForm({ ...form, stock_qty: +e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Low Stock Alert</label><input className="form-input-modal" type="number" value={form.low_stock_alert} onChange={e => setForm({ ...form, low_stock_alert: +e.target.value })} /></div>
              </div>
            </div>
            {/* Right column — image */}
            <div>
              <label className="form-label" style={{ display: 'block', marginBottom: '.4rem' }}>Product Image</label>
              <ImageUpload currentUrl={form.image_url} onFile={setImageFile} />
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-ghost btn-sm" onClick={onClose}>Cancel</button>
          <button className="btn btn-amber btn-sm" onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save Item'}</button>
        </div>
      </div>
    </div>
  )
}

/* ── MAIN INVENTORY PAGE ─────────────────────────────────────── */
export function BizInventory({ dbContext }) {
  const isMobile = useIsMobile()
  const { db, saveInventoryItem, deleteInventoryItem, restockItem, getInventoryTransactions } = dbContext
  const [modal, setModal] = useState(null)       // null | 'form' | 'restock' | 'history'
  const [selected, setSelected] = useState(null)
  const [del, setDel] = useState(null)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState(null)
  const [q, setQ] = useState('')
  const [filterCat, setFilterCat] = useState('All')

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 3000) }

  const cats = ['All', ...new Set(db.inventory.map(i => i.category).filter(Boolean))]
  const lowStock = db.inventory.filter(i => i.stock_qty !== null && Number(i.stock_qty) <= Number(i.low_stock_alert) && Number(i.low_stock_alert) > 0)
  const filtered = db.inventory.filter(i => {
    const matchQ = i.name.toLowerCase().includes(q.toLowerCase())
    const matchCat = filterCat === 'All' || i.category === filterCat
    return matchQ && matchCat
  })

  const handleSave = async (form, imageFile) => {
    setSaving(true)
    try {
      await saveInventoryItem(form, imageFile)
      showToast(form.id ? 'Item updated' : 'Item added')
      setModal(null)
    } catch (e) { showToast('Error: ' + e.message) }
    finally { setSaving(false) }
  }

  const handleRestock = async (qty, note) => {
    await restockItem(selected.id, qty, note)
    showToast(`+${qty} ${selected.unit} added to stock`)
    setModal(null)
  }

  const handleDelete = async () => {
    await deleteInventoryItem(del)
    showToast('Item deleted')
    setDel(null)
  }

  return (
    <div>
      {toast && <div className="toast">{toast}</div>}
      {del && <Confirm msg="Delete this inventory item? This cannot be undone." onYes={handleDelete} onNo={() => setDel(null)} />}
      {modal === 'form'    && <InventoryFormModal item={selected} onSave={handleSave} onClose={() => setModal(null)} />}
      {modal === 'restock' && <RestockModal item={selected} onSave={handleRestock} onClose={() => setModal(null)} />}
      {modal === 'history' && <StockHistoryModal item={selected} getTransactions={getInventoryTransactions} onClose={() => setModal(null)} />}

      {/* Low stock alerts */}
      {lowStock.length > 0 && (
        <div style={{ background: 'rgba(239,68,68,.07)', border: '1px solid rgba(239,68,68,.25)', borderRadius: 'var(--rl)', padding: '1rem 1.25rem', marginBottom: '1.25rem', display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ color: 'var(--red)', fontWeight: 700, fontSize: '.88rem' }}>⚠️ Low Stock Alert:</span>
          {lowStock.map(i => (
            <span key={i.id} style={{ background: 'var(--red-d)', color: 'var(--red)', padding: '.2rem .65rem', borderRadius: '20px', fontSize: '.72rem', fontWeight: 700 }}>
              {i.name} ({i.stock_qty} {i.unit} left)
            </span>
          ))}
        </div>
      )}

      {/* Stats */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4,1fr)', marginBottom: '1.25rem' }}>
        <div className="stat-card"><div className="stat-value">{db.inventory.length}</div><div className="stat-label">Total Items</div></div>
        <div className="stat-card"><div className="stat-value" style={{ color: 'var(--red)' }}>{lowStock.length}</div><div className="stat-label">Low Stock</div></div>
        <div className="stat-card"><div className="stat-value">{db.inventory.filter(i => i.category === 'Chemical').length}</div><div className="stat-label">Chemicals</div></div>
        <div className="stat-card"><div className="stat-value">{db.inventory.filter(i => i.category === 'Service').length}</div><div className="stat-label">Services</div></div>
      </div>

      <div className="card">
        <div className="card-header">
          <span className="card-title">Inventory ({filtered.length})</span>
          <div style={{ display: 'flex', gap: '.55rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <select className="form-input" style={{ width: 130, padding: '.45rem .75rem', fontSize: '.8rem' }} value={filterCat} onChange={e => setFilterCat(e.target.value)}>
              {cats.map(c => <option key={c}>{c}</option>)}
            </select>
            <input className="search-input" placeholder="Search items…" value={q} onChange={e => setQ(e.target.value)} />
            <button className="btn btn-amber btn-sm" onClick={() => { setSelected(null); setModal('form') }}>+ Add Item</button>
          </div>
        </div>
        {isMobile ? (
          <div className="mobile-list" style={{ padding: '0 1rem 1rem' }}>
            {filtered.map(item => {
              const isLow = Number(item.stock_qty) <= Number(item.low_stock_alert) && Number(item.low_stock_alert) > 0
              return (
                <div className="mobile-card" key={item.id}>
                  <div className="mobile-card-row">
                    <span className="mobile-card-title">{item.name}</span>
                    <span className="badge badge-steel">{item.category || '—'}</span>
                  </div>
                  <div className="mobile-card-sub" style={{ marginTop: '0.2rem' }}>
                    Price: {fmt(item.price)} / {item.unit}
                  </div>
                  <div className="mobile-card-row" style={{ marginTop: '0.4rem', alignItems: 'center' }}>
                    <div>
                      <span style={{ fontWeight: 700, color: isLow ? 'var(--red)' : 'var(--green)', fontSize: '1.1rem' }}>{item.stock_qty}</span>
                      <span style={{ fontSize: '.8rem', color: 'var(--steel)', marginLeft: '.25rem' }}>{item.unit}</span>
                    </div>
                    {isLow && <span className="badge badge-red">Low</span>}
                  </div>
                  <div className="mobile-card-actions">
                    <button className="btn btn-ghost btn-xs" onClick={() => { setSelected(item); setModal('form') }}>✏️ Edit</button>
                    <button className="btn btn-success btn-xs" onClick={() => { setSelected(item); setModal('restock') }}>📦 Restock</button>
                    <button className="btn btn-ghost btn-xs" onClick={() => { setSelected(item); setModal('history') }}>📋 History</button>
                    <button className="btn btn-danger btn-xs" onClick={() => setDel(item.id)}>🗑️</button>
                  </div>
                </div>
              )
            })}
            {filtered.length === 0 && (
              <div style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--steel)' }}>No items found</div>
            )}
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Alert</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filtered.map(item => {
                  const isLow = Number(item.stock_qty) <= Number(item.low_stock_alert) && Number(item.low_stock_alert) > 0
                  return (
                    <tr key={item.id}>
                      <td style={{ width: 52 }}>
                        {item.image_url
                          ? <Image src={item.image_url} alt={`${item.name} inventory product image`} width={44} height={44} style={{ objectFit: 'cover', borderRadius: 'var(--r)', border: '1px solid var(--border)' }} />
                          : <div style={{ width: 44, height: 44, background: 'var(--panel)', borderRadius: 'var(--r)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>📦</div>
                        }
                      </td>
                      <td><strong>{item.name}</strong></td>
                      <td><span className="badge badge-steel">{item.category || '—'}</span></td>
                      <td>{fmt(item.price)} <span style={{ fontSize: '.72rem', color: 'var(--steel)' }}>/ {item.unit}</span></td>
                      <td>
                        <span style={{ fontWeight: 700, color: isLow ? 'var(--red)' : 'var(--green)', fontSize: '.95rem' }}>
                          {item.stock_qty}
                        </span>
                        <span style={{ fontSize: '.72rem', color: 'var(--steel)', marginLeft: '.25rem' }}>{item.unit}</span>
                        {isLow && <span className="badge badge-red" style={{ marginLeft: '.4rem' }}>Low</span>}
                      </td>
                      <td style={{ fontSize: '.8rem', color: 'var(--steel)' }}>{item.low_stock_alert} {item.unit}</td>
                      <td>
                        <div className="action-row">
                          <button className="btn btn-ghost btn-xs" onClick={() => { setSelected(item); setModal('form') }}>✏️</button>
                          <button className="btn btn-success btn-xs" onClick={() => { setSelected(item); setModal('restock') }}>📦 Restock</button>
                          <button className="btn btn-ghost btn-xs" onClick={() => { setSelected(item); setModal('history') }}>📋 History</button>
                          <button className="btn btn-danger btn-xs" onClick={() => setDel(item.id)}>🗑️</button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
                {filtered.length === 0 && (
                  <tr><td colSpan={7} style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--steel)' }}>No items found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
