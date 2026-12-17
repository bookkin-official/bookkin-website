# Asset provenance

## Current app captures

`src/assets/screens/` contains Home, Profile, People and scanner review captures in English (`en`), Traditional Chinese (`hant`) and Simplified Chinese (`hans`). Each PNG is 780 × 1688 pixels, rendered from actual Flutter widgets at 390 × 844 logical pixels on 18 December 2026.

Bookkin app revision `710f0aea99baefb39a18debed472f66438e53fca` supplies all twelve screens. Home, Profile and People use AppShell navigation, the default light palette and book covers bundled in the app's `assets/portrait_books/` directory. Home shows a sample feed of book discussions. The profile shows the Bookshelf tab with a wireframe bookcase. People shows discovery cards with reading interests and favourite books.

Accounts, biographies, counts and book arrangements are local demonstration data. The fixture supplies BookScannerScreen with a sample photo made from Bookkin's default covers and three recognition results. The captures use no production reader data, live camera or external recognition service.

Reproduce with `scripts/refresh-app-screens.ps1` as described in `scripts/fixtures/README.md`. The fixture checks the dimensions of every capture and checks toolbar and navigation icons on Home, Profile and People. The gallery caption is localized from “Actual Bookkin interface · sample content”.

Older October app-profile/app-people/app-home assets are retained as historical originals and are no longer used by the redesigned page.

## Generated editorial photographs

The three original PNGs in `src/assets/lifestyle/` were generated with the built-in image-generation tool on 19 November 2026 for Bookkin's official website. They depict fictional readers in a Hong Kong neighbourhood bookshop, with consistent warm timber, cream, navy and rust tones.

- `bookshop-reading.png` shows a reader using a phone beside sunlit shelves.
- `bookshop-scan.png` is the previous scanning photograph, retained as an original.
- `bookshop-friends.png` shows two readers sharing a book and a phone at a table.

The previous scanning photograph `bookshop-scan-central.png` was generated with the built-in image-generation tool on 18 December 2026. The view over the reader's right shoulder shows him reviewing his phone outside a bookshop in Central, Hong Kong. A tram and buildings are reflected in the glass in front of the shelves.

This original image contains an illustrated English scan screen. It is archived alongside the earlier photos. The current gallery presents each localized app capture separately from the photograph. Lifestyle imagery does not document actual Bookkin customers. The localized footer discloses AI-created editorial scenes and sample app content.

## A reader’s day in Hong Kong

The images use natural light and everyday Hong Kong settings. See the [art direction, prompts and reference images](docs/image-prompts.md) for the bookshop series, chapter photographs and illustrations.

- `Story.astro` uses `onepile-morning.png`, `home-on-tram.png` and `onepile-evening.png`. Near-square displays use `onepile-morning-square.png` for the first scene. The localized `home-en.png`, `home-hant.png` and `home-hans.png` captures fit the phone display in the tram and evening photographs. See [OnePile and Bookkin Home](docs/image-prompts.md#onepile-and-bookkin-home) for the sources and prompts.
- The bookshop series includes `bookshop.png`, `commute.png` and `cafe-table.png` in `src/assets/lifestyle/`. The shop establishes the reader and red book. The tram and café scenes use that image as a reference. The intermediate `friends.png` was used to refine the book on the café table.
- `Gallery.astro` pairs `spines.png`, `shelf.png` and `reading-group.png` with three screen captures in thin, notch-free CSS frames. The frames and controls are separate from the screen images.
- Earlier concepts (`sheung-wan.png`, `tram.png`, `cafe.png`, their portrait variants and `still.png`) are retained as sources. The current pages do not load these files.
- The transparent coloured-pencil illustrations in `src/assets/illustrations/` are `scan.png`, `stack.png` and `heart.png`. The getting started section uses the set and the 404 page reuses the stack.

Astro creates responsive WebP files for delivery. Tall displays can use a smaller AVIF of the opening photo at the same resolution, with WebP as the fallback. Keep complete source PNGs for future approved edits.

## Brand, fonts and store badges

[Onepile Tech](https://www.onepiletech.com/) owns and operates Bookkin. The [original OnePile logo](https://static.wixstatic.com/media/d09baf_dba7ae1d283b42048a8528343765c8d0~mv2.png) is stored in `src/assets/brands/onepile.png`. Astro generates several display sizes. [JOHN CRM](https://www.johncrm.com/) supplies the chat service. Its [original logo](https://www.johncrm.com/assets/johncrm-D2uUNfXs.svg) is served from `public/brands/johncrm.svg`. The linked marks appear on a light background with localized descriptions in `BrandCredits.astro`. Neither source needs to be requested from a third party at page load.

The existing Bookkin icon and favicon are reused. Newsreader and Manrope remain self-hosted with their SIL Open Font License notices under `public/licenses/`. System fonts render Chinese copy without a third-party font request.

The opening story links to the stores with `public/brands/apple.svg` and `public/brands/google-play.svg`. The download section uses the official badges in `public/store-badges/`. Preserve the artwork and proportions, allow surrounding clear space and link to the verified Bookkin listings. See [store icon and badge details](docs/store-badges.md). App Store is a service mark of Apple Inc. Google Play and the Google Play logo are trademarks of Google LLC.

## Generated site graphics

The desktop QR codes are generated locally from `settings.APP_STORE_URL` and `settings.GOOGLE_PLAY_URL`. The build verification script decodes both PNGs and checks their destinations against the links on each homepage. Each localized sharing image combines the website's original brand assets, typography, generated reading photograph and the corresponding real app screenshot. The build also retains `og.png` as an English compatibility image.

`scripts/generate-og.mjs` takes the first scene’s headline from `src/content/home.ts` and renders it into the 1200 × 630 PNGs. For reproducible builds, `scripts/fonts/` contains Manrope Latin 800 and two Noto Sans 700 subsets built from Fontsource packages `@fontsource/manrope`, `@fontsource/noto-sans-tc` and `@fontsource/noto-sans-sc` version 5.3.2. Both SIL Open Font License notices are alongside the files. Only the generator uses these fonts. The public site keeps its variable Manrope and system Chinese fonts.

When editing the first Chinese headline, include every character of `first`, `second` and `accent` in the matching Traditional or Simplified WOFF subset. Generate a static 700 subset using FontTools with WOFF output and inspect the resulting social cards for missing glyphs.
