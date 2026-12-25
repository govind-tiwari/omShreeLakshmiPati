import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navbar from '@/components/public/Navbar'
import { Footer } from '@/components/public/ContactFooter'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import FAQSchema, { FAQSection } from '@/components/seo/FAQSchema'
import { COST_RATES } from '@/lib/cost-rates'
import { DISTRICT_PAGES, STATE_HUBS, districtBySlug, districtDisplayName, extraDistrictFaq, hasSourcedLocalities, problemNoteVariant, siblingDistricts, stateHubBySlug } from '@/lib/districts'
import StickyContactCta from '@/components/public/StickyContactCta'
import { STATIC_GUIDES } from '@/lib/hinglish-guides'
import { buildMetadata } from '@/lib/metadata'
import { PHONE_DISPLAY, PHONE_TEL, getSiteUrl, whatsappHref } from '@/lib/site'

export const revalidate = 300
export const dynamicParams = false

export function generateStaticParams() {
  return [
    ...DISTRICT_PAGES.map((d) => ({ district: d.slug })),
    ...STATE_HUBS.map((s) => ({ district: s.slug })),
  ]
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ district: string }>
}): Promise<Metadata> {
  const { district: slug } = await params
  const d = districtBySlug(slug)
  if (d) {
    return buildMetadata({
      title: `Waterproofing Contractor in ${districtDisplayName(d)}, ${d.state} | OSL — Rates ₹35/sq ft se`,
      description: `${districtDisplayName(d)} me waterproofing contractor: terrace ₹35, bathroom ₹45, basement ₹60 per sq ft se shuru. Material+labour included, GST extra. Call/WhatsApp 7070996655, open 24×7.`,
      path: `/${d.slug}`,
    })
  }
  const s = stateHubBySlug(slug)
  if (s) {
    return buildMetadata({
      title: `Waterproofing Services in ${s.state} — All Districts | OSL`,
      description: `${s.state} ke sabhi districts me waterproofing services suitable project size par. Terrace ₹35/sq ft se shuru, written warranty eligible projects par. Call/WhatsApp 7070996655.`,
      path: `/${s.slug}`,
    })
  }
  return {}
}

function RatesTable() {
  return (
    <>
      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr><th>Service</th><th>Starting rate</th><th>Unit</th></tr>
          </thead>
          <tbody>
            {COST_RATES.map((r) => (
              <tr key={r.slug}>
                <td><strong>{r.service}</strong><br />{r.hindi}</td>
                <td>₹{r.rate} se shuru</td>
                <td>per {r.unit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Ye <strong>starting rates</strong> hain; material aur labour aam taur par shamil, GST
        extra. Final quote site inspection ke baad milta hai aur 15 din valid rehta hai. Poori
        rate list aur calculator: <Link href="/waterproofing-cost-in-patna">Waterproofing cost in Patna</Link>.
      </p>
    </>
  )
}

function Cta({ context }: { context: string }) {
  return (
    <div className="service-cta-row">
      <a className="btn btn-primary clickable" href={PHONE_TEL}>Call Now: {PHONE_DISPLAY}</a>
      <a className="btn btn-wa clickable" href={whatsappHref(context)} target="_blank" rel="noreferrer">
        WhatsApp par enquiry karein
      </a>
    </div>
  )
}

export default async function DistrictOrStatePage({
  params,
}: {
  params: Promise<{ district: string }>
}) {
  const { district: slug } = await params
  const site = getSiteUrl()
  const d = districtBySlug(slug)
  const s = stateHubBySlug(slug)
  if (!d && !s) notFound()

  if (s) {
    const districtHref = (name: string) =>
      s.links[name] ??
      (() => {
        const page = DISTRICT_PAGES.find((d) => d.state === s.state && d.district === name)
        return page ? `/${page.slug}` : undefined
      })()
    const faqs = [
      {
        question: `${s.state} ke kin districts me OSL waterproofing kaam karta hai?`,
        answer: s.state === 'Uttar Pradesh'
          ? `OSL Uttar Pradesh ke sabhi ${s.districts.length} districts me suitable project size par kaam karta hai. Lucknow me branch hai; dusre districts ke liye team travel, minimum job value aur schedule pehle phone par confirm hota hai.`
          : `OSL ${s.state} ke sabhi ${s.districts.length} districts me suitable project size par kaam karta hai. Patna se team travel karti hai, isliye door ke districts me minimum job value aur schedule pehle phone par confirm hota hai.`,
      },
      {
        question: `${s.state} me waterproofing ka rate kitna hai?`,
        answer: 'Starting rates: terrace/chhat ₹35, bathroom ₹45, basement ₹60, wall seepage ₹30, water tank ₹40, brick-bat coba ₹85 per sq ft; expansion joint/injection grouting ₹100 per running ft. Material+labour aam taur par shamil, GST extra, final quote inspection ke baad.',
      },
    ]
    return (
      <div className="service-page-wrap">
        <Navbar />
        <main className="service-page" id="main-content">
          <BreadcrumbSchema items={[{ name: 'Home', url: `${site}/` }, { name: `Waterproofing in ${s.state}`, url: `${site}/${s.slug}` }]} />
          <FAQSchema items={faqs} />
          <header className="service-header">
            <div className="section-lbl">Service Area</div>
            <h1>Waterproofing Services in {s.state} — All {s.districts.length} Districts</h1>
            <p className="service-lead">{s.intro}</p>
            <Cta context={`waterproofing enquiry in ${s.state}`} />
            <p>Direct call: <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> (open 24×7) — apna district aur kaam batayein, minimum job value pehle clear kar di jayegi.</p>
          </header>
          <section className="service-section">
            <h2>{s.state} District Directory</h2>
            <p>Har district ke page par rates, service process aur enquiry details diye gaye hain. Door ke districts me suitable project size aur minimum job value pehle phone par confirm hoti hai.</p>
            <ul>
              {s.districts.map((name) => {
                const href = districtHref(name)
                return (
                  <li key={name}>
                    {href ? <Link href={href}>Waterproofing in {name}</Link> : `Waterproofing in ${name}`}
                  </li>
                )
              })}
            </ul>
          </section>
          <section className="service-section">
            <h2>Priority Locations &amp; Services — {s.state}</h2>
            <ul>
              {s.state === 'Bihar' && (<>
                <li><Link href="/#patna-waterproofing">Waterproofing contractor in Patna</Link></li>
                <li><Link href="/blog/waterproofing-contractor-rajgir">Waterproofing contractor in Rajgir</Link></li>
                <li><Link href="/blog/waterproofing-service-contractor-company-in-bodh-gaya-bihar">Waterproofing in Bodh Gaya</Link></li>
                <li><Link href="/blog/waterproofing-service-contractor-company-in-purnia-bihar">Waterproofing in Purnia</Link></li>
                <li><Link href="/services/terrace-waterproofing-bihar">Terrace waterproofing in Bihar</Link></li>
                <li><Link href="/blog/roof-waterproofing-contractor-bihar">Roof waterproofing contractor in Bihar</Link></li>
                <li><Link href="/blog/all-types-of-waterproofing-services-bihar">All types of waterproofing services in Bihar</Link></li>
                <li><Link href="/services/bathroom-waterproofing-patna">Bathroom waterproofing in Patna</Link></li>
                <li><Link href="/blog/expansion-joint-waterproofing-patna">Expansion joint waterproofing in Patna</Link></li>
                <li><Link href="/blog/brick-bat-coba-waterproofing-patna">Brick-bat coba waterproofing in Patna</Link></li>
                <li><Link href="/blog/bathroom-toilet-waterproofing-patna">Bathroom &amp; toilet waterproofing in Patna</Link></li>
                <li><Link href="/blog/side-wall-waterproofing-contractor-patna-bihar">Side wall waterproofing in Patna</Link></li>
                <li><Link href="/blog/foundation-waterproofing-contractor-patna-bihar">Foundation waterproofing in Patna</Link></li>
                <li><Link href="/blog/basement-waterproofing-contractor-patna-bihar">Basement waterproofing in Patna</Link></li>
              </>)}
              {s.state === 'Jharkhand' && (<>
                <li><Link href="/blog/waterproofing-services-in-ranchi-jharkhand">Waterproofing services in Ranchi</Link></li>
                <li><Link href="/services/basement-waterproofing-jharkhand">Basement waterproofing in Jharkhand</Link></li>
                <li><Link href="/services/waterproofing-contractor-jharkhand">Waterproofing contractor in Jharkhand</Link></li>
              </>)}
              {s.state === 'Uttar Pradesh' && (<>
                <li><Link href="/blog/waterproofing-service-contractor-company-in-lucknow-uttar-pradesh">Waterproofing in Lucknow</Link></li>
                <li><Link href="/blog/waterproofing-service-waterproofing-contractor-waterproofing-company-in-varanasi-banaras-uttar-pradesh-osl-waterproofing-solution-chemicals">Waterproofing in Varanasi (Banaras)</Link></li>
                <li><Link href="/services/waterproofing-contractor-uttar-pradesh">Waterproofing contractor in Uttar Pradesh</Link></li>
              </>)}
            </ul>
          </section>
          <section className="service-section">
            <h2>Starting Rates — {s.state}</h2>
            <RatesTable />
          </section>
          <section className="service-section">
            <h2>Hinglish Waterproofing Guides</h2>
            <ul>
              {STATIC_GUIDES.map((guide) => (
                <li key={guide.slug}><Link href={`/blog/${guide.slug}`}>{guide.title}</Link></li>
              ))}
            </ul>
          </section>
          <FAQSection items={faqs} />
        </main>
        <Footer />
        <StickyContactCta context={`waterproofing enquiry in ${s.state}`} />
      </div>
    )
  }

  const page = d!
  const stateHub = STATE_HUBS.find((h) => h.state === page.state)
  const siblings = siblingDistricts(page)
  const faqs = [...page.faqs, extraDistrictFaq(page)]
  return (
    <div className="service-page-wrap">
      <Navbar />
      <main className="service-page" id="main-content">
        <BreadcrumbSchema items={[
          { name: 'Home', url: `${site}/` },
          ...(stateHub ? [{ name: `Waterproofing in ${page.state}`, url: `${site}/${stateHub.slug}` }] : []),
          { name: `Waterproofing in ${districtDisplayName(page)}`, url: `${site}/${page.slug}` },
        ]} />
        <FAQSchema items={faqs} />
        <header className="service-header">
          <nav aria-label="Breadcrumb"><Link href="/">Home</Link>{stateHub && <> {' > '} <Link href={`/${stateHub.slug}`}>Waterproofing in {page.state}</Link></>} {' > '} <span aria-current="page">Waterproofing in {districtDisplayName(page)}</span></nav>
          <div className="section-lbl">{page.district} District, {page.state}</div>
          <h1>Waterproofing Contractor in {districtDisplayName(page)}, {page.state}</h1>
          <p className="service-lead">
            {page.context} OSL Waterproofing Solution &amp; Chemicals (Patna based, since 2014){' '}
            {page.city} me terrace/chhat, bathroom, basement, wall seepage, water tank, expansion
            joint aur injection grouting ka kaam suitable project size par karta hai. Call/WhatsApp{' '}
            {PHONE_DISPLAY} — open 24×7.
          </p>
          <Cta context={`waterproofing enquiry in ${districtDisplayName(page)}, ${page.state}`} />
        </header>
        <section className="service-section">
          <h2>{page.city} me aam waterproofing samasyayein</h2>
          <p>{page.problemNote} {problemNoteVariant(page)}</p>
          {hasSourcedLocalities(page) ? (
            <p>
              <strong>Areas covered:</strong> {page.localities.join(', ')} aur aas-paas ke ilaake.
              Apna locality list me na ho to bhi call karein — {page.district} district bhar me
              suitable project size par kaam hota hai.
            </p>
          ) : (
            <p><strong>Service area:</strong> {page.district} district bhar me suitable project size par kaam hota hai. Apna kasba/locality call par batayein — minimum job value pehle clear kar di jati hai.</p>
          )}
        </section>
        <section className="service-section">
          <h2>Waterproofing Rates in {page.city}</h2>
          <RatesTable />
        </section>
        <section className="service-section">
          <h2>Patna se {page.city} — service kaise milti hai</h2>
          <p>
            Hamari team Patna (Khemnichak, Ramkrishan Nagar) se travel karti hai. Pehle
            call/WhatsApp par problem, area aur photos share karein; phir inspection schedule hota
            hai, likhit quotation milta hai (15 din valid), aur eligible projects par written
            warranty di jati hai. Door ke locations par minimum job value pehle clear kar di jati
            hai — charges pehle likhit quotation me clear hote hain.
          </p>
          <p>
            <strong>Enquiry se pehle ye bhejein:</strong> district/locality, leakage ki jagah,
            approximate area, kab se problem hai, pehle koi repair hua hai ya nahi, aur saaf
            photos. Photo se starting estimate samajh sakta hai, lekin final rate aur method site
            inspection ke baad hi confirm hota hai. Plumbing leakage, structural crack ya blocked
            drain ho to pehle us kaaran ka repair zaroori ho sakta hai.
          </p>
          <ul>
            {page.nearby.map((n) => (
              <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
            ))}
            <li><Link href="/blog/chhat-se-paani-tapak-raha-hai-pehle-kya-karein">Chhat se paani tapak raha hai — pehle kya karein (guide)</Link></li>
            <li><Link href="/blog/deewar-me-seelan-ka-ilaaj-kaaran-aur-treatment">Deewar me seelan ka ilaaj (guide)</Link></li>
            <li><Link href="/blog/bathroom-leakage-band-kaise-kare-bina-tiles-tode">Bathroom leakage bina tiles tode band karein (guide)</Link></li>
            <li><Link href="/blog/basement-me-paani-seelan-ka-ilaaj">Basement me paani/seelan ka ilaaj (guide)</Link></li>
            <li><Link href="/blog/pani-tanki-waterproofing-kaise-kare">Pani tanki waterproofing kaise karein (guide)</Link></li>
            <li><Link href="/blog/waterproofing-quote-compare-kaise-karein">Waterproofing quote compare kaise karein (checklist)</Link></li>
            <li><Link href="/services">Sabhi waterproofing services</Link></li>
            <li><Link href="/products">Waterproofing chemicals aur products</Link></li>
          </ul>
        </section>
        <section className="service-section">
          <h2>{page.state} ke anya districts — waterproofing pages</h2>
          <p>OSL Patna based hai aur team suitable project size par travel karti hai. In districts ke pages par rates aur enquiry details diye gaye hain:</p>
          <ul>
            {siblings.map((d) => (
              <li key={d.slug}><Link href={`/${d.slug}`}>Waterproofing in {districtDisplayName(d)}</Link></li>
            ))}
          </ul>
        </section>
        <FAQSection items={faqs} />
      </main>
      <Footer />
      <StickyContactCta context={`waterproofing enquiry in ${districtDisplayName(page)}, ${page.state}`} />
    </div>
  )
}
