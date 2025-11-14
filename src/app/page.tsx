import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import WhatWeAre from '@/components/WhatWeAre'
import CorePurpose from '@/components/CorePurpose'
import Subcomponents from '@/components/Subcomponents'
import WhyBrilliant from '@/components/WhyBrilliant'
import Testimonials from '@/components/Testimonials'
import Partners from '@/components/Partners'
import FAQ from '@/components/FAQ'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <WhatWeAre />
      <CorePurpose />
      <Subcomponents />
      <WhyBrilliant />
      <Testimonials />
      <Partners />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  )
}
