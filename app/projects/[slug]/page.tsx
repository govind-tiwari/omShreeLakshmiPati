import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navbar from '@/components/public/Navbar'
import { Footer } from '@/components/public/ContactFooter'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import { getProjectBySlug, getPublicContent, getPublicProjects } from '@/lib/content'
import { buildMetadata } from '@/lib/metadata'
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_NUMBER, getSiteUrl, whatsappHref } from '@/lib/site'
import { plainExcerpt, visibleServices } from '@/utils/seo'

export const revalidate = 300
export const dynamicParams = true

type Props = { params: Promise<{ slug: string }> }

const paragraphs = (value?: string) =>
  String(value ?? '')
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean)

export async function generateStaticParams() {
  try {
    const projects = await getPublicProjects()
    return projects.map((project) => ({ slug: project.slug }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = await getProjectBySlug(slug)

  if (!project) {
    return buildMetadata({
      title: 'Project not found | OSL Waterproofing',
      description: 'The waterproofing project you requested does not exist or has moved.',
      robots: { index: false, follow: false },
    })
  }

  const cover = project.image_urls?.[0]
  const location = project.location?.trim()
  const description =
    plainExcerpt([project.problem, project.solution].filter(Boolean).join(' '), 160) ||
    `Waterproofing case study by OSL Waterproofing${location ? ` in ${location}` : ''}.`

  return buildMetadata({
    title: /\bOSL\b/i.test(project.title)
      ? project.title
      : `${project.title} | OSL Waterproofing`,
    description,
    path: `/projects/${encodeURIComponent(project.slug)}`,
    ...(cover
      ? {
          image: {
            url: cover,
            alt: `${project.title} waterproofing project${location ? ` in ${location}` : ''}`,
          },
        }
      : {}),
  })
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params
  const [project, content] = await Promise.all([getProjectBySlug(slug), getPublicContent()])

  if (!project) notFound()

  const site = getSiteUrl()
  const location = project.location?.trim()
  const images = (project.image_urls || []).filter((url) => Boolean(url?.trim()))
  const problem = paragraphs(project.problem)
  const solution = paragraphs(project.solution)
  const materials = paragraphs(project.materials_used)
  const breadcrumbs = [
    { name: 'Home', url: `${site}/` },
    { name: 'Projects', url: `${site}/projects` },
    { name: project.title, url: `${site}/projects/${encodeURIComponent(project.slug)}` },
  ]

  return (
    <div className="service-page-wrap">
      <Navbar />
      <main className="service-page" id="main-content">
        <BreadcrumbSchema items={breadcrumbs} />
        <article className="service-article">
          <header className="service-header">
            {location ? <div className="section-lbl">{location}</div> : null}
            <h1>{project.title}</h1>
            <p className="service-lead">
              Waterproofing case study by OSL Waterproofing
              {location ? ` in ${location}` : ''}. Review the problem, repair approach and
              materials used on site.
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

          {problem.length > 0 ? (
            <section className="service-section" aria-labelledby="project-problem-heading">
              <h2 id="project-problem-heading">The problem</h2>
              {problem.map((part) => (
                <p key={part}>{part}</p>
              ))}
            </section>
          ) : null}

          {solution.length > 0 ? (
            <section className="service-section" aria-labelledby="project-solution-heading">
              <h2 id="project-solution-heading">Our solution</h2>
              {solution.map((part) => (
                <p key={part}>{part}</p>
              ))}
            </section>
          ) : null}

          {materials.length > 0 ? (
            <section className="service-section" aria-labelledby="project-materials-heading">
              <h2 id="project-materials-heading">Materials used</h2>
              {materials.map((part) => (
                <p key={part}>{part}</p>
              ))}
            </section>
          ) : null}

          {images.length > 0 ? (
            <section className="service-section" aria-labelledby="project-gallery-heading">
              <h2 id="project-gallery-heading">Project gallery</h2>
              <div className="project-detail-gallery">
                {images.map((src, index) => (
                  <div className="project-detail-image" key={`${src}-${index}`}>
                    <Image
                      src={src}
                      alt={`${project.title} waterproofing work photo ${index + 1}${location ? ` in ${location}` : ''}`}
                      fill
                      sizes="(max-width: 720px) 100vw, 420px"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          <section className="service-cta-panel" aria-label="Contact OSL Waterproofing">
            <h2>Need a similar waterproofing solution?</h2>
            <p>
              Call or WhatsApp our Patna team with the property location and the problem you see.
              We will discuss the site, arrange an inspection and share a clear scope and quote.
            </p>
            <div className="service-cta-row">
              <a className="btn btn-primary clickable" href={PHONE_TEL}>
                Call Now: {PHONE_DISPLAY}
              </a>
              <Link href="/projects" className="btn btn-outline clickable">
                All Projects
              </Link>
            </div>
          </section>
        </article>
      </main>
      <Footer company={content.company} services={visibleServices(content.services)} />
    </div>
  )
}
