export const DEFAULT_SITE_URL = 'https://www.waterproofingoslservices.com'
export const DEFAULT_OG_IMAGE = '/og-default.jpg'
export const SITE_NAME = 'OSL Waterproofing Solution & Chemicals'
export const BRAND = 'OSL Waterproofing'
export const PHONE_DISPLAY = '7070996655'
export const PHONE_TEL = 'tel:+917070996655'
export const WHATSAPP_NUMBER = '917070996655'
export const SECONDARY_PHONE_DISPLAY = '+91-8521703311'
export const SECONDARY_PHONE_TEL = 'tel:+918521703311'
export const BUSINESS_EMAIL = 'oslwaterproofingsolutionchemic@gmail.com'
export const BUSINESS_ADDRESS =
  'Khemnichak, East Lakshmi Nagar, Ramkrishan Nagar, Patna, Bihar 800027'
export const BUSINESS_HOURS = 'Open 24 hours (24×7)'
/** Owner-confirmed physical Lucknow branch/store, GBP verified 2026-12-24. */
export const LUCKNOW_BRANCH_ADDRESS =
  'QX9H+66, Shanti Nager, Baraulikhalilabad, Lucknow, Uttar Pradesh 226002'
export const LUCKNOW_BRANCH_PATH = '/blog/waterproofing-service-contractor-company-in-lucknow-uttar-pradesh'
/** Owner-supplied nearby landmarks/distances, labelled approximate on the site. */
export const LUCKNOW_BRANCH_LANDMARKS =
  'Nearby landmarks (approximate): near Shaheed Path; Birla Open Minds International School approx. 400 m; Medanta Super Speciality Hospital approx. 1.3–1.5 km; LuLu Mall, Lucknow approx. 2.3–2.4 km.'
/** GBP ask-for-reviews link, copied from Google Business Profile 2026-12-24. */
export const GOOGLE_REVIEW_URL = 'https://g.page/r/CYLWKhKjcBt4EAE/review'
/** Owner confirmed the published starting rates on this date; not a freshness claim. */
export const RATES_CONFIRMED_DATE = '23 December 2026'

/**
 * WhatsApp deep link with prefilled context, so the owner sees which page
 * or service the chat came from instead of a context-free "Hi".
 */
export function whatsappHref(context = 'waterproofing enquiry') {
  const text = `Hello OSL Waterproofing, I have a ${context}. Please share details.`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

export function getSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '')
}
