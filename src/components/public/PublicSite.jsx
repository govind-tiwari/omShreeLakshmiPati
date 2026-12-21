import Navbar from './Navbar'
import Hero from './Hero'
import { About, Products, Services, Features, Projects, Testimonials } from './Sections'
import { Contact, Footer } from './ContactFooter'
import Cursor from './Cursor'
import { visibleHeroSlides, visibleServices } from '../../utils/seo'

export default function PublicSite({ data = {} }) {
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
  const serviceGuides = blogs.map(({ id, slug, title, published }) => ({ id, slug, title, published }))

  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero slides={visibleSlides} company={company} />
        <About company={company} />
        <Products products={siteProducts} />
        <Services services={visible} blogs={serviceGuides} />
        <Features />
        <Projects projects={siteProjects} />
        <Testimonials testimonials={testimonials} />
        <Contact company={company} services={visible} />
      </main>
      <Footer company={company} services={visible} />
    </>
  )
}
