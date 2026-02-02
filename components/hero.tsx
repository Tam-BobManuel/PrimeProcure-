import Link from "next/link"
import { SITE_CONFIG } from "@/lib/site-config"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-card pt-20">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-10 blur-3xl bg-primary" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full opacity-10 blur-3xl bg-accent" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-slide-down">
          <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            {SITE_CONFIG.company.name}
          </span>
        </h1>

        <p className="text-xl sm:text-2xl text-textMuted mb-8 max-w-2xl mx-auto leading-relaxed">
          {SITE_CONFIG.company.tagline}
        </p>

        <p className="text-base sm:text-lg text-textMuted/80 mb-12 max-w-2xl mx-auto">
          {SITE_CONFIG.company.description}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="#contact"
            className="px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-semibold text-lg"
          >
            Start Your Journey
          </Link>
          <a
            href="#features"
            className="px-8 py-4 border border-border rounded-lg hover:bg-card transition-colors font-semibold text-lg"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  )
}
