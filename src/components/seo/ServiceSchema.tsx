import { SITE_NAME } from '@/lib/site'
import { scriptJson } from '@/utils/structured-data'

export interface ServiceSchemaProps {
  name: string
  serviceType: string
  description: string
  url: string
  siteUrl: string
  areaServed: string[]
  providerName?: string
  providerTelephone?: string
}

export default function ServiceSchema({
  name,
  serviceType,
  description,
  url,
  siteUrl,
  areaServed,
  providerName,
  providerTelephone,
}: ServiceSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType,
    description,
    url,
    areaServed: areaServed.map((area) => ({ '@type': 'Place', name: area })),
    provider: {
      '@type': 'HomeAndConstructionBusiness',
      '@id': `${siteUrl}/#business`,
      name: providerName || SITE_NAME,
      url: `${siteUrl}/`,
      ...(providerTelephone ? { telephone: providerTelephone } : {}),
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: scriptJson(schema) }}
    />
  )
}
