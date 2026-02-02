# Reusable Tech Company Website

A fully customizable, modern single-page website template for tech companies. Built with Next.js, TypeScript, and Tailwind CSS.

## 🎨 Design Features

- **Modern Dark Theme**: Professional aesthetic with blue and green accent colors
- **SEO Optimized**: Proper meta tags, Open Graph, and semantic HTML
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Smooth Animations**: Subtle interactions for better UX
- **Accessibility**: WCAG compliant with proper ARIA labels

## 🚀 Quick Start

### Step 1: Customize Your Company

Edit `lib/site-config.ts` with your company information:

\`\`\`typescript
export const SITE_CONFIG = {
  company: {
    name: 'Your Company Name',
    shortName: 'YCN',
    tagline: 'Your compelling tagline',
    description: 'Company description...',
    email: 'contact@company.com',
    phone: '+1 (555) 123-4567',
  },
  colors: {
    primary: '#3B82F6',      // Main brand color
    accent: '#10B981',       // Accent color
    darkBg: '#0F172A',       // Dark background
    // ... more colors
  },
  // ... rest of configuration
}
\`\`\`

### Step 2: Update Branding

All text, links, and content come from the `SITE_CONFIG`. No need to edit components!

- **Company name**: appears in header, footer, meta tags
- **Navigation**: customize links in `navigation` array
- **Features**: update in `features` array with icons and descriptions
- **Services**: modify `services` array
- **Team**: update `team` array with member info
- **Colors**: change `colors` object for complete rebrand

### Step 3: Customize Colors

Update the color palette in `lib/site-config.ts`:

\`\`\`typescript
colors: {
  primary: '#YOUR_COLOR',    // Main brand color (used for buttons, accents)
  accent: '#YOUR_COLOR',     // Secondary color
  darkBg: '#YOUR_COLOR',     // Dark background
  lightBg: '#YOUR_COLOR',    // Card backgrounds
  border: '#YOUR_COLOR',     // Borders
  text: '#YOUR_COLOR',       // Main text
  textMuted: '#YOUR_COLOR',  // Secondary text
}
\`\`\`

Then update `app/globals.css` with the same colors.

## 📁 File Structure

\`\`\`
.
├── lib/
│   └── site-config.ts          # 🎯 Main configuration file
├── app/
│   ├── layout.tsx              # SEO metadata
│   ├── page.tsx                # Main page
│   └── globals.css             # Styles and color tokens
├── components/
│   ├── header.tsx              # Navigation header
│   ├── hero.tsx                # Hero section
│   ├── features.tsx            # Features grid
│   ├── services.tsx            # Services showcase
│   ├── team.tsx                # Team section
│   ├── contact.tsx             # Contact form and CTA
│   └── footer.tsx              # Footer with links
└── README.md                   # This file
\`\`\`

## 🎯 Sections

1. **Header**: Sticky navigation with company logo and CTA button
2. **Hero**: Large banner with company tagline and CTAs
3. **Features**: 4-column grid showcasing key benefits
4. **Services**: 3-column grid of main service offerings
5. **Team**: Team member profiles with roles
6. **Contact**: Contact form, email, phone, and social media links
7. **Footer**: Company info, navigation links, and copyright

## 🔧 Customization Guide

### Change All Colors at Once

1. Open `lib/site-config.ts`
2. Modify the `colors` object with your brand colors
3. Update `app/globals.css` CSS variables with the same colors

### Add More Features

In `site-config.ts`:

\`\`\`typescript
features: [
  {
    id: 5,
    title: 'New Feature',
    description: 'Feature description...',
    icon: '🎯',
  },
  // ...
]
\`\`\`

### Add More Services

In `site-config.ts`:

\`\`\`typescript
services: [
  {
    id: 4,
    title: 'New Service',
    description: 'Service description...',
  },
  // ...
]
\`\`\`

### Add Team Members

In `site-config.ts`:

\`\`\`typescript
team: [
  {
    name: 'Person Name',
    role: 'Job Title',
    bio: 'Bio...',
  },
  // ...
]
\`\`\`

## 📱 Responsive Breakpoints

- **Mobile**: Default (< 640px)
- **Tablet**: `sm:` (640px+), `md:` (768px+)
- **Desktop**: `lg:` (1024px+)

## ♿ Accessibility

- Semantic HTML (header, nav, main, footer, section)
- ARIA labels on interactive elements
- Color contrast ratios meet WCAG AA standards
- Focus states for keyboard navigation
- Proper heading hierarchy

## 🔍 SEO

The website includes comprehensive SEO optimization:

- Meta tags with Open Graph for social sharing
- Twitter Card configuration
- Mobile viewport optimization
- Structured semantic HTML
- Fast performance with optimized images
- All metadata driven by `site-config.ts`

## 🎨 Design System

### Color Palette

- **Primary**: `#3B82F6` (Blue)
- **Accent**: `#10B981` (Green)
- **Background**: `#0F172A` (Very Dark Blue)
- **Cards**: `#1E293B` (Dark Slate)
- **Text**: `#F1F5F9` (Off-white)
- **Muted**: `#94A3B8` (Gray)

### Typography

- **Headings**: Geist (Bold)
- **Body**: Geist (Regular)
- **Mono**: Geist Mono

### Spacing

Uses Tailwind's default spacing scale:
- Base unit: 0.25rem (4px)
- Common: `p-4`, `px-6`, `py-8`, etc.

## 🚀 Deployment

This is a static Next.js site that can be deployed to:

- **Vercel** (recommended): `vercel deploy`
- **Netlify**: Connect your git repo
- **GitHub Pages**: `npm run build`

## 📝 License

Free to use for personal and commercial projects.

## 💡 Tips

- Keep company name consistent everywhere
- Use high-contrast colors for accessibility
- Test on mobile devices before deployment
- Add real images to hero section if needed
- Fill in the social media links in `site-config.ts`

---

**Ready to customize?** Start by editing `lib/site-config.ts`!
