import Navbar from './Navbar'
import Hero from './Hero'
import { About, Products, Services, Features, Projects, Testimonials } from './Sections'
import { Contact, Footer } from './ContactFooter'
import Cursor from './Cursor'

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

  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero slides={heroSlides} company={company} />
        <About company={company} />
        <Products products={siteProducts} />
        <Services services={services} blogs={blogs} />
        <Features />
        <Projects projects={siteProjects} />
        <Testimonials testimonials={testimonials} />
        <Contact company={company} services={services} />
      </main>
      <Footer company={company} services={services} />
    </>
  )
}
