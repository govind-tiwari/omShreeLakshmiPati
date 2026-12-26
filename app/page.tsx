import type { Metadata } from 'next'
import PublicSite from '@/components/public/PublicSite'
import FAQSchema, { type FAQItem } from '@/components/seo/FAQSchema'
import { getPublicContent } from '@/lib/content'
import { buildMetadata } from '@/lib/metadata'

export const revalidate = 300

const HOME_TITLE = 'Waterproofing Services in Patna from ₹35/sq ft | OSL'
const HOME_DESC =
  'Waterproofing services in Patna & Lucknow: terrace from ₹35, bathroom ₹45, seepage ₹30/sq ft. Chemical treatment, free inspection. WhatsApp 7070996655, 24×7.'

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
      'We primarily serve Patna and nearby areas of Bihar — including Kankarbagh, Rajendra Nagar, Boring Road, Bailey Road, Danapur, Saguna More, Ashiana Nagar, Anisabad, Phulwari Sharif and Patna City. Projects in other cities are accepted based on project size, location and availability. Share your location and we will confirm.',
  },
  {
    question: 'Patna me waterproofing contractor ka rate kitna hai?',
    answer:
      'OSL ke starting rates: terrace/chhat ₹35, bathroom ₹45, basement ₹60, wall seepage ₹30, water tank ₹40 aur brick-bat coba ₹85 per sq ft; expansion joint aur injection grouting ₹100 per running ft. Material aur labour aam taur par shamil hote hain, GST extra lagta hai. Final quote Patna me free site inspection ke baad milta hai.',
  },
  {
    question: 'Kya aap mere ilaake me aate hain — Kankarbagh, Danapur ya Boring Road?',
    answer:
      'Haan, hum Patna ke sabhi bade ilaakon me serve karte hain — Khemnichak, Kankarbagh, Rajendra Nagar, Boring Road, Bailey Road, Danapur, Saguna More, Ashiana Nagar, Anisabad, Phulwari Sharif, Patna City aur aas-paas. Call/WhatsApp 7070996655 par apna locality batayein, free inspection book ho jayega.',
  },
  {
    question: 'Waterproofing par warranty milti hai kya?',
    answer:
      'Eligible projects par written warranty di jati hai. Warranty service aur treatment ke hisaab se hoti hai aur uski terms kaam shuru hone se pehle saaf batayi jati hain, taaki aapko pata ho kya cover hai.',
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
