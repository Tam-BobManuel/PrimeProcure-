import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero"
import { FeaturesSection } from "@/components/features"
import { ServicesSection } from "@/components/services"
import { TeamSection } from "@/components/team"
import { ContactSection } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Header />
      <HeroSection />
      <FeaturesSection />
      <ServicesSection />
      <TeamSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
