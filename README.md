# NovaTech Solutions

[![Next.js 15](https://img.shields.io/badge/Next.js-15_App_Router-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.0-0055FF?style=for-the-badge&logo=framer)](https://www.framer.com/motion/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

> A production-quality, award-level B2B software agency portfolio website built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

---

## 🌟 Preview

![NovaTech Solutions Hero](public/portfolio/hero.png)

---

## 🚀 Features

- 💎 **Awwwards-Grade UI/UX**: Designed inspired by industry leaders (Stripe, Linear, Vercel, Apple, Notion).
- ⚡ **13 High-Converting Sections**:
  1. **Hero**: Animated CSS dashboard illustration, floating metrics badges, scroll-triggered counter stats, trusted client logos.
  2. **Services**: 6 practice area cards with dynamic gradient borders, hover-lift physics, and detailed feature lists.
  3. **Process**: 4-phase interactive timeline with desktop connecting gradient line and phase deliverables.
  4. **Technologies**: Filterable interactive tech stack grid with smooth category tab transitions.
  5. **About**: Company history, Mission/Vision/Values cards, and alternating timeline.
  6. **Why Choose Us**: High-impact performance metrics with animated counters and 6 feature cards.
  7. **Portfolio**: 6 client project cards featuring custom CSS mockup previews.
  8. **Case Studies**: 3 expandable case studies with Challenge, Solution, Result breakdown and KPI metrics grids.
  9. **Testimonials**: Paginated 3-column client review cards with smooth slide transitions and dot controls.
  10. **Pricing**: 3-tier project plans with highlighted popular tier and feature breakdowns.
  11. **FAQ**: Accessible 2-column accordion with animated height expand/collapse.
  12. **Contact**: Full interactive form with loading states, success screen, custom CSS map, and direct details.
  13. **CTA**: Pre-footer banner with dark gradient background, glowing ambient orbs, and dual action triggers.
- 🎨 **Design System**: Built on modern CSS variables, `@theme` tokens, glassmorphic surfaces, and custom mask-image gradient borders.
- 🎭 **Framer Motion Animations**:
  - `useInView` scroll-triggered entrance reveals on every section.
  - Custom spring physics (`stiffness: 400, damping: 25`).
  - AnimatePresence popLayout transitions for category filtering and pagination.
  - Navbar scroll-hide / scroll-show behavior.
- ♿ **100% WCAG 2.1 AA Accessible**: Full keyboard navigation, semantic HTML landmarks, screen-reader aria attributes, and `focus-visible` outline rings.
- 📱 **Fully Responsive**: Optimized layout breakpoints for Mobile (375px+), Tablet (768px+), Laptop (1024px+), and Desktop (1440px+).

---

## 🛠️ Tech Stack

| Domain | Technology | Description |
|--------|------------|-------------|
| **Framework** | Next.js 15 (App Router) | Server-side rendering, static page generation, Turbopack |
| **Language** | TypeScript 5 | Strict type checking and interface contracts |
| **Styling** | Tailwind CSS v4 | Utility-first CSS engine with custom `@theme` configuration |
| **Animations** | Framer Motion | Smooth layout animations, gesture controls, and scroll triggers |
| **Icons** | Lucide React + Custom SVGs | Modern iconography system |
| **Typography** | Inter (Google Fonts) | Optimized font loading via `next/font/google` |
| **Utilities** | clsx & tailwind-merge | Performant class string composition |

---

## 📐 Architecture & Design Principles

The application is structured following clean component-driven development practices:

- **Single Source of Truth**: All marketing copy, portfolio items, testimonials, pricing plans, and tech stack definitions reside in `@/lib/data/index.ts` with strict TypeScript typing.
- **Component Decoupling**: UI primitives (`Button`, `Badge`, `SectionHeader`, `AnimatedCounter`) are completely decoupled from business domain logic.
- **CSS-Driven Visuals**: Web app mockups, maps, charts, and background glows are constructed purely using modern CSS & SVG, eliminating external heavy image assets.
- **Performance First**: Zero layout shifts (CLS = 0), passive scroll listeners, and tree-shaken imports.

---

## 📁 Folder Structure

```
novatech-solutions/
├── .github/                      # Issue & PR templates, guidelines
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   ├── CODE_OF_CONDUCT.md
│   ├── CONTRIBUTING.md
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── SECURITY.md
├── public/                       # Static assets and portfolio previews
│   └── portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css           # Global tokens, keyframes & Tailwind imports
│   │   ├── layout.tsx            # Root layout, SEO metadata & font setup
│   │   └── page.tsx              # Main page composing all 13 sections
│   ├── components/
│   │   ├── layout/               # Header, Navbar & Footer
│   │   │   ├── Footer.tsx
│   │   │   └── Navbar.tsx
│   │   ├── sections/             # Page sections
│   │   │   ├── About.tsx
│   │   │   ├── CaseStudies.tsx
│   │   │   ├── Contact.tsx
│   │   │   ├── CTA.tsx
│   │   │   ├── FAQ.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── Portfolio.tsx
│   │   │   ├── Pricing.tsx
│   │   │   ├── Process.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── Technologies.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   └── WhyChooseUs.tsx
│   │   └── ui/                   # Reusable UI primitives
│   │       ├── AnimatedCounter.tsx
│   │       ├── Badge.tsx
│   │       ├── Button.tsx
│   │       └── SectionHeader.tsx
│   └── lib/
│       ├── data/
│       │   └── index.ts          # Central data model and content
│       └── utils.ts              # Helper utility functions & bezier constants
├── .env.example                  # Environment template
├── .gitignore                    # Git ignore rules
├── CHANGELOG.md                  # Project version history
├── LICENSE                       # MIT License
├── next.config.ts                # Next.js configuration
├── package.json                  # Dependencies and scripts
├── README.md                     # Project documentation
└── tsconfig.json                 # TypeScript compiler configuration
```

---

## 💻 Getting Started

### Prerequisites

- **Node.js**: `v18.17.0` or higher
- **npm**: `v9.0.0` or higher

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/novatech-hq/novatech-solutions.git
   cd novatech-solutions
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   ```

### Development

Start the development server with Turbopack:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

Validate TypeScript, linting, and generate static pages:

```bash
# Type check and lint
npm run lint

# Build for production
npm run build

# Start production server
npm run start
```

---

## ⚡ Performance & Quality Targets

- **Performance**: 98+
- **Accessibility**: 100
- **Best Practices**: 100
- **SEO**: 100

---

## 📸 Screenshots

| Section | Preview |
|---------|---------|
| **Hero & Navigation** | ![Hero](public/portfolio/hero.png) |
| **Services Grid** | ![Services](public/portfolio/services.png) |
| **Portfolio & Mockups** | ![Portfolio](public/portfolio/portfolio.png) |
| **Transparent Pricing** | ![Pricing](public/portfolio/pricing.png) |
| **Contact & Map** | ![Contact](public/portfolio/contact.png) |

---

## 🔮 Future Improvements

- [ ] Internationalization (i18n) support for multi-language agencies.
- [ ] Blog / Insights section powered by MDX or Headless CMS.
- [ ] Live Chat widget integration.
- [ ] Interactive 3D WebGL hero element (Three.js / React Three Fiber).

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.

---

## 👨‍💻 Author

**NovaTech Solutions Team**
- Website: [https://novatech.solutions](https://novatech.solutions)
- Email: hello@novatech.solutions
- Location: San Francisco, CA
