export const DEFAULT_SITE_URL = 'https://www.waterproofingoslservices.com'
export const SITE_NAME = 'OSL Waterproofing Solution & Chemicals'
export const BRAND = 'OSL Waterproofing'

export function getSiteUrl() {
  return (process.env.SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '')
}
