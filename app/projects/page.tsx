import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/public/Navbar'
import { Footer } from '@/components/public/ContactFooter'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import { getPublicContent, getPublicProjects } from '@/lib/content'
import { buildMetadata } from '@/lib/metadata'
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_NUMBER, getSiteUrl, whatsappHref } from '@/lib/site'
import { plainExcerpt, visibleServices } from '@/utils/seo'

export const revalidate = 300

export const metadata: Metadata = buildMetadata({
  title: 'Waterproofing Projects in Patna | OSL Waterproofing',
  description:
    'Explore selected OSL Waterproofing projects in Patna, Bihar and Jharkhand. See the leakage problem, repair approach, materials used and site photos.',
  path: '/projects',
})

export default async function ProjectsPage() {
  const [content, projects] = await Promise.all([getPublicContent(), getPublicProjects()])
  const site = getSiteUrl()
  const breadcrumbs = [
    { name: 'Home', url: `${site}/` },
    { name: 'Projects', url: `${site}/projects` },
  ]

  return (
    <div className="service-page-wrap">
      <Navbar />
      <main className="service-page" id="main-content">
        <BreadcrumbSchema items={breadcrumbs} />
        <header className="service-header">
          <div className="section-lbl">Our Work</div>
          <h1>Waterproofing Projects in Patna, Bihar &amp; Jharkhand</h1>
          <p className="service-lead">
            Read how our team approaches real leakage and seepage problems. Each case study covers
            the site challenge, the repair method, the materials used and photos from the work.
          </p>
          <div className="service-cta-row">
            <a className="btn btn-primary clickable" href={PHONE_TEL}>
              Call Now: {PHONE_DISPLAY}
            </a>
            <a
              className="btn btn-wa clickable"
              href={whatsappHref('waterproofing enquiry (from your projects)')}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp Us
            </a>
          </div>
        </header>

        <section className="service-cta-panel" aria-label="How OSL plans waterproofing work">
          <h2>How OSL plans a waterproofing project</h2>
          <p>
            Every site starts with the water source, not the visible stain. The team checks the
            surface, joints, slope, drainage and earlier repairs before choosing a method.
          </p>
          <ul>
            <li>Find the leak source and check the affected area.</li>
            <li>Choose a repair method for the surface and water load.</li>
            <li>Use materials suited to the site and the surface.</li>
            <li>Check the treated area and explain the next steps.</li>
          </ul>
          <div className="service-cta-row">
            <Link href="/services" className="btn btn-outline clickable">
              Browse Services
            </Link>
            <Link href="/blogs" className="btn btn-outline clickable">
              Read Waterproofing Guides
            </Link>
          </div>
        </section>

        {projects.length === 0 ? (
          <section className="service-cta-panel" aria-label="Project case studies in preparation">
            <h2>Project write-ups are being prepared</h2>
            <p>
              We are preparing detailed notes from recent waterproofing sites. Call or WhatsApp
              our Patna team to discuss a similar problem at your property.
            </p>
          </section>
        ) : (
          <section aria-label="Waterproofing project case studies">
            <div className="projects-directory-grid">
              {projects.map((project) => {
                const cover = project.image_urls?.[0]
                const location = project.location?.trim()
                const summary = plainExcerpt(project.problem || project.solution || '', 170)
                return (
                  <article className="project-directory-card" key={project.id}>
                    <div className="project-card-media">
                      {cover ? (
                        <Image
                          src={cover}
                          alt={`${project.title} waterproofing project${location ? ` in ${location}` : ''}`}
                          fill
                          sizes="(max-width: 720px) 100vw, 360px"
                          style={{ objectFit: 'cover' }}
                        />
                      ) : (
                        <div className="project-card-placeholder" aria-hidden="true">
                          🏗️
                        </div>
                      )}
                    </div>
                    <div className="project-card-body">
                      {location ? <div className="project-card-location">{location}</div> : null}
                      <h2>{project.title}</h2>
                      <p>
                        {summary ||
                          'View the scope, materials and waterproofing approach for this project.'}
                      </p>
                      <Link href={`/projects/${encodeURIComponent(project.slug)}`}>
                        View project case study →
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>
        )}

        <section className="service-cta-panel" aria-label="Request a waterproofing inspection">
          <h2>Have a leakage problem like these?</h2>
          <p>
            Share the property location and the issue you see. We will discuss the site, arrange an
            inspection where needed and explain the repair scope before work begins.
          </p>
          <div className="service-cta-row">
            <a className="btn btn-primary clickable" href={PHONE_TEL}>
              Call Now: {PHONE_DISPLAY}
            </a>
            <a
              className="btn btn-wa clickable"
              href={whatsappHref('waterproofing enquiry (from your projects)')}
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer company={content.company} services={visibleServices(content.services)} />
    </div>
  )
}
