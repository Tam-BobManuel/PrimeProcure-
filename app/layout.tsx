import type React from "react"
// <CHANGE> Updated metadata using site config for SEO
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { SITE_CONFIG } from "@/lib/site-config"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: `${SITE_CONFIG.company.name} | ${SITE_CONFIG.company.tagline}`,
  description: SITE_CONFIG.company.description,
  applicationName: SITE_CONFIG.company.name,
  authors: [{ name: SITE_CONFIG.company.name }],
  generator: "v0.app",
  keywords: ["technology", "solutions", "cloud", "enterprise", "digital transformation", "AI"],
  referrer: "strict-origin-when-cross-origin",
  colorScheme: "dark",
  creator: SITE_CONFIG.company.name,
  publisher: SITE_CONFIG.company.name,
  openGraph: {
    type: "website",
    url: SITE_CONFIG.seo.siteUrl,
    title: `${SITE_CONFIG.company.name} | ${SITE_CONFIG.company.tagline}`,
    description: SITE_CONFIG.company.description,
    siteName: SITE_CONFIG.company.name,
    locale: SITE_CONFIG.seo.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.company.name} | ${SITE_CONFIG.company.tagline}`,
    description: SITE_CONFIG.company.description,
    creator: SITE_CONFIG.seo.twitterHandle,
  },
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0F172A" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang={SITE_CONFIG.seo.locale.split("_")[0]}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta httpEquiv="x-ua-compatible" content="ie=edge" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className={`font-sans antialiased bg-background text-foreground`}>{children}</body>
    </html>
  )
}
