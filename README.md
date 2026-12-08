# Tuulsi The Wedding House — Amreli

Official web storefront and rental booking application for **Tuulsi The Wedding House** (`@tuulsi_the_wedding_house`) in **Amreli, Gujarat** — offering premium men's and kids' wedding outfits on rent with custom in-store fitting and an AI Wedding Stylist.

## Features

- **Curated Men & Kids Rental Catalog**: Browse Sherwanis, Indo-Westerns, Jodhpuris, Koti-Kurtas, Blazers, and Kids Royal Wear with audience tabs (`All Wear`, `Men`, `Kids`), style filters, keyword search, and price sorting.
- **Interactive Outfit Configurator**: Select chest or kids age sizing, wedding function date, rental duration (`3 Days Std` or `5 Days Ext`), and optional Royal Accessories kits (Safa, Kalgi, Pearl Mala, Stole, Brooch) with live rental and refundable security deposit calculations.
- **Rental Bag & Amreli Trial Booking**: Shortlist outfits across sessions via `localStorage`, validate customer details (name, 10-digit Indian mobile number, city, preferred fitting date), generate a booking reference (`TWH-YYYY-XXXX`), and launch a pre-filled WhatsApp summary to the studio.
- **AI Wedding Stylist (`/api/stylist`)**: Server-side multi-function styling concierge powered by Gemini (`gemini-4-carbon` with `ThinkingLevel.HIGH`) that maps wedding briefs directly to rentable garments in the catalog.
- **Boutique Information & Process**: Clear four-step rental workflow alongside Amreli studio hours, phone/WhatsApp, and Instagram lookbook links.

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Vite, Lucide Icons
- **Backend**: Express (`server.ts`) mounting Vite middleware in development and serving static builds in production
- **AI Integration**: `@google/genai` SDK (server-side only)
- **Testing**: Node built-in test runner (`node:test`) via `tsx`

## Project Structure

```text
.
├── index.html                        # HTML entry point & Google Fonts
├── server.ts                         # Express server, Vite middleware, and /api/stylist route
├── src/
│   ├── App.tsx                       # Main storefront state & localStorage persistence
│   ├── index.css                     # Tailwind v4 theme palette & typography tokens
│   ├── data/
│   │   └── catalog.ts                # Store metadata and curated Men & Kids rental archive
│   ├── utils/
│   │   ├── rentalLogic.ts            # Pure filtering, pricing, validation, and WhatsApp helpers
│   │   └── rentalLogic.test.ts       # Unit tests for rental business logic
│   └── components/
│       ├── Header.tsx                # Sticky 3-zone top bar & mobile menu
│       ├── Hero.tsx                  # Split editorial hero & featured sherwani showcase
│       ├── CollectionSection.tsx     # Filterable, searchable 3-column rental grid
│       ├── OutfitDetailModal.tsx     # Size, date, duration & accessories configurator
│       ├── RentalProcessSection.tsx  # 4-step rental guide & Amreli studio card
│       ├── StylistSection.tsx        # AI Wedding Stylist brief form & lookbook output
│       ├── RentalBagDrawer.tsx       # Slide-over shortlist, booking form & receipt view
│       ├── SafeImage.tsx             # Resilient image wrapper with editorial fallback
│       └── Footer.tsx                # Quick-filter links & studio contact details
└── .env.example                      # Required environment variable template
```

## Environment Variables

Copy `.env.example` to `.env` for local development:

```bash
GEMINI_API_KEY="MY_GEMINI_API_KEY"
APP_URL="http://localhost:3000"
```

> **Note**: The AI Wedding Stylist uses `gemini-4-carbon`, which requires a billing-enabled Gemini API key configured in your environment or **Settings > Secrets**. All storefront browsing, filtering, configurator pricing, and Amreli fitting reservations work independently without an API key.

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server** (runs Express + Vite on port `3000`)

   ```bash
   npm run dev
   ```

3. **Run unit tests**

   ```bash
   npx tsx --test src/utils/rentalLogic.test.ts
   ```

4. **Typecheck & build for production**

   ```bash
   npm run lint
   npm run build
   ```

5. **Run the production server**

   ```bash
   NODE_ENV=production npm start
   ```

## Deploy to Cloudflare Workers

Target Worker URL: `https://tuulsi-the-wedding-house-amreli.daqviro97.workers.dev`

`wrangler.jsonc` and `worker/index.ts` are preconfigured to serve the built Vite SPA (`dist/`) via Cloudflare Workers Static Assets and handle `/api/health` and `/api/stylist` at the edge.

1. **Authenticate Wrangler** (one-time)

   ```bash
   npx wrangler login
   ```

2. **Set your Gemini API key secret** (optional, enables the AI Wedding Stylist)

   ```bash
   npx wrangler secret put GEMINI_API_KEY
   ```

3. **Build and deploy**

   ```bash
   npm run deploy:cf
   ```

## API Endpoints

| Method | Path | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Returns service health status and store name. |
| `POST` | `/api/stylist` | Accepts a wedding brief (`wearerRole`, `functions`, `partnerPalette`, `budgetPerOutfit`, `notes`) and returns a structured styling plan mapped to catalog outfit IDs. |

## Studio Contact

- **Store**: Tuulsi The Wedding House, Amreli, Gujarat
- **Phone / WhatsApp**: `+91 63570 16751`
- **Instagram**: [@tuulsi_the_wedding_house](https://www.instagram.com/tuulsi_the_wedding_house/)
- **Hours**: 10:30 AM – 8:30 PM · Open All Days
