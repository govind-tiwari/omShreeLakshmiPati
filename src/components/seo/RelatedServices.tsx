import Link from 'next/link'
import { SERVICE_PAGES, type ServiceLanding } from '@/lib/services'

type RelatedServicesProps = {
  serviceCategory?: string
  tags?: string[]
  limit?: number
}

// ponytail: keyword overlap is enough for four service pages; swap to CMS categories if the catalogue grows.
function pickRelatedServices(serviceCategory: string | undefined, tags: string[], limit: number): ServiceLanding[] {
  const text = [serviceCategory, ...tags].filter(Boolean).join(' ').toLowerCase()
  const scored = SERVICE_PAGES.map((service) => ({
    service,
    score: service.keywords.reduce(
      (total, keyword) => total + (text.includes(keyword.toLowerCase()) ? 1 : 0),
      0,
    ),
  }))
  const matched = scored
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ service }) => service)

  return (matched.length > 0 ? matched : SERVICE_PAGES).slice(0, limit)
}

export default function RelatedServices({
  serviceCategory,
  tags = [],
  limit = 3,
}: RelatedServicesProps) {
  const services = pickRelatedServices(serviceCategory, tags, Math.min(Math.max(limit, 2), 3))

  if (services.length === 0) return null

  return (
    <section className="related-posts related-service-links" aria-label="Related services">
      <h2>Related Services</h2>
      <ul>
        {services.map((service) => (
          <li key={service.slug}>
            <Link href={`/services/${service.slug}`}>{service.anchorText}</Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
