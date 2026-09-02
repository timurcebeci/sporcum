import { ImageResponse } from "next/og";
import { site } from "@/lib/content";

export const runtime = "nodejs";
export const alt = site.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Logo geometrisi — components/Logo.tsx ile aynı. Satori için data URI. */
const LOGO_PATHS = [
  "M 100 71 L 72.42 91.04 L 82.95 123.46 L 117.05 123.46 L 127.58 91.04 Z",
  "M 100 71 L 100 45",
  "M 100 45 L 74.77 30.43",
  "M 100 45 L 125.23 30.43",
  "M 72.42 91.04 L 47.69 83",
  "M 47.69 83 L 26.04 102.5",
  "M 47.69 83 L 41.63 54.51",
  "M 82.95 123.46 L 67.67 144.5",
  "M 67.67 144.5 L 79.52 171.11",
  "M 67.67 144.5 L 38.7 141.45",
  "M 117.05 123.46 L 132.33 144.5",
  "M 132.33 144.5 L 161.3 141.45",
  "M 132.33 144.5 L 120.48 171.11",
  "M 127.58 91.04 L 152.31 83",
  "M 152.31 83 L 158.37 54.51",
  "M 152.31 83 L 173.96 102.5",
];

function logoDataUri(color: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none" stroke="${color}" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="100" cy="100" r="74"/>${LOGO_PATHS.map(
    (d) => `<path d="${d}"/>`,
  ).join("")}</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#04372C",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoDataUri("#F7F3E8")} width={92} height={92} alt="" />
          <span
            style={{
              fontSize: 58,
              fontWeight: 800,
              color: "#F7F3E8",
              letterSpacing: "-0.03em",
            }}
          >
            {site.name}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontSize: 78,
              fontWeight: 800,
              color: "#F7F3E8",
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
            }}
          >
            Sporun dijital geleceği.
          </span>
          <span
            style={{
              marginTop: 26,
              fontSize: 33,
              color: "#9FBDB2",
              lineHeight: 1.35,
              maxWidth: 900,
            }}
          >
            Spor okulları ve kulüpler için yapay zeka destekli yönetim platformu.
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <span
            style={{
              height: 6,
              width: 76,
              backgroundColor: "#35C79E",
              borderRadius: 999,
            }}
          />
          <span style={{ fontSize: 30, color: "#35C79E", fontWeight: 600 }}>
            {site.domain}
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
