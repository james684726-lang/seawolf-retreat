# Sea Wolf Retreat — Website

Custom Next.js 15 (App Router) site for Sea Wolf Retreat, a boutique, nature-inspired canine daycare in Hastings, FL.

**Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS 3, Framer Motion, Lucide React, `next/image`, self-hosted fonts (Cormorant Garamond and Manrope through `next/font/local`).

---

## 1. Local development

```bash
npm install
cp .env.example .env.local   # optional: fill in YouTube / contact settings
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

Requires Node 18.18+ (tested on Node 22).

## 2. Pages

| Route | Page |
|---|---|
| `/` | Home: hero, philosophy, 8-area grid, daycare, rates, experiences menu, kitchen, founder, giving back, videos, final CTA |
| `/explore` | Explore the Retreat: interactive area index and one chapter per area |
| `/daycare` | Daycare Experience: 8 numbered story chapters |
| `/rates` | Rates & Packages: standard rates, package cards, comparison table, hours and late pickup |
| `/kitchen` | The Retreat Kitchen: 3 flavors, dietary note, "Bring the Retreat Home" (planned) |
| `/experiences` | Premium Experiences: 7 experiences in 3 groups |
| `/about` | About Sea Wolf Retreat |
| `/founder` | Meet the Founder, plus "Why I Created Sea Wolf Retreat" (`/founder#why`) |
| `/our-story` | The Story Behind Our Name |
| `/giving-back` | Giving Back |
| `/videos` | Our Retreat in Motion: full YouTube gallery |
| `/contact` | Contact & Enrollment (mailto form) |
| `/privacy` | Privacy Policy (placeholder) |
| `/add-on-revenue` | "Additional Revenue from Add-on Services". This page is **noindex, left out of the sitemap and not linked from the navigation**, because it holds internal planning figures. |

Every route has a branded `loading.tsx` skeleton. The site also has a custom 404, `sitemap.xml`, `robots.txt`, favicon/apple icon and LocalBusiness JSON-LD.

## 3. Project structure

```
app/                 routes, loading.tsx skeletons, API route (api/videos), sitemap, robots
components/
  layout/            Header (dropdowns, hide-on-scroll), MobileMenu (full-screen, accessible), Footer
  home/              Hero, BrandIntro, RetreatPreview, DaycarePreview, RatesPreview, ExperiencesPreview,
                     KitchenPreview, FounderPreview, GivingBackPreview, VideoPreview, FinalCTA
  explore/           RetreatCard, RetreatExplorer (interactive index), AreaChapter
  daycare/           StoryChapter
  pricing/           StandardRateCard, PackageCard, HoursCard, RevenueSection
  kitchen/           FlavorArt (illustrated medallion), FlavorFeature
  experiences/       ExperienceCard
  videos/            VideoGallery, VideoCard, VideoModal, VideoEmptyState
  contact/           ContactForm, LocationMap
  story/             FounderPortrait
  shared/            PageHero, SectionHeading, Eyebrow, Reveal, ImageReveal, Botanical (OakSprig, MossDivider,
                     GhostNumber, OrganicBlob), Crest, Icon, StatusBadge, PhotoLabel, ImagePlaceholder,
                     PendingCopy, AmenityNote, SocialIcon, JsonLd, Providers
  ui/                ButtonLink, Skeleton (Hero/Card/Pricing/Video/Text/Gallery skeletons)
data/                site, navigation, images, retreat, daycare, pricing, experiences, kitchen, content, revenue, videos
lib/                 utils, seo, fonts, youtube (server-only), contact (validation), mailto (email templates)
public/              images/property, images/dogs, logo, og
```

**Editing:**
- **Text, prices, hours, phone:** edit the files in `/data`.
- **Colours:** edit the CSS variables at the top of `app/globals.css`.
- **Images:** edit `data/images.ts` and drop the files into `public/images/`.

## 4. Assets used

| File | Source | Used as |
|---|---|---|
| `public/logo/sea-wolf-crest.png` (+ `-sm`) | Official Darcy crest (`SeaWolf_Retreat_Logo_Final.png`), background made transparent | Logo, favicon, OG image |
| `images/property/meadow-sunrise-oak.jpg` | Client photo | Home hero, About, Experiences, Giving Back |
| `images/property/meadow-open-field.jpg` | Client photo | The Meadow, Daycare, Videos hero |
| `images/property/meadow-through-gate.jpg` | Client photo | Explore hero, Giving Back preview |
| `images/property/meadow-gate-morning.jpg` | Client photo | Daycare preview, Rates hero |
| `images/property/grove-oaks-lawn.jpg` | Client photo | The Grove, About hero, final CTA |
| `images/dogs/dogs-meeting-in-the-field.jpg` | Client photo | Brand intro, social-groups chapter |

Real photos carry an "On the property" label. No stock or AI photos were added.

## 5. Missing assets (styled placeholders for now)

- **Founder portrait** (authentic only) and the founder's name
- Zen Garden, Veranda and Cove photographs
- Den concept rendering (label it as a concept) and Den reference photos. Don't use the unfurnished shots to suggest the finished look.
- Culinary imagery: the 3 individual flavor photos and the combined menu graphic. Illustrated medallions stand in for now.
- Lookout concept image
- Approved illustrated retreat map (if used, it must keep its "concept" label)
- KONG and lick-mat imagery (the brief asks for text-led cards)

## 6. YouTube integration

1. Paste the channel URL into `data/videos.ts` → `channelUrl` (this shows the "Visit our channel" button).
2. Set the environment variables:

| Variable | Required | Notes |
|---|---|---|
| `YOUTUBE_CHANNEL_ID` | one of these two | Starts with `UC…`. The site lists all uploads. |
| `YOUTUBE_PLAYLIST_ID` | one of these two | Starts with `PL…`. Takes priority if both are set. |
| `YOUTUBE_API_KEY` | for the full library | YouTube Data API v3 key, used **server-side only**. |

- **With the API key:** every video, paginated with "Load more" (through `/api/videos`).
- **Without the key:** the official public feed, which has only the ~15 latest videos.
- **Nothing set:** an honest "coming soon" empty state.

Thumbnails load lazily. The `youtube-nocookie.com` iframe is only created when someone opens the modal. Results are cached for 1 hour.

## 7. Contact form & plan requests (mailto)

Inquiries and plan requests go by **email using `mailto:` links** — no server or API keys needed.

- **Recipient:** `site.email` in `data/site.ts` (currently `tpearrow@genevafi.com`). Change it there to redirect everything.
- **Contact form** (`/contact`): validates all fields, then opens the visitor's email app with a pre-filled subject and body (owner, email, phone, dog's name/breed/age, preferred service, message). The visitor presses **Send** in their email app; the site shows "Almost there" with an *Open email again* button and the address as a fallback.
- **Plan buttons** (`/rates`): *Request full day*, *Request half day* and each package's *Request this package* open a pre-filled email naming the plan, price, per-day rate, savings and treat credits, with blank lines for the owner's details. No online payment is taken.
- Templates live in `lib/mailto.ts`.

Note: mailto relies on the visitor having an email app set up; the email address is also shown on the page so they can write manually.

## 8. Content requiring client confirmation

The Word document `Sea_Wolf_Website_Master_v2.docx` was **not available** when this was built.

- **Approved copy slots** (`pending: true` in `data/content.ts`) render as "Approved copy pending" boxes:
  - Founder biography
  - Why I Created Sea Wolf Retreat
  - The Story Behind Our Name
  - About text
  - Giving Back text
- **Flavor descriptions** in `data/kitchen.ts` are `null`. Paste the exact approved wording.
- **Draft lines** to replace with approved wording are marked `// DRAFT` (search the project for `DRAFT`). They cover the area descriptions, the KONG / lick mat / Sniffari / Private Adventure / Portrait descriptions and the daycare chapter text.
- **To confirm:**
  - Public email address
  - Social media URLs (`data/site.ts`; links stay greyed out until supplied)
  - Founder name
  - Final privacy policy
  - Terms of Service (shown as "pending approval")
  - Production domain (`NEXT_PUBLIC_SITE_URL`)
- **Not invented or not activated:** street address, checkout or payments, cancellation, refund, expiration or renewal policies (beyond "no automatic renewal"), late-fee billing increments, overnight boarding, rescue partnerships, and retail ordering (planned and labelled as such).
- **Coming Soon:** The Cove's permanent enhanced splash area and The Lookout.

## 9. Build result

`npm run build` compiles with **no errors and no type errors**. All 13 public pages plus `/add-on-revenue` are prerendered as static pages, except `/contact`, which renders per request so it can read `?service=`. The home page uses about 180 kB of first-load JS.
