import { SITE_CONFIG } from "@/lib/site-config"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">{SITE_CONFIG.company.shortName}</h3>
            <p className="text-textMuted">{SITE_CONFIG.company.description}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              {SITE_CONFIG.navigation.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-textMuted hover:text-foreground transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {SITE_CONFIG.services.map((service) => (
                <li key={service.id}>
                  <a href="#services" className="text-textMuted hover:text-foreground transition-colors">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-textMuted">
              <li className="hover:text-foreground transition-colors">
                <a href={`mailto:${SITE_CONFIG.company.email}`}>{SITE_CONFIG.company.email}</a>
              </li>
              {/* <li className="hover:text-foreground transition-colors">
                <a href={`tel:${SITE_CONFIG.company.phone}`}>{SITE_CONFIG.company.phone}</a>
              </li> */}
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center text-textMuted text-sm">
          <p>
            © {currentYear} {SITE_CONFIG.company.name}. All rights reserved.
          </p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
