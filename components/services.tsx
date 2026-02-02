import { SITE_CONFIG } from "@/lib/site-config"

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-card/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Services</h2>
          <p className="text-xl text-textMuted max-w-2xl mx-auto">
            End-to-end technology solutions for modern businesses
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SITE_CONFIG.services.map((service, index) => (
            <div
              key={service.id}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-card to-background p-8 border border-border hover:border-primary transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-32 h-32 opacity-10 bg-primary blur-2xl group-hover:opacity-20 transition-opacity" />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent mb-6 flex items-center justify-center text-lg font-bold">
                  {index + 1}
                </div>
                <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
                <p className="text-textMuted group-hover:text-foreground transition-colors leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
