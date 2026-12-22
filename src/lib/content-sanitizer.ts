import type { Company, PublicContent } from './types'
import {
  cleanSeoText,
  stripKeywordStuffing,
  visibleServiceDescription,
  visibleServiceName,
} from '../utils/seo'

const cleanText = (value: string) => stripKeywordStuffing(value)
const cleanOptional = (value?: string) => (typeof value === 'string' ? cleanText(value) : value)
const cleanMeta = (value?: string) =>
  typeof value === 'string' ? stripKeywordStuffing(cleanSeoText(value)) : value

function cleanCompany(company: Company): Company {
  return Object.fromEntries(
    Object.entries(company).map(([key, value]) => [
      key,
      typeof value === 'string' ? cleanText(value) : value,
    ]),
  ) as Company
}

/**
 * Remove legacy "SEO Keywords" blocks and bare keyword tails before content
 * reaches public UI, metadata or JSON-LD. Non-string fields stay untouched.
 */
export function sanitizePublicContent(content: PublicContent): PublicContent {
  return {
    ...content,
    company: cleanCompany(content.company || {}),
    heroSlides: (content.heroSlides || []).map((slide) => ({
      ...slide,
      title: cleanText(slide.title),
      subtitle: cleanText(slide.subtitle),
    })),
    siteProducts: (content.siteProducts || []).map((product) => ({
      ...product,
      name: cleanText(product.name),
      description: cleanOptional(product.description),
      category: cleanOptional(product.category),
    })),
    services: (content.services || []).map((service) => ({
      ...service,
      name: visibleServiceName(service) || cleanText(service.name),
      description: visibleServiceDescription(service) || cleanOptional(service.description) || '',
    })),
    testimonials: (content.testimonials || []).map((testimonial) => ({
      ...testimonial,
      name: cleanText(testimonial.name),
      role: cleanOptional(testimonial.role),
      text: cleanText(testimonial.text),
    })),
    siteProjects: (content.siteProjects || []).map((project) => ({
      ...project,
      name: cleanText(project.name),
      description: cleanOptional(project.description),
    })),
    blogs: (content.blogs || []).map((blog) => ({
      ...blog,
      title: cleanText(blog.title),
      content: cleanOptional(blog.content),
      meta_title: cleanMeta(blog.meta_title),
      meta_desc: cleanMeta(blog.meta_desc),
    })),
  }
}
