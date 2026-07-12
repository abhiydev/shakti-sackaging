import { Navbar } from '@/components/site/navbar'
import { Hero } from '@/components/site/hero'
import { Products } from '@/components/site/products'
import { Industries } from '@/components/site/industries'
import { Process } from '@/components/site/process'
import { Gallery } from '@/components/site/gallery'
import { Stats } from '@/components/site/stats'
import { Certifications } from '@/components/site/certifications'
import { Testimonials } from '@/components/site/testimonials'
import { Faq } from '@/components/site/faq'
import { FinalCta } from '@/components/site/final-cta'
import { Footer } from '@/components/site/footer'
import { FloatingActions } from '@/components/site/floating-actions'
import { QuoteModal } from '@/components/site/quote-modal'

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Products />
        <Industries />
        <Process />
        <Gallery />
        <Stats />
        <Certifications />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <FloatingActions />
      <QuoteModal />
    </>
  )
}
