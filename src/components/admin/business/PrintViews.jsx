import Image from 'next/image'
import { fmt, fmtDate, sendWA, sendMail, buildInvoiceText, buildPayslipText, numberToWords } from '../../../utils/helpers'

// Printable invoices/payslips are raw HTML written to a new window, where next/image cannot render;
// those three templates keep a plain <img>. All React UI images use next/image.

function calcSub(items)   { return items.reduce((s, i) => s + Number(i.qty) * Number(i.price), 0) }
function calcGst(items)   { return Math.round(calcSub(items) * 0.18) }
function calcTotal(items) { return calcSub(items) + calcGst(items) }

/* ── INVOICE PRINT ───────────────────────────────────────────── */
export function InvoiceView({ order, client }) {
  const items = order.order_items || []
  const sub = calcSub(items), tax = calcGst(items), tot = calcTotal(items)
  const qtyTotal = items.reduce((s, i) => s + Number(i.qty), 0)
  const received = order.paid ? tot : 0
  const balance = tot - received
  const sgst = tax / 2
  const cgst = tax / 2

  const companyGstin = '10AFDP00092A1ZB'
  const companyState = '10-Bihar'

  const printInvoice = () => {
    const w = window.open('', '_blank')
    w.document.write(`<!DOCTYPE html><html><head><title>${order.invoice_no}</title>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');
      body{font-family:'Inter',sans-serif;color:#1a1a1a;margin:0;padding:2rem;max-width:900px;margin:0 auto}
      .hdr{position:relative;margin-bottom:2rem}
      .red-bar{background:#da2128;color:#fff;padding:.6rem 1rem;display:flex;justify-content:flex-end;align-items:center;font-size:.7rem;border-radius:4px;gap:2rem}
      .dark-shape{background:#2a303e;color:#fff;padding:1.5rem;position:absolute;top:0;left:0;width:55%;border-bottom-right-radius:40px;border-top-left-radius:4px;z-index:2;box-shadow:2px 2px 5px rgba(0,0,0,0.2)}
      .co-name{font-size:1.1rem;font-weight:700;margin-bottom:.3rem;letter-spacing:1px}
      .co-det{font-size:.65rem;color:#ddd;line-height:1.5}
      .info-grid{display:grid;grid-template-columns:1.5fr 1fr;gap:2rem;margin-bottom:1.5rem;margin-top:4rem}
      .lbl-red{color:#da2128;font-size:.9rem;font-weight:600;margin-bottom:.3rem}
      .cli-name{font-size:1.1rem;font-weight:700;margin-bottom:.3rem}
      .cli-det{font-size:.75rem;color:#444;line-height:1.5}
      .inv-title{font-size:1.8rem;font-weight:400;margin-bottom:1rem;color:#1a1a1a}
      .inv-det-grid{display:grid;grid-template-columns:120px 1fr;font-size:.75rem;row-gap:.4rem;font-weight:600}
      table{width:100%;border-collapse:collapse;margin-bottom:1.5rem;font-size:.75rem}
      th{background:#da2128;color:#fff;padding:.6rem;text-align:left;font-weight:600;border-right:1px solid #e05c61}
      th:last-child{border-right:none}
      td{padding:.6rem;border:1px solid #ccc}
      .td-right{text-align:right}
      .td-center{text-align:center}
      .tot-row td{background:#da2128;color:#fff;font-weight:700;border-color:#da2128}
      .btm-grid{display:grid;grid-template-columns:1fr 300px;gap:2rem}
      .words-lbl{color:#da2128;font-size:.85rem;font-weight:600;margin-bottom:.3rem}
      .words-val{font-size:.8rem;font-weight:600;margin-bottom:1.5rem}
      .terms{font-size:.7rem;color:#333;margin-bottom:2rem}
      .sig-area{margin-top:3rem;text-align:center;width:200px}
      .sig-line{border-top:1px solid #1a1a1a;padding-top:.4rem;font-size:.8rem;font-weight:700}
      .t-table{width:100%;border-collapse:collapse;font-size:.75rem}
      .t-table td{padding:.4rem .6rem;border:1px solid #ccc}
      .t-row-red td{background:#da2128;color:#fff;font-weight:700}
      @media print{body{padding:0} .dark-shape{box-shadow:none}}
    </style></head><body>
    <div class="hdr">
      <div class="red-bar">
        <span>📞 7070996655</span>
        <span>✉️ omshreelakshmipati@gmail.com</span>
        <span>📍 Ground Floor S/O- JAGNNATH OJHA, P.S.- Ramkrishana Nagar... Patna</span>
      </div>
      <div class="dark-shape">
        <img src="/oslLogo.jpeg" alt="OSL Waterproofing Solution & Chemicals logo" style="height:45px;display:block;margin-bottom:8px">
        <div class="co-name">OSL WATERPROOFING SOLUTION &amp; CHEMICALS</div>
        <div class="co-det">GSTIN: ${companyGstin}<br>State: ${companyState}</div>
      </div>
    </div>
    
    <div class="info-grid">
      <div>
        <div class="lbl-red">Bill To</div>
        <div class="cli-name">${client.name}</div>
        <div class="cli-det">
          ${client.address || ''}<br><br>
          <div style="display:grid;grid-template-columns:100px 1fr;row-gap:.2rem">
            <strong>GSTIN Number:</strong> <span>${client.gstin || ''}</span>
            <strong>State:</strong> <span>${client.state || '10-Bihar'}</span>
          </div>
        </div>
      </div>
      <div>
        <div class="inv-title">Tax Invoice</div>
        <div class="inv-det-grid">
          <span>Invoice No.:</span> <span>${order.invoice_no}</span>
          <span>Date:</span> <span>${fmtDate(order.date)}</span>
          <span>Place of Supply:</span> <span>${order.place_of_supply || '10-Bihar'}</span>
        </div>
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th width="30">#</th>
          <th>Item Name</th>
          <th>HSN/ SAC</th>
          <th class="td-center">Quantity</th>
          <th>Unit</th>
          <th class="td-right">Price/ Unit</th>
          <th class="td-right">GST</th>
          <th class="td-right">Amount</th>
        </tr>
      </thead>
      <tbody>
        ${items.map((i, idx) => `
          <tr>
            <td>${idx + 1}</td>
            <td>${i.name}</td>
            <td>${i.hsn || ''}</td>
            <td class="td-center">${i.qty}</td>
            <td>${i.unit || ''}</td>
            <td class="td-right">${fmt(i.price)}</td>
            <td class="td-right">${fmt(i.qty * i.price * 0.18)} (18.0%)</td>
            <td class="td-right">${fmt(i.qty * i.price * 1.18)}</td>
          </tr>
        `).join('')}
        <tr class="tot-row">
          <td colspan="3">Total</td>
          <td class="td-center">${qtyTotal}</td>
          <td colspan="2"></td>
          <td class="td-right">${fmt(tax)}</td>
          <td class="td-right">${fmt(tot)}</td>
        </tr>
      </tbody>
    </table>

    <div class="btm-grid">
      <div>
        <div class="words-lbl">Invoice Amount In Words</div>
        <div class="words-val">${numberToWords(tot)}</div>
        
        <div class="words-lbl">Terms And Conditions</div>
        <div class="terms">Thank you for doing business with us.</div>
        
        <div style="font-size:.75rem;margin-top:2rem">For: OSL WATERPROOFING SOLUTION &amp; CHEMICALS</div>
        <div class="sig-area">
          <div style="height:50px"></div>
          <div class="sig-line">Authorized Signatory</div>
        </div>
      </div>
      <div>
        <table class="t-table">
          <tr><td>Sub Total</td><td class="td-right">${fmt(sub)}</td></tr>
          <tr><td>SGST@9.0%</td><td class="td-right">${fmt(sgst)}</td></tr>
          <tr><td>CGST@9.0%</td><td class="td-right">${fmt(cgst)}</td></tr>
          <tr class="t-row-red"><td>Total</td><td class="td-right">${fmt(tot)}</td></tr>
          <tr><td>Received</td><td class="td-right">${fmt(received)}</td></tr>
          <tr><td>Balance</td><td class="td-right">${fmt(balance)}</td></tr>
        </table>
      </div>
    </div>
    </body></html>`)
    w.document.close(); w.focus(); setTimeout(() => w.print(), 200)
  }

  return (
    <div>
      <div style={{ background: '#fff', color: '#1a1a1a', padding: '1.5rem', fontFamily: 'Inter, sans-serif', border: '1px solid #ddd', borderRadius: '4px', overflowX: 'auto' }}>
        <div style={{ position: 'relative', marginBottom: '2rem' }}>
          <div style={{ background: '#da2128', color: '#fff', padding: '.6rem 1rem', display: 'flex', justifyContent: 'flex-end', fontSize: '.7rem', borderRadius: '4px', gap: '2rem' }}>
            <span>📞 7070996655</span><span>✉️ omshreelakshmipati@gmail.com</span>
          </div>
          <div style={{ background: '#2a303e', color: '#fff', padding: '1.5rem', position: 'absolute', top: 0, left: 0, width: '55%', borderBottomRightRadius: '40px', borderTopLeftRadius: '4px', boxShadow: '2px 2px 5px rgba(0,0,0,0.2)' }}>
            <Image src="/oslLogo.jpeg" alt="OSL Waterproofing Solution & Chemicals logo" width={45} height={45} style={{ height: '45px', width: 'auto', display: 'block', marginBottom: '8px' }} />
            <div style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '.3rem', letterSpacing: '1px' }}>OSL WATERPROOFING SOLUTION & CHEMICALS</div>
            <div style={{ fontSize: '.65rem', color: '#ddd', lineHeight: 1.5 }}>GSTIN: {companyGstin}<br/>State: {companyState}</div>
          </div>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem', marginBottom: '1.5rem', marginTop: '4rem' }}>
          <div>
            <div style={{ color: '#da2128', fontSize: '.9rem', fontWeight: 600, marginBottom: '.3rem' }}>Bill To</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '.3rem' }}>{client.name}</div>
            <div style={{ fontSize: '.75rem', color: '#444', lineHeight: 1.5 }}>
              {client.address || ''}<br/><br/>
              <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr', rowGap: '.2rem' }}>
                <strong>GSTIN Number:</strong> <span>{client.gstin || ''}</span>
                <strong>State:</strong> <span>{client.state || '10-Bihar'}</span>
              </div>
            </div>
          </div>
          <div>
            <div style={{ fontSize: '1.8rem', fontWeight: 400, marginBottom: '1rem', color: '#1a1a1a' }}>Tax Invoice</div>
            <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', fontSize: '.75rem', rowGap: '.4rem', fontWeight: 600 }}>
              <span>Invoice No.:</span> <span>{order.invoice_no}</span>
              <span>Date:</span> <span>{fmtDate(order.date)}</span>
              <span>Place of Supply:</span> <span>{order.place_of_supply || '10-Bihar'}</span>
            </div>
          </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1.5rem', fontSize: '.75rem' }}>
          <thead>
            <tr>
              {['#', 'Item Name', 'HSN/ SAC', 'Quantity', 'Unit', 'Price/ Unit', 'GST', 'Amount'].map((h, i) => (
                <th key={h} style={{ background: '#da2128', color: '#fff', padding: '.6rem', textAlign: i >= 5 ? 'right' : i===3 ? 'center' : 'left', fontWeight: 600, border: '1px solid #e05c61' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((i, idx) => (
              <tr key={idx}>
                <td style={{ padding: '.6rem', border: '1px solid #ccc' }}>{idx + 1}</td>
                <td style={{ padding: '.6rem', border: '1px solid #ccc' }}>{i.name}</td>
                <td style={{ padding: '.6rem', border: '1px solid #ccc' }}>{i.hsn || ''}</td>
                <td style={{ padding: '.6rem', border: '1px solid #ccc', textAlign: 'center' }}>{i.qty}</td>
                <td style={{ padding: '.6rem', border: '1px solid #ccc' }}>{i.unit || ''}</td>
                <td style={{ padding: '.6rem', border: '1px solid #ccc', textAlign: 'right' }}>{fmt(i.price)}</td>
                <td style={{ padding: '.6rem', border: '1px solid #ccc', textAlign: 'right' }}>{fmt(i.qty * i.price * 0.18)} (18.0%)</td>
                <td style={{ padding: '.6rem', border: '1px solid #ccc', textAlign: 'right' }}>{fmt(i.qty * i.price * 1.18)}</td>
              </tr>
            ))}
            <tr style={{ background: '#da2128', color: '#fff', fontWeight: 700 }}>
              <td colSpan={3} style={{ padding: '.6rem', border: '1px solid #da2128' }}>Total</td>
              <td style={{ padding: '.6rem', border: '1px solid #da2128', textAlign: 'center' }}>{qtyTotal}</td>
              <td colSpan={2} style={{ padding: '.6rem', border: '1px solid #da2128' }}></td>
              <td style={{ padding: '.6rem', border: '1px solid #da2128', textAlign: 'right' }}>{fmt(tax)}</td>
              <td style={{ padding: '.6rem', border: '1px solid #da2128', textAlign: 'right' }}>{fmt(tot)}</td>
            </tr>
          </tbody>
        </table>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem' }}>
          <div>
            <div style={{ color: '#da2128', fontSize: '.85rem', fontWeight: 600, marginBottom: '.3rem' }}>Invoice Amount In Words</div>
            <div style={{ fontSize: '.8rem', fontWeight: 600, marginBottom: '1.5rem' }}>{numberToWords(tot)}</div>
            
            <div style={{ color: '#da2128', fontSize: '.85rem', fontWeight: 600, marginBottom: '.3rem' }}>Terms And Conditions</div>
            <div style={{ fontSize: '.7rem', color: '#333', marginBottom: '2rem' }}>Thank you for doing business with us.</div>
            
            <div style={{ fontSize: '.75rem', marginTop: '2rem' }}>For: OSL WATERPROOFING SOLUTION & CHEMICALS</div>
            <div style={{ marginTop: '3rem', textAlign: 'center', width: '200px' }}>
              <div style={{ borderTop: '1px solid #1a1a1a', paddingTop: '.4rem', fontSize: '.8rem', fontWeight: 700 }}>Authorized Signatory</div>
            </div>
          </div>
          <div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '.75rem' }}>
              <tbody>
                {[['Sub Total', sub], ['SGST@9.0%', sgst], ['CGST@9.0%', cgst]].map(([l, v]) => (
                  <tr key={l}><td style={{ padding: '.4rem .6rem', border: '1px solid #ccc' }}>{l}</td><td style={{ padding: '.4rem .6rem', border: '1px solid #ccc', textAlign: 'right' }}>{fmt(v)}</td></tr>
                ))}
                <tr style={{ background: '#da2128', color: '#fff', fontWeight: 700 }}><td style={{ padding: '.4rem .6rem', border: '1px solid #ccc' }}>Total</td><td style={{ padding: '.4rem .6rem', border: '1px solid #ccc', textAlign: 'right' }}>{fmt(tot)}</td></tr>
                {[['Received', received], ['Balance', balance]].map(([l, v]) => (
                  <tr key={l}><td style={{ padding: '.4rem .6rem', border: '1px solid #ccc' }}>{l}</td><td style={{ padding: '.4rem .6rem', border: '1px solid #ccc', textAlign: 'right' }}>{fmt(v)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '.55rem', marginTop: '.9rem', flexWrap: 'wrap' }}>
        <button className="btn btn-primary btn-sm" onClick={printInvoice}>🖨️ Print / PDF</button>
        <button className="btn btn-wa btn-sm" onClick={() => sendWA(client.phone, buildInvoiceText(order, client, items))}>💬 WhatsApp</button>
        <button className="btn btn-mail btn-sm" onClick={() => sendMail(client.email, `Invoice ${order.invoice_no}`, buildInvoiceText(order, client, items))}>📧 Email</button>
      </div>
    </div>
  )
}

/* ── PAYSLIP PRINT ───────────────────────────────────────────── */
export function PayslipView({ emp, sal }) {
  const printPayslip = () => {
    const w = window.open('', '_blank')
    w.document.write(`<!DOCTYPE html><html><head><title>Payslip</title>
    <style>
      body{font-family:sans-serif;padding:2rem;max-width:580px;margin:0 auto;color:#1a1a1a}
      .h{background:#0a1628;color:#fff;padding:1.25rem;border-radius:8px;display:flex;justify-content:space-between;margin-bottom:1.25rem}
      .g{display:grid;grid-template-columns:1fr 1fr;gap:.8rem;background:#f9f7f5;padding:.9rem;border-radius:6px;margin-bottom:1.1rem}
      .lbl{font-size:.63rem;text-transform:uppercase;color:#888}.val{font-size:.87rem;font-weight:600;color:#0a1628}
      .row{display:flex;justify-content:space-between;padding:.55rem .85rem;border-bottom:1px solid #eee;font-size:.82rem}
      .row:last-child{border-bottom:none;background:#f5f0eb;font-weight:700}
      @media print{body{padding:0}}
    </style></head><body>
    <div class="h">
      <div style="display:flex;gap:15px;align-items:center">
        <img src="/oslLogo.jpeg" alt="OSL Waterproofing Solution & Chemicals logo" style="height:40px;border-radius:4px">
        <div>
          <div style="font-size:1.05rem;font-weight:800">OSL <span style="color:#e8923a">Waterproofing</span></div>
          <div style="font-size:.77rem;opacity:.8;margin-top:3px">Payslip — ${sal.month} ${sal.year}</div>
        </div>
      </div>
      <div style="text-align:right;font-size:.82rem;opacity:.9">
        ${sal.paid ? '✓ Paid' : 'Pending'}${sal.paid_date ? '<br>' + fmtDate(sal.paid_date) : ''}
      </div>
    </div>
    <div class="g">
      <div><div class="lbl">Employee</div><div class="val">${emp.name}</div></div>
      <div><div class="lbl">Role</div><div class="val">${emp.role}</div></div>
      <div><div class="lbl">Bank</div><div class="val">${emp.bank}</div></div>
      <div><div class="lbl">Account</div><div class="val">${emp.account_no}</div></div>
    </div>
    <div class="row"><span>Basic Salary</span><span>${fmt(sal.amount)}</span></div>
    <div class="row"><span>Allowances</span><span>₹0</span></div>
    <div class="row"><span>Deductions</span><span>₹0</span></div>
    <div class="row"><span>Net Pay</span><span>${fmt(sal.amount)}</span></div>
    <p style="font-size:.7rem;color:#888;text-align:center;margin-top:1rem">Computer generated payslip · OSL Waterproofing Solution & Chemicals</p>
    </body></html>`)
    w.document.close(); w.focus(); w.print()
  }

  return (
    <div>
      <div style={{ background: '#fff', color: '#1a1a1a', borderRadius: 'var(--r)', padding: '1.75rem', fontFamily: 'DM Sans, sans-serif' }}>
        <div style={{ background: '#0a1628', color: '#fff', padding: '1.25rem', borderRadius: 'var(--r)', marginBottom: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
            <Image src="/oslLogo.jpeg" alt="OSL Waterproofing Solution & Chemicals logo" width={40} height={40} style={{ height: '40px', width: 'auto', borderRadius: '4px' }} />
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>OSL <span style={{ color: '#e8923a' }}>Waterproofing</span></div>
              <div style={{ fontSize: '.77rem', opacity: .8, marginTop: 3 }}>Payslip — {sal.month} {sal.year}</div>
            </div>
          </div>
          <div style={{ textAlign: 'right', fontSize: '.83rem', opacity: .9 }}>
            {sal.paid ? <span style={{ color: '#22c55e' }}>✓ Paid</span> : <span style={{ color: '#eab308' }}>Pending</span>}
            {sal.paid_date && <><br />{fmtDate(sal.paid_date)}</>}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '.8rem', background: '#f9f7f5', padding: '.9rem', borderRadius: 'var(--r)', marginBottom: '1.1rem' }}>
          {[['Employee', emp.name], ['Role', emp.role], ['Bank', emp.bank], ['Account No', emp.account_no], ['IFSC', emp.ifsc], ['Join Date', fmtDate(emp.join_date)]].map(([l, v]) => (
            <div key={l}><div style={{ fontSize: '.63rem', textTransform: 'uppercase', color: '#888' }}>{l}</div><div style={{ fontSize: '.87rem', fontWeight: 600, color: '#0a1628' }}>{v}</div></div>
          ))}
        </div>
        <div style={{ border: '1px solid #eee', borderRadius: 'var(--r)', overflow: 'hidden' }}>
          {[['Basic Salary', fmt(sal.amount)], ['Allowances', '₹0'], ['Deductions', '₹0'], ['Net Pay', fmt(sal.amount)]].map(([l, v], i, a) => (
            <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '.58rem .88rem', borderBottom: i < a.length - 1 ? '1px solid #eee' : 'none', background: i === a.length - 1 ? '#f5f0eb' : 'transparent', fontWeight: i === a.length - 1 ? 700 : 400, fontSize: '.82rem' }}>
              <span>{l}</span><span>{v}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', gap: '.55rem', marginTop: '.9rem', flexWrap: 'wrap' }}>
        <button className="btn btn-primary btn-sm" onClick={printPayslip}>🖨️ Print Payslip</button>
        <button className="btn btn-wa btn-sm" onClick={() => sendWA(emp.phone, buildPayslipText(emp, sal))}>💬 WhatsApp</button>
        <button className="btn btn-mail btn-sm" onClick={() => sendMail(emp.email, `Payslip ${sal.month} ${sal.year}`, buildPayslipText(emp, sal))}>📧 Email</button>
      </div>
    </div>
  )
}

/* ── WARRANTY PRINT ───────────────────────────────────────────── */
export function WarrantyView({ order, client }) {
  const items = order.order_items || []
  const workDone = items.map(i => i.name).join(', ') || 'Waterproofing Services'

  const printCert = () => {
    const w = window.open('', '_blank')
    w.document.write(`<!DOCTYPE html><html><head><title>Warranty - ${order.invoice_no}</title>
    <style>
      body { font-family: sans-serif; color: #000; padding: 3rem; max-width: 800px; margin: 0 auto; position: relative; }
      .watermark { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(-45deg); font-size: 6rem; color: rgba(220, 220, 220, 0.3); white-space: nowrap; pointer-events: none; z-index: -1; font-weight: bold; font-family: Arial, sans-serif; }
      .content { z-index: 1; position: relative; }
      .center { text-align: center; }
      .bg-yellow { background-color: yellow; padding: 2px 8px; }
      .bg-red { background-color: red; padding: 4px 12px; }
      .bold-italic { font-weight: bold; font-style: italic; }
      .separator { border-top: 1px dotted #000; margin: 1.5rem 0; }
      .mb-1 { margin-bottom: 0.5rem; }
      .mb-2 { margin-bottom: 1.5rem; }
      .mb-4 { margin-bottom: 3rem; }
      .grid-2 { display: grid; grid-template-columns: 1fr 1fr; row-gap: 1.5rem; }
      ol { padding-left: 2rem; }
      li { margin-bottom: 0.8rem; }
      .flex-between { display: flex; justify-content: space-between; }
      @media print { body { padding: 1rem; } .watermark { color: rgba(220, 220, 220, 0.3) !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; } .bg-yellow { background-color: yellow !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; } .bg-red { background-color: red !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; } }
    </style></head><body>
    <div class="watermark">WARRANTY CERTIFICATE</div>
    <div class="content">
      <div class="center mb-2">
        <img src="/oslLogo.jpeg" alt="OSL Waterproofing Solution & Chemicals logo" style="height:60px;display:block;margin:0 auto 10px;border-radius:4px">
        <span class="bg-yellow bold-italic" style="font-size: 1.1rem">WARRANTY CERTIFICATE</span>
      </div>
      <div class="center mb-1">
        <span class="bg-red bold-italic" style="font-size: 1.4rem; letter-spacing: 1px;">OSL WATERPROOFING SOLUTION &amp; CHEMICALS</span>
      </div>
      <div class="center bold-italic mb-1">Khemanichak Patna-27</div>
      <div class="center mb-2">7070996655</div>
      <div class="separator"></div>
      
      <div class="bold-italic mb-4" style="font-size: 1.1rem">
        Name-${client.name} Addre-${client.address || 'PATNA'}
      </div>
      
      <div class="bold-italic mb-2" style="font-size: 1.1rem">Dear Sir,</div>
      <div class="bold-italic mb-4" style="line-height: 1.6; font-size: 1.1rem">
        we have the pleasure of submitting our warranty period certificate including terms and conditions regarding the work that we have done at your site.
      </div>
      
      <div class="grid-2 bold-italic mb-4" style="font-size: 1.1rem">
        <div>Warranty Period - ${order.warranty || 'N/A'}</div>
        <div>Work given by - OSL Waterproofing Solution & Chemicals</div>
        <div style="grid-column: 1 / 3">Work done - ${workDone}</div>
      </div>
      
      <div class="bold-italic mb-4" style="line-height: 1.6; font-size: 1.1rem">
        It is hereby informed that if there is any leakage or any type of problem occurs in our work then we will do the repairing work free of cost. To avail that you have to follow the following terms and conditions.
      </div>
      
      <div class="mb-2">
        <span class="bg-yellow bold-italic" style="font-size: 1.1rem">Terms and Conditions for availing warranty :-</span>
      </div>
      <ol class="bold-italic mb-4" style="line-height: 1.6; font-size: 1.1rem">
        <li>There should not be any type of movement in the waterproofing area without a protection layer.</li>
        <li>You are not allowed to do any type of work that damages the waterproofing area.</li>
        <li>If you have not made full payment then you are not eligible to avail warranty regarding work done.</li>
      </ol>
      
      <div class="flex-between bold-italic" style="font-size: 1.1rem; align-items: flex-start;">
        <div>
          <div class="mb-2">Warranty given by,</div>
          <div class="mb-4" style="font-style: normal;">OSL WATERPROOFING SOLUTION &amp; CHEMICALS</div>
          <div style="margin-top: 3rem; border-top: 1px solid #000; display: inline-block; padding-top: 5px; font-style: normal;">Authorized Signatory</div>
        </div>
        <div>
          <span style="font-style: normal;">DATE - ${fmtDate(order.date)}</span>
        </div>
      </div>
    </div>
    </body></html>`)
    w.document.close(); w.focus(); setTimeout(() => w.print(), 200)
  }

  const waText = `*WARRANTY CERTIFICATE*\n\nHi ${client.name},\nThis certifies that the waterproofing work at your property is covered by our guarantee.\n\n*Invoice No:* ${order.invoice_no}\n*Date:* ${fmtDate(order.date)}\n*Warranty Period:* ${order.warranty}\n\nThank you for choosing OSL Waterproofing Solution & Chemicals! 🙏`

  return (
    <div>
      <div style={{ background: '#fff', color: '#000', borderRadius: '4px', padding: '2rem', border: '1px solid #ddd', fontFamily: 'sans-serif', position: 'relative', overflow: 'hidden' }}>
        
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(-45deg)', fontSize: '5rem', color: 'rgba(220, 220, 220, 0.3)', whiteSpace: 'nowrap', pointerEvents: 'none', zIndex: 0, fontWeight: 'bold' }}>
          WARRANTY CERTIFICATE
        </div>
        
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <Image src="/oslLogo.jpeg" alt="OSL Waterproofing Solution & Chemicals logo" width={60} height={60} style={{ height: '60px', width: 'auto', display: 'block', margin: '0 auto 10px', borderRadius: '4px' }} />
            <span style={{ backgroundColor: 'yellow', padding: '2px 8px', fontWeight: 'bold', fontStyle: 'italic', fontSize: '1.1rem' }}>WARRANTY CERTIFICATE</span>
          </div>
          <div style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
            <span style={{ backgroundColor: 'red', padding: '4px 12px', fontWeight: 'bold', fontStyle: 'italic', fontSize: '1.4rem', letterSpacing: '1px' }}>OSL WATERPROOFING SOLUTION & CHEMICALS</span>
          </div>
          <div style={{ textAlign: 'center', fontWeight: 'bold', fontStyle: 'italic', marginBottom: '0.5rem' }}>Khemanichak Patna-27</div>
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>7070996655</div>
          <div style={{ borderTop: '1px dotted #000', margin: '1.5rem 0' }}></div>
          
          <div style={{ fontWeight: 'bold', fontStyle: 'italic', marginBottom: '3rem', fontSize: '1.1rem' }}>
            Name-{client.name} Addre-{client.address || 'PATNA'}
          </div>
          
          <div style={{ fontWeight: 'bold', fontStyle: 'italic', marginBottom: '1.5rem', fontSize: '1.1rem' }}>Dear Sir,</div>
          <div style={{ fontWeight: 'bold', fontStyle: 'italic', marginBottom: '3rem', lineHeight: 1.6, fontSize: '1.1rem' }}>
            we have the pleasure of submitting our warranty period certificate including terms and conditions regarding the work that we have done at your site.
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', rowGap: '1.5rem', fontWeight: 'bold', fontStyle: 'italic', marginBottom: '3rem', fontSize: '1.1rem' }}>
            <div>Warranty Period - {order.warranty || 'N/A'}</div>
            <div>Work given by - OSL Waterproofing Solution & Chemicals</div>
            <div style={{ gridColumn: '1 / 3' }}>Work done - {workDone}</div>
          </div>
          
          <div style={{ fontWeight: 'bold', fontStyle: 'italic', marginBottom: '3rem', lineHeight: 1.6, fontSize: '1.1rem' }}>
            It is hereby informed that if there is any leakage or any type of problem occurs in our work then we will do the repairing work free of cost. To avail that you have to follow the following terms and conditions.
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <span style={{ backgroundColor: 'yellow', fontWeight: 'bold', fontStyle: 'italic', fontSize: '1.1rem' }}>Terms and Conditions for availing warranty :-</span>
          </div>
          <ol style={{ fontWeight: 'bold', fontStyle: 'italic', marginBottom: '3rem', lineHeight: 1.6, fontSize: '1.1rem', paddingLeft: '2rem' }}>
            <li style={{ marginBottom: '0.8rem' }}>There should not be any type of movement in the waterproofing area without a protection layer.</li>
            <li style={{ marginBottom: '0.8rem' }}>You are not allowed to do any type of work that damages the waterproofing area.</li>
            <li style={{ marginBottom: '0.8rem' }}>If you have not made full payment then you are not eligible to avail warranty regarding work done.</li>
          </ol>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontStyle: 'italic', fontSize: '1.1rem', alignItems: 'flex-start' }}>
            <div>
              <div style={{ marginBottom: '1.5rem' }}>Warranty given by,</div>
              <div style={{ marginBottom: '3rem', fontStyle: 'normal' }}>OSL WATERPROOFING SOLUTION & CHEMICALS</div>
              <div style={{ marginTop: '3rem', borderTop: '1px solid #000', display: 'inline-block', paddingTop: '5px', fontStyle: 'normal' }}>Authorized Signatory</div>
            </div>
            <div>
              <span style={{ fontStyle: 'normal' }}>DATE - {fmtDate(order.date)}</span>
            </div>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '.55rem', marginTop: '.9rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button id="print-cert-btn" className="btn btn-primary btn-sm" onClick={printCert}>🖨️ Print Certificate</button>
        <button className="btn btn-wa btn-sm" onClick={() => sendWA(client.phone, waText)}>💬 WhatsApp Cert</button>
        <button className="btn btn-mail btn-sm" onClick={() => sendMail(client.email, `Warranty Certificate - ${order.invoice_no}`, waText)}>📧 Email Cert</button>
      </div>
    </div>
  )
}

/* ── QUOTE PRINT ───────────────────────────────────────────── */
export function QuoteView({ inquiry, quotePrice, quoteSqft, quoteTotal, quoteDetails, printAction }) {
  // inquiry object contains name, phone, email, created_at
  const dateStr = fmtDate(inquiry.created_at || new Date().toISOString())
  // Generate a quote number based on inquiry id (first 5 chars)
  const qNum = inquiry.id ? inquiry.id.substring(0, 6).toUpperCase() : 'NEW'

  return (
    <div>
      <div style={{ background: '#fff', color: '#1a1a1a', padding: '1.5rem', fontFamily: 'Inter, sans-serif', border: '1px solid #ddd', borderRadius: '4px', overflowX: 'auto', marginBottom: '1rem', maxHeight: '500px', overflowY: 'auto' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '2px solid #ddd', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <Image src="/oslLogo.jpeg" alt="OSL Waterproofing Solution & Chemicals logo" width={80} height={80} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px' }} />
            <div>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0a1628' }}>OSL WATERPROOFING SOLUTION & CHEMICALS</div>
              <div style={{ fontSize: '.75rem', color: '#555', lineHeight: 1.5 }}>
                Bihari G KHEMNICHK<br/>
                PATNA 800027<br/>
                UDYAM-BR-26-0208512<br/>
                📞 7070996655 ✉️ omshreelakshmipati@gmail.com
              </div>
            </div>
          </div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0a1628' }}>Quotation</div>
        </div>

        {/* Client & Date Info */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '1.5rem', fontSize: '.85rem' }}>
          <div>
            <strong>To,</strong><br/>
            <div style={{ fontWeight: 700, fontSize: '1rem', marginTop: '.2rem', textTransform: 'uppercase' }}>{inquiry.name}</div>
            <div style={{ color: '#555' }}>{inquiry.phone}<br/>{inquiry.email}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div><strong>Quotation#</strong> OSLWP/26/{qNum}</div>
            <div style={{ marginTop: '.3rem' }}><strong>Date:</strong> {dateStr}</div>
          </div>
        </div>

        {/* Intro Text */}
        <div style={{ fontSize: '.85rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>
          Dear Sir/Mam,<br/><br/>
          Thank you for your valuable inquiry. We are pleased to quote as below:<br/><br/>
          आपकी बहुमूल्य पूछताछ के लिए धन्यवाद। हमें निम्नलिखित उद्धरण देते हुए ख़ुशी हो रही है :
        </div>

        {/* Table */}
        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1.5rem', fontSize: '.8rem' }}>
          <thead>
            <tr>
              {['#', 'DESCRIPTION', 'HSN', 'QTY', 'PRICE', 'TOTAL'].map((h, i) => (
                <th key={h} style={{ background: '#f5f7fa', color: '#1a1a1a', padding: '.6rem', textAlign: i >= 3 ? 'right' : i===0?'center':'left', fontWeight: 700, borderTop: '2px solid #ddd', borderBottom: '2px solid #ddd' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '.6rem', borderBottom: '1px solid #eee', textAlign:'center' }}>1</td>
              <td style={{ padding: '.6rem', borderBottom: '1px solid #eee', fontWeight: 700 }}>{quoteDetails || inquiry.service || 'Waterproofing Service'}</td>
              <td style={{ padding: '.6rem', borderBottom: '1px solid #eee' }}></td>
              <td style={{ padding: '.6rem', borderBottom: '1px solid #eee', textAlign: 'right' }}>
                {quoteSqft ? `${quoteSqft} Sqft` : '—'}
              </td>
              <td style={{ padding: '.6rem', borderBottom: '1px solid #eee', textAlign: 'right' }}>
                {quotePrice ? `Rs. ${Number(quotePrice).toLocaleString('en-IN')}/sqft` : '—'}
              </td>
              <td style={{ padding: '.6rem', borderBottom: '1px solid #eee', textAlign: 'right', fontWeight: 700 }}>
                {quoteTotal != null ? `Rs. ${Number(quoteTotal).toLocaleString('en-IN')}` : '—'}
              </td>
            </tr>
            <tr>
              <td colSpan={4} style={{ borderBottom: '2px solid #ddd' }}></td>
              <td style={{ padding: '.6rem', background: '#f5f7fa', fontWeight: 700, borderBottom: '2px solid #ddd', textAlign: 'right' }}>GRAND TOTAL</td>
              <td style={{ padding: '.6rem', background: '#f5f7fa', fontWeight: 700, borderBottom: '2px solid #ddd', textAlign: 'right' }}>
                {quoteTotal != null ? `Rs. ${Number(quoteTotal).toLocaleString('en-IN')}` : '—'}
              </td>
            </tr>
          </tbody>
        </table>

        {/* Terms Page / Section */}
        <div style={{ marginTop: '3rem', fontSize: '.8rem', pageBreakBefore: 'always' }}>
          <div style={{ fontWeight: 800, fontSize: '1rem', marginBottom: '1rem' }}>Terms &amp; Conditions:</div>
          <ul style={{ paddingLeft: '1rem', lineHeight: 1.8, marginBottom: '4rem', listStyleType: 'none' }}>
            <li>♦ SURFACE CLEANING (सतह की सफाई)</li>
            <li>♦ STARTER (प्राइमर)</li>
            <li>♦ CRACK FILLING (दरार ठीक करना)</li>
            <li>♦ USE OF FIRST COAT CHEMICAL IN THE AREA PRIMER (फर्स्ट प्राइमर कोटिंग)</li>
            <li>♦ AFTER THE PRIMER WE WILL USE FIBERMESS AND CEMENT AND CHEMICAL MIX PASTING (प्राइमर के बाद जाली और सीमेंट और केमिकल का पेस्टिंग लगेगा)</li>
            <li>♦ AFTER THAT AGAIN FINAL CHEMICAL COATING WILL BE DONE (उसके बाद फाइनल केमिकल कोटिंग किया जायेगा)</li>
            <li>♦ कोटेशन स्वीकृत होने के बाद एक सप्ताह के अंदर कार्य प्रारम्भ कर दिया जाएगा | (After the quotation is approved, the work will be started within a week.)</li>
            <li>♦ कंपनी आपके साइट पर वॉटरप्रूफिंग केमिकल और वॉटरप्रूफिंग के लिए मिस्त्री उपलब्ध कराएगी | (Agency will provide waterproofing chemicals and a waterproofing technician to your site)</li>
            <li>♦ सीमेंट, पत्थर, बालू, पम्प, बिजली, लिफ्ट, मिस्त्री के रहने की व्यवस्था साइट मालिक को देना होगा | (Site owner will have to provide cement, stone, sand, pump, electricity, lift and accommodation for the mechanic.)</li>
            <li>♦ मिस्त्री साइट पर पहुँचते ही और काम शुरू होते ही पहला भुगतान करना होगा। दूसरा भुगतान कार्य के दौरान किया जाएगा। बाकी बचा हुआ भुगतान कार्य पूर्ण होने के समय देना होगा | (First payment must be made as soon as the mason arrives at the site and work begins. The second payment will be made during the course of the work. The remaining balance must be paid upon the completion of the work.)</li>
            <li>♦ यदि बिल चाहिए तो 18% GST अतिरिक्त देना होगा। सुरक्षा परत के बिना वारंटी लागू नहीं होगी। कार्य का पूरा भुगतान होने के बाद ही वारंटी लागू होगी | (If a bill is required, an additional 18% GST will be applicable. The warranty will not be valid without the protective layer. The warranty will come into effect only after full payment for the work has been received.)</li>
          </ul>

          <div style={{ display: 'flex', justifyContent: 'flex-end', textAlign: 'center', marginTop: '2rem' }}>
            <div>
              <div style={{ fontWeight: 800, marginBottom: '3rem' }}>For, OSL WATERPROOFING SOLUTION &amp; CHEMICALS</div>
              <div style={{ borderTop: '1px solid #1a1a1a', paddingTop: '.5rem', display: 'inline-block' }}>AUTHORIZED SIGNATURE</div>
            </div>
          </div>
        </div>
      </div>
      
      {printAction && (
        <div style={{ display: 'flex', gap: '.55rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button className="btn btn-primary btn-sm" onClick={printAction}>🖨️ Print Quotation PDF</button>
        </div>
      )}
    </div>
  )
}
