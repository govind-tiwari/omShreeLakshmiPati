import { useState, useEffect } from 'react'
import { fmt, fmtDate, sendWA, sendMail, buildPayslipText, buildReminderText, grandTotal } from '../../../utils/helpers'
import { useIsMobile } from '../../../utils/hooks'
import { Confirm } from '../../shared'
import { PayslipView } from './PrintViews'

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']

/* ── EMPLOYEES ────────────────────────────────── */
export function BizEmployees({ dbContext, toast }) {
  const isMobile = useIsMobile()
  const { db, saveEmployee, deleteEmployee } = dbContext
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({})
  const [del, setDel] = useState(null)
  const [saving, setSaving] = useState(false)

  const empty = { name: '', phone: '', email: '', role: 'Waterproofing Technician', salary: 0, join_date: new Date().toISOString().slice(0, 10), bank: '', account_no: '', ifsc: '' }
  const open = (e) => { setForm(e ? { ...e } : { ...empty }); setModal(true) }

  const save = async () => {
    setSaving(true)
    try { await saveEmployee(form); toast(form.id ? 'Employee updated ✓' : 'Employee added ✓'); setModal(false) }
    catch (e) { toast('Error: ' + e.message) }
    finally { setSaving(false) }
  }
  const remove = async () => {
    try { await deleteEmployee(del); toast('Employee removed'); setDel(null) }
    catch (e) { toast('Error: ' + e.message) }
  }

  return (
    <div>
      {del && <Confirm msg="Remove this employee? Their salary records will also be deleted." onYes={remove} onNo={() => setDel(null)} />}
      {modal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setModal(false)}>
          <div className="modal-box">
            <div className="modal-head">
              <span className="modal-title">{form.id ? 'Edit Employee' : 'Add Employee'}</span>
              <button className="modal-close" onClick={() => setModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Full Name *</label><input className="form-input-modal" value={form.name || ''} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Phone</label><input className="form-input-modal" value={form.phone || ''} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Email</label><input className="form-input-modal" type="email" value={form.email || ''} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Role</label>
                  <select className="form-input-modal" value={form.role || ''} onChange={e => setForm({ ...form, role: e.target.value })}>
                    {['Site Supervisor','Waterproofing Technician','Helper','Driver','Accountant','Manager','Other'].map(r => <option key={r}>{r}</option>)}
                  </select>
                </div>
                <div className="form-group"><label className="form-label">Monthly Salary (₹)</label><input className="form-input-modal" type="number" value={form.salary || ''} onChange={e => setForm({ ...form, salary: +e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Join Date</label><input className="form-input-modal" type="date" value={form.join_date || ''} onChange={e => setForm({ ...form, join_date: e.target.value })} /></div>
                <div className="form-group col-full"><div className="section-label" style={{ marginBottom: '.2rem' }}>Bank Details</div></div>
                <div className="form-group"><label className="form-label">Bank Name</label><input className="form-input-modal" value={form.bank || ''} onChange={e => setForm({ ...form, bank: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Account No</label><input className="form-input-modal" value={form.account_no || ''} onChange={e => setForm({ ...form, account_no: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">IFSC Code</label><input className="form-input-modal" value={form.ifsc || ''} onChange={e => setForm({ ...form, ifsc: e.target.value })} /></div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost btn-sm" onClick={() => setModal(false)}>Cancel</button>
              <button className="btn btn-amber btn-sm" onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save Employee'}</button>
            </div>
          </div>
        </div>
      )}
      <div className="card">
        <div className="card-header">
          <span className="card-title">Employees ({(db.employees || []).length})</span>
          <button className="btn btn-amber btn-sm" onClick={() => open(null)}>+ Add Employee</button>
        </div>
        {isMobile ? (
          <div className="mobile-list" style={{ padding: '0 1rem 1rem' }}>
            {(db.employees || []).map(e => (
              <div className="mobile-card" key={e.id}>
                <div className="mobile-card-row">
                  <span className="mobile-card-title">{e.name}</span>
                  <span className="badge badge-amber">{e.role}</span>
                </div>
                <div className="mobile-card-sub">
                  <a href={`tel:${e.phone}`} style={{ color: 'var(--amber)', textDecoration: 'none' }}>{e.phone}</a><br/>
                  Since {fmtDate(e.join_date)}
                </div>
                <div className="mobile-card-row" style={{ marginTop: '0.4rem' }}>
                  <span className="mobile-card-hl">{fmt(e.salary)}/mo</span>
                  <span className="mobile-card-sub" style={{ textAlign: 'right' }}>{e.bank}<br/>{e.account_no}</span>
                </div>
                <div className="mobile-card-actions">
                  <button className="btn btn-ghost btn-xs" onClick={() => open(e)}>✏️ Edit</button>
                  <button className="btn btn-wa btn-xs" onClick={() => sendWA(e.phone, `Dear ${e.name}, greetings from OSL Waterproofing Salutation & Chemicals! 🙏`)}>💬</button>
                  <button className="btn btn-mail btn-xs" onClick={() => sendMail(e.email, 'Message', `Dear ${e.name},\n\nThank you for your continued dedication.\n\nOSL Waterproofing Salutation & Chemicals`)}>📧</button>
                  <button className="btn btn-danger btn-xs" onClick={() => setDel(e.id)}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table">
              <thead><tr><th>Name</th><th>Role</th><th>Phone</th><th>Salary</th><th>Bank</th><th>Actions</th></tr></thead>
              <tbody>
                {(db.employees || []).map(e => (
                  <tr key={e.id}>
                    <td><strong>{e.name}</strong><br /><span style={{ fontSize: '.7rem', color: 'var(--steel)' }}>Since {fmtDate(e.join_date)}</span></td>
                    <td><span className="badge badge-amber">{e.role}</span></td>
                    <td><a href={`tel:${e.phone}`} style={{ color: 'var(--amber)', textDecoration: 'none' }}>{e.phone}</a></td>
                    <td><strong>{fmt(e.salary)}</strong>/mo</td>
                    <td style={{ fontSize: '.78rem' }}>{e.bank}<br /><span style={{ color: 'var(--steel)' }}>{e.account_no}</span></td>
                    <td>
                      <div className="action-row">
                        <button className="btn btn-ghost btn-xs" onClick={() => open(e)}>✏️</button>
                        <button className="btn btn-wa btn-xs" onClick={() => sendWA(e.phone, `Dear ${e.name}, greetings from OSL Waterproofing Salutation & Chemicals! 🙏`)}>💬</button>
                        <button className="btn btn-mail btn-xs" onClick={() => sendMail(e.email, 'Message', `Dear ${e.name},\n\nThank you for your continued dedication.\n\nOSL Waterproofing Salutation & Chemicals`)}>📧</button>
                        <button className="btn btn-danger btn-xs" onClick={() => setDel(e.id)}>🗑️</button>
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

/* ── SALARIES ─────────────────────────────────── */
export function BizSalaries({ dbContext, toast }) {
  const isMobile = useIsMobile()
  const { db, generatePayroll, paySalary, getSalaries } = dbContext
  const [mon, setMon] = useState(MONTHS[new Date().getMonth()])
  const [yr, setYr] = useState(new Date().getFullYear())
  const [salaries, setSalaries] = useState([])
  const [loading, setLoading] = useState(false)
  const [payModal, setPayModal] = useState(null)
  const [viewPay, setViewPay] = useState(null)
  const [payMode, setPayMode] = useState('Bank Transfer')
  const [saving, setSaving] = useState(false)

  // Load salaries for the selected month/year
  const loadSalaries = async () => {
    setLoading(true)
    try { setSalaries(await getSalaries(mon, yr)) }
    catch { setSalaries([]) }
    finally { setLoading(false) }
  }
  useEffect(() => { loadSalaries() }, [mon, yr])

  // Build rows: one per employee
  const rows = (db.employees || []).map(emp => {
    const sal = salaries.find(s => s.emp_id === emp.id)
    return {
      emp,
      sal: sal || { emp_id: emp.id, month: mon, year: yr, amount: emp.salary, paid: false, paid_date: null, mode: '' }
    }
  })

  const totalPayroll = rows.reduce((s, r) => s + Number(r.sal.amount), 0)
  const paidCount = rows.filter(r => r.sal.paid).length

  const doGenerate = async () => {
    setLoading(true)
    try { await generatePayroll(mon, yr); await loadSalaries(); toast('Payroll generated for ' + mon + ' ✓') }
    catch (e) { toast('Error: ' + e.message) }
    finally { setLoading(false) }
  }

  const doPay = async () => {
    setSaving(true)
    try {
      const { emp, sal } = payModal
      const updated = await paySalary(emp.id, mon, yr, sal.amount, payMode)
      await loadSalaries()
      toast(`Salary paid to ${emp.name} ✓`)
      sendWA(emp.phone, buildPayslipText(emp, { ...sal, ...updated, paid: true, paid_date: new Date().toISOString().slice(0, 10), mode: payMode }))
      setPayModal(null)
    } catch (e) { toast('Error: ' + e.message) }
    finally { setSaving(false) }
  }

  return (
    <div>
      {payModal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setPayModal(null)}>
          <div className="modal-box modal-sm">
            <div className="modal-head">
              <span className="modal-title">Pay Salary — {payModal.emp.name}</span>
              <button className="modal-close" onClick={() => setPayModal(null)}>×</button>
            </div>
            <div className="modal-body">
              <div style={{ background: 'var(--panel)', padding: '1rem', borderRadius: 'var(--r)', marginBottom: '.75rem' }}>
                <div style={{ fontSize: '.78rem', color: 'var(--steel)' }}>Amount to Pay</div>
                <div style={{ fontFamily: 'var(--fd)', fontSize: '1.75rem', color: 'var(--amber)' }}>{fmt(payModal.sal.amount)}</div>
                <div style={{ fontSize: '.75rem', color: 'var(--steel)' }}>{mon} {yr}</div>
              </div>
              <div className="form-group">
                <label className="form-label">Payment Mode</label>
                <select className="form-input-modal" value={payMode} onChange={e => setPayMode(e.target.value)}>
                  {['Bank Transfer','Cash','UPI','Cheque'].map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div style={{ fontSize: '.8rem', color: 'var(--steel-l)', background: 'rgba(37,211,102,.07)', border: '1px solid rgba(37,211,102,.2)', padding: '.7rem', borderRadius: 'var(--r)' }}>
                💬 WhatsApp payslip will be auto-sent to <strong style={{ color: 'var(--white)' }}>{payModal.emp.phone}</strong>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost btn-sm" onClick={() => setPayModal(null)}>Cancel</button>
              <button className="btn btn-success btn-sm" onClick={doPay} disabled={saving}>{saving ? 'Processing…' : '✓ Pay + Send Payslip'}</button>
            </div>
          </div>
        </div>
      )}

      {viewPay && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setViewPay(null)}>
          <div className="modal-box">
            <div className="modal-head">
              <span className="modal-title">Payslip — {viewPay.emp.name}</span>
              <button className="modal-close" onClick={() => setViewPay(null)}>×</button>
            </div>
            <div className="modal-body">
              <PayslipView emp={viewPay.emp} sal={viewPay.sal} />
            </div>
          </div>
        </div>
      )}

      {/* Controls */}
      <div style={{ display: 'flex', gap: '.85rem', marginBottom: '1.35rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
        <div className="form-group" style={{ margin: 0 }}>
          <label className="form-label">Month</label>
          <select className="form-input" value={mon} onChange={e => setMon(e.target.value)} style={{ width: 145 }}>
            {MONTHS.map(m => <option key={m}>{m}</option>)}
          </select>
        </div>
        <div className="form-group" style={{ margin: 0 }}>
          <label className="form-label">Year</label>
          <select className="form-input" value={yr} onChange={e => setYr(+e.target.value)} style={{ width: 95 }}>
            {[2024, 2025, 2026].map(y => <option key={y}>{y}</option>)}
          </select>
        </div>
        <button className="btn btn-amber btn-sm" onClick={doGenerate} disabled={loading}>
          {loading ? 'Loading…' : '⚡ Generate Payroll'}
        </button>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginBottom: '1.35rem' }}>
        <div className="stat-card"><div className="stat-value">{fmt(totalPayroll)}</div><div className="stat-label">Total Payroll</div></div>
        <div className="stat-card"><div className="stat-value" style={{ color: 'var(--green)' }}>{paidCount}/{rows.length}</div><div className="stat-label">Paid</div></div>
        <div className="stat-card"><div className="stat-value" style={{ color: 'var(--yellow)' }}>{fmt(rows.filter(r => !r.sal.paid).reduce((s, r) => s + Number(r.sal.amount), 0))}</div><div className="stat-label">Remaining</div></div>
      </div>

      <div className="card">
        <div className="card-header"><span className="card-title">Salary Sheet — {mon} {yr}</span></div>
        {loading ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--steel)' }}>Loading…</div>
        ) : isMobile ? (
          <div className="mobile-list" style={{ padding: '0 1rem 1rem' }}>
            {rows.map(({ emp, sal }) => (
              <div className="mobile-card" key={emp.id}>
                <div className="mobile-card-row">
                  <span className="mobile-card-title">{emp.name}</span>
                  <span className={`badge badge-${sal.paid ? 'green' : 'yellow'}`}>{sal.paid ? 'Paid' : 'Pending'}</span>
                </div>
                <div className="mobile-card-sub">
                  {emp.role} <br/>
                  {sal.paid ? `Paid On: ${fmtDate(sal.paid_date)} via ${sal.mode}` : 'Not paid yet'}
                </div>
                <div className="mobile-card-row" style={{ marginTop: '0.4rem' }}>
                  <span className="mobile-card-hl">{fmt(sal.amount)}</span>
                </div>
                <div className="mobile-card-actions">
                  {!sal.paid && <button className="btn btn-success btn-xs" onClick={() => setPayModal({ emp, sal })}>💰 Pay</button>}
                  {sal.paid && <button className="btn btn-ghost btn-xs" onClick={() => setViewPay({ emp, sal })}>📄 Slip</button>}
                  {sal.paid && <button className="btn btn-wa btn-xs" onClick={() => sendWA(emp.phone, buildPayslipText(emp, sal))}>💬</button>}
                  {sal.paid && <button className="btn btn-mail btn-xs" onClick={() => sendMail(emp.email, `Payslip ${sal.month} ${sal.year}`, buildPayslipText(emp, sal))}>📧</button>}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table">
              <thead><tr><th>Employee</th><th>Role</th><th>Salary</th><th>Status</th><th>Paid On</th><th>Mode</th><th>Actions</th></tr></thead>
              <tbody>
                {rows.map(({ emp, sal }) => (
                  <tr key={emp.id}>
                    <td><strong>{emp.name}</strong><br /><span style={{ fontSize: '.7rem', color: 'var(--steel)' }}>{emp.phone}</span></td>
                    <td style={{ fontSize: '.82rem' }}>{emp.role}</td>
                    <td><strong>{fmt(sal.amount)}</strong></td>
                    <td><span className={`badge badge-${sal.paid ? 'green' : 'yellow'}`}>{sal.paid ? 'Paid' : 'Pending'}</span></td>
                    <td style={{ fontSize: '.82rem' }}>{sal.paid_date ? fmtDate(sal.paid_date) : '—'}</td>
                    <td style={{ fontSize: '.82rem', color: 'var(--steel-l)' }}>{sal.mode || '—'}</td>
                    <td>
                      <div className="action-row">
                        {!sal.paid && <button className="btn btn-success btn-xs" onClick={() => setPayModal({ emp, sal })}>💰 Pay</button>}
                        {sal.paid && <button className="btn btn-ghost btn-xs" onClick={() => setViewPay({ emp, sal })}>📄 Slip</button>}
                        {sal.paid && <button className="btn btn-wa btn-xs" onClick={() => sendWA(emp.phone, buildPayslipText(emp, sal))}>💬</button>}
                        {sal.paid && <button className="btn btn-mail btn-xs" onClick={() => sendMail(emp.email, `Payslip ${sal.month} ${sal.year}`, buildPayslipText(emp, sal))}>📧</button>}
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

/* ── NOTIFICATIONS ────────────────────────────── */
export function BizNotify({ dbContext }) {
  const isMobile = useIsMobile()
  const { db } = dbContext
  const [selClient, setSelClient] = useState('')
  const [msg, setMsg] = useState('')

  const pending = (db.orders || []).filter(o => !o.paid)
  const overdue = (db.orders || []).filter(o => o.status === 'Overdue')

  const sendCustom = (type) => {
    if (!selClient) { alert('Please select a client first'); return }
    const c = (db.clients || []).find(c => c.id === selClient)
    const m = msg || `Dear ${c.name}, greetings from OSL Waterproofing Salutation & Chemicals! 🙏`
    type === 'wa' ? sendWA(c.phone, m) : sendMail(c.email, 'Message from OSL Waterproofing Salutation & Chemicals', m)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
      {/* Custom message */}
      <div className="card">
        <div className="card-header"><span className="card-title">📣 Send Custom Message</span></div>
        <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '.85rem' }}>
          <div className="form-group" style={{ maxWidth: 380 }}>
            <label className="form-label">Select Client</label>
            <select className="form-input" value={selClient} onChange={e => setSelClient(e.target.value)}>
              <option value="">Select client…</option>
              {(db.clients || []).map(c => <option key={c.id} value={c.id}>{c.name} — {c.phone}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Message (leave blank for default greeting)</label>
            <textarea className="form-input" rows={4} placeholder="Type your message…" value={msg} onChange={e => setMsg(e.target.value)} />
          </div>
          <div className="action-row">
            <button className="btn btn-wa" onClick={() => sendCustom('wa')}>💬 Send via WhatsApp</button>
            <button className="btn btn-mail" onClick={() => sendCustom('email')}>📧 Send via Email</button>
          </div>
        </div>
      </div>

      {/* Bulk actions */}
      <div className="notify-grid">
        <div className="notify-card">
          <div className="notify-card-title">💰 Payment Reminders</div>
          <div className="notify-card-desc">Send reminders to {pending.length} clients with pending invoices.</div>
          <div className="action-row">
            <button className="btn btn-wa btn-sm" onClick={() => pending.forEach(o => { if (o.clients) sendWA(o.clients.phone, buildReminderText(o.clients, o)) })}>💬 WhatsApp All ({pending.length})</button>
            <button className="btn btn-mail btn-sm" onClick={() => pending.forEach(o => { if (o.clients) sendMail(o.clients.email, `Payment Reminder — ${o.invoice_no}`, buildReminderText(o.clients, o)) })}>📧 Email All</button>
          </div>
        </div>
        <div className="notify-card" style={{ borderColor: overdue.length ? 'rgba(239,68,68,.35)' : 'var(--border)' }}>
          <div className="notify-card-title" style={{ color: overdue.length ? 'var(--red)' : 'var(--white)' }}>⚠️ Overdue Alerts ({overdue.length})</div>
          <div className="notify-card-desc">Send urgent alerts for overdue invoices immediately.</div>
          <div className="action-row">
            {overdue.map(o => o.clients
              ? <button key={o.id} className="btn btn-wa btn-sm" onClick={() => sendWA(o.clients.phone, buildReminderText(o.clients, o))}>💬 {o.clients.name}</button>
              : null
            )}
          </div>
        </div>
        <div className="notify-card">
          <div className="notify-card-title">🌧️ Monsoon Alert</div>
          <div className="notify-card-desc">Monsoon approaching! Remind all clients to get waterproofing checked before the rains.</div>
          <div className="action-row">
            <button className="btn btn-wa btn-sm" onClick={() => (db.clients || []).forEach(c => sendWA(c.phone, `Dear ${c.name},\n\n🌧️ Monsoon season is approaching!\n\nGet a FREE waterproofing inspection.\n\n📞 +91-7070996655\n\nOSL Waterproofing Salutation & Chemicals`))}>💬 Send to All</button>
            <button className="btn btn-mail btn-sm" onClick={() => (db.clients || []).forEach(c => sendMail(c.email, 'Monsoon Waterproofing Check', `Dear ${c.name},\n\nMonsoon is approaching! Book your FREE inspection now.\n\n+91-7070996655\n\nOSL Waterproofing Salutation & Chemicals`))}>📧 Email All</button>
          </div>
        </div>
        <div className="notify-card">
          <div className="notify-card-title">🏆 Thank You Messages</div>
          <div className="notify-card-desc">Send appreciation messages to all existing clients for repeat business.</div>
          <div className="action-row">
            <button className="btn btn-wa btn-sm" onClick={() => (db.clients || []).forEach(c => sendWA(c.phone, `Dear ${c.name}, thank you for choosing OSL Waterproofing Salutation & Chemicals! Your trust means everything to us. 🙏`))}>💬 Thank All Clients</button>
          </div>
        </div>
      </div>

      {/* Quick send table */}
      <div className="card">
        <div className="card-header"><span className="card-title">Quick Send</span></div>
        {isMobile ? (
          <div className="mobile-list" style={{ padding: '0 1rem 1rem' }}>
            {(db.clients || []).map(c => {
              const pend = (db.orders || []).filter(o => o.client_id === c.id && !o.paid)
              return (
                <div className="mobile-card" key={c.id}>
                  <div className="mobile-card-row">
                    <span className="mobile-card-title">{c.name}</span>
                    {pend.length > 0 ? <span className="badge badge-yellow">{pend.length} pending</span> : <span className="badge badge-green">Clear</span>}
                  </div>
                  <div className="mobile-card-sub">{c.phone}</div>
                  <div className="mobile-card-actions">
                    <button className="btn btn-wa btn-xs" onClick={() => sendWA(c.phone, `Dear ${c.name}, greetings from OSL Waterproofing Salutation & Chemicals! 📞 +91-7070996655`)}>💬 Hi</button>
                    {pend.length > 0 && <button className="btn btn-xs" style={{ background: 'var(--yellow-d)', color: 'var(--yellow)', border: '1px solid rgba(234,179,8,.25)' }} onClick={() => sendWA(c.phone, buildReminderText(c, pend[0]))}>💬 Remind</button>}
                    <button className="btn btn-mail btn-xs" onClick={() => sendMail(c.email, 'Greetings', `Dear ${c.name},\n\nThank you for choosing us!\n\n+91-7070996655\nOSL Waterproofing Salutation & Chemicals`)}>📧 Mail</button>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table">
              <thead><tr><th>Client</th><th>Phone</th><th>Pending</th><th>Actions</th></tr></thead>
              <tbody>
                {(db.clients || []).map(c => {
                  const pend = (db.orders || []).filter(o => o.client_id === c.id && !o.paid)
                  return (
                    <tr key={c.id}>
                      <td><strong>{c.name}</strong></td>
                      <td>{c.phone}</td>
                      <td>{pend.length > 0 ? <span className="badge badge-yellow">{pend.length} pending</span> : <span className="badge badge-green">Clear</span>}</td>
                      <td>
                        <div className="action-row">
                          <button className="btn btn-wa btn-xs" onClick={() => sendWA(c.phone, `Dear ${c.name}, greetings from OSL Waterproofing Salutation & Chemicals! 📞 +91-7070996655`)}>💬 Hi</button>
                          {pend.length > 0 && <button className="btn btn-xs" style={{ background: 'var(--yellow-d)', color: 'var(--yellow)', border: '1px solid rgba(234,179,8,.25)' }} onClick={() => sendWA(c.phone, buildReminderText(c, pend[0]))}>💬 Remind</button>}
                          <button className="btn btn-mail btn-xs" onClick={() => sendMail(c.email, 'Greetings', `Dear ${c.name},\n\nThank you for choosing us!\n\n+91-7070996655\nOSL Waterproofing Salutation & Chemicals`)}>📧</button>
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
