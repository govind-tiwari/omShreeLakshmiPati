export type Company = {
  id?: string
  name?: string
  tagline?: string
  about?: string
  vision?: string
  mission?: string
  phone1?: string
  phone2?: string
  email?: string
  address?: string
  founded?: string
  projects?: string
  clients?: string
  experience?: string
  updated_at?: string
}

export type HeroSlide = {
  id: string
  title: string
  subtitle: string
  sort_order?: number
}

export type SiteProduct = {
  id: string
  name: string
  description?: string
  category?: string
  image_url?: string
  sort_order?: number
}

export type Service = {
  id: string
  name: string
  icon?: string
  description?: string
  sort_order?: number
}

export type Testimonial = {
  id: string
  name: string
  role?: string
  text: string
  rating?: number
}

export type SiteProject = {
  id: string
  name: string
  description?: string
  icon?: string
  sort_order?: number
}

export type Project = {
  id: string
  slug: string
  title: string
  location?: string
  problem?: string
  solution?: string
  materials_used?: string
  image_urls?: string[]
  created_at?: string
  updated_at?: string
}

export type Blog = {
  id: string
  title: string
  slug: string
  content?: string
  meta_title?: string
  meta_desc?: string
  youtube_url?: string
  image_url?: string
  published?: boolean
  created_at?: string
  updated_at?: string
  // Static guides only: visible FAQ text, mirrored into FAQPage schema.
  faqs?: { question: string; answer: string }[]
}

export type PublicContent = {
  company: Company
  heroSlides: HeroSlide[]
  siteProducts: SiteProduct[]
  services: Service[]
  testimonials: Testimonial[]
  siteProjects: SiteProject[]
  blogs: Blog[]
}
