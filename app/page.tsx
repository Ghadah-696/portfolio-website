"use client"

import { LanguageProvider } from '@/lib/i18n'
import { Header } from '@/components/portfolio/header'
import { Hero } from '@/components/portfolio/hero'
import { Services } from '@/components/portfolio/services'
import { Projects } from '@/components/portfolio/projects'
import { Testimonials } from '@/components/portfolio/testimonials'
import { TechStack } from '@/components/portfolio/tech-stack'
import { About } from '@/components/portfolio/about'
import { FAQ } from '@/components/portfolio/faq'
import { Contact } from '@/components/portfolio/contact'

// import { ClientChecklist } from '@/components/portfolio/client-checklist'

import { WhatsAppFloat } from '@/components/portfolio/whatsapp-float'
import { Footer } from '@/components/portfolio/footer'

export default function Home() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main>
          {/* القسم 1: خلفية أساسية */}
          <Hero />

          {/* القسم 2: خلفية متباينة */}
          <div className="section-surface-alt">
            <Services />
          </div>

          {/* القسم 3: خلفية أساسية */}
          <Projects />

          {/* القسم 4: خلفية متباينة */}
          <div className="section-surface-alt">
            <Testimonials />
          </div>

          {/* القسم 5: خلفية أساسية */}
          <TechStack />

          {/* القسم 6: خلفية متباينة */}
          <div className="section-surface-alt">
            <About />
          </div>
{/* <ClientChecklist /> */}
          {/* القسم 7: خلفية أساسية */}
          <div className="section-surface-alt">
          <FAQ />
          </div>
           {/* القسم 6: خلفية متباينة */}
          <div className="section-surface-alt">
            <Contact />
          </div>
        </main>
        <Footer />
         <WhatsAppFloat />
      </div>
    </LanguageProvider>
  )
}
