export const DEFAULT_SITE_URL = 'https://www.waterproofingoslservices.com'
export const DEFAULT_OG_IMAGE = '/og-default.jpg'
export const SITE_NAME = 'OSL Waterproofing Solution & Chemicals'
export const BRAND = 'OSL Waterproofing'
export const PHONE_DISPLAY = '7070996655'
export const PHONE_TEL = 'tel:+917070996655'
export const WHATSAPP_NUMBER = '917070996655'

export function getSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '')
}
