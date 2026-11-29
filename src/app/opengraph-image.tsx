import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "FixTeam – Automação, sites e sistemas web";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Imagem de compartilhamento (WhatsApp, LinkedIn, X) gerada no build com as cores da marca.
export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0e2a30",
          padding: "72px 80px",
          color: "#f1f6f5",
        }}
      >
        <img src={logoSrc} width={464} height={90} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 900 }}>
            O trabalho repetitivo, a gente automatiza.
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: 32, fontSize: 30, color: "#a9c0c2" }}>
            <div style={{ width: 56, height: 10, borderRadius: 5, background: "#19d3da", marginRight: 20 }} />
            RPA, sites e sistemas web
          </div>
        </div>
      </div>
    ),
    size,
  );
}
