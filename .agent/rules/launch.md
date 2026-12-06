# launch.md

Read when the task touches public pages: landing page, company profile, marketing site, portfolio, or any page a visitor reaches from search, ads, or a shared link.
Run §3 before a public launch, a domain switch, or handing a site to a client.
A decision recorded in the docs (PRD / PRD-LITE, UI-UX, TDD ADR) overrides a default here. Docs contradict this file → ask.

## 0. Site profile

Not every site needs every rule. The **Site profile** line in AGENTS.md §1 says which kind of site this is. Apply the rules in §1 and the rows in §3 for that profile only.

| Profile | What it is | Examples |
|---|---|---|
| `lead-gen` | Public site whose job is to get inquiries (WhatsApp, form, call) | service business, UMKM, company profile, clinic, agency |
| `product` | Public app or SaaS; visitors sign up or use it | study app, link manager, tools site |
| `content` | Public site people find through search to read or look things up | blog, docs, info / calendar site, education content |
| `demo` | Built to be shown, not found: judged or reviewed by link | competition entry, prototype, client preview |
| `internal` | Behind login, used by a known group | admin panel, back office, internal tool |
| `none` | No web page at all | mobile app, desktop app, CLI, library, firmware, API only |

- A site can have two profiles (e.g. `product, lead-gen` when an app also sells services through WhatsApp). A row runs when it matches any of them.
- In the §3 table, the **Profiles** column lists where a row runs. `*` = every profile except `none`. A row also needs its "Applies when" to be true.
- A row outside the profile → `n/a (profile)`. Group these into one line in the report, not one line each.
- Judgement inside the profile: a row that matches but makes no sense for this site (e.g. FAQ on a one-page landing with nothing to ask) → `n/a` with a one-line reason, listed in the report so the user can disagree. Never skip silently.
- Content that only fits some businesses (team photos, case studies, response-time promises, award badges) is never required by this file. Add it only when the docs or the client ask for it.
- `demo`: `noindex` on every page unless the user wants it indexed; no Search Console, structured data, or analytics unless asked.
- `internal`: public pages are only the login page and error pages.
- `none`: every §1 rule and every §3 row is `n/a (profile)`. The project gets a web page later (landing page, web version, docs site) → propose a new profile, same as below.
- Profile line missing in AGENTS.md → derive it from the docs (who it is for, goal, how visitors act, login, competition), propose it with a one-line reason, and write it after the user confirms.
- The site changes kind (a demo becomes a real product, a product starts selling services) → propose the new profile, same way.

## 1. Rules (while coding)

### Conversion

- Every public page has one primary CTA. Its label says the action ("Konsultasi via WhatsApp", "Minta Penawaran", "Daftar Gratis"), not "Klik di sini". On landing pages it is visible without scrolling at 360px width.
- WhatsApp links use `https://wa.me/<number>?text=<encoded message>`. Number in international format without `+`, spaces, or leading `0` (`6281234567890`). Message prefilled and URL-encoded. Number lives in one config value or env var, never copy-pasted per page.
- WhatsApp and external links open with `target="_blank" rel="noopener noreferrer"`.
- Sticky CTA on mobile: does not cover content, form fields, or the cookie banner; respects safe-area insets.
- Inquiry form: server validation and rate limit per `security.md`. On success, redirect to a thank-you page with its own URL (not just a toast), so the conversion can be tracked.
- Form validation runs on both sides: on the client (correct input types, `required`, inline error under the field, focus moves to the first error) and on the server with the same rules. The client check is for UX; the server check is the real one.
- Anti-spam on every public form: a hidden honeypot field (rejected server-side when filled) plus the rate limit above. CAPTCHA (e.g. Cloudflare Turnstile) only when the user picks it or spam still gets through; its keys live in env vars, and a new package is AGENTS.md §5.1.
- Testimonials and portfolio items are real and come from the client. Never invent names, quotes, logos, ratings, or results. Missing → leave the section out and add an Open Question.

### Analytics (GA4)

- Measurement ID (`G-XXXXXXX`) lives in a public env var, never hardcoded. Analytics loads only in production.
- Load through the existing setup (GTM, `next/script`, framework plugin). Adding a package (`@next/third-parties`, `react-ga4`, …) is AGENTS.md §5.1.
- Track every WhatsApp click as a GA4 event. Default name `whatsapp_click`, params: `link_location` (`hero`, `sticky`, `footer`, `floating`), `page_path`. One shared click handler or a delegated listener on `a[href*="wa.me"]`, not one snippet per button.
- Form success fires `generate_lead` on the thank-you page, once per submit (not on reload).
- Track every other CTA click (buttons and links that are not WhatsApp) as `cta_click`, params: `cta_id` (stable, e.g. `hero_minta_penawaran`), `link_location`, `page_path`. Mark CTAs with a `data-cta="<cta_id>"` attribute and use one delegated listener. A WhatsApp CTA fires `whatsapp_click` only, never both.
- `whatsapp_click` and `generate_lead` are marked as key events in GA4 Admin (`cta_click` too if the user wants it). That step is manual: tell the user, the agent cannot do it.
- Event names: lowercase snake_case, max 40 chars. Never send personal data (name, phone, email, message text) as event params.

### SEO & sharing

- Every page: unique `<title>` (about 50–60 chars) and unique meta description (about 120–160 chars).
- Every page: Open Graph (`og:title`, `og:description`, `og:image` 1200×630, `og:url`) and `twitter:card`.
- `lang` attribute on `<html>`, canonical URL, `sitemap.xml`, `robots.txt`. Staging is `noindex`.
- `robots.txt` points to the sitemap (`Sitemap: https://<domain>/sitemap.xml`). The sitemap lists only canonical, indexable URLs and is generated from the routes, not hand-written.
- Internal links: every public page is reachable from home through normal `<a href>` links within about 3 clicks. No orphan pages (each sitemap URL is linked from at least one other page). Anchor text says where it goes, not "klik di sini".
- Breadcrumbs on pages two or more levels deep: visible trail, last item not a link, plus matching `BreadcrumbList` JSON-LD.
- Structured data as JSON-LD, values from the client only, never invented:
  - `Organization` on the home page: name, url, logo, `sameAs` (official social profiles).
  - `LocalBusiness` (or the closest subtype) when there is a physical location: name, address, phone, opening hours, geo. Name, address, and phone are written exactly the same as in the footer and on Google Maps.
- Google Search Console: the site is verified as a property (DNS TXT record preferred; HTML meta tag only through an env var), the sitemap is submitted, and indexing is checked with URL Inspection after launch. These steps are manual in GSC: tell the user, the agent cannot do them.

### Site basics

- Favicon set from the client's logo (missing → ask, never draw one): `favicon.ico` 32×32, `icon.svg`, `apple-touch-icon.png` 180×180, and 192 / 512 icons when there is a web manifest. Use the framework's convention (e.g. Next.js `app/icon`, `app/apple-icon`).
- Backup before launch, scaled to what the site has:
  - every site: code pushed to a remote git repo.
  - has a database or file storage: backups enabled (provider automatic backups or a scheduled dump) with known retention.
  - class A, or a production database holding real user data: one restore tested on a non-production copy.
  Backups never go to a public location. Provider settings are manual: tell the user what to turn on.
- Device testing, scaled to the class (class from AGENTS.md / docs):
  - class A: real devices or a device lab; Android Chrome, iOS Safari, desktop Chrome, Firefox, Safari; widths 360, 390, 768, 1024, 1440.
  - class B / C: one real Android or iOS phone plus one desktop browser; widths 360 and 1440, and 768 if the docs list tablet.
  - `internal`: the browsers and screen sizes the docs name; mobile only if the docs say so.

### Media

- Images in WebP or AVIF, resized to their display size, lazy-loaded below the fold. Hero image is not lazy-loaded.
- Use the framework image component when it exists (`next/image`, `<Image>` in Astro / Nuxt).
- Every content image has meaningful `alt`. Decorative images use `alt=""`.
- Google Maps: embed iframe with `loading="lazy"` and a title, plus a plain link to the place for mobile.

## 2. When a rule cannot be met

Stop and tell the user: which rule, why, and the impact. Content the client must supply (testimonials, portfolio, privacy policy text, WA number, GA4 ID, logo for the favicon, business data for structured data, Search Console access) → list it as missing, never fill it with placeholder content that ships.
The user accepts shipping without it → record it in `progress.md` Known Issues.

## 3. Pre-launch checklist

Run the full table:
- before a public launch, a domain switch, or a client handover
- when the user asks for a launch, SEO, or conversion check

Before marking a task done, run only the rows the change touches (AGENTS.md §6).

Mark each row:
- `verified` — evidence: the command and its result, the file / line checked, or the URL tested
- `not verified` — reason (no running build, no deploy, no GA4 access)
- `fail` — what is wrong; fix it if it is in task scope, otherwise report it
- `n/a` — the profile does not include the row (§0), or "Applies when" is false, or it makes no sense for this site; say why

Never install a tool just to run a check without approval (AGENTS.md §5.1). Tool missing → `not verified`, name the tool.

| ID | Group | Check | Profiles | Applies when | How |
|---|---|---|---|---|---|
| LCH-01 | Conversion | One clear primary CTA per page, action-worded; on landing pages visible without scrolling at 360px | `lead-gen, product` | Public page | read each page; list its CTA |
| LCH-02 | Conversion | WhatsApp button works: `wa.me` format, number valid, prefilled text encoded | `*` | WA contact | grep `wa.me`; open one link on a phone |
| LCH-03 | Conversion | Sticky CTA visible on mobile, covers nothing | `*` | Sticky CTA | test at 360px and 390px width |
| LCH-04 | Conversion | Inquiry form submits, validates on the server, delivers (email / DB / sheet) | `*` | Form exists | submit a test entry; confirm it arrived |
| LCH-05 | Conversion | Thank-you page has its own URL and is `noindex` | `lead-gen` | Form exists | submit; check URL and meta robots |
| LCH-06 | Trust | Portfolio items real and linked or shown | `lead-gen` | Portfolio section | ask the user to confirm the source |
| LCH-07 | Trust | Testimonials real, from the client, with permission | `*` | Testimonials | ask the user to confirm the source |
| LCH-08 | Trust | FAQ page or section answers the top questions from the client | `lead-gen` | Business site | read content |
| LCH-09 | Trust | Privacy policy page exists and covers forms, WhatsApp, and analytics | `*` | Form, WA, or analytics | open the page; check it mentions each |
| LCH-10 | Trust | Google Maps embed and address correct | `*` | Physical location | open the embed and the link |
| LCH-11 | UX | Custom 404 page with a way back (home link or CTA) | `*` | Always | open a random URL; check status is 404, not 200 |
| LCH-12 | UX | Text contrast ≥ 4.5:1 body, ≥ 3:1 large | `*` | Always | Lighthouse accessibility or a contrast checker on DESIGN.md colors |
| LCH-13 | UX | Mobile friendly: no horizontal scroll, touch targets ≥ 44px | `*` | Always; `internal` only if the docs list mobile | test at 360px; Lighthouse mobile |
| LCH-14 | Performance | Images compressed (WebP / AVIF), sized, lazy-loaded below the fold | `lead-gen, product, content, demo` | Images exist | list image files and sizes; Lighthouse "properly size images" |
| LCH-15 | Performance | Lighthouse mobile Performance ≥ 80, LCP < 2.5s | `lead-gen, product, content, demo` | Public page | Lighthouse / PageSpeed Insights on the deployed URL |
| LCH-16 | SEO | Unique `<title>` per page | `lead-gen, product, content` | Public page | list titles; no duplicates |
| LCH-17 | SEO | Unique meta description per page | `lead-gen, product, content` | Public page | list descriptions; no duplicates or empties |
| LCH-18 | SEO | Social preview: OG + Twitter tags, `og:image` 1200×630 loads | `lead-gen, product, content, demo` | Public page | opengraph.xyz or the platform's debugger on the deployed URL |
| LCH-19 | SEO | `alt` on every content image; decorative uses `alt=""` | `*` | Images exist | grep `<img` / image components without `alt` |
| LCH-20 | SEO | `sitemap.xml`, `robots.txt`, canonical, `lang`; staging `noindex` | `lead-gen, product, content` | Public page | open each on the deployed URL |
| LCH-21 | Security | HTTPS active, HTTP redirects to HTTPS, no mixed content | `*` | Always | open `http://` URL; browser console for mixed content. Headers → `security.md` SEC-08 |
| LCH-22 | Analytics | GA4 loads in production only, ID from env | `*` | Analytics | read config; GA4 DebugView or Realtime on the deployed URL |
| LCH-23 | Analytics | `whatsapp_click` fires once per click, with `link_location`, on every WA button | `*` | WA + analytics | click each WA button; confirm in DebugView |
| LCH-24 | Analytics | `generate_lead` fires once on form success | `lead-gen` | Form + analytics | submit a test entry; confirm in DebugView |
| LCH-25 | Analytics | `whatsapp_click` and `generate_lead` marked as key events in GA4 Admin | `lead-gen` | Analytics | ask the user to confirm (manual) |
| LCH-26 | Analytics | No personal data in event params | `*` | Analytics | read the tracking code |
| LCH-27 | Conversion | Form validates on the client (inline errors) and the server rejects the same invalid input | `*` | Form exists | submit empty and invalid values in the browser, then send the same request without the client (curl) |
| LCH-28 | Conversion | Anti-spam: honeypot rejected server-side, rate limit active, CAPTCHA works if used | `*` | Public form | submit with the honeypot filled; submit repeatedly past the limit |
| LCH-29 | Analytics | `cta_click` fires once per click with `cta_id` on every non-WhatsApp CTA; WhatsApp CTAs fire only `whatsapp_click` | `lead-gen` | CTA + analytics | click each CTA; confirm in DebugView |
| LCH-30 | SEO | No orphan pages; every page reachable from home in about 3 clicks; descriptive anchor text | `lead-gen, product, content` | Public page | compare sitemap URLs with links found in the pages |
| LCH-31 | SEO | Breadcrumbs visible on nested pages; `BreadcrumbList` valid and matches the trail | `lead-gen, product, content` | Nested pages | read pages; Rich Results Test |
| LCH-32 | SEO | `Organization` JSON-LD valid, values from the client | `lead-gen, product` | Business site | Rich Results Test or validator.schema.org |
| LCH-33 | SEO | `LocalBusiness` JSON-LD valid; name, address, phone equal footer and Google Maps | `lead-gen` | Physical location | Rich Results Test; compare the three |
| LCH-34 | SEO | Search Console property verified | `lead-gen, product, content` | Public page | ask the user to confirm (manual) |
| LCH-35 | SEO | Sitemap submitted in Search Console, status Success; `robots.txt` points to it | `lead-gen, product, content` | Public page | ask the user (manual); open `robots.txt` |
| LCH-36 | SEO | Key pages indexed (URL Inspection) | `lead-gen, product, content` | After deploy | ask the user (manual); `not verified` until Google indexes them, which can take days |
| LCH-37 | UX | No broken links: internal links return 2xx, external links alive | `*` | Always | link checker on the deployed URL if installed (e.g. lychee, linkinator); otherwise `not verified` |
| LCH-38 | UX | Favicon set loads: browser tab, iOS home screen, Android | `*` | Always | open the site on each; check the icon files return 200 |
| LCH-39 | UX | Works on the devices and widths §1 Site basics sets for this class | `*` | Always | test on the devices set for the class; list each one tested |
| LCH-40 | Ops | Backup as §1 Site basics scales it: remote repo; DB / storage backups with known retention; restore tested (class A or real user data) | `*` | Always | ask the user to confirm provider settings; describe the restore test done |

### Report

```
Launch check — <date> — <scope: full | task F-xx>
LCH-02 verified — wa.me/6281234567890 opens chat with prefilled text (tested on Android)
LCH-15 not verified — not deployed yet
LCH-10 n/a — online-only business
n/a (profile demo): LCH-01, 05, 06, 08, 16, 17, 20, 24, 25, 29–36
Result: N verified · N not verified · N fail · N n/a
```

- Any `fail` left → the launch is not done.
- A full check is logged in `progress.md` via the log-skill: the Result line, plus each `fail` / `not verified` row.
