import { test } from 'node:test'
import assert from 'node:assert/strict'
import { findBlog, toSlug, blogTitle, blogDescription, youTubeId, blogHeading, postHtml, relatedBlogs } from '../src/utils/seo.js'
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
