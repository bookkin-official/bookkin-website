# Bookkin website

The official Bookkin product and download website at [web.bookkin.net](https://web.bookkin.net/), built with Astro. The Flutter application and its production data live in a separate repository.

## Development

Use Node 24, then run `npm ci` and `npm run dev`. Run `npm run verify` for type checks, configuration and language tests, a production build and static asset verification. `npm run preview` serves the built site.

## Updating content

- `src/content/home.ts` contains complete English, Traditional Chinese and Simplified Chinese editions.
- `src/content/documents.ts` contains the Privacy, Terms, Community & child safety, Help & support and Delete account pages in the same three languages. `src/components/Document.astro` renders each at `/privacy/`, `/terms/`, `/community/`, `/support/` and `/delete-account/` inside a language edition, with a language-neutral copy at the root. Section anchors are shared by every edition.
- `src/components/Home.astro` brings together the photographic story (`Story.astro`), app tour (`Gallery.astro`), getting started, FAQ and download. `src/layouts/Layout.astro` provides navigation, language selection, metadata, the shared footer and the production chat embed. `BrandCredits.astro` links the owner and chat provider in all editions.
- `src/styles/global.css` defines the shared appearance. `home.css` imports `story.css`, `gallery.css` and `stores.css`. Policies, support and 404 use `documents.css`. See [the design guide](DESIGN.md).
- `site.config.mjs` holds public website and app links. The homepage uses `StoreLinks.astro` for the verified [App Store](https://apps.apple.com/app/id6826182086) and [Google Play](https://play.google.com/store/apps/details?id=app.bookkin.bookkin) links. `src/pages/[store]-qr.png.ts` generates the two desktop QR codes from the same settings. The verification script checks each badge and decodes both codes.
- `src/assets/screens/` contains real Flutter captures with sample content. Run `scripts/refresh-app-screens.ps1` to refresh them using the separate app checkout. Capture provenance and limitations are in `scripts/fixtures/README.md` and `ASSETS.md`.
- `src/assets/lifestyle/` and `src/assets/illustrations/` contain the original imagery. Astro produces responsive WebP assets at build time. See [asset provenance](ASSETS.md) and [the image prompts](docs/image-prompts.md).

## Language

A fresh tab visit uses the first supported browser language. Manual choices use sessionStorage for the current tab visit. The root URL honours that temporary choice during the visit. Explicit language URLs `/en/`, `/zh-Hant/` and `/zh-Hans/` always display that language. Chinese script subtags take precedence over region. Hong Kong, Taiwan and Macau use Traditional Chinese, other Chinese preferences use Simplified Chinese, and unsupported preferences fall back to English. Use device language is the default, checked entry in the language menu. The menu fades and scales smoothly on opening and closing, with instant reduced-motion changes. Query parameters and section fragments survive changes. Storage failures leave explicit language links usable. Without JavaScript the root remains a readable English page with language links. The language-neutral copy of each document page follows the same rules and keeps the page.

Each edition has its own canonical URL, HTML language, social metadata and alternate-language links. Sharing images use the first scene’s headline and the corresponding app capture. Follow the font subset notes in [ASSETS.md](ASSETS.md) when editing the Chinese headline. Language-specific UI text belongs in the content dictionary, including screenshot descriptions and loading feedback.

## Interaction

The homepage follows one reader from a OnePile Smart Book Cabinet to a Hong Kong tram and an evening conversation. The first frame is in the HTML. `src/scripts/story.ts` loads the next photograph ahead of a scene change. Previous, next, play and pause work with touch and keyboard. Swiping or stepping through the scenes stops automatic playback.

The app tour uses native scrolling and chapter links. On large screens, `src/scripts/gallery.ts` translates the three chapters horizontally as their section passes through the viewport. Arrow keys, Home and End work from the chapter controls. Smaller screens, enlarged text that cannot fit, reduced motion and disabled JavaScript use stacked chapters. Each chapter retains an ordinary image link.

Linked app captures open a native dialog with screen selection, left/right navigation, Escape and focus restoration. The complete screenshot fits in a flexible centre area. Loading retains the current image and offers the original image on failure. FAQ and mobile menus use native disclosure elements. Reduced motion disables autoplay and movement, including when that preference changes during a visit.

## Publishing

Cloudflare Workers Builds publishes this repository's `main` using `npm run verify`. The GitHub Pages mirror supplies a project-path `SITE_URL`. See `docs/hosting.md`. A push to main can publish the site. Verify both base paths before publishing, then check the public deployment and its assets. The contact link is only shown when `CONTACT_URL` is configured in `site.config.mjs`. The legal and support pages are part of the site.

The JOHN CRM script is included only in builds for `https://web.bookkin.net` and activated only when the browser origin matches. The ownership and chat credits are available on every build, including previews and the mirror.

The header sun/moon control follows device appearance until a manual choice is made, then keeps that choice across pages in the current tab visit. A fresh visit follows device appearance again. A circular View Transition reveals the new palette, with a colour-fade fallback and instant reduced-motion updates. Thin phone frames leave the screen clear. Hovering changes button colours while illustrations and phones stay in place.
