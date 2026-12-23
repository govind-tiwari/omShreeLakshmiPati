import { validPhone } from './helpers.js'
import { attributionLines, leadSource, sanitizeAttribution } from './attribution.js'

export const ENQUIRY_TYPES = ['Quotation', 'Site inspection', 'General enquiry']

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * @typedef {{ name?: string, phone?: string, email?: string, service?: string, location?: string, message?: string }} InquiryFieldErrors
 * @typedef {{ name?: string, phone?: string, email?: string, service?: string, location?: string, enquiryType?: string, message?: string, website?: string, attribution?: Record<string, unknown> }} InquiryInput
 * @typedef {{ name: string, phone: string, email: string, service: string, message: string, enquiryType: string, location: string, attribution: Record<string, unknown>, leadSource: string }} InquiryValue
 * @typedef {{ ok: true, errors: InquiryFieldErrors, value: InquiryValue } | { ok: false, errors: InquiryFieldErrors, value: null }} InquiryValidation
 */

/** @param {InquiryInput} [input] */
export const hasHoneypot = (input = {}) => Boolean(String(input?.website ?? '').trim())

/**
 * Validate and normalise a public enquiry. Shared by the form and the API route.
 * @param {InquiryInput} [input]
 * @returns {InquiryValidation}
 */
export function validateInquiry(input = {}) {
  /** @type {InquiryFieldErrors} */
  const errors = {}
  const name = String(input?.name ?? '').trim()
  const phone = String(input?.phone ?? '').trim()
  const email = String(input?.email ?? '').trim()
  const service = String(input?.service ?? '').trim()
  const location = String(input?.location ?? '').trim()
  const message = String(input?.message ?? '').trim()
  const rawType = String(input?.enquiryType ?? '').trim()
  const enquiryType = ENQUIRY_TYPES.includes(rawType) ? rawType : 'General enquiry'

  if (!name) errors.name = 'Enter your name.'
  else if (name.length < 2) errors.name = 'Enter your full name.'
  else if (name.length > 100) errors.name = 'Name is too long.'

  if (!phone) errors.phone = 'Enter your mobile number.'
  else if (!validPhone(phone)) errors.phone = 'Enter a 10-digit mobile number.'

  if (email && !EMAIL_RE.test(email)) errors.email = 'Enter a valid email address.'
  else if (email.length > 200) errors.email = 'Email is too long.'

  if (!location) errors.location = 'Enter your area or city.'
  else if (location.length < 2) errors.location = 'Enter your area or city.'
  else if (location.length > 120) errors.location = 'Location is too long.'

  if (service.length > 120) errors.service = 'Service name is too long.'
  if (message.length > 2000) errors.message = 'Message is too long.'

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors, value: null }
  }

  // Store enquiry type, location and attribution inside the existing
  // message column. Backward-compatible: no DB schema migration needed,
  // and older payloads without attribution keep working unchanged.
  const attribution = sanitizeAttribution(input?.attribution || {})
  const lines = [`Enquiry: ${enquiryType}`, `Location: ${location}`, ...attributionLines(attribution)]
  if (message) lines.push('', message)

  return {
    ok: true,
    errors: {},
    value: {
      name,
      phone,
      email,
      service,
      message: lines.join('\n'),
      enquiryType,
      location,
      attribution,
      leadSource: leadSource(attribution),
    },
  }
}
