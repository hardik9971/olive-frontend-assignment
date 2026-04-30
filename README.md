# 🫒 Olive — Landing Page

A pixel-perfect recreation of the **Olive Food Scanner app** homepage, built as a production-quality frontend project using modern tooling and premium design standards.

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwind-css)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer-Motion-0055FF?logo=framer)](https://www.framer.com/motion)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org)

---

## 🎯 Project Description

This landing page showcases the **Olive Food Scanner** — a mobile app that helps families identify harmful ingredients in grocery products. The UI is designed for maximum visual impact with smooth animations, a clean green palette, and a realistic phone mockup.

---

## ⚙️ Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 14** (App Router) | Framework with file-based routing |
| **Tailwind CSS v4** | Utility-first styling |
| **Framer Motion** | Smooth, spring-based animations |
| **TypeScript** | Type safety across all components |
| **Inter** (Google Fonts) | Premium typography |

---

## ✨ Features

- 🧭 **Sticky Navbar** — Slides in from top with blur backdrop, mobile hamburger menu
- 🦸 **Hero Section** — Staggered fade-up animations, animated underline on headline
- 📊 **Social Proof Row** — Stacked avatar circles with trust tagline
- 📱 **Phone Mockup** — Realistic phone with notch, status bar, product card, AI analysis, and decorative side cards
- 🎬 **Framer Motion Animations** — Entrance animations, hover micro-interactions
- 📐 **Fully Responsive** — Mobile, tablet, and desktop layouts
- 🎨 **Design System** — CSS variables for the Olive green palette

---

## 📂 Folder Structure

```
olive-landing/
├── app/
│   ├── layout.tsx        # Root layout + metadata + Inter font
│   ├── page.tsx          # Assembles all sections
│   └── globals.css       # CSS variables + base styles
├── components/
│   ├── Navbar.tsx        # Navigation with mobile menu
│   ├── Hero.tsx          # Hero section (text + CTA + stats)
│   ├── PhoneMockup.tsx   # Realistic phone UI card
│   ├── SocialProof.tsx   # Avatar stack + trust tagline
│   ├── Button.tsx        # Reusable animated button
│   └── Container.tsx     # Max-width layout wrapper
├── public/               # Static assets
├── tailwind.config.ts
├── next.config.ts
└── package.json
```

---

## 🚀 Setup & Run

### Prerequisites
- Node.js 18+
- npm / yarn / pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/olive-landing.git
cd olive-landing

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 🌐 Deployment

| Platform | Command |
|---|---|
| **Vercel** | `npx vercel deploy` |
| **Netlify** | Connect GitHub repo in dashboard |

**Live Demo**: `https://olive-landing.vercel.app` *(placeholder — deploy to activate)*

---

## 🎨 Color Palette

| Name | Hex | Usage |
|---|---|---|
| `olive-bg` | `#f2f5e8` | Page background |
| `olive-dark` | `#1a2e0d` | Primary text, CTA button |
| `olive-green` | `#2d5a1b` | Headings, accents |
| `olive-mid` | `#4a7c2f` | Hover states |
| `olive-light` | `#6fa840` | Decorative accents |
| `olive-muted` | `#6b7a5c` | Secondary text |
| `olive-border` | `#dde8c8` | Borders, dividers |

---

## 🏗️ Architecture Decisions

- **`"use client"` boundary** — Only interactive components use client-side rendering; layout and metadata stay server-rendered
- **CSS Variables** — Color tokens defined in `:root` for easy theming
- **Framer Motion** — Springs and ease curves chosen for a premium, non-generic feel
- **No `@apply` abuse** — Tailwind classes applied directly in JSX for readability

---

## 📄 License

MIT — Feel free to use as a template or portfolio piece.

---

> Built by a senior frontend engineer as a production-quality UI challenge.
