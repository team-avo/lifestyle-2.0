# Lifestyle Interventions, Rebuild (lifestyle-2.0)

Rebuild of lifestyleinterventions.com in Next.js 15 + TypeScript: same URLs,
copy, fonts and SEO tags as the live WordPress site. Page bodies match the live
layout. The header, page banners and homepage have their own newer design.
[ARCHITECTURE.md](./ARCHITECTURE.md) is the original plan. Where it differs from
the code (it describes a shared Tailwind design system), trust the code.

## Run

```bash
npm install
cp .env.example .env.local
npm run dev                  # http://localhost:3000
```

Builds need internet access: blog posts and some pages come from the live
WordPress REST API.

Leave `GHL_WEBHOOK_URL` blank while developing. Forms then fail safely. With a
real value every submission creates a lead and texts the client's staff.

## Where things are

```
app/                 one folder per page, at its live URL
  [slug]/            blog posts, state and city pages, from WordPress
  api/lead/          checks a lead and forwards it to GoHighLevel
components/
  layout/            Header, Footer
  sections/          forms, quizzes, blog, shared page sections
  primitives/        buttons, icons
styles/
  tokens.css         colors, fonts and gutter for the newer design (--ui-*)
  base.css           site-wide defaults, in the live theme's order
  pages/             one stylesheet per page or page family
  components/        styles for shared sections
data/
  seo.json           titles and descriptions from Yoast
  jsonld/            structured data per page
  assessments.ts     quiz questions, scoring and result text
lib/wp.ts            WordPress client
```

### Page banners

Text never sits on a photo. `components/sections/PageHero.tsx` puts the title on
navy with the photo beside it (below it on phones). Use `focus` to choose which
part of the photo stays in view. The free guides and self-assessments use plain
navy banners, styled in `styles/components/guide-banner.css`.

### Page families

| Stylesheet | Pages |
|---|---|
| `styles/pages/audience.css` | who-we-help and its children, for-employers, for-professionals, executive, teen, mental health, recovery mentor |
| `styles/pages/service-landing.css` | crisis-interventions, family-support-services, three of the Los Angeles pages |

Every other page has its own file. Page rules are wrapped in `:where(.pg-name)`,
which keeps them on their page without changing which rule wins.

## Things to know

- **Empty paragraphs matter.** `<Gap />` is an empty paragraph from the live page
  whose margin is part of the spacing.
- **The Los Angeles pages are not served from WordPress**, because the live site
  rewrites their text in a way the REST API does not return.
- **Keep WordPress requests in bulk.** The host returns errors under many
  parallel requests. See the note at the top of `lib/wp.ts`.
- **Images are loaded from the live WordPress site** until cutover.

Deploys to Vercel from `main`.
