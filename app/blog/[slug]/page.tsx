import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/public/Navbar'
import { Footer } from '@/components/public/ContactFooter'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import RelatedServices from '@/components/seo/RelatedServices'
import RatesTable from '@/components/public/RatesTable'
import { getPublicContent, getPublishedBlogs } from '@/lib/content'
import { STATIC_GUIDES } from '@/lib/hinglish-guides'
import { buildMetadata } from '@/lib/metadata'
import {
  LUCKNOW_BRANCH_ADDRESS,
  LUCKNOW_BRANCH_LANDMARKS,
  PHONE_DISPLAY,
  PHONE_TEL,
  SITE_NAME,
  WHATSAPP_NUMBER,
  whatsappHref,
  getSiteUrl,
} from '@/lib/site'
import {
  blogDescription,
  blogHeading,
  blogPath,
  blogTitle,
  findBlog,
  postHtml,
  relatedBlogs,
  toSlug,
  visibleServices,
  youTubeId,
} from '@/utils/seo'
import { blogImage, blogPostJsonLd, scriptJson } from '@/utils/structured-data'

export const revalidate = 300
export const dynamicParams = true

type Props = { params: Promise<{ slug: string }> }

const fmtDate = (iso?: string) =>
  iso
    ? new Date(iso).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
      })
    : ''

export async function generateStaticParams() {
  const content = await getPublicContent()
  return getPublishedBlogs(content)
    .map((blog) => ({ slug: toSlug(blog.slug) }))
    .filter(({ slug }) => slug)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const content = await getPublicContent()
  const blog = findBlog(getPublishedBlogs(content), slug)

  if (!blog) {
    return buildMetadata({
      title: `Post not found | ${SITE_NAME}`,
      description: 'The article you requested does not exist or has moved.',
      robots: { index: false, follow: false },
    })
  }

  const image = blogImage(blog)
  const isHinglishGuide = STATIC_GUIDES.some((guide) => guide.slug === toSlug(blog.slug))
  return buildMetadata({
    title: blogTitle(blog),
    description: blogDescription(blog),
    path: blogPath(blog.slug),
    type: 'article',
    ...(isHinglishGuide ? { locale: 'hi_IN' } : {}),
    ...(image ? { image: { ...image, alt: blog.title } } : {}),
  })
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const content = await getPublicContent()
  const blogs = getPublishedBlogs(content)
  const blog = findBlog(blogs, slug)

  if (!blog) notFound()

  const site = getSiteUrl()
  const ytID = youTubeId(blog.youtube_url)
  const related = relatedBlogs(blogs, blog)
  const isHinglishGuide = STATIC_GUIDES.some((guide) => guide.slug === toSlug(blog.slug))
  const isLucknowPage = toSlug(blog.slug) === 'waterproofing-service-contractor-company-in-lucknow-uttar-pradesh'
  const isRajgirPage = toSlug(blog.slug) === 'waterproofing-contractor-rajgir'
  const isGayaPage = toSlug(blog.slug) === 'waterproofing-contractor-gaya-bihar'
  const showRatesTable = isLucknowPage || isRajgirPage || isGayaPage

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#fff' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: scriptJson(blogPostJsonLd(site, blog)) }}
      />
      <Navbar />
      <main id="main-content" style={{ flex: 1, padding: '6rem 2rem 4rem', maxWidth: '800px', width: '100%', margin: '0 auto', minHeight: '80vh' }}>
        <BreadcrumbSchema
          light
          items={[
            { name: 'Home', url: `${site}/` },
            { name: 'Blog', url: `${site}/blogs` },
            { name: blogHeading(blog), url: `${site}${blogPath(blog.slug)}` },
          ]}
        />
        <article {...(isHinglishGuide ? { lang: 'hi-IN' } : {})}>
          <header style={{ marginBottom: '3rem' }}>
            <div style={{ fontSize: '0.9rem', color: 'var(--steel-ink)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>
              {blog.created_at ? (
                <>Published <time dateTime={blog.created_at}>{fmtDate(blog.created_at)}</time></>
              ) : null}
              {blog.updated_at && blog.updated_at !== blog.created_at ? (
                <> · Updated <time dateTime={blog.updated_at}>{fmtDate(blog.updated_at)}</time></>
              ) : null}
              {' · By '}<Link href="/about">OSL Waterproofing team, Patna</Link>
            </div>
            <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, color: 'var(--navy)', lineHeight: 1.2, marginBottom: '1.5rem' }}>
              {blogHeading(blog)}
            </h1>
          </header>

          {ytID && (
            <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: '12px', marginBottom: '3rem', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
              <iframe
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                src={`https://www.youtube.com/embed/${ytID}`}
                title={blog.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}

          {!ytID && blog.image_url && (
            <div style={{ width: '100%', borderRadius: '12px', overflow: 'hidden', marginBottom: '3rem', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
              <Image src={blog.image_url} alt={`${blogHeading(blog)} waterproofing article cover`} width={1200} height={675} sizes="(max-width: 800px) 100vw, 800px" style={{ width: '100%', height: 'auto', display: 'block' }} />
            </div>
          )}

          {showRatesTable && (
            <RatesTable
              heading="Starting rates and quote terms"
              locationLabel={isLucknowPage ? 'Lucknow' : isRajgirPage ? 'Rajgir' : 'Gaya'}
            />
          )}
          {isLucknowPage && (
            <section className="blog-cta" aria-label="Lucknow bathroom waterproofing case study">
              <h2>Real Lucknow bathroom case study</h2>
              <p>
                Bathroom and toilet waterproofing in Lucknow, approximately 50–70 sq. ft.,
                shared with customer permission. Problem: leakage and seepage from the bathroom
                floor and wall joints, with damp patches. Treatment: surface preparation, crack
                and joint treatment, waterproofing coating, and sealing around pipe joints and
                floor traps. Result: a protective waterproofing layer to help prevent further
                leakage and moisture damage. See the{' '}
                <Link href="/projects">full case study on our projects page</Link>.
              </p>
            </section>
          )}

          {/* postHtml escapes all stored text, so this HTML holds only the tags it builds. */}
          <div className="post-content" dangerouslySetInnerHTML={{ __html: postHtml(blog.content, blog.title) }} />

          {isLucknowPage && (
            <section className="blog-cta" aria-label="OSL Lucknow branch">
              <h2>Visit our Lucknow branch</h2>
              <p>
                {LUCKNOW_BRANCH_ADDRESS}. {LUCKNOW_BRANCH_LANDMARKS} Call/WhatsApp{' '}
                <a href={PHONE_TEL}>+91-{PHONE_DISPLAY}</a> (24×7), or see{' '}
                <Link href="/contact#lucknow-branch">Lucknow branch contact details</Link>.
              </p>
            </section>
          )}
          <section className="blog-cta" aria-label="Contact OSL Waterproofing">
            <h2>Need help with leakage or seepage?</h2>
            <p>
              Call or WhatsApp our Patna team with the property location and the problem you see.
              We will discuss the site, arrange an inspection and share a clear scope and quote.
            </p>
            <div className="service-cta-row">
              <a className="btn btn-primary clickable" href={PHONE_TEL}>
                Call Now: {PHONE_DISPLAY}
              </a>
              <a
                className="btn btn-wa clickable"
                href={whatsappHref('waterproofing enquiry (from your guide)')}
                target="_blank"
                rel="noreferrer"
              >
                Chat on WhatsApp
              </a>
            </div>
          </section>

          <nav className="related-posts" aria-label="Waterproofing services by state">
            <h2>Waterproofing contractor by state &amp; district</h2>
            <ul>
              <li><Link href="/waterproofing-services-in-bihar">Waterproofing services in Bihar — all 38 districts</Link></li>
              <li><Link href="/waterproofing-services-in-jharkhand">Waterproofing services in Jharkhand — all 24 districts</Link></li>
              <li><Link href="/waterproofing-services-in-uttar-pradesh">Waterproofing services in Uttar Pradesh — all 75 districts</Link></li>
              <li><Link href="/waterproofing-cost-in-patna">Waterproofing cost in Patna — rate per sq ft</Link></li>
              <li><Link href="/products">Waterproofing chemicals in Patna</Link></li>
            </ul>
          </nav>

          <RelatedServices
            serviceCategory={blog.title}
            tags={[blog.slug, blog.meta_desc ?? '', blog.content ?? '']}
          />

          {related.length > 0 && (
            <nav className="related-posts" aria-label="Related blog posts">
              <h2>Related waterproofing guides</h2>
              <ul>
                {related.map((r) => (
                  <li key={r.id}><Link href={blogPath(r.slug)}>{blogHeading(r)}</Link></li>
                ))}
              </ul>
            </nav>
          )}
        </article>
      </main>
      <Footer company={content.company} services={visibleServices(content.services)} />
    </div>
  )
}
