/**
 * Owner notification for new website enquiries (server-only).
 *
 * Owner chose WhatsApp notification. Direct WhatsApp sending is NOT
 * possible from this code alone: WhatsApp requires a provider account
 * (Meta WhatsApp Cloud API directly, or a BSP such as Interakt / WATI /
 * Twilio) with its own credentials and, for business-initiated messages,
 * an approved message template. This hook therefore POSTs a JSON payload
 * to a webhook relay the owner configures with that provider.
 *
 * Environment variables (set in Vercel, never commit values):
 *   INQUIRY_NOTIFY_WEBHOOK_URL  Webhook endpoint of the WhatsApp provider /
 *                               relay (Interakt, WATI, Twilio, Make/Zapier,
 *                               or a small serverless relay to Meta Cloud).
 *   INQUIRY_NOTIFY_WEBHOOK_TOKEN Optional bearer token for that endpoint.
 *   INQUIRY_NOTIFY_WHATSAPP_TO   Target number, default +91-7070996655.
 *   RESEND_API_KEY + INQUIRY_NOTIFY_EMAIL (+ optional INQUIRY_NOTIFY_FROM)
 *                               Optional email fallback via Resend.
 *
 * If none are set this is a safe no-op. Failures are logged and swallowed:
 * a notification problem must never fail the customer's enquiry.
 */

export interface InquiryNotification {
  name: string
  phone: string
  email?: string
  service?: string
  location?: string
  enquiryType?: string
  message: string
  leadSource?: string
  attribution?: Record<string, unknown>
}

const DEFAULT_WHATSAPP_TO = '+917070996655' // owner primary +91-7070996655
const TIMEOUT_MS = 5000

function summaryText(n: InquiryNotification, timestamp: string) {
  return [
    'New website enquiry — OSL Waterproofing',
    `Name: ${n.name}`,
    `Phone: ${n.phone}`,
    n.location ? `Location: ${n.location}` : '',
    n.service ? `Service: ${n.service}` : '',
    n.enquiryType ? `Type: ${n.enquiryType}` : '',
    n.leadSource ? `Source: ${n.leadSource}` : '',
    `Time: ${timestamp}`,
    '',
    n.message,
  ]
    .filter(Boolean)
    .join('\n')
}

async function postJson(url: string, payload: unknown, token?: string) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
    if (!res.ok) throw new Error(`notification endpoint returned ${res.status}`)
  } finally {
    clearTimeout(timer)
  }
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export async function notifyOwnerOfInquiry(n: InquiryNotification): Promise<void> {
  const timestamp = new Date().toISOString()
  const text = summaryText(n, timestamp)
  const jobs: Promise<void>[] = []

  const webhookUrl = process.env.INQUIRY_NOTIFY_WEBHOOK_URL
  if (webhookUrl) {
    // WhatsApp-ready payload: flat fields for BSP/relay mapping plus a
    // ready-to-send text block for template/body variables.
    jobs.push(
      postJson(
        webhookUrl,
        {
          event: 'website_inquiry',
          channel: 'whatsapp',
          to: process.env.INQUIRY_NOTIFY_WHATSAPP_TO || DEFAULT_WHATSAPP_TO,
          name: n.name,
          phone: n.phone,
          email: n.email || '',
          location: n.location || '',
          service: n.service || '',
          enquiry_type: n.enquiryType || '',
          message: n.message,
          source: n.leadSource || 'direct',
          attribution: n.attribution || {},
          timestamp,
          text,
        },
        process.env.INQUIRY_NOTIFY_WEBHOOK_TOKEN,
      ),
    )
  }

  const resendKey = process.env.RESEND_API_KEY
  const notifyEmail = process.env.INQUIRY_NOTIFY_EMAIL
  if (resendKey && notifyEmail) {
    jobs.push(
      postJson(
        'https://api.resend.com/emails',
        {
          from: process.env.INQUIRY_NOTIFY_FROM || 'OSL Website <onboarding@resend.dev>',
          to: [notifyEmail],
          subject: `New website enquiry — ${n.name} (${n.location || 'Patna'})`,
          text,
          html: `<pre style="font-family:sans-serif;white-space:pre-wrap">${escapeHtml(text)}</pre>`,
        },
        resendKey,
      ),
    )
  }

  if (jobs.length === 0) return // not configured: safe no-op
  const results = await Promise.allSettled(jobs)
  for (const r of results) {
    if (r.status === 'rejected') {
      console.error('Inquiry notification failed:', r.reason instanceof Error ? r.reason.message : r.reason)
    }
  }
}
