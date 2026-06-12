# Turf 50 Game Center - Official Website

A dark brutalist gaming arena website built for Mannargudi's premier PS5 gaming center. Where Thanjai warriors rise.

## 🎮 Features

- **Dark Brutalist Design** - High-contrast warrior aesthetic with electric neon accents
- **PS5 Focus** - Showcasing next-gen gaming experience
- **Tournament System** - Weekly competitions with prize pools
- **Mobile-First** - Fully responsive design optimized for all devices
- **Performance Optimized** - Fast loading with smooth scroll animations
- **WhatsApp Integration** - Instant booking through WhatsApp CTA

## 🛠️ Tech Stack

- **Framework**: Vite + React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Fonts**: Black Ops One (display) + Rajdhani (body)
- **Animations**: CSS transitions + IntersectionObserver

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:5173` to see the site.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Navigation header
│   ├── HeroSection.tsx # Hero banner
│   ├── WhySection.tsx  # Arena features
│   ├── GamesSection.tsx # Game lineup
│   ├── TournamentsSection.tsx # Competitions
│   ├── PricingSection.tsx # Rates & packages
│   ├── ContactSection.tsx # Location & contact
│   └── Footer.tsx      # Site footer
├── lib/
│   └── siteContent.ts  # All site content & data
├── App.tsx             # Main app component
├── main.tsx            # Entry point
└── index.css           # Global styles & theme
```

## 🎨 Design System

### Colors

- **Primary**: `#FF4D00` - Warrior fire (Thanjai pride)
- **Secondary**: `#00E5FF` - Electric cyan (PS5 neon)
- **Accent**: `#39FF14` - Toxic green (victory highlight)
- **Background**: `#0A0A0A` - Arena darkness
- **Surface**: `#1A1A1A` - Card elevation
- **Border**: `#2A2A2A` - Subtle separation

### Typography

- **Display/Headings**: Black Ops One (military/gaming aesthetic)
- **Body**: Rajdhani (geometric, tech feel)
- **CTA**: UPPERCASE (warrior command style)

### Spacing

- Section padding: `py-16 md:py-32`
- Container: `max-w-7xl mx-auto px-6 md:px-12`
- Sharp corners: `rounded-none` (brutalist)
- Thick borders: `border-2`

## 📝 Content Management

All site content is centralized in `src/lib/siteContent.ts`. Update text, pricing, tournaments, and contact info there.

## 🔧 Customization

### Update Contact Information

Edit `src/lib/siteContent.ts` and update the `contact.details` section with:
- Real address
- Actual phone/WhatsApp numbers
- Correct business hours

### Update WhatsApp Links

Search for `https://wa.me/91XXXXXXXXXX` and replace with your actual WhatsApp number in:
- Header component
- Hero section
- Tournament CTA
- Pricing cards
- Contact section

### Add Real Photos

Replace Unsplash placeholder images with actual arena photos:
- Gaming stations
- Tournament action
- PS5 setup shots
- Player sessions

## 📱 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect repository to Vercel
3. Deploy (Vercel auto-detects Vite config)

### Build Output

The production build outputs to the `dist/` directory.

## 🎯 SEO

- Semantic HTML structure
- Meta descriptions included
- Open Graph tags for social sharing
- Fast loading times
- Mobile-optimized

## ♿ Accessibility

- Semantic HTML elements
- ARIA labels on icon-only buttons
- Keyboard navigation support
- High contrast ratios (WCAG AA compliant)
- Focus visible states

## 📄 License

© 2024 Turf 50 Game Center. All rights reserved.

---

**Built with warrior energy** ⚔️ **for Mannargudi's gaming legends**
