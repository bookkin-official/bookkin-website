import { readFile, mkdir, copyFile, writeFile } from "node:fs/promises";
import satori from "satori";
import sharp from "sharp";
import { translations } from "../src/content/home.ts";

const fontRoot = "node_modules/@fontsource/newsreader";
const manrope = await readFile("scripts/fonts/manrope-latin-800-normal.woff");
const italic = await readFile(
  `${fontRoot}/files/newsreader-latin-400-italic.woff`,
);
const icon = await readFile("public/bookkin-icon.png");
const photo = await sharp("src/assets/lifestyle/bookshop.png")
  .resize(1200, 630, { fit: "cover", position: "top" })
  .jpeg()
  .toBuffer();
const el = (type, props, ...children) => ({
  type,
  props: { ...props, children: children.length === 1 ? children[0] : children },
});
for (const [locale, suffix] of [
  ["en", "en"],
  ["zh-Hant", "hant"],
  ["zh-Hans", "hans"],
]) {
  const headline = translations[locale].hero.slides[0];
  const english = locale === "en";
  const fonts = [
    { name: "Manrope", data: manrope, weight: 800, style: "normal" },
    { name: "Newsreader", data: italic, weight: 400, style: "italic" },
  ];
  if (!english) {
    // These build-only subsets contain the opening headline in each language.
    fonts.push({
      name: "Headline",
      weight: 700,
      style: "normal",
      data: await readFile(`scripts/fonts/headline-${suffix}.woff`),
    });
  }
  const screen = await sharp(`src/assets/screens/profile-${suffix}.png`)
    .resize(190)
    .png()
    .toBuffer();
  const svg = await satori(
    el(
      "div",
      {
        style: {
          display: "flex",
          width: "100%",
          height: "100%",
          background: "#162530",
          color: "#fffdf6",
          position: "relative",
          fontFamily: "Manrope",
          fontWeight: 800,
        },
      },
      el("img", {
        src: `data:image/jpeg;base64,${photo.toString("base64")}`,
        width: 1200,
        height: 630,
        style: { position: "absolute", right: 0, top: 0 },
      }),
      el("div", {
        style: {
          display: "flex",
          position: "absolute",
          inset: 0,
          width: 1200,
          height: 630,
          backgroundImage:
            "linear-gradient(to right, rgba(9,16,24,0.76), rgba(9,16,24,0) 77%)",
        },
      }),
      el(
        "div",
        {
          style: {
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 600,
            padding: "55px 60px",
          },
        },
        el(
          "div",
          { style: { display: "flex", alignItems: "center", gap: 12 } },
          el("img", {
            src: `data:image/png;base64,${icon.toString("base64")}`,
            width: 44,
            height: 44,
            style: { borderRadius: 9 },
          }),
          el(
            "span",
            { style: { fontSize: 40, letterSpacing: -1.9 } },
            "Bookkin",
          ),
        ),
        el(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              fontFamily: english ? "Manrope" : "Headline",
              fontWeight: english ? 800 : 700,
              fontSize: english ? 72 : 66,
              lineHeight: english ? 1.1 : 1.26,
              letterSpacing: english ? -3.5 : -2,
            },
          },
          el("span", {}, headline.first),
          el(
            "span",
            {
              style: {
                color: "#ffc75c",
                ...(english && {
                  fontStyle: "italic",
                  fontFamily: "Newsreader",
                  fontWeight: 400,
                  fontSize: 84,
                }),
              },
            },
            headline.second + (english ? " " : "") + headline.accent,
          ),
        ),
        el("span", { style: { fontSize: 23 } }, "web.bookkin.net"),
      ),
      el("img", {
        src: `data:image/png;base64,${screen.toString("base64")}`,
        width: 190,
        height: 411,
        style: {
          position: "absolute",
          bottom: 86,
          left: 562,
          border: "4px solid #182c39",
          borderRadius: 24,
          transform: "rotate(-6deg)",
        },
      }),
    ),
    {
      width: 1200,
      height: 630,
      fonts,
    },
  );
  await writeFile(
    `public/og-${locale}.png`,
    await sharp(Buffer.from(svg))
      .png({ palette: true, quality: 90 })
      .toBuffer(),
  );
}
await copyFile("public/og-en.png", "public/og.png");
await mkdir("public/licenses", { recursive: true });
await copyFile(`${fontRoot}/LICENSE`, "public/licenses/newsreader-OFL.txt");
await copyFile(
  "node_modules/@fontsource-variable/manrope/LICENSE",
  "public/licenses/manrope-OFL.txt",
);
console.log(
  "Generated sharing artwork with each localized app screen and retained font licenses.",
);
