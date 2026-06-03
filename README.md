# Domentum — React Landing Page

A pixel-faithful React implementation of the Domentum Figma design.

## Tech Stack
- React 18 + Vite
- Pure CSS (no framework) — CSS custom properties for design tokens
- Google Fonts: Playfair Display (display) + DM Sans (body)

## Project Structure
```
src/
  App.jsx
  main.jsx
  styles/
    globals.css          ← design tokens & resets
  components/
    Navbar.jsx / .css    ← sticky nav, mobile burger menu
    Hero.jsx / .css      ← full-screen hero, floating cards
    AboutSection.jsx/.css← "Tomorrow better than today"
    HelpSection.jsx/.css ← "See how we can help you progress"
    OfferSection.jsx/.css← 6-service grid
    TestimonialsSection  ← auto-rotating testimonials carousel
    NewsletterSection    ← mint green CTA + subscribe form
    Footer.jsx / .css    ← dark 5-col footer
```

## Running Locally
```bash
npm install
npm run dev
```

## Deploy to Vercel
```bash
# Option A — Vercel CLI
npm i -g vercel
vercel

# Option B — GitHub
# 1. Push this folder to a GitHub repo
# 2. Go to vercel.com → New Project → Import repo
# 3. Vercel auto-detects Vite — click Deploy
```

## Sections Implemented
1. **Navbar** — fixed, transparent → frosted glass on scroll, mobile hamburger menu
2. **Hero** — headline with highlight, CTA buttons, avatar social proof, floating stat cards, decorative shapes
3. **About** — "Tomorrow should be better than today" with outlined image frame
4. **Help/Progress** — stats strip, triangle decorations
5. **Services** — 6-item bordered grid "What we can offer you"
6. **Testimonials** — auto-rotating carousel with side avatars
7. **Newsletter** — mint green section with bordered heading, email subscribe
8. **Footer** — dark 5-column layout

## Responsive Breakpoints
- Desktop: 1200px+
- Tablet: 768–900px  
- Mobile: < 768px
