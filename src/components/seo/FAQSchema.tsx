import { scriptJson } from '@/utils/structured-data'

export interface FAQItem {
  question: string
  answer: string
}

interface FAQSchemaProps {
  items: FAQItem[]
}

interface FAQSectionProps extends FAQSchemaProps {
  title?: string
  intro?: string
}

export default function FAQSchema({ items }: FAQSchemaProps) {
  if (items.length === 0) return null

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: scriptJson(schema) }}
    />
  )
}

export function FAQSection({
  items,
  title = 'Frequently Asked Questions',
  intro,
}: FAQSectionProps) {
  if (items.length === 0) return null

  return (
    <section className="section section-alt" id="faq" aria-labelledby="faq-title">
      <div className="section-header center">
        <div className="section-lbl">FAQ</div>
        <h2 className="section-title" id="faq-title">
          {title}
        </h2>
        {intro ? <p className="section-sub">{intro}</p> : null}
      </div>
      <div className="faq-list">
        {items.map((item) => (
          <details className="faq-item" key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
