// Update these values to rebrand the website for any company

export const SITE_CONFIG = {
  // Company Information
  company: {
    name: "Prime Procure LTD",
    shortName: "Prime Procure",
    tagline: "Transforming Business Through Technology",
    description:
      "We deliver innovative technology solutions that empower businesses to grow, scale, and succeed in the digital era.",
    email: "hello@primeprocure.com",
    phone: "+1 (555) 123-4567",
  },

  // Brand Colors (update these for different companies)
  // Primary: Main brand color
  // Accent: Highlights and CTAs
  // Neutral: Backgrounds and text
  colors: {
    primary: "#8B5CF6",    // Vibrant violet (accessible, distinctive)
    accent: "#F59E0B",     // Amber/warm yellow (high contrast)
    darkBg: "#111827",     // Near-black blue-gray
    lightBg: "#1F2937",    // Dark gray-blue
    border: "#374151",     // Medium gray
    text: "#F9FAFB",       // Bright white
    textMuted: "#9CA3AF",  // Light gray
  },

  // Navigation Links
  navigation: [
    { label: "Features", href: "#features" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],

  // Features/Benefits Section
  features: [
    {
      id: 1,
      title: "Enterprise Solutions",
      description: "Scalable technology infrastructure designed for growing businesses of all sizes.",
      icon: "🚀",
    },
    {
      id: 2,
      title: "Expert Team",
      description: "Dedicated professionals with years of experience in technology innovation.",
      icon: "👥",
    },
    {
      id: 3,
      title: "24/7 Support",
      description: "Round-the-clock support to ensure your systems run seamlessly.",
      icon: "⚙️",
    },
    {
      id: 4,
      title: "Security First",
      description: "Enterprise-grade security and compliance standards for your peace of mind.",
      icon: "🔒",
    },
  ],

  // Services Section
  services: [
    {
      id: 1,
      title: "Cloud Solutions",
      description: "Modern cloud infrastructure tailored to your business needs with reliability and scalability.",
    },
    {
      id: 2,
      title: "AI & Automation",
      description: "Leverage artificial intelligence to automate workflows and boost productivity.",
    },
    {
      id: 3,
      title: "Digital Transformation",
      description: "Complete digital modernization strategies to accelerate your business growth.",
    },
  ],

  // Team Members
  team: [
    {
      name: "Alexandra Chen",
      role: "CEO & Founder",
      bio: "Visionary leader with 15+ years in tech innovation and digital transformation.",
    },
    {
      name: "Marcus Johnson",
      role: "Chief Technology Officer",
      bio: "Expert in cloud architecture and enterprise solutions with proven track record.",
    },
    {
      name: "Sarah Williams",
      role: "Head of Innovation",
      bio: "Driving cutting-edge technology adoption and AI integration strategies.",
    },
  ],

  // Social Links
  social: {
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    facebook: "https://facebook.com",
  },

  // SEO Configuration
  seo: {
    siteName: "Prime Procure LTD",
    siteUrl: "https://primeprocure.com",
    locale: "en_US",
    twitterHandle: "@primeprocure",
  },
}
