import Navbar from './Navbar'
import Hero from './Hero'
import { About, Products, Services, Features, Projects, Testimonials } from './Sections'
import { Contact, Footer } from './ContactFooter'
import Cursor from './Cursor'

export default function PublicSite({ data = {}, onAdmin, saveInquiry }) {
  const {
    company = {},
    heroSlides = [],
    siteProducts = [],
    services = [],
    testimonials = [],
    siteProjects = [],
  } = data

  return (
    <>
      <Cursor />
      <Navbar />
      <Hero slides={heroSlides} company={company} />
      <About company={company} />
      <Products products={siteProducts} />
      <Services services={services} />
      <Features />
      <Projects projects={siteProjects} />
      <Testimonials testimonials={testimonials} />
      <Contact company={company} saveInquiry={saveInquiry} services={services} />
      <Footer company={company} onAdmin={onAdmin} services={services} />
    </>
  )
}
