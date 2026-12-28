# VISION 2027 – Your Future, Your Story

**Dream it. Design it. Make it happen.**

VISION 2027 is a premium, interactive digital vision board. You choose the life areas that matter, describe your goals, then design a board with photographs, captions, goal cards and quotes, and export it for Instagram, LinkedIn, your phone or your desktop.

It runs entirely in the browser: no backend, no accounts, no tracking.

**Live demo:** https://surajrawani1919.github.io/vision-2027/

---

## Quick start

Requirements: **Node.js 20.19+** (developed on Node 24) and npm.

```bash
npm install      # install dependencies
npm run dev      # start the dev server → http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build → http://localhost:4173
```

The build uses relative paths and hash-based routing, so `dist/` can be hosted on any static host (Netlify, Vercel, GitHub Pages, S3) or a sub-folder with no server configuration.

### Deploying to GitHub Pages

```bash
npm run deploy   # builds, then publishes dist/ to the gh-pages branch
```

GitHub Pages serves the `gh-pages` branch at the live demo URL above; updates appear about a minute after deploying.

## Tech stack

| Technology | Purpose |
| --- | --- |
| React 19 + Vite 8 | Application frontend and build |
| TypeScript | Type safety |
| Tailwind CSS 4 | Styling and design tokens |
| Framer Motion | Page transitions, reveals, micro-interactions |
| dnd-kit | Drag and drop in the editor *(Milestone 3)* |
| Zustand | Application state *(Milestone 2)* |
| Lucide React | Icons |
| html-to-image | PNG / JPG / HTML export *(Milestone 4)* |
| LocalStorage + IndexedDB | Auto-save; uploaded photos in IndexedDB *(Milestone 4)* |
| Fontsource | Self-hosted fonts, so exported images embed them |

## Project structure

```
vision-2027/
├── public/
│   ├── favicon.svg
│   └── images/stock/          # bundled photo library (WebP) + thumbs/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── StagePlaceholder.tsx
│   │   ├── board/ExampleBoard.tsx   # theme-aware board renderer
│   │   ├── landing/                 # Hero, CollageWall, HowItWorks, StudioFeatures,
│   │   │                            # MiniCanvasDemo, ThemeShowcase, Gallery, FinalCta
│   │   └── ui/                      # Button, Dialog, Logo, Reveal, SectionHeading
│   ├── data/                  # categories, themes, formats, stock images, example boards
│   ├── hooks/                 # useHashRoute (router), useMediaQuery
│   ├── pages/                 # Home, GoalSelection, GoalDetails, Editor, Preview, NotFound
│   ├── store/                 # Zustand store (Milestone 2)
│   ├── types/vision.ts        # shared domain types
│   ├── utils/                 # assets, cn
│   ├── App.tsx                # routes + page transitions
│   ├── main.tsx               # entry, font imports
│   └── index.css              # Tailwind + design tokens
├── package.json
└── README.md
```

### Routes

| Hash | Page |
| --- | --- |
| `#/` | Landing page |
| `#/goals` | Goal selection |
| `#/details` | Goal details |
| `#/editor` | Vision board editor |
| `#/preview` | Clean preview |
| `#how-it-works`, `#themes`, `#inspiration`… | Landing page sections |

## Design system

- **Palette:** deep black `#101010`, charcoal `#191919`, luxury gold `#D4AF37`, ivory and warm beige text.
- **Type:** Playfair Display (serif headings) with Inter (body).
- **Board themes:** Luxury Black & Gold, Minimalist White & Beige, Colorful Scrapbook, Modern Futuristic, Warm Editorial. Each theme has its own fonts, colours, card style (overlay, stacked or polaroid), radius and shadow.
- **Resolution-independent boards:** every board length is in `cqmin` (1% of the board's shorter side), so a board renders identically as a thumbnail, in the editor and in a 4K export.

## Roadmap

- [x] **Milestone 1:** project setup, design system, routing, landing page (hero collage, how it works, studio features, live theme switcher, example gallery with lightbox, footer)
- [ ] **Milestone 2:** goal selection (8 categories + custom), goal details, editor layout, image uploader
- [ ] **Milestone 3:** drag and drop, resizing, overlap avoidance, text and board customization, themes, quotes, decorations
- [ ] **Milestone 4:** auto-save (LocalStorage + IndexedDB), preview mode, PNG/JPG/HTML export in 4:5, 9:16 and 16:9
- [ ] **Milestone 5:** full testing pass, accessibility and responsive polish, AI image integration (optional, bring-your-own endpoint)

## Accessibility

Semantic landmarks and headings, a skip link, visible focus rings, a keyboard-operable theme picker (arrow keys), a focus-trapped lightbox (Escape to close, ← → to browse), and `prefers-reduced-motion` support throughout.

## Image credits

- Category photos for Career, Finance, Fitness, Travel, Learning and Family were supplied by the project author.
- All other photos come from [Unsplash](https://unsplash.com) and are used under the [Unsplash License](https://unsplash.com/license). The original photo id of each is recorded in `src/data/stockImages.ts` (`ref`), viewable at `https://images.unsplash.com/photo-<ref>`.
- Fonts: Playfair Display, Inter, Cormorant Garamond, Caveat, Space Grotesk and DM Serif Display via [Fontsource](https://fontsource.org), SIL Open Font License.
