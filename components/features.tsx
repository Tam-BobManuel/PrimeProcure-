import { SITE_CONFIG } from "@/lib/site-config"

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Why Choose Us</h2>
          <p className="text-xl text-textMuted max-w-2xl mx-auto">
            Comprehensive solutions designed to meet your business needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SITE_CONFIG.features.map((feature) => (
            <div
              key={feature.id}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-primary transition-all duration-300 hover:shadow-lg"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-textMuted group-hover:text-foreground transition-colors">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
