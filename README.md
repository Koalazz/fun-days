# Fun Days — A Travel Journal

A personal travel blog with an interactive 3D globe and destination stories.
Each destination gets its own page with a hero image, a written story, and an optional media gallery (photos + videos).

---

## Quick Start

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Folder Structure

```
fun-days/
├── app/
│   ├── page.tsx                    # Home page (globe + destination cards)
│   └── destinations/[id]/page.tsx  # Individual destination page
├── components/
│   ├── globe/                      # 3D interactive globe
│   ├── highlights/                 # Destination cards on home page
│   ├── media/                      # MediaItem and MediaGallery components
│   └── ui/                         # Navbar, scroll indicator, etc.
├── data/
│   └── destinations.ts             # ← ALL destination content lives here
├── public/
│   ├── images/{city}/
│   │   └── hero.jpg                # Hero image shown in the card layout
│   └── media/{city}/
│       ├── photo-1.jpg             # Additional gallery photos
│       ├── photo-2.webp
│       └── walk.mp4                # Gallery videos
└── types/
    └── destination.ts              # TypeScript types for destination data
```

---

## How to Add a New Destination

### Step 1 — Add the destination data

Open `data/destinations.ts` and add a new entry to the `destinations` array.
Copy this template and fill in your details:

```typescript
{
  id: "city-YYYY-MM",              // e.g. "lisbon-2026-06" — must be unique
  name: "City Name",               // e.g. "Lisbon"
  country: "Country",              // e.g. "Portugal"
  coordinates: { lat: 38.7169, lng: -9.1399 },  // decimal lat/lng
  date: "YYYY.MM",                 // e.g. "2026.06"
  summary: "Your story here...",   // The main text shown on the destination page
  imagePath: "/images/city/hero.jpg",   // Path to the hero image (see Step 2)
  imageAlt: "Description of the hero image for screen readers",
  pinColor: "#c1440e",             // Hex color for the globe pin (optional)
},
```

### Step 2 — Add the hero image

1. Create the folder: `public/images/{city}/`
   - Use the same city name as in the `imagePath` field (e.g. `public/images/lisbon/`)
2. Add your main photo as `hero.jpg` (or `hero.webp`)
3. **Recommended specs:**
   - Size: 1600 × 1200 px (4:3 ratio)
   - Format: JPG or WebP
   - File size: under 500 KB

### Step 3 — Add gallery photos and videos (optional)

1. Create the folder: `public/media/{city}/`
2. Drop your photos and videos into that folder
3. In `data/destinations.ts`, add a `media` array to your destination:

```typescript
media: [
  {
    type: "image",
    src: "/media/lisbon/alfama.jpg",
    alt: "Colorful tiled buildings in the Alfama district",
    caption: "Alfama at golden hour",       // optional
  },
  {
    type: "video",
    src: "/media/lisbon/tram.mp4",
    alt: "Historic yellow tram climbing a steep Lisbon street",
    poster: "/media/lisbon/tram-poster.jpg", // optional — first frame screenshot
    caption: "Tram 28 doing its thing",     // optional
  },
],
```

**Recommended specs for gallery media:**

| Type | Format | Max size | Resolution |
|------|--------|----------|------------|
| Photo | JPG or WebP | 500 KB | 1600 × 1200 px |
| Video | MP4 (H.264) | 20 MB | 1080p max |

> **Tip for videos:** Use [HandBrake](https://handbrake.fr/) (free) to compress videos before adding them.
> Set the preset to "Fast 1080p30" and quality to RF 28 to get small files without noticeable quality loss.

---

## How to Edit an Existing Destination

Open `data/destinations.ts`, find the entry by `name` or `id`, and edit any field directly.

- To update the **story text**, change the `summary` field.
- To update the **hero image**, replace the file at `public/images/{city}/hero.jpg`.
- To add **more photos/videos**, add entries to the `media` array (see Step 3 above).
- To change the **pin color** on the globe, change the `pinColor` hex value.

---

## Content Checklist

Before committing a new destination:

- [ ] `id` is unique and follows the `city-YYYY-MM` pattern
- [ ] Hero image exists at `public/images/{city}/hero.jpg`
- [ ] Hero image is under 500 KB
- [ ] All images and videos have meaningful `alt` text
- [ ] Gallery videos are under 20 MB each
- [ ] Videos have an optional `poster` image for a better preview
- [ ] Run `pnpm build` — it should complete without errors

---

## Supported Media Formats

| Type | Formats |
|------|---------|
| Hero image | `.jpg`, `.webp`, `.png`, `.svg` |
| Gallery photo | `.jpg`, `.webp`, `.png` |
| Gallery video | `.mp4`, `.webm` |

---

## Globe Pin Colors

The `pinColor` field accepts any CSS hex color. Some used in the project:

| Color | Hex | Destination |
|-------|-----|-------------|
| Clay red | `#c1440e` | Bologna |
| Sky blue | `#7dd3fc` | Athens |

Pick any color that feels right for the destination's vibe.
