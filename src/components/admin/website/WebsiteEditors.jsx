import { useState, useRef } from 'react'
import Image from 'next/image'
import { Modal, Confirm } from '../../shared'
import { useIsMobile } from '../../../utils/hooks'
import { blogPublishIssues, toSlug } from '../../../utils/seo'

import imageCompression from 'browser-image-compression'

/* ── REUSABLE IMAGE UPLOAD ───────────────────────────────────── */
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: '.4rem' }}>
      <div
        onClick={() => ref.current.click()}
        style={{ position: 'relative', width: '100%', height: 130, background: 'var(--panel)', border: '2px dashed var(--border)', borderRadius: 'var(--r)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', overflow: 'hidden', transition: 'border-color .2s' }}
        onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--amber)'}
        onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
      >
        {preview
          ? <Image src={preview} alt="Selected product image preview" fill unoptimized style={{ objectFit: 'cover' }} />
          : <div style={{ textAlign: 'center', color: 'var(--steel)' }}>
              <div style={{ fontSize: '1.6rem', marginBottom: '.3rem' }}>📷</div>
              <div style={{ fontSize: '.75rem' }}>Click to upload</div>
            </div>
        }
      </div>
      <input ref={ref} type="file" accept="image/*" style={{ display: 'none' }} onChange={pick} />
    </div>
  )
}

/* ── ASYNC WRAPPER ───────────────────────────────────────────── */
function useSaving() {
  const [saving, setSaving] = useState(false)
  const run = async (fn, onDone) => {
    setSaving(true)
    try { await fn(); onDone?.() }
    finally { setSaving(false) }
  }
  return [saving, run]
}

/* ── SITE OVERVIEW ───────────────────────────────────────────── */
export function SiteOverview({ dbContext }) {
  const { db } = dbContext
  return (
    <div>
      <div className="stats-grid">
        {[
          ['Hero Slides',      db.heroSlides.length],
          ['Website Products', db.siteProducts.length],
          ['Services',         db.services.length],
          ['Testimonials',     db.testimonials.length],
        ].map(([l, v]) => (
          <div className="stat-card" key={l}>
            <div className="stat-value">{v}</div>
            <div className="stat-label">{l}</div>
          </div>
        ))}
      </div>
      <div className="card">
        <div className="card-header"><span className="card-title">Company Quick Info</span></div>
        <div style={{ padding: '1.35rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          {[
            ['Name',    db.company.name],
            ['Phone 1', db.company.phone1],
            ['Phone 2', db.company.phone2],
            ['Email',   db.company.email],
            ['Address', db.company.address],
            ['Founded', db.company.founded],
          ].map(([l, v]) => (
            <div key={l}>
              <div style={{ fontSize: '.68rem', textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--steel)', marginBottom: '.2rem' }}>{l}</div>
              <div style={{ fontSize: '.88rem', color: 'var(--white)' }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── COMPANY INFO ────────────────────────────────────────────── */
export function AdmCompany({ dbContext, toast }) {
  const { db, saveCompany } = dbContext
  const [form, setForm] = useState({ ...db.company })
  const [saving, setSaving] = useState(false)

  const save = async () => {
    setSaving(true)
    try { await saveCompany(form); toast('Company info saved ✓') }
    catch (e) { toast('Error: ' + e.message) }
    finally { setSaving(false) }
  }

  const fields = [
    ['name','Company Name'], ['tagline','Tagline'],
    ['phone1','Phone 1'],    ['phone2','Phone 2'],
    ['email','Email'],       ['address','Address'],
    ['founded','Founded'],   ['projects','Total Projects'],
    ['clients','Clients'],   ['experience','Experience (yrs)'],
  ]

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">Company Information</span>
        <button className="btn btn-amber btn-sm" onClick={save} disabled={saving}>
          {saving ? 'Saving…' : 'Save Changes'}
        </button>
      </div>
      <div style={{ padding: '1.35rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        {fields.map(([k, l]) => (
          <div className="form-group" key={k}>
            <label className="form-label">{l}</label>
            <input className="form-input-modal" value={form[k] || ''} onChange={e => setForm({ ...form, [k]: e.target.value })} />
          </div>
        ))}
        <div className="form-group col-full">
          <label className="form-label">About</label>
          <textarea className="form-input-modal" rows={3} value={form.about || ''} onChange={e => setForm({ ...form, about: e.target.value })} />
        </div>
        <div className="form-group">
          <label className="form-label">Vision</label>
          <textarea className="form-input-modal" rows={3} value={form.vision || ''} onChange={e => setForm({ ...form, vision: e.target.value })} />
        </div>
        <div className="form-group">
          <label className="form-label">Mission</label>
          <textarea className="form-input-modal" rows={3} value={form.mission || ''} onChange={e => setForm({ ...form, mission: e.target.value })} />
        </div>
      </div>
    </div>
  )
}

/* ── HERO SLIDES ─────────────────────────────────────────────── */
export function AdmHero({ dbContext, toast }) {
  const isMobile = useIsMobile()
  const { db, saveHeroSlide, deleteHeroSlide } = dbContext
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({})
  const [del, setDel] = useState(null)
  const [saving, run] = useSaving()

  const open = (s) => {
    setForm(s ? { ...s } : { title: '', subtitle: '', sort_order: db.heroSlides.length + 1 })
    setModal(true)
  }
  const save = () => run(async () => {
    await saveHeroSlide(form)
    toast(form.id ? 'Slide updated ✓' : 'Slide added ✓')
    setModal(false)
  })
  const remove = () => run(async () => {
    await deleteHeroSlide(del)
    toast('Slide deleted')
    setDel(null)
  })

  return (
    <div>
      {del && <Confirm msg="Delete this slide?" onYes={remove} onNo={() => setDel(null)} />}
      {modal && (
        <Modal title="Hero Slide" onClose={() => setModal(false)} onSave={save} saveLabel={saving ? 'Saving…' : 'Save'}>
          <div className="form-group">
            <label className="form-label">Headline *</label>
            <input className="form-input-modal" value={form.title || ''} onChange={e => setForm({ ...form, title: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Subtitle</label>
            <input className="form-input-modal" value={form.subtitle || ''} onChange={e => setForm({ ...form, subtitle: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Sort Order</label>
            <input className="form-input-modal" type="number" value={form.sort_order || 1} onChange={e => setForm({ ...form, sort_order: +e.target.value })} />
          </div>
        </Modal>
      )}
      <div className="card">
        <div className="card-header">
          <span className="card-title">Hero Slides ({db.heroSlides.length})</span>
          <button className="btn btn-amber btn-sm" onClick={() => open(null)}>+ Add Slide</button>
        </div>
        {isMobile ? (
          <div className="mobile-list" style={{ padding: '0 1rem 1rem' }}>
            {db.heroSlides.map((s, i) => (
              <div className="mobile-card" key={s.id}>
                <div className="mobile-card-row">
                  <span className="mobile-card-title">{s.title}</span>
                  <span className="badge badge-steel">#{s.sort_order ?? i + 1}</span>
                </div>
                <div className="mobile-card-sub" style={{ marginTop: '0.2rem' }}>{s.subtitle}</div>
                <div className="mobile-card-actions">
                  <button className="btn btn-ghost btn-xs" onClick={() => open(s)}>✏️ Edit</button>
                  <button className="btn btn-danger btn-xs" onClick={() => setDel(s.id)}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table">
              <thead><tr><th>#</th><th>Headline</th><th>Subtitle</th><th>Actions</th></tr></thead>
              <tbody>
                {db.heroSlides.map((s, i) => (
                  <tr key={s.id}>
                    <td>{s.sort_order ?? i + 1}</td>
                    <td><strong>{s.title}</strong></td>
                    <td style={{ color: 'var(--steel-l)' }}>{s.subtitle}</td>
                    <td>
                      <div className="action-row">
                        <button className="btn btn-ghost btn-xs" onClick={() => open(s)}>✏️ Edit</button>
                        <button className="btn btn-danger btn-xs" onClick={() => setDel(s.id)}>🗑️</button>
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

/* ── SITE PRODUCTS (with image upload) ───────────────────────── */
const CATS = ['Waterproofing','Adhesive','Grout','Hardener','Admixture','Reinforcement','Plaster','Other']

export function AdmSiteProducts({ dbContext, toast }) {
  const isMobile = useIsMobile()
  const { db, saveSiteProduct, deleteSiteProduct } = dbContext
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({})
  const [imageFile, setImageFile] = useState(null)
  const [del, setDel] = useState(null)
  const [saving, run] = useSaving()

  const open = (p) => {
    setForm(p ? { ...p } : { name: '', description: '', category: 'Waterproofing', image_url: '', sort_order: db.siteProducts.length + 1 })
    setImageFile(null)
    setModal(true)
  }
  const save = () => run(async () => {
    await saveSiteProduct(form, imageFile)
    toast(form.id ? 'Product updated ✓' : 'Product added ✓')
    setModal(false)
  })
  const remove = () => run(async () => {
    await deleteSiteProduct(del)
    toast('Product deleted')
    setDel(null)
  })

  return (
    <div>
      {del && <Confirm msg="Delete this product? The image will also be removed." onYes={remove} onNo={() => setDel(null)} />}
      {modal && (
        <Modal title={form.id ? 'Edit Product' : 'Add Website Product'} onClose={() => setModal(false)} onSave={save} saveLabel={saving ? 'Saving…' : 'Save'} wide>
          <div className="grid-2">
            {/* Left */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '.85rem' }}>
              <div className="form-group">
                <label className="form-label">Product Name *</label>
                <input className="form-input-modal" value={form.name || ''} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-input-modal" value={form.category || 'Waterproofing'} onChange={e => setForm({ ...form, category: e.target.value })}>
                  {CATS.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-input-modal" rows={4} value={form.description || ''} onChange={e => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Sort Order</label>
                <input className="form-input-modal" type="number" value={form.sort_order || 1} onChange={e => setForm({ ...form, sort_order: +e.target.value })} />
              </div>
            </div>
            {/* Right — image */}
            <div>
              <label className="form-label" style={{ display: 'block', marginBottom: '.4rem' }}>Product Image</label>
              <ImageUpload currentUrl={form.image_url} onFile={setImageFile} />
              <div style={{ fontSize: '.72rem', color: 'var(--steel)', marginTop: '.4rem' }}>
                Upload a product photo — shown on the public website
              </div>
            </div>
          </div>
        </Modal>
      )}
      <div className="card">
        <div className="card-header">
          <span className="card-title">Website Products ({db.siteProducts.length})</span>
          <button className="btn btn-amber btn-sm" onClick={() => open(null)}>+ Add Product</button>
        </div>
        {isMobile ? (
          <div className="mobile-list" style={{ padding: '0 1rem 1rem' }}>
            {db.siteProducts.map(p => (
              <div className="mobile-card" key={p.id}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  {p.image_url
                        ? <Image src={p.image_url} alt={`${p.name} product image`} width={44} height={44} style={{ objectFit: 'cover', borderRadius: 'var(--r)', border: '1px solid var(--border)' }} />
                    : <div style={{ width: 44, height: 44, background: 'var(--panel)', borderRadius: 'var(--r)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>🧪</div>
                  }
                  <div style={{ flex: 1 }}>
                    <div className="mobile-card-row">
                      <span className="mobile-card-title">{p.name}</span>
                      <span className="badge badge-amber">{p.category}</span>
                    </div>
                  </div>
                </div>
                <div className="mobile-card-sub" style={{ marginTop: '0.4rem' }}>{p.description}</div>
                <div className="mobile-card-actions">
                  <button className="btn btn-ghost btn-xs" onClick={() => open(p)}>✏️ Edit</button>
                  <button className="btn btn-danger btn-xs" onClick={() => setDel(p.id)}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table">
              <thead><tr><th>Image</th><th>Name</th><th>Category</th><th>Description</th><th>Actions</th></tr></thead>
              <tbody>
                {db.siteProducts.map(p => (
                  <tr key={p.id}>
                    <td style={{ width: 52 }}>
                      {p.image_url
                    ? <Image src={p.image_url} alt={`${p.name} product image`} width={44} height={44} style={{ objectFit: 'cover', borderRadius: 'var(--r)', border: '1px solid var(--border)' }} />
                        : <div style={{ width: 44, height: 44, background: 'var(--panel)', borderRadius: 'var(--r)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>🧪</div>
                      }
                    </td>
                    <td><strong>{p.name}</strong></td>
                    <td><span className="badge badge-amber">{p.category}</span></td>
                    <td style={{ maxWidth: 240, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: 'var(--steel-l)', fontSize: '.82rem' }}>{p.description}</td>
                    <td>
                      <div className="action-row">
                        <button className="btn btn-ghost btn-xs" onClick={() => open(p)}>✏️ Edit</button>
                        <button className="btn btn-danger btn-xs" onClick={() => setDel(p.id)}>🗑️</button>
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

/* ── SERVICES ────────────────────────────────────────────────── */
const SVC_ICONS = ['🧱','💧','🏊','🏗️','🏢','🏠','⚙️','🔧','🏭','🏡','🔩','🛡️','🎯','🔑']

export function AdmServices({ dbContext, toast }) {
  const isMobile = useIsMobile()
  const { db, saveService, deleteService } = dbContext
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({})
  const [del, setDel] = useState(null)
  const [saving, run] = useSaving()

  const open = (s) => {
    setForm(s ? { ...s } : { name: '', icon: '🔧', description: '', sort_order: db.services.length + 1 })
    setModal(true)
  }
  const save = () => run(async () => {
    await saveService(form)
    toast(form.id ? 'Service updated ✓' : 'Service added ✓')
    setModal(false)
  })
  const remove = () => run(async () => {
    await deleteService(del)
    toast('Service deleted')
    setDel(null)
  })

  return (
    <div>
      {del && <Confirm msg="Delete this service?" onYes={remove} onNo={() => setDel(null)} />}
      {modal && (
        <Modal title={form.id ? 'Edit Service' : 'Add Service'} onClose={() => setModal(false)} onSave={save} saveLabel={saving ? 'Saving…' : 'Save'}>
          <div className="form-group">
            <label className="form-label">Service Name *</label>
            <input className="form-input-modal" value={form.name || ''} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Icon</label>
            <div style={{ display: 'flex', gap: '.35rem', flexWrap: 'wrap', marginTop: '.3rem' }}>
              {SVC_ICONS.map(ic => (
                <button key={ic} type="button" onClick={() => setForm({ ...form, icon: ic })}
                  style={{ fontSize: '1.3rem', background: form.icon === ic ? 'var(--amber-d)' : 'transparent', border: form.icon === ic ? '2px solid var(--amber)' : '2px solid transparent', borderRadius: '6px', padding: '4px 8px', cursor: 'pointer' }}>
                  {ic}
                </button>
              ))}
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-input-modal" rows={3} value={form.description || ''} onChange={e => setForm({ ...form, description: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Sort Order</label>
            <input className="form-input-modal" type="number" value={form.sort_order || 1} onChange={e => setForm({ ...form, sort_order: +e.target.value })} />
          </div>
        </Modal>
      )}
      <div className="card">
        <div className="card-header">
          <span className="card-title">Services ({db.services.length})</span>
          <button className="btn btn-amber btn-sm" onClick={() => open(null)}>+ Add Service</button>
        </div>
        {isMobile ? (
          <div className="mobile-list" style={{ padding: '0 1rem 1rem' }}>
            {db.services.map(s => (
              <div className="mobile-card" key={s.id}>
                <div className="mobile-card-row">
                  <span className="mobile-card-title"><span style={{ marginRight: '0.5rem' }}>{s.icon}</span>{s.name}</span>
                  <span className="badge badge-steel">Order: {s.sort_order}</span>
                </div>
                <div className="mobile-card-sub" style={{ marginTop: '0.4rem' }}>{s.description}</div>
                <div className="mobile-card-actions">
                  <button className="btn btn-ghost btn-xs" onClick={() => open(s)}>✏️ Edit</button>
                  <button className="btn btn-danger btn-xs" onClick={() => setDel(s.id)}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table">
              <thead><tr><th>Icon</th><th>Name</th><th>Description</th><th>Order</th><th>Actions</th></tr></thead>
              <tbody>
                {db.services.map(s => (
                  <tr key={s.id}>
                    <td style={{ fontSize: '1.5rem' }}>{s.icon}</td>
                    <td><strong>{s.name}</strong></td>
                    <td style={{ maxWidth: 260, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontSize: '.82rem', color: 'var(--steel-l)' }}>{s.description}</td>
                    <td style={{ color: 'var(--steel)' }}>{s.sort_order}</td>
                    <td>
                      <div className="action-row">
                        <button className="btn btn-ghost btn-xs" onClick={() => open(s)}>✏️ Edit</button>
                        <button className="btn btn-danger btn-xs" onClick={() => setDel(s.id)}>🗑️</button>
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

/* ── TESTIMONIALS ────────────────────────────────────────────── */
export function AdmTestimonials({ dbContext, toast }) {
  const isMobile = useIsMobile()
  const { db, saveTestimonial, deleteTestimonial } = dbContext
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({})
  const [del, setDel] = useState(null)
  const [saving, run] = useSaving()

  const open = (t) => {
    setForm(t ? { ...t } : { name: '', role: '', text: '', rating: 5 })
    setModal(true)
  }
  const save = () => run(async () => {
    await saveTestimonial(form)
    toast(form.id ? 'Testimonial updated ✓' : 'Testimonial added ✓')
    setModal(false)
  })
  const remove = () => run(async () => {
    await deleteTestimonial(del)
    toast('Testimonial deleted')
    setDel(null)
  })

  return (
    <div>
      {del && <Confirm msg="Delete this testimonial?" onYes={remove} onNo={() => setDel(null)} />}
      {modal && (
        <Modal title={form.id ? 'Edit Testimonial' : 'Add Testimonial'} onClose={() => setModal(false)} onSave={save} saveLabel={saving ? 'Saving…' : 'Save'}>
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Customer Name *</label>
              <input className="form-input-modal" value={form.name || ''} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Role / Title</label>
              <input className="form-input-modal" value={form.role || ''} onChange={e => setForm({ ...form, role: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Star Rating (1–5)</label>
              <select className="form-input-modal" value={form.rating || 5} onChange={e => setForm({ ...form, rating: +e.target.value })}>
                {[1,2,3,4,5].map(n => <option key={n}>{n}</option>)}
              </select>
            </div>
            <div className="form-group col-full">
              <label className="form-label">Review Text</label>
              <textarea className="form-input-modal" rows={4} value={form.text || ''} onChange={e => setForm({ ...form, text: e.target.value })} />
            </div>
          </div>
        </Modal>
      )}
      <div className="card">
        <div className="card-header">
          <span className="card-title">Testimonials ({db.testimonials.length})</span>
          <button className="btn btn-amber btn-sm" onClick={() => open(null)}>+ Add Review</button>
        </div>
        {isMobile ? (
          <div className="mobile-list" style={{ padding: '0 1rem 1rem' }}>
            {db.testimonials.map(t => (
              <div className="mobile-card" key={t.id}>
                <div className="mobile-card-row">
                  <span className="mobile-card-title">{t.name}</span>
                  <span style={{ color: 'var(--amber)', letterSpacing: '1px', fontSize: '.9rem' }}>{'★'.repeat(t.rating)}</span>
                </div>
                <div className="mobile-card-sub">{t.role}</div>
                <div className="mobile-card-sub" style={{ marginTop: '0.4rem', fontStyle: 'italic', color: 'var(--steel-l)' }}>"{t.text}"</div>
                <div className="mobile-card-actions">
                  <button className="btn btn-ghost btn-xs" onClick={() => open(t)}>✏️ Edit</button>
                  <button className="btn btn-danger btn-xs" onClick={() => setDel(t.id)}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table">
              <thead><tr><th>Name</th><th>Role</th><th>Rating</th><th>Review</th><th>Actions</th></tr></thead>
              <tbody>
                {db.testimonials.map(t => (
                  <tr key={t.id}>
                    <td><strong>{t.name}</strong></td>
                    <td style={{ fontSize: '.82rem' }}>{t.role}</td>
                    <td style={{ color: 'var(--amber)', letterSpacing: '1px' }}>{'★'.repeat(t.rating)}</td>
                    <td style={{ maxWidth: 240, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontStyle: 'italic', fontSize: '.82rem', color: 'var(--steel-l)' }}>{t.text}</td>
                    <td>
                      <div className="action-row">
                        <button className="btn btn-ghost btn-xs" onClick={() => open(t)}>✏️ Edit</button>
                        <button className="btn btn-danger btn-xs" onClick={() => setDel(t.id)}>🗑️</button>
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

/* ── BLOGS & SEO ─────────────────────────────────────────────── */
export function AdmBlogs({ dbContext, toast }) {
  const isMobile = useIsMobile()
  const { db, saveBlog, deleteBlog } = dbContext
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({})
  const [del, setDel] = useState(null)
  
  const [saving, setSaving] = useState(false)
  const run = async (fn) => {
    setSaving(true)
    try { await fn() }
    finally { setSaving(false) }
  }

  const open = (b) => {
    setForm(b ? { ...b } : { title: '', slug: '', content: '', youtube_url: '', meta_title: '', meta_desc: '', published: true })
    setModal(true)
  }
  
  const save = () => run(async () => {
    // Store a clean URL segment even if a full URL or stray slashes were typed into the slug field.
    // Non-Latin titles reduce to an empty slug; keep the existing one or make a unique fallback.
    const slug = toSlug(form.slug || form.title) || toSlug(form.id) || `post-${Date.now()}`
    const next = { ...form, slug }
    if (next.published) {
      const issues = blogPublishIssues(next)
      if (issues.length) {
        toast(issues[0])
        return
      }
    }

    await saveBlog(next)
    toast(form.id ? 'Blog updated ✓' : 'Blog published ✓')
    setModal(false)
  })
  
  const remove = () => run(async () => {
    await deleteBlog(del)
    toast('Blog deleted')
    setDel(null)
  })

  return (
    <div>
      {del && <Confirm msg="Delete this blog post?" onYes={remove} onNo={() => setDel(null)} />}
      {modal && (
        <Modal title={form.id ? 'Edit Blog / SEO' : 'New Blog / SEO'} onClose={() => setModal(false)} onSave={save} saveLabel={saving ? 'Saving…' : 'Publish'} wide>
          <div className="grid-2">
            {/* Left Col */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '.85rem' }}>
              <div className="form-group">
                <label className="form-label">Blog Title *</label>
                <input className="form-input-modal" value={form.title || ''} onChange={e => setForm({ ...form, title: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">URL Slug (e.g. waterproofing-tips)</label>
                <input className="form-input-modal" value={form.slug || ''} onChange={e => setForm({ ...form, slug: e.target.value })} placeholder="Auto-generated if left blank" />
              </div>
              <div className="form-group">
                <label className="form-label">YouTube Video URL</label>
                <input className="form-input-modal" value={form.youtube_url || ''} onChange={e => setForm({ ...form, youtube_url: e.target.value })} placeholder="https://youtube.com/watch?v=..." />
              </div>
              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input type="checkbox" checked={form.published} onChange={e => setForm({ ...form, published: e.target.checked })} />
                  Published to website
                </label>
              </div>
            </div>
            {/* Right Col */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '.85rem' }}>
              <div className="form-group">
                <label className="form-label">SEO Meta Title (For Google)</label>
                <input className="form-input-modal" value={form.meta_title || ''} onChange={e => setForm({ ...form, meta_title: e.target.value })} placeholder="Optimized title for search engines" />
              </div>
              <div className="form-group">
                <label className="form-label">SEO Meta Description</label>
                <textarea className="form-input-modal" rows={3} value={form.meta_desc || ''} onChange={e => setForm({ ...form, meta_desc: e.target.value })} placeholder="Short summary for search engine results..." />
              </div>
            </div>
            {/* Full Width */}
            <div className="form-group col-full" style={{ marginTop: '.85rem' }}>
              <label className="form-label">Blog Content</label>
              <textarea className="form-input-modal" rows={8} value={form.content || ''} onChange={e => setForm({ ...form, content: e.target.value })} placeholder="Write your article here..." />
            </div>
          </div>
        </Modal>
      )}
      <div className="card">
        <div className="card-header">
          <span className="card-title">Blogs &amp; SEO ({db.blogs?.length || 0})</span>
          <button className="btn btn-amber btn-sm" onClick={() => open(null)}>+ Write Post</button>
        </div>
        {isMobile ? (
          <div className="mobile-list" style={{ padding: '0 1rem 1rem' }}>
            {!db.blogs?.length && <div style={{ textAlign: 'center', color: 'var(--steel)' }}>No blog posts yet.</div>}
            {db.blogs?.map(b => (
              <div className="mobile-card" key={b.id}>
                <div className="mobile-card-row">
                  <span className="mobile-card-title">{b.title}</span>
                  {b.published ? <span className="badge badge-success">Live</span> : <span className="badge badge-steel">Draft</span>}
                </div>
                <div className="mobile-card-sub" style={{ marginTop: '0.2rem' }}>
                  /{b.slug}
                </div>
                <div className="mobile-card-sub" style={{ marginTop: '0.4rem', color: 'var(--steel-l)' }}>
                  SEO: {b.meta_title || b.title}
                </div>
                {b.youtube_url && (
                  <div className="mobile-card-sub" style={{ marginTop: '0.2rem' }}>
                    <a href={b.youtube_url} target="_blank" rel="noreferrer" style={{ color: 'var(--amber)', textDecoration: 'none' }}>▶️ Watch Video</a>
                  </div>
                )}
                <div className="mobile-card-actions" style={{ marginTop: '0.6rem' }}>
                  <button className="btn btn-ghost btn-xs" onClick={() => open(b)}>✏️ Edit</button>
                  <button className="btn btn-danger btn-xs" onClick={() => setDel(b.id)}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table">
              <thead><tr><th>Status</th><th>Title</th><th>YouTube Link</th><th>SEO Title</th><th>Actions</th></tr></thead>
              <tbody>
                {!db.blogs?.length && <tr><td colSpan="5" style={{ textAlign: 'center', color: 'var(--steel)' }}>No blog posts yet.</td></tr>}
                {db.blogs?.map(b => (
                  <tr key={b.id}>
                    <td>
                      {b.published ? <span className="badge badge-success">Live</span> : <span className="badge badge-steel">Draft</span>}
                    </td>
                    <td><strong>{b.title}</strong><br/><span style={{ fontSize: '.75rem', color: 'var(--steel)' }}>/{b.slug}</span></td>
                    <td>
                      {b.youtube_url ? <a href={b.youtube_url} target="_blank" rel="noreferrer" style={{ color: 'var(--amber)', fontSize: '.8rem' }}>View Video</a> : <span style={{ color: 'var(--steel)', fontSize: '.8rem' }}>None</span>}
                    </td>
                    <td style={{ fontSize: '.8rem', color: 'var(--steel-l)' }}>{b.meta_title || b.title}</td>
                    <td>
                      <div className="action-row">
                        <button className="btn btn-ghost btn-xs" onClick={() => open(b)}>✏️ Edit</button>
                        <button className="btn btn-danger btn-xs" onClick={() => setDel(b.id)}>🗑️</button>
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
