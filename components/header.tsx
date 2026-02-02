"use client"

import Link from "next/link"
import { SITE_CONFIG } from "@/lib/site-config"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo/Company Name */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
            {SITE_CONFIG.company.shortName[0]}
          </div>
          <span className="hidden sm:inline">{SITE_CONFIG.company.shortName}</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {SITE_CONFIG.navigation.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-textMuted hover:text-foreground transition-colors relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <Link
          href="#contact"
          className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity text-sm font-medium"
        >
          Get Started
        </Link>
      </nav>
    </header>
  )
}
