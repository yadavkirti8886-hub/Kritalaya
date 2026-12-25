# CHANGELOG

## [1.0.0] — 2026-12-25 — KRITALAYA Homepage V1

### Added
- Express.js server (`server.js`) on port 3000 with EJS templating
- Homepage (`views/index.ejs`) with all ten sections in the specified order:
  1. Announcement bar
  2. Sticky header with responsive mobile navigation
  3. Hero section
  4. Shop by Craft (three category cards)
  5. New from the Workshops (three product cards)
  6. Promise Strip
  7. Craft Story Teaser
  8. Trust Bar
  9. Social Strip
  10. Footer with dynamic copyright year
- Placeholder page template (`views/placeholder.ejs`) for all future milestone routes
- 404 handler using the placeholder template
- Plain CSS (`public/css/styles.css`) with mandatory brand colour variables
- In-memory category and product data passed from `server.js`
- Indian Rupee (INR) currency formatting via `Intl.NumberFormat`
- Graceful missing-image placeholders (no broken-image icons)
- `package.json` with express, ejs and nodemon only
- `README.md` and `CHANGELOG.md`

### Notes
- `public/images/` is intentionally empty; images are supplied later
- Placeholder routes are static and will be implemented in future milestones
- No database, authentication, cart, checkout or payment functionality in V1
