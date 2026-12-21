import type { Metadata } from 'next'
import PublicSite from '@/components/public/PublicSite'
import { getPublicContent } from '@/lib/content'
import { buildMetadata } from '@/lib/metadata'

export const revalidate = 300

const HOME_TITLE = 'Waterproofing Contractor in Patna, Bihar | OSL Waterproofing'
const HOME_DESC =
  'OSL Waterproofing, Patna, Bihar: roof and chhat waterproofing, wall seepage, bathroom, basement and water tank work. Sika and Fosroc chemicals. Free quote.'

export const metadata: Metadata = buildMetadata({
  title: HOME_TITLE,
  description: HOME_DESC,
  path: '/',
})

export default async function HomePage() {
  const content = await getPublicContent()
  return <PublicSite data={content} />
}
