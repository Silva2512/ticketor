# Ticketor — Cinema Ticket Booking UI

A modern, responsive cinema ticket booking web interface built with clean **HTML, CSS, and Vanilla JavaScript**, featuring a dark cinema aesthetic, interactive movie carousels, a dynamic movie details view, and mobile-first navigation.

## Features

- **Responsive Floating Navbar** — Desktop layout matching the design system, inline expandable search panel, and animated mobile hamburger drawer (`<= 960px`).
- **Hero & Special Offers** — Full-bleed dark gradient hero section, CTA buttons, key platform stats (`500+` movies, `150+` locations, `1M+` customers), and promotional offer banner.
- **Interactive Movie Carousels** — Horizontal smooth-scrolling rails (*Currently In Cinemas* and *Top 10 Movies This Week*) with hover actions and prev/next navigation controls.
- **Movie Details Page (`movie-details.html`)** — Dynamically loads movie info via query params (`?movie=f1`, `revoir`, `limonov`, `tuche`), trailer preview modal, favorites toggle, 5-column cast showcase, sentiment score breakdown bars, filterable user reviews tabs, and *Load more reviews*.
- **Festivals, App Promo, Testimonials & FAQ** — 2-column special event cards, streaming partner strip, mobile app download section, 3-column customer review grid, interactive FAQ accordion, and newsletter signup with live validation.
- **100% Local Assets** — All 42 images and SVGs are stored locally inside `assets/` with relative paths, ready for instant static hosting (GitHub Pages, Netlify, Vercel).

## Project Structure

```text
ticketor/
├── index.html          # Main landing page
├── style.css           # Shared design system, navbar, landing page & footer styles
├── script.js           # Navbar toggle, search panel, carousels, FAQ & newsletter logic
├── movie-details.html  # Movie details page
├── movie-details.css   # Movie details layout & responsive styles
├── movie-details.js    # Dynamic movie data, cast, reviews filter & trailer modal
└── assets/             # Local images and SVG icons (42 files)
```

## Live Preview

https://silva2512.github.io/ticketor/

## Built With

- HTML5 (Semantic markup & accessible controls)
- CSS3 (Custom properties, Flexbox, CSS Grid, responsive breakpoints)
- Vanilla JavaScript (ES6+)
- Google Fonts (`Manrope` & `Inter`)

## License

UI design inspired by the Ticketor cinema booking community concept.
