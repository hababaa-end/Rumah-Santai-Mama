<div align="center">
  <img src="./public/images/logo-rsm.png" alt="Rumah Santai Mama Logo" width="110" />

  <h1>Rumah Santai Mama (RSM)</h1>
  <p><strong>Contemporary Warm Nusantara Bistro — Editorial Website, WhatsApp Ordering & Table Reservation</strong></p>

  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=181615" alt="React" />
    <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Framer_Motion-15-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
    <img src="https://img.shields.io/badge/React_Router-7-CA4245?style=flat-square&logo=reactrouter&logoColor=white" alt="React Router" />
  </p>
</div>

---

## Overview

**Rumah Santai Mama (RSM)** is a modern editorial restaurant website built for a warm Nusantara family bistro in Baron, Nganjuk. Originally designed as a UI/UX final project, this web application brings the concept to life with smooth motion choreography, authentic dish & venue photography, persistent cart state, promo validation, and zero-friction **WhatsApp ordering & table reservation** (no login required).

## Key Features

### 1. Editorial Landing Page (`/`)
- **Asymmetric Editorial Hero** with `Playfair Display` headlines, subtle scroll parallax, and dual CTAs (`Order Now` & `Reserve a Table`).
- **Kinetic Marquee Strip** showcasing signature Indonesian dishes separated by gold accents (`prefers-reduced-motion` aware).
- **Bento Grid (Our Story & Space Observation)** combining heritage storytelling, opening hours, hospitality pillars, and pavilion/acoustic stage highlights.
- **Signature Dishes Spotlight** featuring 4 curated dishes (`Rawon Sapi`, `Nasi Goreng`, `Ayam Geprek`, `Chicken Steak`) linked directly to ordering.
- **Asymmetric Ambience Gallery** displaying 6 curated interior, live-music, and culinary frames.
- **Architectural Contact & Location (`#contact`)** with stylized Baron, Nganjuk map preview, Google Maps link, opening hours, and direct WhatsApp chat.

### 2. Interactive Menu & WhatsApp Ordering (`/order`)
- **Sticky Search & Category Filter** with Framer Motion `layoutId` tabs (`All`, `Makanan`, `Minuman`) and live keyword search across 14 menu items.
- **Morphing Action Controls** where the `Add` button transitions into an inline `[- qty +]` stepper.
- **Spring Slide-Over Cart Drawer** accessible from any page with `localStorage` persistence (`rsm_cart_v1` & `rsm_promo_v1`).
- **Live Promo Code Engine**:
  - `SANTAI10` — 10% off (no minimum order)
  - `MAMA15` — 15% off (minimum order `Rp 100.000`, dynamically re-validated when cart items change)
- **Structured WhatsApp Checkout** generating a clean Bahasa Indonesia order summary with customer name, order type (`Dine-in`, `Takeaway`, `Delivery`), itemized totals, promo discount, and notes.

### 3. Table Reservation (`/reservation`)
- **Split Editorial Layout** with hospitality introduction, table visual, opening hours, and instant WhatsApp confirmation note.
- **Smart Reservation Form** with Full Name, Phone/WhatsApp, Date picker (blocks past dates), dynamic Time Slot pills (Weekday vs. Weekend `21:00` schedule), Guest Count stepper (`1–20`), and Special Requests.
- **Client-Side Validation** with clear inline feedback and one-click structured WhatsApp booking.

---

## Design System

| Token | Value | Usage |
| :--- | :--- | :--- |
| **Primary Maroon** | `#8B1E1E` *(hover `#6E1616`)* | Primary CTAs, active tabs, accents |
| **Warm Cream** | `#FAF6F0` | Main page canvas |
| **Pure Surface** | `#FFFFFF` | Cards, forms, cart drawer surfaces |
| **Warm Gold** | `#C99A49` | Eyebrow labels, editorial rules, marquee dots |
| **Deep Espresso** | `#181615` | Headings, marquee band, architectural footer |
| **Muted Text** | `#5C5552` | Body copy and secondary metadata |

- **Typography**: `Playfair Display` (editorial serif headings) + `Plus Jakarta Sans` (clean UI & body copy), with `tabular-nums` for all IDR pricing.
- **Resilient Media**: `<EditorialMedia />` renders authentic photos from `public/images/` and automatically falls back to `<EditorialPlaceholder />` (custom cream/maroon/gold SVG artwork) if any image path is omitted or fails to load.

---

## Project Structure

```text
rumah-santai-mama/
├── public/
│   └── images/
│       ├── logo-rsm.png            # Cleaned circular RSM emblem
│       ├── editorial/              # Hero, dining hall, acoustic stage & gallery photos
│       └── menu/                   # 14 Indonesian food & beverage photos
├── src/
│   ├── components/
│   │   ├── CartDrawer.jsx          # Spring slide-over cart, promo codes & WA checkout
│   │   ├── EditorialMedia.jsx      # Image wrapper with automatic SVG fallback
│   │   ├── EditorialPlaceholder.jsx# Reusable custom SVG editorial artwork
│   │   ├── FooterContact.jsx       # Architectural #contact footer & SVG map
│   │   └── Navbar.jsx              # Glassmorphic sticky nav, layoutId & mobile drawer
│   ├── config/
│   │   └── siteConfig.js           # Central WhatsApp, address, hours, promos & media
│   ├── context/
│   │   └── CartContext.jsx         # Cart & promo state with localStorage persistence
│   ├── data/
│   │   └── menuData.js             # 14 menu items (IDR prices & English descriptions)
│   ├── pages/
│   │   ├── HomePage.jsx            # Landing page (/)
│   │   ├── OrderPage.jsx           # Menu & ordering page (/order)
│   │   └── ReservationPage.jsx     # Table booking page (/reservation)
│   ├── utils/
│   │   └── formatters.js           # IDR formatter & WhatsApp message builders
│   ├── App.jsx                     # Router, MotionConfig & page transitions
│   ├── index.css                   # Tailwind v4 theme tokens & marquee keyframes
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites
- Node.js `18+` (tested on Node `26`)
- npm `9+`

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/rumah-santai-mama.git
cd rumah-santai-mama

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Runs the local development server with HMR |
| `npm run lint` | Runs ESLint across all JavaScript/JSX files |
| `npm run build` | Builds the optimized production bundle into `dist/` |
| `npm run preview` | Serves the production `dist/` build locally |

---

## Easy Customization

- **Update WhatsApp number, address, opening hours, promos, or gallery photos** in [`src/config/siteConfig.js`](./src/config/siteConfig.js).
- **Add, edit, or reprice menu items** in [`src/data/menuData.js`](./src/data/menuData.js).

---

## Deployment Notes

- **Vercel / Netlify**: Connect the GitHub repository directly (`Build command: npm run build`, `Output directory: dist`).
- **GitHub Pages**: If deploying to a project subpath (`https://<username>.github.io/<repo-name>/`), set `base: '/<repo-name>/'` in `vite.config.js` and prefix public image paths or use `HashRouter` / a `404.html` SPA fallback so direct reloads on `/order` and `/reservation` resolve cleanly.

---

<div align="center">
  <sub>Crafted for <strong>Rumah Santai Mama</strong> — Baron, Nganjuk, East Java.</sub>
</div>
