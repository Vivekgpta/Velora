# Velora Cafe & Restaurant — React Version

A React (Vite) rebuild of the Velora rooftop restaurant landing page. Fully responsive, component-based.

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

This creates a `dist/` folder you can deploy to Netlify, Vercel, GitHub Pages, etc.

## Project structure

```
velora-react/
├── index.html          # Vite HTML entry (fonts + root div)
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx         # React root render
    ├── App.jsx          # All page sections as components
    ├── App.css           # All styling (design tokens as CSS variables)
    └── data.js          # Menu items, gallery images, testimonials, marquee text
```

## Things to customize before going live

- **`src/data.js`** — swap in your real menu items, prices, gallery photos, and reviews.
- **`src/App.jsx`** — update the phone number, email, and address in the `Reserve` and `Footer` components.
- **`WHATSAPP_NUMBER`** in `src/data.js` — replace with your real WhatsApp number (country code + number, no `+` or spaces) so the reservation form and floating button work correctly.
- **Images** — currently pulled from Unsplash; replace with your own restaurant's photography for authenticity.
- **Fonts** — `Cormorant Garamond` (display) and `Jost` (body) are loaded via Google Fonts in `index.html`.
# velora
