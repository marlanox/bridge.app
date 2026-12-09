# Mansionly website

A static site with 82 pages (English and Spanish) and no frameworks or dependencies. It is built for 100/100 PageSpeed: CSS inlined in every page, self-hosted fonts, one 4 KB script.

## Build

```bash
node build.mjs              # preview build in dist/ with .html links
CLEAN=1 node build.mjs      # production build with clean URLs (/pricing)
```

## Where things live

| What | File |
|---|---|
| Phone, email, address, domain, prices, Supabase and Stripe keys | `src/config.mjs` |
| Service pages (16) | `src/data/services.mjs` |
| "Who we serve" pages (11) | `src/data/audiences.mjs` |
| Neighborhood pages (16) | `src/data/locations.mjs` |
| Guides / blog (12) | `src/data/guides.mjs` |
| Home page and scroll scene | `src/home.mjs`, `src/scene.mjs` |
| Other pages, Spanish pages | `src/pages.mjs` |
| Design (colors, fonts, layout) | `assets/css/site.css` |
| Database for portal and leads | `supabase/schema.sql` |

To add a page (for example a new neighborhood), add an entry to the data file and rebuild. The sitemap, footer links and schema markup update automatically.

## Hosting (free)

Netlify (production): this folder is the site. Build command `CLEAN=1 node build.mjs`, publish directory `dist`. See `netlify.toml`. The production branch is `claude/homewatch-site-branding-pkdiqw`.

## Turning on leads, portal and payments

1. Create a free Supabase project, run `supabase/schema.sql` in the SQL editor, and put the project URL and anon key in `src/config.mjs`. Website forms then save to the `leads` table, and the client login works. Until this is done, forms open an email to the office address.
2. Create Stripe Payment Links for the three plans and paste the links into `site.stripe`.
3. Add a Google Analytics ID in `site.gaId`.

## Before you add a claim

- **Insurance and bond**: do not say bonded, insured, or certificate of insurance unless the owner confirms the policy.
- **Reviews**: `src/data/reviews.mjs` is empty on purpose. Do not add sample reviews or star ratings.
- **Staff**: do not call the team inspectors, and do not claim background checks or guard or security services.
- **License number**: `site.dreLicense` stays blank until the owner confirms the real California DRE number. Do not publish a placeholder.
- **Privacy and Terms**: these are drafts. Have an attorney review them.
- **Referral fees** to attorneys and real-estate licensees: confirm with an attorney what each profession allows.
- **LLC name**: update `site.legalName`.
