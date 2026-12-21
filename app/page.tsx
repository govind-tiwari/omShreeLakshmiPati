import type { Metadata } from 'next'
import PublicSite from '@/components/public/PublicSite'
import FAQSchema, { type FAQItem } from '@/components/seo/FAQSchema'
import { getPublicContent } from '@/lib/content'
import { buildMetadata } from '@/lib/metadata'
import { scriptJson } from '@/utils/structured-data'

export const revalidate = 300

const HOME_TITLE = 'Waterproofing Contractor in Patna, Bihar | OSL Waterproofing'
const HOME_DESC =
  'OSL Waterproofing, Patna, Bihar: roof and chhat waterproofing, wall seepage, bathroom, basement and water tank work. Sika and Fosroc chemicals. Free quote.'

export const metadata: Metadata = buildMetadata({
  title: HOME_TITLE,
  description: HOME_DESC,
  path: '/',
})

const HOME_BREADCRUMB = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://www.waterproofingoslservices.com',
    },
  ],
}

const HOME_FAQS: FAQItem[] = [
  {
    question: 'Which waterproofing chemical is best for a terrace in Patna?',
    answer:
      'The best system depends on the terrace surface, drainage, cracks and exposure. We inspect the site and recommend suitable products from Sika, Fosroc and UltraTech, then apply the system that matches the substrate and budget.',
  },
  {
    question: 'Do you provide a warranty for bathroom waterproofing in Bihar?',
    answer:
      'Warranty terms depend on the scope, materials and existing condition of the bathroom. We explain the applicable terms in writing before work begins so you know what is covered.',
  },
  {
    question: 'Which areas do you serve for waterproofing work?',
    answer:
      'Our team is based in Patna, Bihar and handles projects across Bihar, Jharkhand and nearby parts of Uttar Pradesh. Share your location and we will confirm availability.',
  },
  {
    question: 'How do I get a waterproofing quote?',
    answer:
      'Call or WhatsApp 7070996655 with the property location and the issue you see. We can discuss the site, suggest an inspection and share a clear scope and quote.',
  },
]

export default async function HomePage() {
  const content = await getPublicContent()
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: scriptJson(HOME_BREADCRUMB) }}
      />
      <FAQSchema items={HOME_FAQS} />
      <PublicSite data={content} faqs={HOME_FAQS} />
    </>
  )
}
