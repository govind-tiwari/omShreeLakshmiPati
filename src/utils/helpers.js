// ── Formatters ───────────────────────────────────────────────
export const fmt = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(n || 0)

export const fmtDate = (d) =>
  d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : ''

export function numberToWords(num) {
  if (num === 0) return 'Zero'
  const a = ['', 'One ', 'Two ', 'Three ', 'Four ', 'Five ', 'Six ', 'Seven ', 'Eight ', 'Nine ', 'Ten ', 'Eleven ', 'Twelve ', 'Thirteen ', 'Fourteen ', 'Fifteen ', 'Sixteen ', 'Seventeen ', 'Eighteen ', 'Nineteen ']
  const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety']
  const n = ('000000000' + num).substr(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/)
  if (!n) return ''
  let str = ''
  str += (n[1] != 0) ? (a[Number(n[1])] || b[n[1][0]] + ' ' + a[n[1][1]]) + 'Crore ' : ''
  str += (n[2] != 0) ? (a[Number(n[2])] || b[n[2][0]] + ' ' + a[n[2][1]]) + 'Lakh ' : ''
  str += (n[3] != 0) ? (a[Number(n[3])] || b[n[3][0]] + ' ' + a[n[3][1]]) + 'Thousand ' : ''
  str += (n[4] != 0) ? (a[Number(n[4])] || b[n[4][0]] + ' ' + a[n[4][1]]) + 'Hundred ' : ''
  str += (n[5] != 0) ? ((str != '') ? 'and ' : '') + (a[Number(n[5])] || b[n[5][0]] + ' ' + a[n[5][1]]) : ''
  return str.trim() + ' Rupees only'
}

// ── Order calculations (works with order_items array from Supabase) ──
export const subtotal = (order) => {
  const items = order.order_items || order.items || []
  return items.reduce((s, i) => s + Number(i.qty) * Number(i.price), 0)
}

export const gst = (order) => Math.round(subtotal(order) * 0.18)

export const grandTotal = (order) => subtotal(order) + gst(order)

// ── Messaging ────────────────────────────────────────────────
export const sendWA = (phone, msg) => {
  if (!phone) return
  const n = String(phone).replace(/\D/g, '')
  window.open(`https://wa.me/${n.startsWith('91') ? n : '91' + n}?text=${encodeURIComponent(msg)}`, '_blank')
}

export const sendMail = (email, subject, body) => {
  if (!email) return
  window.open(`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank')
}

// ── Invoice text (Supabase field names: invoice_no, due_date) ──
export const buildInvoiceText = (order, client, items) => {
  const lineItems = items || order.order_items || []
  const sub = lineItems.reduce((s, i) => s + Number(i.qty) * Number(i.price), 0)
  const tax = Math.round(sub * 0.18)
  const tot = sub + tax
  const lines = lineItems.map(i => `  • ${i.name} × ${i.qty} = ${fmt(i.qty * i.price)}`).join('\n')
  return (
    `Dear ${client.name},\n\n` +
    `Thank you for choosing OSL Waterproofing Solution & Chemicals!\n\n` +
    `📋 INVOICE: ${order.invoice_no}\n` +
    `📅 Date: ${fmtDate(order.date)} | Due: ${fmtDate(order.due_date)}\n\n` +
    `Services:\n${lines}\n\n` +
    `Subtotal: ${fmt(sub)}\n` +
    `GST (18%): ${fmt(tax)}\n` +
    `💰 TOTAL: ${fmt(tot)}\n` +
    `Status: ${order.status}\n\n` +
    `📞 +91-7070996655\n` +
    `📧 omshreelakshmipati@gmail.com\n\n` +
    `Thank you! 🙏\n— OSL Waterproofing Solution & Chemicals`
  )
}

// ── Payslip text (Supabase field names: account_no, join_date, paid_date) ──
export const buildPayslipText = (emp, sal) =>
  `Dear ${emp.name},\n\n` +
  `Salary Slip — ${sal.month} ${sal.year}\n\n` +
  `🏢 OSL Waterproofing Solution & Chemicals\n` +
  `Employee: ${emp.name} | Role: ${emp.role}\n\n` +
  `💰 Gross: ${fmt(sal.amount)} | Deductions: ₹0 | Net Pay: ${fmt(sal.amount)}\n` +
  `Mode: ${sal.mode || 'Bank Transfer'}` +
  `${sal.paid_date ? '\nDate: ' + fmtDate(sal.paid_date) : '\nStatus: Pending'}\n\n` +
  `Thank you for your dedication! 🙏\n— OSL Waterproofing Solution & Chemicals`

// ── Reminder text ────────────────────────────────────────────
export const buildReminderText = (client, order) => {
  const items = order.order_items || order.items || []
  const tot = items.reduce((s, i) => s + Number(i.qty) * Number(i.price), 0) * 1.18
  return (
    `Dear ${client.name},\n\n` +
    `Reminder from OSL Waterproofing Solution & Chemicals.\n\n` +
    `Payment of ${fmt(Math.round(tot))} for Invoice ${order.invoice_no} ` +
    `is due on ${fmtDate(order.due_date)}.\n\n` +
    `Please arrange payment at your earliest convenience.\n\n` +
    `📞 +91-7070996655\n\nThank you! 🙏`
  )
}

// Indian mobile number: 10 digits starting 6–9, with an optional +91 / 91 / 0 prefix and spaces or dashes.
export const validPhone = (s = '') => /^(?:91|0)?[6-9]\d{9}$/.test(String(s).replace(/[\s\-+()]/g, ''))
