import Navbar from './Navbar'
import Hero from './Hero'
import { About, Products, Services, Features, Projects, Testimonials } from './Sections'
import PatnaHub from './PatnaHub'
import { Contact, Footer } from './ContactFooter'
import Cursor from './Cursor'
import { FAQSection } from '../seo/FAQSchema'
import { isPublishableBlog, visibleHeroSlides, visibleServices } from '../../utils/seo'

/** @param {{ data?: Partial<import('../../lib/types').PublicContent>, faqs?: import('../seo/FAQSchema').FAQItem[] }} props */
export default function PublicSite({ data = {}, faqs = [] }) {
  const {
    company = {},
    heroSlides = [],
    siteProducts = [],
    services = [],
    testimonials = [],
    siteProjects = [],
    blogs = [],
  } = data
  const visibleSlides = visibleHeroSlides(heroSlides)
  const visible = visibleServices(services)
  const serviceGuides = blogs.filter(isPublishableBlog)

  return (
    <>
      <Cursor />
      <Navbar />
      <main id="main-content">
        <Hero slides={visibleSlides} company={company} />
        <About company={company} />
        <Products products={siteProducts} />
        <Services services={visible} blogs={serviceGuides} />
        <PatnaHub />
        <Features />
        <Projects projects={siteProjects} />
        <Testimonials testimonials={testimonials} />
        <FAQSection
          items={faqs}
          title="Waterproofing Questions, Answered"
          intro="Practical answers about terrace systems, bathroom seepage, service areas and quotes."
        />
        <Contact company={company} services={visible} />
      </main>
      <Footer company={company} services={visible} />
    </>
  )
}
