import { test } from 'node:test'
import assert from 'node:assert/strict'
import { findBlog, toSlug, blogTitle, blogDescription, youTubeId, blogHeading, postHtml, relatedBlogs, stripKeywordStuffing, stripKeywordListTail, serviceCardSummary, visibleServiceName, visibleServiceDescription, visibleHeroSlides, visibleBlogDescription, cleanSeoText, normalizeBrand, blogPublishIssues, isPublishableBlog, REDIRECTED_BLOG_SLUGS } from '../src/utils/seo.js'
import { validPhone } from '../src/utils/helpers.js'

test('toSlug reduces stored slugs to one clean path segment', () => {
  assert.equal(toSlug('basement-waterproofing-contractor-patna-bihar'), 'basement-waterproofing-contractor-patna-bihar')
  assert.equal(toSlug('https://waterproofingoslservices.com/waterproofing-contractor-rajgir/'), 'waterproofing-contractor-rajgir')
  assert.equal(toSlug('https:/waterproofingoslservices.com/roof-waterproofing-contractor-patna'), 'roof-waterproofing-contractor-patna')
  assert.equal(toSlug('/bathroom-toilet-waterproofing-patna/'), 'bathroom-toilet-waterproofing-patna')
  assert.equal(toSlug('Roof Waterproofing in Patna!'), 'roof-waterproofing-in-patna')
  assert.equal(toSlug(toSlug('/A--b/')), toSlug('/A--b/'))
})

test('findBlog matches old and clean URLs, never an empty slug', () => {
  const blogs = [{ slug: 'https://waterproofingoslservices.com/waterproofing-contractor-rajgir/' }, { slug: 'हिंदी' }]
  assert.equal(findBlog(blogs, 'waterproofing-contractor-rajgir'), blogs[0])
  assert.equal(findBlog(blogs, 'https://waterproofingoslservices.com/waterproofing-contractor-rajgir/'), blogs[0])
  assert.equal(findBlog(blogs, ''), undefined)
})

test('blogTitle does not repeat the brand when meta_title is set', () => {
  assert.equal(blogTitle({ title: 'A', meta_title: 'A | OSL' }), 'A | OSL')
  assert.equal(blogTitle({ title: 'A' }), 'A | OSL Waterproofing')
  assert.equal(blogTitle({ title: 'Roof Waterproofing | OSL Waterproofing' }), 'Roof Waterproofing | OSL Waterproofing')
})

test('blogTitle overrides the CMS title that duplicates the homepage title', () => {
  assert.equal(
    blogTitle({
      slug: 'waterproofing-service-contractor-company-in-patna-bihar',
      title: 'Waterproofing Contractor in Patna, Bihar | OSL Waterproofing',
    }),
    'Waterproofing Services in Patna — Guide, Cost & Process | OSL',
  )
})

test('blogDescription caps long meta descriptions', () => {
  assert.equal(blogDescription({ meta_desc: 'Short description.' }), 'Short description.')
  const long = blogDescription({ meta_desc: 'Waterproofing '.repeat(30) })
  assert.ok(long.length <= 160, `description is ${long.length} characters`)
  assert.ok(long.endsWith('…'))
})

test('youTubeId accepts only real 11-character IDs', () => {
  assert.equal(youTubeId('https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=5'), 'dQw4w9WgXcQ')
  assert.equal(youTubeId('https://youtu.be/dQw4w9WgXcQ'), 'dQw4w9WgXcQ')
  assert.equal(youTubeId('https://youtube.com/shorts/dQw4w9WgXcQ'), 'dQw4w9WgXcQ')
  assert.equal(youTubeId('https://youtu.be/"><i>xxxxxx'), null)
})

test('postHtml turns the structure authors type into headings, lists and call links', () => {
  // Shape copied from the live roof post (2026-12-11).
  const text = [
    'Roof Waterproofing Contractor in Patna, Bihar',
    'Are you looking for a roof waterproofing contractor in Patna, Bihar? We help.',
    'Call Now: 7070996655',
    'Our Roof Waterproofing Services in Patna',
    '- Roof and terrace waterproofing\n- Crack filling & joint sealing',
    'Frequently Asked Questions',
    '1. Who provides roof waterproofing services in Patna?',
    'OSL does. Call +91-7070996655 to discuss.',
  ].join('\n\n')
  const html = postHtml(text, 'Roof Waterproofing Contractor in Patna, Bihar | OSL')
  assert.doesNotMatch(html, /Roof Waterproofing Contractor in Patna, Bihar</, 'first line repeating the H1 is dropped')
  assert.match(html, /<h2>Our Roof Waterproofing Services in Patna<\/h2>/)
  assert.match(html, /<ul><li>Roof and terrace waterproofing<\/li><li>Crack filling &amp; joint sealing<\/li><\/ul>/)
  assert.match(html, /<h2>Frequently Asked Questions<\/h2>/)
  assert.match(html, /<h3>1\. Who provides roof waterproofing services in Patna\?<\/h3>/)
  assert.match(html, /<p>Call Now: <a href="tel:\+917070996655">7070996655<\/a><\/p>/, 'a phone line stays a paragraph, with a call link')
  assert.match(html, /<a href="tel:\+917070996655">\+91-7070996655<\/a>/)
  assert.match(html, /<p>Are you looking .*\? We help\.<\/p>/, 'sentences stay paragraphs')
})

test('postHtml: heading directly above a list, and escaping', () => {
  assert.equal(postHtml('Our Services\n- Wall\n- Floor'), '<h2>Our Services</h2><ul><li>Wall</li><li>Floor</li></ul>')
  assert.equal(postHtml('<b>x</b> & "y".'), '<p>&lt;b&gt;x&lt;/b&gt; &amp; &quot;y&quot;.</p>')
  assert.equal(postHtml('Website: https://example.com/a'), '<p>Website: https://example.com/a</p>')
  assert.equal(
    postHtml('- Terrace service: https://www.waterproofingoslservices.com/services/terrace-waterproofing-bihar'),
    '<ul><li>Terrace service: <a href="/services/terrace-waterproofing-bihar">https://www.waterproofingoslservices.com/services/terrace-waterproofing-bihar</a></li></ul>',
    'own-site URLs become internal links',
  )
  assert.equal(
    postHtml('- [Terrace waterproofing service](https://www.waterproofingoslservices.com/services/terrace-waterproofing-bihar)'),
    '<ul><li><a href="/services/terrace-waterproofing-bihar">Terrace waterproofing service</a></li></ul>',
    'markdown links keep descriptive anchor text and become internal links',
  )
  assert.equal(postHtml('Location: Patna, Bihar'), '<p>Location: Patna, Bihar</p>', 'label lines are not headings')
  // Review findings: Hindi first block kept; sentences ending in "।", an emoji or a spaced number are not headings.
  assert.equal(postHtml('पटना में छत वाटरप्रूफिंग\n\nदूसरा पैराग्राफ।', 'छत वाटरप्रूफिंग पटना | OSL'), '<h2>पटना में छत वाटरप्रूफिंग</h2>\n<p>दूसरा पैराग्राफ।</p>')
  assert.equal(postHtml('Thank you for choosing us 🙏'), '<p>Thank you for choosing us 🙏</p>')
  assert.match(postHtml('Call 70709 96655 today'), /^<p>Call <a href="tel:\+917070996655">70709 96655<\/a> today<\/p>$/)
  assert.equal(postHtml('Frequently Asked Questions (FAQs)'), '<h2>Frequently Asked Questions (FAQs)</h2>')
  for (const p of ['+917070996655', '07070996655']) assert.match(postHtml(`Call ${p}.`), /href="tel:\+917070996655"/, p)
  assert.equal(postHtml('Roof Work | OSL Waterproofing\n\nText.', 'Roof Work | OSL'), '<p>Text.</p>', 'H1 repeat with a brand suffix is dropped')
})

test('postHtml handles older location posts with headings and FAQs typed inside one block', () => {
  assert.equal(
    postHtml('Common Waterproofing Problems\nCheck terrace joints and bathroom corners.', 'Sasaram | OSL'),
    '<h2>Common Waterproofing Problems</h2><p>Check terrace joints and bathroom corners.</p>',
  )
  const faq = postHtml(
    'Frequently Asked Questions\nDo you serve Sasaram and Rohtas district?\nYes, we accept enquiries from nearby areas.\nCan you repair a roof leak without full rework?\nSometimes. An inspection is needed.',
    'Sasaram | OSL',
  )
  assert.match(faq, /<h2>Frequently Asked Questions<\/h2>/)
  assert.match(faq, /<h3>Do you serve Sasaram and Rohtas district\?<\/h3><p>Yes, we accept enquiries from nearby areas\.<\/p>/)
  assert.match(faq, /<h3>Can you repair a roof leak without full rework\?<\/h3><p>Sometimes\. An inspection is needed\.<\/p>/)
})

test('blogHeading drops the "| OSL" suffix only', () => {
  assert.equal(blogHeading({ title: 'Roof Waterproofing in Patna | OSL Waterproofing' }), 'Roof Waterproofing in Patna')
  assert.equal(blogHeading({ title: 'OSL Waterproofing — Roof Patna' }), 'OSL Waterproofing — Roof Patna')
})

test('relatedBlogs returns other published posts, rotating after the current one', () => {
  const blogs = ['a', 'b', 'c', 'd', 'e', 'f'].map((slug) => ({ slug, published: true }))
  blogs.push({ slug: 'draft', published: false })
  assert.deepEqual(relatedBlogs(blogs, { slug: 'e' }).map((b) => b.slug), ['f', 'a', 'b', 'c'])
  assert.deepEqual(relatedBlogs(blogs, { slug: 'a' }, 10).map((b) => b.slug), ['b', 'c', 'd', 'e', 'f'])
})

test('visible copy strips keyword lists without changing metadata helpers', () => {
  assert.equal(
    stripKeywordStuffing('Natural sentence. Contact: 7070996655 Website: https://waterproofingoslservices.comFocus Keywords: Roof Waterproofing Contractor Terrace Waterproofing Contractor'),
    'Natural sentence. Contact: 7070996655 Website: https://www.waterproofingoslservices.com',
  )
  assert.equal(
    stripKeywordStuffing('Natural sentence. Website: https://waterproofingoslservices.comBasement Waterproofing Contractor Basement Leakage Repair'),
    'Natural sentence. Website: https://www.waterproofingoslservices.com',
  )
  assert.equal(stripKeywordStuffing('SEO Keywords\nExpansion Joint Waterproofing in Patna\nExpansion Joint Leakage Repair'), '')
  const [slide] = visibleHeroSlides([{
    title: 'Roof, Terrace & Chhat Waterproofing Contractor in Bihar,Jh & UP',
    subtitle: 'Natural sentence. Website: https://waterproofingoslservices.comFocus Keywords: Roof Waterproofing Contractor',
  }])
  assert.equal(slide.title, 'Roof, Terrace & Chhat Waterproofing Contractor in Bihar, Jh & UP')
  assert.equal(slide.subtitle, 'Natural sentence. Website: https://www.waterproofingoslservices.com')
})

test('stripKeywordListTail removes trailing keyword-only lines but keeps normal copy', () => {
  const stuffed = 'Roof leakage can start at a parapet joint.\n\nRoof Waterproofing Patna\nTerrace Leakage Repair\nBasement Waterproofing\nExpansion Joint Sealing'
  assert.equal(stripKeywordListTail(stuffed), 'Roof leakage can start at a parapet joint.')
  const shortList = 'Roof leakage can start at a parapet joint.\n\nTerrace Leakage Repair\nBasement Waterproofing\nExpansion Joint Sealing'
  assert.equal(stripKeywordListTail(shortList), shortList)
})

test('serviceCardSummary gives readable 3-sentence card copy', () => {
  const service = {
    name: 'Basement Waterproofing',
    description: 'We inspect walls, floors and joints first. Then we seal cracks and active leaks with injection grouting. Finally we apply a waterproof coating suited to the site. Extra detail stays off the card.',
  }
  const summary = serviceCardSummary(service)
  assert.equal(summary, 'We inspect walls, floors and joints first. Then we seal cracks and active leaks with injection grouting. Finally we apply a waterproof coating suited to the site.')
  assert.ok(serviceCardSummary({ description: 'Long sentence. '.repeat(40) }).length <= 260)
  assert.match(serviceCardSummary({}), /Practical waterproofing support/)
})

test('visible service headings replace keyword lists and brand suffixes', () => {
  assert.equal(
    visibleServiceName({ name: 'Bathroom Waterproofing Contractor in Patna Toilet Waterproofing in Patna Bihar Bathroom Leakage Repair in Patna Bathroom Waterproofing Services in Bihar Toilet Leakage Solution in Patna Bathroom Pipe Joint Waterproofing Bathroom Waterproofing Company in Patna Waterproofing Contractor Patna Bihar' }),
    'Professional Bathroom & Toilet Waterproofing in Patna, Bihar',
  )
  assert.equal(visibleServiceName({ name: 'Waterproofing Contractor in Rajgir, Bihar | OSL Waterproofing' }), 'Waterproofing Contractor in Rajgir, Bihar')
  assert.equal(visibleServiceName({ name: 'Expansion Joint Waterproofing Contractor in Patna Bihar | OSL' }), 'Expansion Joint Waterproofing Contractor in Patna, Bihar')
})

test('visible service descriptions remove keyword lists and keep natural prose', () => {
  const rajgir = {
    name: 'Waterproofing Contractor in Rajgir, Bihar | OSL Waterproofing',
    description: 'Waterproofing Contractor in Rajgir\nWaterproofing Company in Rajgir Bihar\nWaterproofing Services in Rajgir\nRoof Waterproofing in Rajgir\nBasement Waterproofing Contractor in Rajgir',
  }
  assert.equal(visibleServiceDescription(rajgir), 'Waterproofing services for roofs, basements, bathrooms, walls and terraces in Rajgir, Bihar.')
  const expansion = {
    name: 'Expansion Joint Waterproofing Contractor in Patna Bihar | OSL',
    description: 'SEO Keywords\nExpansion Joint Waterproofing in Patna\nRoof Expansion Joint Sealing\nBasement Expansion Joint Waterproofing',
  }
  assert.match(visibleServiceDescription(expansion), /^Expansion joint sealing, leakage repair/)
  const natural = 'Bathroom & Toilet Waterproofing Contractor in Patna, Bihar\n\nWe provide bathroom waterproofing.'
  assert.equal(visibleServiceDescription({ description: natural }), natural)
})

test('visible blog excerpt strips keyword lists while metadata description stays raw', () => {
  const blog = {
    meta_desc: 'Natural meta description with roof waterproofing keywords.',
    content: 'SEO Keywords\nRoof Waterproofing\nTerrace Waterproofing',
  }
  assert.equal(blogDescription(blog), 'Natural meta description with roof waterproofing keywords.')
  assert.equal(visibleBlogDescription({ content: 'SEO Keywords\nRoof Waterproofing Contractor\nTerrace Waterproofing Contractor' }), '')
  assert.equal(postHtml('Intro.\n\nSEO Keywords\nRoof Waterproofing\nTerrace Waterproofing'), '<p>Intro.</p>')
})

test('metadata helpers strip pasted admin labels and fix brand variants', () => {
  assert.equal(cleanSeoText('SEO Meta Description: Looking for roof waterproofing?'), 'Looking for roof waterproofing?')
  assert.equal(cleanSeoText('SEO Meta Title: Waterproofing in Patna'), 'Waterproofing in Patna')
  assert.equal(cleanSeoText('URL Slug: "waterproofing-patna"'), '')
  assert.equal(normalizeBrand('OSL Waterproofing Solution & Services'), 'OSL Waterproofing Solution & Chemicals')
  assert.equal(normalizeBrand('OSL Waterproofing Solution | Chemicals'), 'OSL Waterproofing Solution & Chemicals')
  assert.equal(
    blogTitle({ title: 'Waterproofing Service | Contractor | Company in Sasaram Bihar | OSL', meta_title: 'SEO Meta Title: Waterproofing Service | Contractor | Company in Sasaram Bihar | OSL' }),
    'Waterproofing Contractor in Sasaram Bihar | OSL',
  )
  assert.equal(blogDescription({ meta_desc: 'SEO Meta Description: Looking for waterproofing in Gaya? Call us.' }), 'Looking for waterproofing in Gaya? Call us.')
})

test('quality gate detects placeholder labels, thin content, duplicates and accepts real posts', () => {
  const real = {
    slug: 'waterproofing-contractor-gaya-bihar',
    title: 'Waterproofing Contractor in Gaya, Bihar',
    published: true,
    content: 'We inspect terrace, bathroom and basement leakage in Gaya. The team checks joints, cracks and drainage before suggesting a repair. Call OSL to confirm site availability and get a written scope of work.',
  }
  assert.deepEqual(blogPublishIssues(real), [])
  assert.equal(isPublishableBlog(real), true)

  const placeholder = { ...real, slug: 'waterproofing-service-contractor-company-in-sasaram-rohtas-bihar', content: 'SEO Meta Details\nSEO Meta Title: Thin page\nURL Slug: sasaram' }
  assert.ok(blogPublishIssues(placeholder).some((issue) => /admin form labels/i.test(issue)))
  assert.equal(isPublishableBlog(placeholder), false)

  const thin = { ...real, slug: 'thin-page', content: 'Waterproofing in Gaya.' }
  assert.ok(blogPublishIssues(thin).some((issue) => /too short/i.test(issue)))
  assert.equal(isPublishableBlog(thin), false)

  const videoOnly = { ...thin, youtube_url: 'https://youtu.be/dQw4w9WgXcQ' }
  assert.deepEqual(blogPublishIssues(videoOnly), [])
  assert.equal(isPublishableBlog(videoOnly), true)

  assert.equal(isPublishableBlog({ ...real, slug: 'waterproofing-services-in-gaya-bihar' }), false)
  assert.ok(REDIRECTED_BLOG_SLUGS.has('waterproofing-services-in-gaya-bihar'))
  assert.equal(isPublishableBlog({ ...real, published: false }), false)
})

test('visible copy removes internal SEO planning notes', () => {
  const ranchi = 'OSL Waterproofing Solution & Services\n\nOur local SEO coverage includes:\nRanchi\nDoranda\n\nIf your property is nearby, contact us.'
  const cleaned = stripKeywordStuffing(ranchi)
  assert.match(cleaned, /^OSL Waterproofing Solution & Chemicals/)
  assert.match(cleaned, /Areas we serve include:/)
  assert.doesNotMatch(cleaned, /local SEO/i)
  assert.doesNotMatch(cleaned, /& Services/)

  const gaya = 'Future district-wise articles will also be connected through relevant internal links.\nMore related OSL waterproofing blogs will be linked here as their verified website URLs become available.\nReal paragraph.'
  assert.equal(stripKeywordStuffing(gaya), 'Real paragraph.')

  const patna = 'The following block names are included for district-level local SEO.\nPatna District | All 23 Blocks | Local SEO Areas\nAdditional local location keywords:\nLocal\nPatna\nReal sentence.'
  const patnaCleaned = stripKeywordStuffing(patna)
  assert.doesNotMatch(patnaCleaned, /district-level local SEO|Local SEO|location keywords/i)
  assert.match(patnaCleaned, /Patna District \| Blocks and Nearby Areas/)
  assert.match(patnaCleaned, /Additional nearby areas include:/)
})

test('validPhone accepts Indian mobiles only', () => {
  for (const ok of ['7070996655', '+91-7070996655', '+91 70709 96655', '07070996655', '917070996655']) assert.ok(validPhone(ok), ok)
  for (const bad of ['', '12345', '5070996655', '70709966551', 'abc7070996655']) assert.ok(!validPhone(bad), bad)
})

// Phase 15 district-depth guards (source-level; no CMS/network needed)
import { readFileSync } from 'node:fs'
const districtsSrc = readFileSync(new URL('../src/lib/districts.ts', import.meta.url), 'utf8')
const districtPageSrc = readFileSync(new URL('../app/[district]/page.tsx', import.meta.url), 'utf8')

test('phase15: 125 district pages, unique slugs and simulated unique titles', () => {
  const entries = [...districtsSrc.matchAll(/city: ['"]([^'"]+)['"], district: ['"]([^'"]+)['"], state: ['"]([^'"]+)['"],\s*\n\s*slug: ['"]([^'"]+)['"]/g)]
    .map((m) => ({ city: m[1], district: m[2], state: m[3], slug: m[4] }))
  assert.equal(entries.length, 125)
  assert.equal(new Set(entries.map((e) => e.slug)).size, 125)
  const display = (e) => entries.filter((x) => x.city === e.city && x.state === e.state).length > 1 ? `${e.city} (${e.district})` : e.city
  const titles = entries.map((e) => `Waterproofing Contractor in ${display(e)}, ${e.state} | OSL — Rates ₹35/sq ft se`)
  assert.equal(new Set(titles).size, 125)
})

test('phase15: sibling/guide/product links and breadcrumb present, no false claims', () => {
  assert.match(districtsSrc, /export const siblingDistricts/)
  assert.match(districtPageSrc, /ke anya districts — waterproofing pages/)
  assert.doesNotMatch(districtPageSrc, /Aas-paas ke districts/)
  for (const href of ['bathroom-leakage-band-kaise-kare-bina-tiles-tode', 'basement-me-paani-seelan-ka-ilaaj', 'pani-tanki-waterproofing-kaise-kare', 'waterproofing-quote-compare-kaise-karein', '/products']) {
    assert.ok(districtPageSrc.includes(href), `missing link ${href}`)
  }
  assert.match(districtPageSrc, /aria-label="Breadcrumb"/)
  assert.match(districtPageSrc, /hasSourcedLocalities/)
  for (const banned of ['maang badh rahi hai', 'case sabse zyada aate hain', 'lagatar maang', 'koi hidden charge nahi', 'franchise', 'local office hai', 'branch office']) {
    assert.ok(!districtsSrc.includes(banned) && !districtPageSrc.includes(banned), `banned string: ${banned}`)
  }
})

test('phase15: Bihar hub links map has no Jharkhand/UP entries', () => {
  const bihar = districtsSrc.split("state: 'Jharkhand'")[0]
  assert.ok(!bihar.includes("Chatra: '/waterproofing-contractor-in-chatra'"))
  assert.ok(!bihar.includes("Unnao: '/waterproofing-contractor-in-unnao'"))
})

// Review button + GA4 debug_mode guards (source-level)
test('review button: GBP link constant, placements, review_click, no rating schema', () => {
  const site = readFileSync(new URL('../src/lib/site.ts', import.meta.url), 'utf8')
  const footer = readFileSync(new URL('../src/components/public/ContactFooter.jsx', import.meta.url), 'utf8')
  const sections = readFileSync(new URL('../src/components/public/Sections.jsx', import.meta.url), 'utf8')
  const contact = readFileSync(new URL('../app/contact/page.tsx', import.meta.url), 'utf8')
  const analytics = readFileSync(new URL('../src/utils/analytics.js', import.meta.url), 'utf8')
  const ga = readFileSync(new URL('../src/components/Analytics.tsx', import.meta.url), 'utf8')
  assert.match(site, /GOOGLE_REVIEW_URL = 'https:\/\/g\.page\/r\/CYLWKhKjcBt4EAE\/review'/)
  for (const src of [footer, sections, contact]) {
    assert.match(src, /GOOGLE_REVIEW_URL/)
    assert.match(src, /Review us on Google/)
    assert.match(src, /rel="noopener noreferrer"/)
    assert.doesNotMatch(src, /aggregateRating/)
  }
  assert.match(analytics, /track\('review_click'/)
  assert.match(analytics, /isGaDebugEnabled/)
  assert.match(analytics, /debug_mode: true/)
  assert.match(analytics, /osl_ga_debug/)
  assert.match(ga, /debug_mode/)
  assert.match(ga, /osl_ga_debug/)
})


test('lucknow branch: verified address only, contact/footer/blog/schema', () => {
  const site = readFileSync(new URL('../src/lib/site.ts', import.meta.url), 'utf8')
  const contact = readFileSync(new URL('../app/contact/page.tsx', import.meta.url), 'utf8')
  const footer = readFileSync(new URL('../src/components/public/ContactFooter.jsx', import.meta.url), 'utf8')
  const blog = readFileSync(new URL('../app/blog/[slug]/page.tsx', import.meta.url), 'utf8')
  const schema = readFileSync(new URL('../src/utils/structured-data.ts', import.meta.url), 'utf8')
  assert.match(site, /QX9H\+66, Shanti Nager, Baraulikhalilabad, Lucknow, Uttar Pradesh 226002/)
  assert.match(site, /Nearby landmarks \(approximate\): near Shaheed Path/)
  assert.match(site, /Birla Open Minds International School approx\. 400 m/)
  assert.match(site, /Medanta Super Speciality Hospital approx\. 1\.3–1\.5 km/)
  assert.match(site, /LuLu Mall, Lucknow approx\. 2\.3–2\.4 km/)
  for (const src of [contact, footer]) assert.match(src, /LUCKNOW_BRANCH_ADDRESS/)
  for (const src of [contact, blog]) assert.match(src, /LUCKNOW_BRANCH_LANDMARKS/)
  assert.match(contact, /id="lucknow-branch"/)
  assert.match(blog, /isLucknowPage/)
  assert.match(schema, /department:/)
  assert.match(schema, /#lucknow-branch/)
  assert.doesNotMatch(contact + footer + blog, /franchise|branch in every district|branches in all/i)
})

test('legacy Patna contractor URL permanently redirects to homepage Patna hub', () => {
  const config = readFileSync(new URL('../next.config.ts', import.meta.url), 'utf8')
  assert.match(config, /source: '\/waterproofing-contractor-in-patna'/)
  assert.match(config, /destination: '\/#patna-waterproofing'/)
})

test('helpful content: proof transparency, no unverified testimonials rendered', () => {
  const sections = readFileSync(new URL('../src/components/public/Sections.jsx', import.meta.url), 'utf8')
  const servicePage = readFileSync(new URL('../app/services/[slug]/page.tsx', import.meta.url), 'utf8')
  const projects = readFileSync(new URL('../app/projects/page.tsx', import.meta.url), 'utf8')
  const about = readFileSync(new URL('../app/about/page.tsx', import.meta.url), 'utf8')
  const products = readFileSync(new URL('../app/products/page.tsx', import.meta.url), 'utf8')
  const district = readFileSync(new URL('../app/[district]/page.tsx', import.meta.url), 'utf8')
  const blog = readFileSync(new URL('../app/blog/[slug]/page.tsx', import.meta.url), 'utf8')
  assert.doesNotMatch(sections, /testimonials\.map|What Our Customers/)
  assert.doesNotMatch(servicePage, /pickTestimonial|service-testimonial/)
  assert.match(projects, /Lucknow bathroom &amp; toilet waterproofing — real case study/)
  assert.match(projects, /approximately 50–70 sq\. ft\. Shared with customer permission/)
  assert.match(about, /Who, How and Why We Publish/)
  assert.match(about, /LUCKNOW_BRANCH_ADDRESS/)
  assert.match(products, /does not claim authorised dealership/)
  assert.match(district, /Enquiry se pehle ye bhejein/)
  assert.match(district, /Lucknow me branch hai/)
  assert.match(blog, /isRajgirPage/)
  assert.match(blog, /Starting rates and quote terms/)
})


test('buyer-question rebuild: rates table/date, Lucknow case, Gaya rates, UP branch truth', () => {
  const site = readFileSync(new URL('../src/lib/site.ts', import.meta.url), 'utf8')
  const ratesTable = readFileSync(new URL('../src/components/public/RatesTable.tsx', import.meta.url), 'utf8')
  const cost = readFileSync(new URL('../app/waterproofing-cost-in-patna/page.tsx', import.meta.url), 'utf8')
  const patnaHub = readFileSync(new URL('../src/components/public/PatnaHub.tsx', import.meta.url), 'utf8')
  const blog = readFileSync(new URL('../app/blog/[slug]/page.tsx', import.meta.url), 'utf8')
  const guides = readFileSync(new URL('../src/lib/hinglish-guides.ts', import.meta.url), 'utf8')
  const hero = readFileSync(new URL('../src/components/public/Hero.jsx', import.meta.url), 'utf8')
  const servicesPage = readFileSync(new URL('../app/services/page.tsx', import.meta.url), 'utf8')
  const serviceDetail = readFileSync(new URL('../app/services/[slug]/page.tsx', import.meta.url), 'utf8')
  const services = readFileSync(new URL('../src/lib/services.ts', import.meta.url), 'utf8')
  const projects = readFileSync(new URL('../app/projects/page.tsx', import.meta.url), 'utf8')
  assert.match(site, /RATES_CONFIRMED_DATE = '23 December 2026'/)
  assert.match(ratesTable, /COST_RATES\.map/)
  assert.match(ratesTable, /Rates confirmed:/)
  assert.match(cost, /<RatesTable/)
  assert.match(patnaHub, /<RatesTable/)
  assert.match(blog, /isGayaPage/)
  assert.match(blog, /showRatesTable/)
  assert.ok(blog.indexOf('<RatesTable') < blog.indexOf('postHtml(blog.content'), 'rates table above CMS body')
  assert.match(blog, /Real Lucknow bathroom case study/)
  assert.match(blog, /approximately 50–70 sq\. ft\.,\s+shared with customer permission/)
  assert.match(guides, /starting rate ₹35 per sq ft hai; brick-bat coba ₹85/)
  assert.match(guides, /starting rate ₹45 per sq ft hai/)
  assert.match(guides, /Lucknow bathroom case study/)
  assert.equal((guides.match(/"updated_at": "2026-12-25T00:00:00\.000Z"/g) || []).length, 2)
  assert.match(hero, /Lucknow branch/)
  assert.match(servicesPage, /Lucknow branch ke saath/)
  assert.match(serviceDetail, /Starting rate: \$\{rate\.unitLabel\}/)
  assert.match(serviceDetail, /<RatesTable compact/)
  assert.match(services, /Lucknow branch at QX9H\+66/)
  assert.doesNotMatch(services, /do not claim a local office or branch in Uttar Pradesh/)
  assert.match(projects, /Rates confirmed: \{RATES_CONFIRMED_DATE\}/)
  for (const src of [ratesTable, blog, guides]) {
    assert.doesNotMatch(src, /warranty[^.]{0,40}\b\d+\s*(saal|years?)/i)
    assert.doesNotMatch(src, /authorised dealer of|authorized dealer of|#1 waterproofing/i)
  }
})
