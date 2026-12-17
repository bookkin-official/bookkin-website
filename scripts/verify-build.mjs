import { readFile, stat, readdir } from "node:fs/promises";
import path from "node:path";
import assert from "node:assert/strict";
import sharp from "sharp";
import jsQR from "jsqr";
import { site, settings } from "../site.config.mjs";
import { locales } from "../src/content/locales.mjs";
import { translations } from "../src/content/home.ts";
import {
  documents,
  documentKeys,
  sectionIds,
} from "../src/content/documents.ts";

// Each page knows its language, kind and path inside the edition.
const pages = [
  { file: "index.html", locale: "en", kind: "home", path: "" },
  ...locales.map((locale) => ({
    file: `${locale}/index.html`,
    locale,
    kind: "home",
    path: "",
  })),
  ...documentKeys.flatMap((document) => [
    {
      file: `${document}/index.html`,
      locale: "en",
      kind: "document",
      path: `${document}/`,
      document,
      redirects: true,
    },
    ...locales.map((locale) => ({
      file: `${locale}/${document}/index.html`,
      locale,
      kind: "document",
      path: `${document}/`,
      document,
      redirects: false,
    })),
  ]),
  { file: "404.html", locale: "en", kind: "not-found", path: "" },
];
const escape = (text) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const stores = [
  {
    url: settings.APP_STORE_URL,
    icon: "apple.svg",
    label: "appStore",
    badge: "app-store.svg",
    code: "app-store-qr.png",
  },
  {
    url: settings.GOOGLE_PLAY_URL,
    icon: "google-play.svg",
    label: "play",
    badge: "google-play.png",
    code: "download-qr.png",
  },
];

const localPaths = new Set();
for (const entry of pages) {
  const page = entry.file;
  const { locale, kind, path } = entry;
  const html = await readFile(`dist/${page}`, "utf8");
  const copy = translations[locale];
  const is404 = kind === "not-found";
  const footer = html.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/)?.[1] ?? "";
  for (const [url, logo, caption] of [
    ["https://www.onepiletech.com/", "OnePile", copy.owner],
    ["https://www.johncrm.com/", "JOHN CRM", copy.chat],
  ]) {
    const credit = [...footer.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)].find(
      ([link]) => link.includes(`href="${url}"`),
    )?.[1];
    assert.ok(credit?.includes(`alt="${logo}"`), `${page} linked ${logo} logo`);
    assert.ok(credit.includes(escape(caption)), `${page} ${logo} caption`);
  }
  const widgets = [
    ...html.matchAll(
      /<script\b[^>]*\bsrc="https:\/\/app\.johncrm\.com\/widget\/chat\.js"[^>]*>/g,
    ),
  ];
  assert.equal(
    widgets.length,
    site.origin === "https://web.bookkin.net" ? 1 : 0,
    `WebChat embed count on ${page}`,
  );
  if (widgets.length) assert.match(widgets[0][0], /\basync\b/);
  assert.ok(html.includes(`lang="${locale}"`), `${page} language`);
  if (!is404) {
    assert.ok(
      html.includes(
        `rel="canonical" href="${site.absolute(`${locale}/${path}`)}"`,
      ),
      `${page} canonical`,
    );
    assert.ok(
      html.includes(`content="${site.absolute(`og-${locale}.png`)}"`),
      `${page} social image`,
    );
    for (const language of locales)
      assert.ok(
        html.includes(
          `hreflang="${language}" href="${site.absolute(`${language}/${path}`)}"`,
        ),
        `${page} alternate ${language}`,
      );
    // The default link is the copy that picks the reader's language.
    assert.ok(
      html.includes(`hreflang="x-default" href="${site.absolute(path)}"`),
      `${page} alternate default`,
    );
    assert.ok(html.includes("data-theme-toggle"), `${page} theme control`);
  }
  if (kind === "home") {
    const { hero, chapters } = copy;
    const scenes = [
      ...html.matchAll(
        /<picture\b[^>]*data-scene="(\d+)"[^>]*>[\s\S]*?<\/picture>/g,
      ),
    ];
    assert.equal(scenes.length, 3, `${page} scene count`);
    assert.equal(hero.slides.length, scenes.length, `${page} localized scenes`);
    const screen = html.match(/--home-screen: url\(&quot;([^&]+)&quot;\)/)?.[1];
    const language = locale.replace("zh-", "").toLowerCase();
    assert.ok(
      screen?.startsWith(site.base) && screen.includes(`/home-${language}.`),
      `${page} localized Bookkin Home screen`,
    );
    localPaths.add(decodeURIComponent(screen.slice(site.base.length)));
    for (const [i, slide] of hero.slides.entries()) {
      assert.equal(Number(scenes[i][1]), i, `${page} scene order`);
      assert.ok(
        scenes[i][0].includes(`alt="${escape(slide.alt)}"`),
        `${page} scene ${i + 1} image description`,
      );
      assert.ok(
        scenes[i][0].includes(`aria-hidden="${i !== 0}"`),
        `${page} initial scene`,
      );
      assert.ok(
        html.includes(escape(slide.text)),
        `${page} scene ${i + 1} description`,
      );
    }
    for (const label of [hero.previous, hero.next, hero.pause])
      assert.ok(
        html.includes(`aria-label="${escape(label)}"`),
        `${page} ${label}`,
      );
    assert.equal(chapters.length, 3, `${page} app chapters`);
    for (const [i, chapter] of chapters.entries()) {
      assert.ok(
        html.includes(`id="chapter-${i + 1}"`),
        `${page} chapter anchor`,
      );
      assert.ok(
        html.includes(escape(chapter.title)),
        `${page} chapter ${i + 1}`,
      );
      assert.ok(
        html.includes(`data-preview-title="${escape(chapter.screen)}"`),
        `${page} preview ${i + 1}`,
      );
    }
    assert.ok(html.includes('id="download"'), `${page} download anchor`);
    const storeLinks = [
      ...html.matchAll(
        /<a\b[^>]*class="store-(?:icon|badge)"[^>]*>[\s\S]*?<\/a>/g,
      ),
    ].map(([link]) => link);
    assert.equal(
      storeLinks.length,
      stores.length * 2,
      `${page} both stores in hero and download`,
    );
    for (const [i, { url, icon, label, badge, code }] of stores.entries()) {
      const heroLink = storeLinks[i];
      const downloadLink = storeLinks[i + stores.length];
      assert.ok(
        url &&
          [heroLink, downloadLink].every(
            (link) =>
              link.includes(`href="${url}"`) &&
              link.includes(`alt="${escape(copy[label])}"`),
          ),
        `${page} ${badge} destination and accessible name`,
      );
      assert.ok(
        heroLink.includes('class="store-icon"') &&
          heroLink.includes(site.asset("brands/" + icon)) &&
          !heroLink.includes("store-badges/"),
        `${page} standalone ${icon}`,
      );
      assert.ok(
        downloadLink.includes('class="store-badge"') &&
          downloadLink.includes(site.asset("store-badges/" + badge)) &&
          downloadLink.includes(site.asset(code)),
        `${page} ${badge} and corresponding ${code}`,
      );
    }
    assert.ok(
      !html.includes("download-unlinked"),
      `${page} has no disabled release buttons`,
    );
    assert.ok(
      !html.includes(`href="${settings.WEB_APP_URL}"`),
      `${page} web app CTA removed`,
    );
    assert.ok(
      !html.includes('class="scroll-cue"'),
      `${page} scroll cue removed`,
    );
  }
  if (kind === "document") {
    const edition = documents[entry.document].locales[locale];
    assert.ok(
      html.includes(`<h1 id="document-title">${escape(edition.title)}</h1>`),
      `${page} title`,
    );
    assert.deepEqual(
      [...html.matchAll(/<section id="([^"]+)"/g)].map((x) => x[1]),
      sectionIds[entry.document],
      `${page} sections`,
    );
    for (const [id, { heading, paragraphs }] of Object.entries(
      edition.sections,
    )) {
      assert.ok(
        html.includes(`<h2 id="document-${id}">${escape(heading)}</h2>`),
        `${page} heading ${id}`,
      );
      for (const text of paragraphs)
        assert.ok(
          html.includes(`<p>${escape(text)}</p>`),
          `${page} paragraph ${id}`,
        );
    }
    assert.ok(
      html.includes(
        `<time datetime="${documents[entry.document].date}">${edition.updated}</time>`,
      ),
      `${page} date`,
    );
    // Only the root copy redirects to the reader's language.
    assert.equal(
      html.includes("location.replace"),
      entry.redirects,
      `${page} language redirect`,
    );
  }
  assert.ok(
    !html.includes('href=""') && !html.includes('href="#"'),
    `${page} no empty links`,
  );
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((x) => x[1]));
  for (const [, raw] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
    const value = raw.replaceAll("&amp;", "&");
    if (value.startsWith("#")) {
      assert.ok(ids.has(value.slice(1)), `${page} missing anchor ${value}`);
      continue;
    }
    if (!value.startsWith("/")) continue;
    assert.ok(
      value.startsWith(site.base),
      `${page} base missing from ${value}`,
    );
    const url = new URL(value, site.origin);
    let file = decodeURIComponent(url.pathname.slice(site.base.length));
    if (!file || file.endsWith("/")) file += "index.html";
    if (url.hash) {
      const target = await readFile(`dist/${file}`, "utf8");
      assert.ok(
        target.includes(`id="${url.hash.slice(1)}"`),
        `${page} missing target ${value}`,
      );
    }
    localPaths.add(file);
  }
  for (const [, list] of html.matchAll(/\bsrcset="([^"]+)"/g)) {
    for (const item of list.split(",")) {
      const url = item.trim().split(/\s+/)[0];
      assert.ok(url.startsWith(site.base), `${page} srcset prefix ${url}`);
      localPaths.add(decodeURIComponent(url.slice(site.base.length)));
    }
  }
}
for (const file of localPaths)
  assert.ok(
    (await stat(path.join("dist", file))).isFile(),
    `asset missing ${file}`,
  );
for (const file of await readdir("dist/_astro")) {
  if (!file.endsWith(".css")) continue;
  const css = await readFile(`dist/_astro/${file}`, "utf8");
  for (const [, raw] of css.matchAll(/url\(([^)]+)\)/g)) {
    const url = raw.replaceAll(/['"]/g, "");
    if (url.startsWith("data:")) continue;
    const relative = url.startsWith(site.base)
      ? url.slice(site.base.length)
      : path.join("_astro", url);
    assert.ok(
      (await stat(path.join("dist", relative))).isFile(),
      `font/CSS asset missing ${url}`,
    );
  }
}
for (const locale of locales) {
  const artwork = await readFile(`dist/og-${locale}.png`);
  const { width, height } = await sharp(artwork).metadata();
  assert.deepEqual([width, height], [1200, 630], `${locale} sharing image`);
  if (locale === "en")
    assert.ok(
      artwork.equals(await readFile("dist/og.png")),
      "English sharing image alias",
    );
}
const sitemap = await readFile("dist/sitemap-0.xml", "utf8");
for (const locale of locales)
  assert.ok(
    sitemap.includes(`<loc>${site.absolute(`${locale}/`)}</loc>`),
    `sitemap ${locale}`,
  );
for (const document of documentKeys)
  for (const locale of locales)
    assert.ok(
      sitemap.includes(`<loc>${site.absolute(`${locale}/${document}/`)}</loc>`),
      `sitemap ${locale} ${document}`,
    );
assert.ok(
  !sitemap.includes("#download") && !sitemap.includes("404"),
  "sitemap excludes fragments and errors",
);
assert.ok(
  (await readFile("dist/robots.txt", "utf8")).includes(
    site.absolute("sitemap-index.xml"),
  ),
);
for (const { url, code } of stores) {
  const { data, info } = await sharp(`dist/${code}`)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const qr = jsQR(new Uint8ClampedArray(data), info.width, info.height);
  assert.equal(
    qr?.data,
    url,
    `${code} decodes directly to the Bookkin listing`,
  );
}
console.log(
  `Verified ${pages.length} pages, ${localPaths.size} assets, language metadata, sitemap, store icons, badges and both QR codes for ${site.siteUrl}`,
);
