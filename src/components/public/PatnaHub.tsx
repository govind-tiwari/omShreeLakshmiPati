import Link from 'next/link'
import { COST_RATES } from '@/lib/cost-rates'
import { PHONE_DISPLAY, PHONE_TEL, whatsappHref } from '@/lib/site'

/**
 * Homepage Patna hub section.
 *
 * The homepage already targets "waterproofing contractor in Patna" (title/H1
 * intent) and a location blog page exists at
 * /blog/waterproofing-service-contractor-company-in-patna-bihar, so a
 * separate /waterproofing-contractor-in-patna page would cannibalise both.
 * This section concentrates the Patna commercial intent on the homepage:
 * services + owner-confirmed starting rates, why OSL, P1 areas served
 * (from patna-micro-location-keywords.csv) and internal links.
 */

const AREAS_BY_ZONE: { zone: string; localities: string[] }[] = [
  {
    zone: 'South-East Patna (our base)',
    localities: ['Khemnichak', 'Ramkrishan Nagar', 'East Lakshmi Nagar', 'Kankarbagh', 'Hanuman Nagar', 'Jaganpura'],
  },
  {
    zone: 'East Patna',
    localities: ['Kumhrar', 'Agamkuan', 'Patna City', 'Gulzarbagh', 'Alamganj', 'Fatuha', 'Fatuha Industrial Area'],
  },
  {
    zone: 'Central Patna',
    localities: [
      'Rajendra Nagar',
      'Mahendru',
      'Kadamkuan',
      'Boring Road',
      'Fraser Road',
      'Exhibition Road',
      'Dak Bungalow',
      'Gandhi Maidan',
      'Patna Junction',
    ],
  },
  {
    zone: 'West Patna',
    localities: [
      'Bailey Road',
      'Patliputra Colony',
      'Danapur',
      'Saguna More',
      'Ashiana Nagar',
      'Rukanpura',
      'Rajiv Nagar',
      'Raja Bazar',
      'Pataliputra Industrial Area',
    ],
  },
  {
    zone: 'South-West Patna',
    localities: ['Anisabad', 'Gardanibagh', 'Phulwari Sharif'],
  },
]

const WHY_OSL = [
  {
    title: 'Patna-based, since 2014',
    text: 'OSL Waterproofing Solution & Chemicals is based at Khemnichak, Ramkrishan Nagar, Patna — serving Patna and nearby areas of Bihar as the primary market. Other cities are taken up based on project size and availability.',
  },
  {
    title: 'Call / WhatsApp 24×7',
    text: `Leakage emergency ho ya quotation chahiye — call ya WhatsApp karein ${PHONE_DISPLAY} par, din ho ya raat. Photos bhejkar pehle likely kaaran samjha ja sakta hai.`,
  },
  {
    title: 'Free site inspection in Patna',
    text: 'Patna aur aas-paas ke primary service area me site inspection free hai. Final quotation inspection ke baad milta hai aur 15 din valid rehta hai.',
  },
  {
    title: 'Written warranty on eligible projects',
    text: 'Eligible projects par written warranty di jati hai; terms service aur treatment ke hisaab se kaam shuru hone se pehle saaf bataye jate hain.',
  },
]

const GUIDES = [
  { href: '/blog/chhat-se-paani-tapak-raha-hai-pehle-kya-karein', label: 'Chhat se paani tapak raha hai — pehle kya karein?' },
  { href: '/blog/deewar-me-seelan-ka-ilaaj-kaaran-aur-treatment', label: 'Deewar me seelan ka ilaaj — kaaran aur treatment' },
  { href: '/blog/bathroom-leakage-band-kaise-kare-bina-tiles-tode', label: 'Bathroom leakage bina tiles tode band kaise kare?' },
  {
    href: '/blog/waterproofing-service-contractor-company-in-patna-bihar',
    label: 'Waterproofing service, contractor & company in Patna, Bihar',
  },
]

export default function PatnaHub() {
  return (
    <section className="section" id="patna-waterproofing" aria-labelledby="patna-hub-title">
      <div className="section-header center">
        <div className="section-lbl">Patna Waterproofing Contractor</div>
        <h2 className="section-title" id="patna-hub-title">
          Waterproofing Contractor in <em>Patna</em> — Services &amp; Starting Rates
        </h2>
        <p className="section-sub">
          Chhat leakage, bathroom leakage, deewar me seelan ya basement seepage — OSL
          Waterproofing Patna me roof/terrace, bathroom, basement, wall seepage, water tank,
          expansion joint aur injection grouting ka kaam karta hai. Neeche owner-confirmed{' '}
          <strong>starting rates</strong> hain: material aur labour aam taur par shamil, GST
          extra, aur final quote free site inspection ke baad.
        </p>
      </div>

      <div className="patna-rates-grid">
        {COST_RATES.map((rate) => (
          <article className="patna-rate-card" key={rate.slug}>
            <h3>
              {rate.serviceHref ? <Link href={rate.serviceHref}>{rate.service} in Patna</Link> : `${rate.service} in Patna`}
            </h3>
            <p className="patna-rate-price">
              {rate.unitLabel} <span>se shuru</span>
            </p>
            <p>{rate.note}</p>
          </article>
        ))}
      </div>
      <p className="patna-terms">
        Ye starting rates hain — final price site condition, area, material aur treatment method
        par depend karti hai. Minimum job value service aur location ke hisaab se tay hoti hai.{' '}
        <Link href="/waterproofing-cost-in-patna">
          Poori rate list aur cost estimator dekhein: Waterproofing cost in Patna →
        </Link>
      </p>

      <div className="features-grid patna-why-grid">
        {WHY_OSL.map((item) => (
          <article className="feature-card" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>

      <h3 className="patna-areas-title">Areas We Serve in Patna</h3>
      <p className="patna-terms">
        Kankarbagh ho ya Boring Road, Danapur ho ya Patna City — Patna ke in ilaakon me
        waterproofing contractor, roof leakage repair, terrace aur bathroom waterproofing ke liye
        inspection book karein. Apna locality list me na mile to bhi call karein; Patna aur
        aas-paas hum primary roop se serve karte hain.
      </p>
      <div className="patna-areas-grid">
        {AREAS_BY_ZONE.map((group) => (
          <article className="patna-area-card" key={group.zone}>
            <h4>{group.zone}</h4>
            <ul>
              {group.localities.map((locality) => (
                <li key={locality}>Waterproofing in {locality}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <nav className="service-guides" aria-label="Patna waterproofing guides">
        <h3>Patna ke liye waterproofing guides</h3>
        <ul>
          {GUIDES.map((guide) => (
            <li key={guide.href}>
              <Link href={guide.href}>{guide.label}</Link>
            </li>
          ))}
          <li>
            <Link href="/services">All waterproofing services →</Link>
          </li>
          <li>
            <Link href="/contact">Book free site inspection in Patna →</Link>
          </li>
        </ul>
      </nav>

      <div className="service-cta-row patna-cta-row">
        <a className="btn btn-primary clickable" href={PHONE_TEL}>
          Call Now: {PHONE_DISPLAY} (24×7)
        </a>
        <a
          className="btn btn-wa clickable"
          href={whatsappHref('waterproofing enquiry in Patna')}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp par Patna inspection book karein
        </a>
      </div>
    </section>
  )
}
