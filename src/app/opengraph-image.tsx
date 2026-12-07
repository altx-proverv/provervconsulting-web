import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "ProVerv Consulting: Your business operations could cost less.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const font = (f: string) => readFile(path.join(process.cwd(), "node_modules", "@fontsource", f));
  const [serif, sans] = await Promise.all([
    font("instrument-serif/files/instrument-serif-latin-400-normal.woff"),
    font("inter/files/inter-latin-500-normal.woff"),
  ]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f7f7f4", padding: "72px 80px", color: "#15151b" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
          <span style={{ fontFamily: "Serif", fontSize: 44 }}>ProVerv</span>
          <span style={{ fontFamily: "Sans", fontSize: 22, color: "#6b6b76" }}>Consulting</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: "Serif", fontSize: 104, lineHeight: 1, letterSpacing: -2, maxWidth: 900 }}>Your business operations could cost less.</div>
          <div style={{ width: 72, height: 3, background: "#a83828", marginTop: 36 }} />
        </div>
        <div style={{ fontFamily: "Sans", fontSize: 26, color: "#4a4a55" }}>
          Business operations consulting for US B2B service companies
        </div>
      </div>
    ),
    { ...size, fonts: [ { name: "Serif", data: serif, weight: 400 }, { name: "Sans", data: sans, weight: 500 } ] }
  );
}
