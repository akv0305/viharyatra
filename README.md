# ViharYatra (`ViharYatra.in`)

*Travel Slow. Explore More.* Multi-page site built with Astro and Tailwind CSS.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

Branching and release process: see [GIT_WORKFLOW.md](./GIT_WORKFLOW.md). The original Coming Soon page is preserved on the `coming-soon` branch.

## Where things live

| Path | What |
| --- | --- |
| `src/data/siteConfig.ts` | **Single source of truth** for page toggles (`pages`) and menu items (`navItems`) |
| `src/data/journeyMeta.ts` | Journey type / status labels and styles |
| `src/content.config.ts` | Journey collection schema (Astro 6 location; replaces the legacy `src/content/config.ts`) |
| `src/content/journeys/*.md` | One file per journey / event |
| `src/lib/journeys.ts` | Helpers: enabled / active / featured journeys |
| `src/lib/guard.ts` | `guardPage()` used by every toggleable page |
| `src/components/` | Header, Footer, JourneyCard, FilterBar, InquiryForm, PageHeader, Logo |
| `src/pages/` | Routes |

## Brand assets

- `public/logo.png` is the transparent tortoise logo used by Header and Footer. It is generated from the master artwork `src/assets/viharyatra-logo.png` (cream background) with `node scripts/make-logo.mjs`, which converts the background to alpha so there is no visible box on any surface.
- Journey cover photos live in `src/assets/photos/` and are referenced from each journey's `image` / `imageAlt` frontmatter. Journeys without an `image` show a neutral placeholder. The photos are AI-generated stand-ins; replace them with real photography when available.

## Turning things on and off

### Pages and menus (`src/data/siteConfig.ts`)

- `pages.<key>.enabled` switches a whole page. When `false`: the route redirects to `/`, the item disappears from header and footer, and the URL is left out of the sitemap. Internal CTAs use `pageHref()` so they fall back safely.
- `navItems[]` has `id, label, href, location ("header" | "footer" | "both"), order, enabled`. Header and Footer render only items with `enabled === true` whose page (`pageKey`) is not disabled, sorted by `order`.
- `journal` ships disabled. To launch it, set `pages.journal.enabled = true` and rebuild.

### Journeys (`src/content/journeys/*.md`)

| Field | Effect |
| --- | --- |
| `enabled: false` | Hidden everywhere: not listed, not featured, no detail page generated. File stays in the repo. |
| `status: "paused"` | Still listed and linked, labelled **Paused**, excluded from home-page highlights; the form becomes "Register interest". |
| `status: "open" \| "filling-fast" \| "curating"` | Status pill and filter value |
| `featured: true` | Eligible for the home page (active journeys only) |

Frontmatter fields: `title, slug, enabled, status, journeyType, durationLabel, theme, departureHub, destination?, transportNote ("Comfortable transport" by default), summary, rhythm {morning, afternoon, evening}, highlights[], stayNotes?, diningNotes, gallery[{src,alt}], featured`.

Filters on `/journeys` are built from the values actually present, so new durations, themes and hubs appear automatically; no code change is needed for new destinations or departure hubs.

## Forms

`InquiryForm` posts JSON to Web3Forms (`PUBLIC_WEB3FORMS_KEY`) or any endpoint (`PUBLIC_FORM_ENDPOINT`); see `.env.example`. With neither set it runs in demo mode (console log, success message).

## Content rules

- Never frame the brand around an age band; it serves retreats, couples and honeymoons, teenagers, families and custom groups.
- Say "comfortable transport". Never state seat counts or vehicle models.
- Do not hard-code a single trip; use journey files and fields.

## Roadmap

### Headless CMS (Git-based)

Content is plain Markdown + frontmatter with a Zod schema, so it maps directly to:

- **Pages CMS**: add `.pages.yml` describing the `journeys` collection.
- **Decap CMS**: add `public/admin/config.yml` with a `folder` collection on `src/content/journeys`.
- **TinaCMS**: define a collection with the same fields in `tina/config.ts`.

Editors then toggle `enabled` / `status` from a UI; each save is a Git commit.

### Online booking and deposits

1. Add `bookable`, `price`, `depositAmount`, `capacity` to the journey schema.
2. Replace the "seat-hold" `InquiryForm` target with a serverless endpoint (Astro server endpoint or Cloudflare / Netlify function) that creates a Razorpay order for the deposit.
3. Verify the payment webhook and write confirmed seats to a datastore (Supabase / Airtable); derive `status` (`filling-fast`, sold out) from remaining capacity at build or request time.
4. Keep the inquiry form as the fallback for custom journeys.

### Activating the Journal

1. Add a `journal` collection in `src/content.config.ts` (title, date, summary, cover).
2. List entries in `src/pages/journal/index.astro` and add `src/pages/journal/[slug].astro`.
3. Set `pages.journal.enabled = true`.
