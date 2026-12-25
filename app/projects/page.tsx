import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/public/Navbar'
import { Footer } from '@/components/public/ContactFooter'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import { getPublicContent, getPublicProjects } from '@/lib/content'
import { buildMetadata } from '@/lib/metadata'
import { PHONE_DISPLAY, PHONE_TEL, RATES_CONFIRMED_DATE, WHATSAPP_NUMBER, getSiteUrl, whatsappHref } from '@/lib/site'
import { plainExcerpt, visibleServices } from '@/utils/seo'

export const revalidate = 300

export const metadata: Metadata = buildMetadata({
  title: 'Waterproofing Projects & Case Study | OSL Waterproofing',
  description:
    'OSL waterproofing project proof, including a Lucknow bathroom case study shared with customer permission: problem, treatment, approximate area and result.',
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
          <h1>Waterproofing Projects &amp; Case Study</h1>
          <p className="service-lead">
            Real OSL project proof: a Lucknow bathroom and toilet waterproofing case study
            (approximately 50–70 sq. ft., shared with customer permission) with problem,
            treatment and result below. We publish a project only when its problem, treatment,
            area and customer permission are confirmed; representative examples are not presented
            as real customer work. Rates confirmed: {RATES_CONFIRMED_DATE}.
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

        <section className="service-cta-panel" aria-label="Lucknow bathroom waterproofing case study">
          <h2>Lucknow bathroom &amp; toilet waterproofing — real case study</h2>
          <p><strong>Location:</strong> Lucknow, Uttar Pradesh. <strong>Area:</strong> approximately 50–70 sq. ft. Shared with customer permission; customer name and exact address are not published.</p>
          <ul>
            <li><strong>Problem:</strong> leakage and seepage from the bathroom floor and wall joints, with damp patches and moisture affecting surrounding areas and potentially the ceiling below.</li>
            <li><strong>Treatment:</strong> surface preparation, crack and joint treatment, suitable waterproofing coating, and sealing around pipe joints and floor traps.</li>
            <li><strong>Result:</strong> seepage was addressed and the treated area received a protective waterproofing layer to help prevent further leakage and moisture damage.</li>
          </ul>
          <p>Bathroom waterproofing starting rate is ₹45 per sq ft; final quote depends on inspection, area, condition and method. See <Link href="/waterproofing-cost-in-patna">rate terms</Link> or <Link href="/contact#lucknow-branch">Lucknow branch details</Link>.</p>
        </section>

        {projects.length === 0 ? (
          <section className="service-cta-panel" aria-label="Project case studies in preparation">
            <h2>More project write-ups are being prepared</h2>
            <p>
              We are preparing detailed notes from other waterproofing sites. Call or WhatsApp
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
