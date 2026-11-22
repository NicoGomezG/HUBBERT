import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Hubbert · Bot de Discord gratis hecho en Chile";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logoData = await readFile(join(process.cwd(), "public/logo.png"), "base64");
const logoSrc = `data:image/png;base64,${logoData}`;

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
          background: "radial-gradient(circle at 80% 0%, #2b2f6b 0%, #09090b 60%)",
          color: "#fafafa",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={160} height={160} alt="" />
        <div style={{ fontSize: 84, fontWeight: 700 }}>Hubbert</div>
        <div style={{ fontSize: 36, color: "#a1a1aa" }}>
          El bot de Discord para tu comunidad, gratis y en español
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28, color: "#d4d4d8" }}>
          <div style={{ display: "flex", flexDirection: "column", width: 48, height: 32, borderRadius: 4, overflow: "hidden" }}>
            <div style={{ display: "flex", height: 16 }}>
              <div style={{ width: 16, height: 16, background: "#0039A6" }} />
              <div style={{ flex: 1, background: "#ffffff" }} />
            </div>
            <div style={{ height: 16, background: "#D52B1E" }} />
          </div>
          Hecho en Chile
        </div>
      </div>
    ),
    size,
  );
}
