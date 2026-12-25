# KRITALAYA — Homepage V1

KRITALAYA is an Indian handicrafts reselling brand: "The Art of Indian Craftsmanship."
Kṛta (made/handcrafted) + Ālaya (abode/home) = Abode of Handmade Creations.

This is the first working version of the KRITALAYA website homepage — a server-rendered
Express.js application using EJS templates and plain CSS. No database, no frontend
framework, no build tools.

## Technology stack

- Runtime: Node.js
- Backend: Express.js
- Template engine: EJS
- Frontend: HTML5
- Styling: Plain CSS
- Data: in-memory JavaScript arrays (no database)

## Project structure

```
kritalaya/
├── package.json
├── server.js
├── README.md
├── CHANGELOG.md
├── server.log
├── views/
│   ├── index.ejs          # Homepage (all ten sections)
│   └── placeholder.ejs    # Future milestone placeholder pages + 404
└── public/
    ├── css/
    │   └── styles.css     # All styling (brand CSS variables)
    └── images/            # Intentionally empty — images supplied later
```

## Getting started

### 1. Install dependencies

```bash
npm install
```

This installs exactly the packages listed in `package.json` (express, ejs, nodemon).
No additional packages are installed.

### 2. Run the server

Production:

```bash
npm start
```

Development (auto-restart on file changes):

```bash
npm run dev
```

### 3. Open the homepage

```text
http://localhost:3000
```

The server binds to `localhost` on port `3000`.

## Homepage (ten sections, in order)

1. Announcement bar — "Free shipping above ₹999 · Prepaid orders ship faster"
2. Sticky header — KRITALAYA logo, navigation, Contact and Cart
3. Hero — two-column editorial with "Handmade, not mass-made."
4. Shop by Craft — three category cards (Jewellery, Textiles, Home & Gifting)
5. New from the Workshops — three product cards (white background)
6. Promise Strip — four promises (indigo background)
7. Craft Story Teaser — "What is Meenakari?" (two-column editorial)
8. Trust Bar — three trust items (white background)
9. Social Strip — Instagram and WhatsApp links
10. Footer — brand, shop, help and company columns with dynamic year

## Routes

| Route | Page |
|-------|------|
| / | Homepage |
| /shop | Shop All (placeholder) |
| /collections/:slug | Collection (placeholder) |
| /products/:slug | Product (placeholder) |
| /about | About Kritalaya (placeholder) |
| /artisans | Our Artisans (placeholder) |
| /contact | Contact (placeholder) |
| /cart | Your Cart (placeholder) |
| /faq | FAQ (placeholder) |
| /stories/:slug | Craft Story (placeholder) |
| /track-order | Track Order (placeholder) |
| /shipping-policy | Shipping Policy (placeholder) |
| /returns-refunds | Returns & Refunds (placeholder) |
| /privacy-policy | Privacy Policy (placeholder) |
| /terms-and-conditions | Terms & Conditions (placeholder) |

All placeholder pages share the homepage styling, show their title, explain that the page
is part of a future development milestone, and link back to the homepage. A 404 handler
returns the same placeholder template.

## Missing images

The `public/images/` directory is intentionally empty. All image paths in the templates
point to `/images/*.jpg`. Since those files will be supplied later, each image frame uses
a graceful CSS placeholder (no broken-image icon). When the actual image files are added,
they display automatically — no code changes required.

## Future limitations (out of scope for V1)

- No database or persistence
- No authentication or user accounts
- No shopping cart operations, checkout or payment processing
- No inventory transactions
- No newsletter or order storage
- Placeholder pages are static and will be replaced in future milestones

## Brand colours

| Variable | HEX |
|----------|-----|
| --ivory | #F9F6F1 |
| --terracotta | #C46D65 |
| --indigo | #1B365D |
| --gold | #C89D3C |
| --ink | #1A1A1A |
| --border | #E6DFD5 |

## License

Private.
