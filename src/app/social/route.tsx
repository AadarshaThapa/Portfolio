import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const dynamic = "force-static";
export async function GET() {
  const data = await readFile(
    path.join(process.cwd(), "node_modules/@fontsource/dm-sans/files/dm-sans-latin-400-normal.woff"),
  );
  const role = profile.roles[0] || [profile.firstName, profile.lastName];
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        background: "#e9e9e6",
        color: "#111",
        height: "100%",
        width: "100%",
        padding: "52px",
        textTransform: "uppercase",
        fontFamily: "DM Sans",
      }}
    >
      <div style={{ display: "flex", fontSize: 28, marginBottom: 120 }}>{profile.name}</div>
      {role.map((text, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            fontSize: Math.min(132, 1480 / text.length),
            letterSpacing: "-.02em",
            lineHeight: 1,
            alignSelf: i ? "flex-end" : "flex-start",
          }}
        >
          {text}
        </div>
      ))}
    </div>,
    { width: 1200, height: 630, fonts: [{ name: "DM Sans", data, weight: 400 }] },
  );
}
