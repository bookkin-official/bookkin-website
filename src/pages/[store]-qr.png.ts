import QRCode from "qrcode";
import type { APIRoute } from "astro";
import { settings } from "../../site.config.mjs";

export function getStaticPaths() {
  return [
    { params: { store: "app-store" }, props: { url: settings.APP_STORE_URL } },
    // Preserve the existing Android QR image URL.
    { params: { store: "download" }, props: { url: settings.GOOGLE_PLAY_URL } },
  ];
}

export const GET: APIRoute = async ({ props }) => {
  const buffer = await QRCode.toBuffer(props.url, {
    type: "png",
    width: 480,
    margin: 4,
    errorCorrectionLevel: "M",
    color: { dark: "#0c2935", light: "#FFFFFF" },
  });
  return new Response(new Uint8Array(buffer), {
    headers: { "Content-Type": "image/png" },
  });
};
