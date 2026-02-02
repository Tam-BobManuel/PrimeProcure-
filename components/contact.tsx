"use client"

import { SITE_CONFIG } from "@/lib/site-config"

export function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-card/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Get In Touch</h2>
          <p className="text-xl text-textMuted">Ready to transform your business? We&apos;d love to hear from you.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold mb-2">Email</h3>
              <a
                href={`mailto:${SITE_CONFIG.company.email}`}
                className="text-primary hover:text-accent transition-colors text-lg"
              >
                {SITE_CONFIG.company.email}
              </a>
            </div>

            {/* <div>
              <h3 className="text-lg font-semibold mb-2">Phone</h3>
              <a
                href={`tel:${SITE_CONFIG.company.phone}`}
                className="text-primary hover:text-accent transition-colors text-lg"
              >
                {SITE_CONFIG.company.phone}
              </a>
            </div> */}

            {/* Social Links */}
            {/* <div>
              <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
              <div className="flex gap-4">
                {Object.entries(SITE_CONFIG.social).map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-lg bg-primary/10 hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center text-lg font-semibold capitalize"
                    aria-label={platform}
                  >
                    {platform[0]}
                  </a>
                ))}
              </div>
            </div> */}
          </div>

          {/* Contact Form */}
          {/* <form className="space-y-6 bg-background p-8 rounded-2xl border border-border">
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                required
                className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <textarea
                required
                rows={4}
                className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                placeholder="Tell us about your project..."
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-semibold"
            >
              Send Message
            </button>
          </form> */}
        </div>
      </div>
    </section>
  )
}
