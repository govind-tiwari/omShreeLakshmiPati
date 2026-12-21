import { scriptJson } from '@/utils/structured-data'

export interface BreadcrumbItem {
  name: string
  url: string
}

interface BreadcrumbSchemaProps {
  items: BreadcrumbItem[]
}

export default function BreadcrumbSchema({ items }: BreadcrumbSchemaProps) {
  if (items.length === 0) return null

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: scriptJson(schema) }}
      />
      <nav aria-label="breadcrumb" className="breadcrumb">
        <ol>
          {items.map((item, index) => {
            const isLast = index === items.length - 1
            return (
              <li key={`${item.url}-${index}`}>
                {isLast ? (
                  <span aria-current="page">{item.name}</span>
                ) : (
                  <a href={item.url}>{item.name}</a>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}
