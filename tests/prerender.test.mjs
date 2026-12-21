import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { findBlog, toSlug, blogTitle, blogDescription, youTubeId, blogHeading, postHtml, relatedBlogs } from '../src/utils/seo.js'
import { validPhone } from '../src/utils/helpers.js'
import { prerender } from '../scripts/prerender.mjs'

const FIXTURE = fileURLToPath(new URL('./fixtures/content.json', import.meta.url))
const SITE = 'https://www.example-osl.test'
const TEMPLATE = `<!DOCTYPE html><html><head>
<!-- seo:start --><title>Roofs &amp; Basements | OSL</title><meta name="description" content="Home &amp; more." /><!-- seo:end -->
<link rel="modulepreload" href="/assets/vendor.js">
<script type="module" crossorigin src="/assets/index.js"></script>
</head><body><div id="root"></div></body></html>`

const quiet = { log() {}, warn() {} }

async function run(env) {
  const dist = await mkdtemp(join(tmpdir(), 'osl-prerender-'))
  await writeFile(join(dist, 'index.html'), TEMPLATE)
  await prerender({ env: { SITE_URL: SITE, ...env }, dist, log: quiet })
  return (file) => readFile(join(dist, file), 'utf8')
}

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

test('prerender writes crawlable pages, sitemap and robots from content', async () => {
  const read = await run({ PRERENDER_DATA: FIXTURE })

  const home = await read('index.html')
  assert.match(home, /<link rel="canonical" href="https:\/\/www\.example-osl\.test\/" \/>/)
  assert.match(home, /<h1 class="hero-title"[^>]*><em>Roof Waterproofing Contractors<\/em><\/h1>/, 'h1 is the first slide by sort_order')
  assert.match(home, /"@type":"HomeAndConstructionBusiness"/)
  const business = JSON.parse(home.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])['@graph'][0]
  assert.equal(business.alternateName, 'Om Shree Lakshmipati Enterprises')
  assert.equal(business.logo['@type'], 'ImageObject')
  assert.equal(business.logo.url, `${SITE}/oslLogo.jpeg`)
  assert.deepEqual(business.areaServed.map((a) => a.name), ['Patna', 'Bihar'])
  assert.deepEqual(business.hasOfferCatalog.itemListElement.map((o) => o.itemOffered.name), ['Sika Latex SBR', 'Fiberglass Mesh'])
  assert.match(home, /<h2 class="section-title">Waterproofing Services in Patna, Bihar<\/h2>/)
  assert.match(home, /<h3>Basement Waterproofing<\/h3>/)
  assert.match(home, /window\.__OSL_DATA__=/)
  assert.equal((home.match(/<title>Roofs &amp; Basements \| OSL<\/title>/g) || []).length, 1, 'home title comes from index.html, escaped once')
  assert.match(home, /<meta name="description" content="Home &amp; more\." \/>/)

  const post = await read('blog/waterproofing-contractor-rajgir.html')
  assert.match(post, /<link rel="canonical" href="https:\/\/www\.example-osl\.test\/blog\/waterproofing-contractor-rajgir" \/>/)
  assert.match(post, /<title>Waterproofing Contractor in Rajgir, Bihar \| OSL Waterproofing<\/title>/)
  assert.match(post, /"@type":"BlogPosting"/)
  const postJson = JSON.parse(post.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])
  const posting = postJson['@graph'][0]
  assert.equal(posting.publisher['@type'], 'Organization')
  assert.equal(posting.publisher.logo['@type'], 'ImageObject')
  assert.equal(posting.publisher.logo.url, `${SITE}/oslLogo.jpeg`)
  assert.match(post, /og:type" content="article"/)
  assert.match(post, /img\.youtube\.com\/vi\/dQw4w9WgXcQ\/hqdefault\.jpg/)

  const list = await read('blogs.html')
  for (const path of ['/blog/basement-waterproofing-contractor-patna-bihar', '/blog/waterproofing-contractor-rajgir', '/blog/bathroom-toilet-waterproofing-patna']) {
    assert.ok(list.includes(`href="${path}"`), `blog list links ${path}`)
  }
  const listJson = JSON.parse(list.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])
  assert.ok(listJson['@graph'].some((node) => node['@type'] === 'Blog' && node.url === `${SITE}/blogs`))

  const sitemap = await read('sitemap.xml')
  assert.equal((sitemap.match(/<url>/g) || []).length, 5)
  assert.match(sitemap, /<loc>https:\/\/www\.example-osl\.test\/blog\/bathroom-toilet-waterproofing-patna<\/loc><lastmod>2026-10-01<\/lastmod>/)
  assert.match(await read('robots.txt'), /^Sitemap: https:\/\/www\.example-osl\.test\/sitemap\.xml$/m)

  const notFound = await read('404.html')
  assert.match(notFound, /<meta name="robots" content="noindex" \/>/)
  assert.doesNotMatch(notFound, /type="module"|modulepreload|__OSL_DATA__|rel="canonical"/)

  const shell = await read('app.html')
  assert.match(shell, /<!-- seo:start --><title>Roofs &amp; Basements \| OSL<\/title>/)
  assert.match(shell, /<meta name="robots" content="noindex" \/>/)
  assert.doesNotMatch(shell, /rel="canonical"/)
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

test('"$" patterns in stored text are not expanded by the template replacement', async () => {
  const content = JSON.parse(await readFile(FIXTURE, 'utf8'))
  content.blogs[0].meta_title = "Cost from $' and $& and $`"
  const file = join(await mkdtemp(join(tmpdir(), 'osl-data-')), 'content.json')
  await writeFile(file, JSON.stringify(content))
  const read = await run({ PRERENDER_DATA: file })
  const post = await read('blog/basement-waterproofing-contractor-patna-bihar.html')
  assert.match(post, /<title>Cost from \$&#39; and \$&amp; and \$`<\/title>/)
  assert.equal((post.match(/<title>/g) || []).length, 1)
})

test('stored text cannot break out of HTML or the embedded data script', async () => {
  const read = await run({ PRERENDER_DATA: FIXTURE })
  const post = await read('blog/bathroom-toilet-waterproofing-patna.html')
  assert.doesNotMatch(post, /<script>alert\(1\)<\/script>/)
  assert.match(post, /&lt;\/script&gt;&lt;script&gt;alert\(1\)/)
  assert.match(post, /<h1>Bathroom &amp; Toilet &lt;Waterproofing&gt; &quot;Patna&quot;<\/h1>/)
  assert.match(post, /window\.__OSL_SITE__="https:\/\/www\.example-osl\.test";/)
  const data = post.match(/window\.__OSL_DATA__=(.*?)<\/script>/)[1]
  assert.doesNotMatch(data, /<\//)
  assert.equal(JSON.parse(data).blogs.length, 3)
})

test('without content (local build, no env) pages still get head tags but no blog posts', async () => {
  const read = await run({})
  assert.match(await read('index.html'), /rel="canonical"/)
  assert.doesNotMatch(await read('index.html'), /__OSL_DATA__/)
  assert.equal(((await read('sitemap.xml')).match(/<url>/g) || []).length, 2)
})

test('unpublished blogs are not prerendered, listed or included in the sitemap', async () => {
  const content = JSON.parse(await readFile(FIXTURE, 'utf8'))
  content.blogs[0].published = false
  const file = join(await mkdtemp(join(tmpdir(), 'osl-data-')), 'content.json')
  await writeFile(file, JSON.stringify(content))
  const read = await run({ PRERENDER_DATA: file })
  await assert.rejects(read('blog/basement-waterproofing-contractor-patna-bihar.html'), /ENOENT/)
  assert.doesNotMatch(await read('blogs.html'), /basement-waterproofing-contractor-patna-bihar/)
  assert.equal(((await read('sitemap.xml')).match(/<url>/g) || []).length, 4)
})

test('on Vercel, missing content fails the build instead of deploying an empty site', async () => {
  await assert.rejects(run({ VERCEL: '1' }), /could not load website content/)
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
  assert.equal(postHtml('Location: Patna, Bihar'), '<p>Location: Patna, Bihar</p>', 'label lines are not headings')
  // Review findings: Hindi first block kept; sentences ending in "।", an emoji or a spaced number are not headings.
  assert.equal(postHtml('पटना में छत वाटरप्रूफिंग\n\nदूसरा पैराग्राफ।', 'छत वाटरप्रूफिंग पटना | OSL'), '<h2>पटना में छत वाटरप्रूफिंग</h2>\n<p>दूसरा पैराग्राफ।</p>')
  assert.equal(postHtml('Thank you for choosing us 🙏'), '<p>Thank you for choosing us 🙏</p>')
  assert.match(postHtml('Call 70709 96655 today'), /^<p>Call <a href="tel:\+917070996655">70709 96655<\/a> today<\/p>$/)
  assert.equal(postHtml('Frequently Asked Questions (FAQs)'), '<h2>Frequently Asked Questions (FAQs)</h2>')
  for (const p of ['+917070996655', '07070996655']) assert.match(postHtml(`Call ${p}.`), /href="tel:\+917070996655"/, p)
  assert.equal(postHtml('Roof Work | OSL Waterproofing\n\nText.', 'Roof Work | OSL'), '<p>Text.</p>', 'H1 repeat with a brand suffix is dropped')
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

test('validPhone accepts Indian mobiles only', () => {
  for (const ok of ['7070996655', '+91-7070996655', '+91 70709 96655', '07070996655', '917070996655']) assert.ok(validPhone(ok), ok)
  for (const bad of ['', '12345', '5070996655', '70709966551', 'abc7070996655']) assert.ok(!validPhone(bad), bad)
})

test('prerendered pages link services and render post structure', async () => {
  const read = await run({ PRERENDER_DATA: FIXTURE })
  const home = await read('index.html')
  assert.match(home, /<nav class="service-guides"[^>]*>.*href="\/blog\/basement-waterproofing-contractor-patna-bihar">Basement Waterproofing Contractor in Patna, Bihar<\/a>/s)
  const post = await read('blog/basement-waterproofing-contractor-patna-bihar.html')
  assert.match(post, /<h1>Basement Waterproofing Contractor in Patna, Bihar<\/h1>/, 'no "| OSL" in the H1')
  assert.match(post, /<h2>Our Basement Waterproofing Services<\/h2><ul><li>Basement Wall Waterproofing<\/li>/)
  assert.match(post, /<nav class="related-posts"[^>]*><h2>Related waterproofing services<\/h2><ul><li><a href="\/blog\//)
})
