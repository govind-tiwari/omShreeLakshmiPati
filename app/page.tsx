import type { Metadata } from 'next'
import PublicSite from '@/components/public/PublicSite'
import FAQSchema, { type FAQItem } from '@/components/seo/FAQSchema'
import { getPublicContent } from '@/lib/content'
import { buildMetadata } from '@/lib/metadata'

export const revalidate = 300

const HOME_TITLE = 'Waterproofing Contractor in Patna, Bihar | OSL Waterproofing'
const HOME_DESC =
  'Chhat leakage or deewar me seelan in Patna? OSL waterproofing contractor for roof, bathroom, basement & tanks. Call/WhatsApp 7070996655, open 24×7.'

export const metadata: Metadata = buildMetadata({
  title: HOME_TITLE,
  description: HOME_DESC,
  path: '/',
})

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
    question: 'Chhat se paani tapak raha hai — what should I do first?',
    answer:
      'Note where the water appears, check for blocked terrace drains and visible cracks, and avoid painting over the damp patch. Share photos on WhatsApp at 7070996655; we will help identify the likely leakage path and arrange an inspection in Patna.',
  },
  {
    question: 'Deewar me seelan ka ilaaj kya hai?',
    answer:
      'Wall seepage treatment starts by tracing the moisture source — terrace, bathroom, pipe joint or external cracks — then repairing it and applying a suitable waterproof coating. Painting alone usually hides seepage only temporarily.',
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
      <FAQSchema items={HOME_FAQS} />
      <PublicSite data={content} faqs={HOME_FAQS} />
    </>
  )
}
