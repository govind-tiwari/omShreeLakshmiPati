import { generateServiceSchema, scriptJson, type ServiceSchemaInput } from '@/utils/structured-data'

export type ServiceSchemaProps = ServiceSchemaInput

export default function ServiceSchema(props: ServiceSchemaProps) {
  const schema = generateServiceSchema(props)
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: scriptJson(schema) }}
    />
  )
}
