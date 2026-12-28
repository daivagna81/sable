# SABLE — Specialty Coffee E-Commerce Storefront

An independent specialty coffee e-commerce experience built around cinematic editorial art direction, restrained dark luxury, and a real-time WebGL coffee hero.

> *"An appreciation of the slower moments."*

## Highlights

- **Cinematic Art Direction**: Restrained dark palette — Obsidian (`#171513`), Espresso (`#30231D`), Roasted Brown (`#75513B`), Muted Caramel (`#C0A27E`), and Warm Ivory (`#E8DFD1`) — paired with self-hosted `Cormorant Garamond` and `DM Sans` typography.
- **Live WebGL GLSL Cinemagraph Hero**: Custom real-time fragment shader driving an organic, uneven coffee pour from the gooseneck kettle into the ceramic cup alongside intermittent curling steam constrained to the cup opening.
- **Original Visual Campaign**: Cohesive studio photography and packaging concepts created exclusively for SABLE across single origins, signature blends, tasting flights, stoneware vessels, and journal essays.
- **Complete E-Commerce Storefront (INR)**:
  - Product catalogue with URL-synced categories, live search, roast & brew filters, and sorting.
  - Editorial product dossiers with dynamic bag-size pricing (`250g`, `500g`, `1kg`), Whole Bean vs. Precision Ground selection (Espresso, AeroPress, Pour Over/V60, French Press/Cold Brew), sensory meters, and tabbed brewing recipes.
  - Interactive **Find Your Coffee** roast discovery tool filtering by roast intensity, brewing method, origin, and tasting notes.
  - Persistent Shopping Bag drawer & dedicated `/cart` page, Saved Rituals wishlist, Account preferences, newsletter signup, and local Order Archive with one-click reorder (`localStorage`).
  - Complete frontend checkout flow with Indian address validation, courier & Bengaluru Tasting Room pickup options, privilege code (`SABLE10`), and an explicitly separated **Simulated Payment Preview** (no real payment processing).
- **Editorial Content**: Long-form *Our Story* monograph (`/story`) and full magazine-style *Journal* reader (`/journal`, `/journal/:slug`) with shoppable pairings.

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite 6
- **Routing**: React Router v7
- **Styling**: Tailwind CSS v4 + custom design tokens
- **Animation & Graphics**: Framer Motion + custom WebGL GLSL shader
- **Fonts & Icons**: `@fontsource/cormorant-garamond`, `@fontsource/dm-sans` (SIL OFL), `lucide-react`

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build locally
npm run preview
```

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   └── images/              # Original SABLE photography & studio plates
├── src/
│   ├── components/          # Navbar, Footer, LiveCoffeeHeroCanvas, CartDrawer,
│   │                        # SearchOverlay, CoffeeDiscovery, EditorialProductTile
│   ├── context/             # StoreContext (persistent cart, wishlist, orders, profile)
│   ├── data/                # Product catalogue (INR) & Journal essays
│   ├── pages/               # Home, Shop, Product, Story, Journal, Cart, Checkout, Account
│   ├── types/               # TypeScript domain models
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Notes

- All payment actions inside `/checkout` are clearly labeled as a **Simulated Payment Preview** for frontend demonstration only; no live payment gateway is connected and no real financial credentials are processed.

## License

Released under the [MIT License](./LICENSE).
