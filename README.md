# Celo Restaurant – Premium Turkish Grill & Kebab

Static restaurant website for **Celo Restaurant**, Beylikdüzü, Istanbul.  
Turkish Grill & Kebab, dark theme, gold and deep red accents. Turkish primary, optional English.

## Tech Stack

- **HTML5** (semantic, SEO-friendly)
- **CSS3** (custom properties, responsive, no framework)
- **Vanilla JavaScript** (no React, no frameworks)

## Pages

| Page       | File        | Description                          |
|-----------|-------------|--------------------------------------|
| Ana Sayfa | `index.html`| Hero, philosophy, featured dishes, reviews, gallery, CTA, footer |
| Menü      | `menu.html` | Izgaralar, Kebaplar, Dürümler, Çorbalar, Tatlılar with prices & portions |
| Hakkımızda| `about.html`| Restaurant story, hospitality, multilingual, family atmosphere |
| İletişim  | `contact.html` | Map, hours, reservation form, WhatsApp |

## Features

- **Sticky navbar** with mobile hamburger menu
- **Language switcher** (TR / EN) – persists in `localStorage`
- **Smooth scroll** for anchor links and scroll-triggered reveal
- **Reviews slider** with dots and auto-advance (4.7 rating highlight)
- **Menu category filter** (Izgaralar, Kebaplar, etc.) on menu page
- **Reservation form** (submit feedback, no backend – hook your own)
- **WhatsApp** floating button (replace `90212XXXXXXXX` with real number)
- **Schema.org** JSON-LD: Restaurant, LocalBusiness, AggregateRating 4.7
- **SEO**: meta description, keywords, canonical, semantic HTML
- **Lazy loading** support for images with `data-src`
- **Responsive** and mobile-friendly

## Setup

1. Replace placeholder data:
   - **WhatsApp**: all `https://wa.me/90212XXXXXXXX` → your number (e.g. `902121234567`)
   - **Telephone** in Schema (index.html): `+90-212-XXX-XXXX`
   - **Address**: update “Örnek Mah. Örnek Sok.” and Google Maps embed in `contact.html` with real address/embed URL
   - **Instagram**: `https://www.instagram.com/celorestaurant` → your handle

2. (Optional) **Hero image**:  
   The hero uses an Unsplash image by default. To use your own:
   - Add `images/hero-grill.jpg` and in `css/styles.css` set:
     - `.hero` and `.page-hero` `background` to `url('../images/hero-grill.jpg')` (or your path).

3. Open `index.html` in a browser or serve the folder with any static server (e.g. `npx serve .`).

## File Structure

```
celo restaurant/
├── index.html
├── menu.html
├── about.html
├── contact.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── script.js
└── images/          (optional – for local hero/other images)
```

## SEO Keywords (focused)

- İstanbul Izgara Restoranı
- Beylikdüzü En İyi Kebap
- Lahmacun İstanbul
- Aile Restoranı İstanbul

## License

Use for Celo Restaurant. Replace placeholders (phone, address, WhatsApp, Instagram, images) before going live.
