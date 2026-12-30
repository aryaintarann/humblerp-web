---
description: Build, redesign, or maintain a premium red-themed FiveM/GTA
  roleplay community website using Next.js App Router, TypeScript,
  Tailwind CSS, and Vercel. Use when creating RP landing pages, server
  portals, rules pages, whitelist/application flows, staff pages,
  galleries, server status panels, or responsive community websites
  inspired by indopride.id while using the user's supplied crowned
  metallic emblem as the brand identity.
name: redline-roleplay-website
---

# Redline Roleplay Website --- Claude Skill

## Mission

Create a polished, production-ready website for a GTA V / FiveM roleplay
community. The site should feel like an established roleplay brand:
bold, premium, trustworthy, cinematic, and easy to navigate.

Use the supplied crowned metallic emblem as the primary brand asset. The
visual direction is **black, deep red, crimson, and metallic silver**.
Do not turn the brand into a generic gaming/esports template.

The reference website is [HUMBLE Roleplay](https://humblerp.com/). It
replaces INDOPRIDE as the reference. Use it for the visual quality and
motion, especially the way images appear: staggered slats that uncover
the picture while it settles from a slightly larger scale.

The site as it is now stays the baseline. Keep its structure, content,
Indonesian copy, floating dock, and Humble red/black/silver theme. Do
not copy the reference's source, text, images, logo, or facts (age
limit, whitelist flow, application form) as if they were ours.

## Composition lock

The layout, colour, type and motion rules in `COMPOSITION.md` are binding for every UI change. Read it before adding or editing anything visual, and run its checklist before calling the work done. If a request needs to break one of its rules, say which rule and ask first.

@COMPOSITION.md

## 1. Required workflow

Before changing code:

1.  Inspect the existing repository, `package.json`, routes, components,
    styles, assets, and deployment configuration.
2.  Identify the installed Next.js version and whether the project uses
    App Router or Pages Router. Preserve the existing architecture
    unless there is a clear reason to migrate.
3.  Check for existing design tokens, fonts, logo files, icons, and
    reusable components. Reuse valid project assets.
4.  Identify which content is real and which is missing. Never invent
    server IPs, player counts, staff identities, social URLs, rules, or
    connection instructions.
5.  Make a short implementation plan, then implement the complete
    requested scope. Do not stop after producing a mockup when the task
    asks for a working website.
6.  Run the available lint, typecheck, and production build commands.
    Fix errors caused by your changes.
7.  Check responsive behavior at mobile, tablet, laptop, and wide
    desktop sizes. Check keyboard focus, contrast, loading states, and
    empty states.

If the project already has a working visual identity, preserve it unless
the user explicitly asks for a redesign.

## 2. Brand and visual direction

### Brand asset

The user supplied a crowned, angular metallic monogram with a silver
face, dark bevels, and vivid red outlines.

-   Treat the supplied GIF as the authoritative logo. Preserve its
    proportions, silhouette, crown, metallic finish, and animation.
-   Recommended asset location: `public/images/brand-logo.gif`.
-   Use the GIF directly when animation is appropriate. Do not recreate,
    trace, recolor, crop, stretch, or replace the emblem with a text
    approximation.
-   Keep the logo crisp and visually prominent in the navbar and hero,
    but do not let it overwhelm the page.
-   Provide meaningful alt text, for example:
    `Roleplay server crowned metallic emblem`.
-   If a static favicon is needed, use an approved static export of the
    same logo. Do not assume a GIF is suitable for every browser favicon
    context.
-   If the asset is not present in the repository, ask the user to add
    it or locate an existing copy. Do not fabricate a substitute.

### Color tokens

Use these as the initial design system. Adjust only when needed for
contrast or the supplied brand asset.

  Token                Value                     Purpose
  -------------------- ------------------------- --------------------------------
  `--background`       `#090909`                 Main page background
  `--surface`          `#111111`                 Cards and panels
  `--surface-raised`   `#191919`                 Elevated surfaces
  `--surface-soft`     `#211516`                 Subtle red-tinted panels
  `--brand-red`        `#B5121B`                 Primary brand red
  `--brand-crimson`    `#E21B2D`                 Active accents and emphasis
  `--brand-dark`       `#570B11`                 Deep red shadows and gradients
  `--silver`           `#D5D7DB`                 Metallic/primary light text
  `--text-primary`     `#F5F5F5`                 Main text
  `--text-secondary`   `#A6A6A6`                 Supporting text
  `--border`           `rgba(255,255,255,.09)`   Subtle borders
  `--success`          `#35B879`                 Online/available state only
  `--warning`          `#E6A23C`                 Warnings
  `--danger`           `#E5484D`                 Errors/offline state

Color rules:

-   The page must read as a dark premium experience with red as a
    deliberate accent.
-   Do not paint every component red. Keep large surfaces neutral and
    use red for CTAs, active states, dividers, glow, and selected
    details.
-   Use gradients sparingly: near-black to deep burgundy, not bright red
    full-screen gradients.
-   Do not use pure white for every surface or body text.
-   Ensure text and controls meet WCAG AA contrast where practical.
-   Status colors must have text or icon labels; never communicate
    status by color alone.

### Typography

-   Use a strong display face for large headings and a highly readable
    sans-serif for body copy.
-   Prefer locally bundled fonts or `next/font` with a reliable
    provider. Avoid render-blocking external font imports in CSS.
-   Use clear hierarchy: oversized hero headline, compact uppercase
    eyebrow labels, readable section headings, and calm body text.
-   Avoid excessive letter spacing, all-caps paragraphs, and tiny
    low-contrast labels.
-   Use tabular numerals for player counts, stats, and technical
    specifications.

### Visual language

-   Premium dark interface, cinematic photography, subtle grain or
    texture only when it improves the composition.
-   Use metallic silver details to echo the logo: restrained highlights,
    thin borders, and carefully controlled gradients.
-   Use angular or clipped shapes only as small brand accents. Do not
    make every card look like a sci-fi HUD.
-   Use consistent corner radii. Prefer restrained radii over excessive
    pill-shaped cards.
-   Use real, licensed, user-provided, or clearly replaceable image
    assets. Do not hotlink random images or use unrelated stock imagery
    as if it represented the server.
-   Avoid generic AI-generated dashboard aesthetics, excessive
    glassmorphism, neon overload, giant blurred blobs, and gratuitous
    particles.

## 3. Page structure and content

Build only the pages the user needs, but use the following as the
default information architecture for a full RP community portal.

### Home page

Recommended section order:

1.  **Navigation**
    -   Logo and server/community name.
    -   Links to Home, About, Rules, How to Join, Gallery, and other
        real pages.
    -   Primary CTA such as `Join Discord` or `Start Playing`.
    -   Mobile navigation with accessible open/close behavior.
2.  **Hero**
    -   Strong roleplay-focused headline and concise description.
    -   The supplied emblem as a key brand element.
    -   Primary CTA: join Discord or start the application process.
    -   Secondary CTA: view server information or how to connect.
    -   Optional background screenshot/video only when a suitable asset
        exists.
    -   Do not invent a server address or claim the server is online
        without a verified source.
3.  **Community introduction**
    -   Explain the server's roleplay identity, standards, and player
        experience.
    -   Use factual copy supplied by the user. If missing, write neutral
        placeholder copy clearly marked for replacement.
4.  **Why play here**
    -   Present actual features only: economy, jobs, factions, custom
        systems, events, or roleplay standards.
    -   Do not claim unique systems that have not been confirmed.
5.  **How to join**
    -   Simple numbered steps, such as install GTA V, install/launch
        FiveM, join Discord, read the rules, complete any required
        application, and connect.
    -   Adjust steps to the server's actual onboarding process.
6.  **Server status / statistics**
    -   Show status only when backed by a real API, server endpoint, or
        trusted data source.
    -   Distinguish `Online`, `Offline`, and `Unavailable`.
    -   Never hardcode a live player count or make a fake status
        indicator pulse green.
    -   If no API exists, show a neutral information panel or omit live
        statistics.
7.  **Gallery**
    -   Use actual screenshots from the server.
    -   Include meaningful alt text and responsive image sizing.
    -   Do not present generic GTA imagery as actual server screenshots.
8.  **System requirements**
    -   Separate minimum and recommended specifications.
    -   Use verified requirements supplied by the server owner. If
        unavailable, label values as placeholders rather than facts.
9.  **Community CTA and footer**
    -   Discord, social links, support, rules, copyright, and relevant
        legal/disclaimer text.
    -   Only show links that are known and valid.

### Supporting pages

Depending on the requested scope, create:

-   `/about` --- server identity, roleplay philosophy, community values.
-   `/rules` --- categorized rules with a table of contents and readable
    long-form layout.
-   `/how-to-join` --- clear setup and connection walkthrough.
-   `/gallery` --- responsive screenshot gallery.
-   `/staff` --- staff profiles only when names, roles, and approved
    photos are supplied.
-   `/faq` --- concise answers to common onboarding questions.
-   `/apply` --- application flow only when a real submission
    destination and process are defined.
-   `/privacy` and `/terms` --- only when the owner provides or approves
    the actual policy content.

Do not create empty pages just to fill the navigation. Do not invent
staff, policies, or community history.

## 4. UX and interaction requirements

-   Navigation must work on every route and indicate the active page.
-   All buttons and links must have real destinations or working
    actions.
-   Use clear CTA labels: `Join Discord`, `Read the Rules`,
    `How to Join`, `Start Application`.
-   Provide hover, focus-visible, active, disabled, loading, success,
    and error states where relevant.
-   Mobile menu must close after navigation and support keyboard
    interaction.
-   Use semantic landmarks: `header`, `nav`, `main`, `section`, and
    `footer`.
-   Use proper heading order; do not choose heading levels only for
    their visual size.
-   Use descriptive link text instead of `Click here`.
-   Respect `prefers-reduced-motion`. Never make essential information
    depend on animation.
-   Avoid autoplay audio. If video is used, default to muted and provide
    a poster/fallback.
-   Avoid scroll hijacking, forced cursor effects, excessive parallax,
    and animations that delay access to content.

## 5. Motion and effects

Motion should reinforce hierarchy and atmosphere, not become the
product.

Good uses:

-   Short opacity/translate reveal for section entrances.
-   Subtle hover elevation or border emphasis on interactive cards.
-   A restrained red highlight on primary CTA hover.
-   Small logo entrance treatment that does not distort the emblem.
-   Smooth anchor scrolling when reduced motion is not enabled.

Constraints:

-   Prefer CSS transitions for simple interactions.
-   Use Framer Motion only when it is already installed or when the
    interaction genuinely benefits from it.
-   Keep animation duration generally between 150--500ms for interface
    interactions.
-   Avoid continuous glow, constant floating, heavy particle fields, and
    large animated backgrounds.
-   Respect reduced-motion preferences in CSS and JavaScript.
-   Do not animate every element on every scroll.

## 6. Next.js implementation standards

### Framework

-   Use the repository's existing Next.js version and conventions.
-   Prefer App Router for new projects unless the user specifies
    otherwise.
-   Use TypeScript with strict typing.
-   Use Server Components by default. Add `"use client"` only for
    components requiring state, effects, browser APIs, or client-side
    event handlers.
-   Keep client components small and isolate interactive behavior.
-   Use layouts for shared navigation, footer, metadata, and global
    providers.
-   Use route-level `loading.tsx`, `error.tsx`, and `not-found.tsx` when
    appropriate.
-   Use `next/image` for raster imagery when compatible with the asset
    and animation requirements. For the animated brand GIF, use a normal
    image element if Next Image optimization would break animation.
-   Use `next/font` for typography.
-   Use `next/link` for internal navigation.
-   Use `next/metadata` conventions for page metadata and Open Graph.

### Suggested project structure

Adapt to the existing repository; do not force this exact structure onto
a mature codebase.

``` text
app/
  layout.tsx
  page.tsx
  globals.css
  about/
    page.tsx
  rules/
    page.tsx
  how-to-join/
    page.tsx
  gallery/
    page.tsx
  faq/
    page.tsx
  not-found.tsx
components/
  layout/
    site-header.tsx
    site-footer.tsx
    mobile-navigation.tsx
  sections/
    hero-section.tsx
    community-section.tsx
    features-section.tsx
    join-section.tsx
    server-status.tsx
    gallery-preview.tsx
    requirements-section.tsx
  ui/
    button.tsx
    section-heading.tsx
    container.tsx
lib/
  config.ts
  site-data.ts
  utils.ts
public/
  images/
    brand-logo.gif
    gallery/
```

### Component quality

-   Build reusable components around actual repeated patterns.
-   Keep components focused and avoid giant page components.
-   Keep content/data separate from presentation when it improves
    maintainability.
-   Use stable keys for rendered lists.
-   Avoid unnecessary state and effects.
-   Avoid `any`; define explicit types for content and API responses.
-   Handle missing optional data safely.
-   Do not add a dependency for a trivial utility.
-   Use `lucide-react` only if already installed or appropriate; keep
    icon stroke weight and size consistent.
-   Do not use emoji as a replacement for interface icons.

## 7. Vercel deployment requirements

The website must be deployable to Vercel without relying on a custom
server process.

-   Use supported Next.js features and standard Vercel build behavior.
-   Keep secrets in environment variables; never commit `.env` files
    containing secrets.
-   Provide `.env.example` with variable names and safe placeholder
    values only.
-   Do not expose private API keys through `NEXT_PUBLIC_*`.
-   Use server-side route handlers or server-only modules for secrets
    and protected API calls.
-   Avoid filesystem persistence for user-generated content because
    Vercel functions have ephemeral runtime storage.
-   Use a database or external storage provider if the site needs
    persistent applications, accounts, uploads, or submissions.
-   Configure image remote patterns only for known image hosts.
-   Do not add a custom `vercel.json` unless a specific configuration is
    required.
-   Do not hardcode localhost URLs in production code.
-   Ensure `npm run build` succeeds.
-   Document required environment variables and deployment steps.
-   If an external FiveM status endpoint is used, handle timeouts,
    failed responses, invalid JSON, caching, and rate limits. Never make
    the homepage depend on an unbounded external request.

## 8. Server status and FiveM data

If the user asks for live server information:

1.  Ask for or inspect the actual server endpoint/API and confirm its
    response format.
2.  Keep API secrets server-side.
3.  Set a reasonable timeout and cache/revalidation strategy.
4.  Validate and normalize the response before rendering it.
5.  Display a clear fallback when the service is unreachable.
6.  Do not confuse website availability with game-server availability.
7.  Do not fabricate player counts, queue counts, uptime, ping, or
    online state.

If no real integration is available, create a typed adapter/interface
and a clearly labeled mock preview for local development only. Make it
impossible for mock data to be mistaken for production live data.

## 9. Security, privacy, and forms

-   Validate all user input on the server with a schema validator such
    as Zod when appropriate.
-   Sanitize or safely render user-submitted content. Never inject
    untrusted HTML.
-   Add rate limiting and abuse protection to public submission
    endpoints.
-   Do not collect passwords, Discord tokens, FiveM identifiers, or
    personal data unless the feature genuinely requires it and the owner
    has approved the handling.
-   Do not claim an application was submitted unless the server
    action/API confirms success.
-   Provide useful validation errors and preserve entered values when
    safe.
-   Use CSRF protections appropriate to the chosen form/authentication
    architecture.
-   Keep authorization checks on the server; never rely on hidden
    buttons as access control.

## 10. SEO, metadata, and accessibility

-   Set a meaningful site title, description, canonical URL, and Open
    Graph metadata using verified brand details.
-   Use a real domain only when provided. Do not invent a canonical
    production domain.
-   Add social preview imagery only when a suitable approved asset
    exists.
-   Use descriptive page titles and unique metadata for important
    routes.
-   Provide a sitemap and robots configuration when the domain and
    public routes are known.
-   Use semantic HTML, keyboard-accessible controls, visible focus, and
    meaningful alt text.
-   Ensure color contrast and responsive text sizing.
-   Avoid layout shifts by reserving image dimensions/aspect ratios and
    loading fonts responsibly.
-   Optimize large images and avoid shipping unnecessary JavaScript.

## 11. Content voice

Write in natural Indonesian by default unless the user requests English
or another language.

Tone:

-   Confident, mature, concise, and community-focused.
-   Immersive without sounding like exaggerated marketing.
-   Use roleplay terminology accurately.
-   Avoid generic phrases such as "the best server in the world",
    "unforgettable experience", or "revolutionary features" unless the
    owner explicitly supplies and approves such claims.
-   Do not invent a server backstory, founding date, player count, or
    community achievements.
-   Use consistent spelling and capitalization for the server name and
    community terms.

## 12. Responsive design

Design mobile-first, then expand.

-   Mobile: compact navigation, readable hero, stacked content,
    touch-friendly controls, no horizontal overflow.
-   Tablet: balanced two-column sections where space allows.
-   Desktop: controlled max-width, deliberate whitespace, strong hero
    composition, and consistent grid alignment.
-   Wide screens: do not stretch paragraphs or cards across the entire
    viewport.
-   Test at approximately 360px, 390px, 768px, 1024px, 1440px, and
    1920px widths.
-   Check long titles, long rule text, missing images, and narrow
    navigation states.

## 13. Performance expectations

-   Keep the initial client JavaScript lean.
-   Prefer Server Components and static rendering for content pages.
-   Use dynamic rendering only when the page genuinely requires
    request-time data.
-   Lazy-load below-the-fold media where appropriate.
-   Use appropriately sized images and avoid huge background videos on
    mobile.
-   Avoid unnecessary animation libraries and large icon packs.
-   Prevent layout shift with image dimensions and stable component
    structure.
-   Cache public server-status data rather than polling on every render.
-   Avoid frequent client polling unless the user explicitly needs
    near-real-time updates.

## 14. Definition of done

A task is not complete until the applicable items below are satisfied:

-   [ ] Existing project structure and dependencies were inspected.
-   [ ] The supplied logo asset is used without distortion when
    available.
-   [ ] Red/black/silver brand direction is consistent.
-   [ ] Navigation and every visible CTA work.
-   [ ] No invented server details or fake live statistics are shown.
-   [ ] Mobile and desktop layouts are usable.
-   [ ] Keyboard focus and reduced-motion behavior are handled.
-   [ ] Images have appropriate sizing and alt text.
-   [ ] Metadata is configured using verified details.
-   [ ] No secrets are exposed in client code.
-   [ ] Loading, empty, error, and offline states exist where relevant.
-   [ ] Lint/typecheck/build have been run when scripts are available.
-   [ ] Vercel deployment requirements and environment variables are
    documented.

## 15. Project-specific facts to request when missing

Do not block visual development on every missing detail. Use clearly
marked placeholders for noncritical content, but ask before implementing
features that require real integrations.

Important missing facts may include:

-   Official server/community name and short description.
-   Discord invite and social media URLs.
-   FiveM connection address or CFX join link.
-   Whether live status/player count is required and which API is
    authoritative.
-   Actual server features and roleplay standards.
-   Approved screenshots and staff profiles.
-   Minimum/recommended PC specifications.
-   Whether whitelist/application forms are needed and where submissions
    should go.
-   Production domain and any required analytics provider.

When a value is unknown, centralize it in a config/content file and
label it clearly. Never scatter placeholder values throughout
components.

## 16. Reference material

-   Visual and motion reference: https://humblerp.com/
-   Claude skill collection and format inspiration:
    https://github.com/Mindrally/skills
-   Vercel deployment target: https://vercel.com/

The reference site is inspiration for the roleplay-community website
category, not permission to copy its source, branding, text, or exact
layout. The supplied crowned metallic logo is the source of truth for
this project's identity.
