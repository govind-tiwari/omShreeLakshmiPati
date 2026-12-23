import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/public/Navbar'
import { Footer } from '@/components/public/ContactFooter'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import { getPublicContent, getPublishedBlogs } from '@/lib/content'
import { STATIC_GUIDES } from '@/lib/hinglish-guides'
import { buildMetadata } from '@/lib/metadata'
import { getSiteUrl } from '@/lib/site'
import {
  BLOG_LIST_DESC,
  BLOG_LIST_TITLE,
  blogHeading,
  blogPath,
  visibleBlogDescription,
  visibleServices,
  youTubeId,
} from '@/utils/seo'
import { blogListJsonLd, scriptJson } from '@/utils/structured-data'

export const revalidate = 300

export const metadata: Metadata = buildMetadata({
  title: BLOG_LIST_TITLE,
  description: BLOG_LIST_DESC,
  path: '/blogs',
})

const fmtDate = (iso?: string) =>
  iso
    ? new Date(iso).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
      })
    : ''

export default async function BlogsPage() {
  const content = await getPublicContent()
  const blogs = getPublishedBlogs(content)
  const services = visibleServices(content.services)
  const site = getSiteUrl()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#fff' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: scriptJson(blogListJsonLd(site)) }}
      />
      <Navbar />
      <main id="main-content" style={{ flex: 1, padding: '6rem 2rem 4rem', maxWidth: '1200px', width: '100%', margin: '0 auto', minHeight: '80vh' }}>
        <BreadcrumbSchema
          light
          items={[
            { name: 'Home', url: `${site}/` },
            { name: 'Blog', url: `${site}/blogs` },
          ]}
        />
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--navy)', marginBottom: '1rem', textAlign: 'center' }}>
          Waterproofing Tips &amp; Updates
        </h1>
        <p style={{ textAlign: 'center', color: 'var(--steel-ink)', maxWidth: '600px', margin: '0 auto 4rem' }}>
          {BLOG_LIST_DESC}
        </p>

        <section aria-label="Hinglish waterproofing guides" style={{ background: '#f8fafc', borderRadius: '12px', padding: '2rem', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--navy)', marginBottom: '0.5rem', textAlign: 'center' }}>
            Hinglish Guides — Leakage Aur Seelan Ke Jawaab
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--steel-ink)', marginBottom: '1.5rem' }}>
            Chhat, deewar, bathroom, basement aur tanki leakage par aasan Hinglish me step-by-step guides, rates ke saath.
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '0.75rem 2rem' }}>
            {STATIC_GUIDES.map((guide) => (
              <li key={guide.slug}>
                <Link href={blogPath(guide.slug)} style={{ color: 'var(--amber-ink)', fontWeight: 600, textDecoration: 'none', lineHeight: 1.5 }}>
                  {guide.title} →
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {blogs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', background: '#f8fafc', borderRadius: '12px' }}>
            <h2 style={{ color: 'var(--steel-ink)' }}>More articles coming soon!</h2>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
            {blogs.map((blog) => {
              const yt = youTubeId(blog.youtube_url)
              const title = blogHeading(blog)
              return (
                <Link href={blogPath(blog.slug)} key={blog.id} style={{ textDecoration: 'none' }}>
                  <article style={{ background: '#fff', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ height: '200px', background: 'var(--navy-l)', position: 'relative' }}>
                      {yt ? (
                        <Image
                          src={`https://img.youtube.com/vi/${yt}/hqdefault.jpg`}
                          alt={`${title} video thumbnail`}
                          width={480}
                          height={360}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      ) : blog.image_url ? (
                        <Image
                          src={blog.image_url}
                          alt={`${title} waterproofing article cover`}
                          fill
                          sizes="(max-width: 720px) 100vw, 360px"
                          style={{ objectFit: 'cover' }}
                        />
                      ) : (
                        <div aria-hidden="true" style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.2)', fontSize: '4rem' }}>📝</div>
                      )}
                      {yt && (
                        <div aria-hidden="true" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'rgba(255,0,0,0.8)', color: '#fff', width: '50px', height: '35px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          ▶
                        </div>
                      )}
                    </div>
                    <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <div style={{ fontSize: '0.8rem', color: 'var(--amber-ink)', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                        {fmtDate(blog.created_at)}
                      </div>
                      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--navy)', marginBottom: '1rem', lineHeight: 1.4 }}>
                        {title}
                      </h2>
                      <p style={{ color: 'var(--steel-ink)', fontSize: '0.95rem', lineHeight: 1.6, flex: 1 }}>
                        {visibleBlogDescription(blog)}
                      </p>
                      <div style={{ marginTop: '1.5rem', color: 'var(--amber-ink)', fontWeight: 600, fontSize: '0.9rem' }}>
                        Read Article →
                      </div>
                    </div>
                  </article>
                </Link>
              )
            })}
          </div>
        )}
      </main>
      <Footer company={content.company} services={services} />
    </div>
  )
}
