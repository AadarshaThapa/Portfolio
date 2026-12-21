import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const dynamic = "force-static";
export async function GET() {
  const [font, portrait] = await Promise.all([
    readFile(
      path.join(process.cwd(), "node_modules/@fontsource/dm-sans/files/dm-sans-latin-400-normal.woff"),
    ),
    readFile(path.join(process.cwd(), "src/app/social.png/portrait.svg")),
  ]);
  const name = [profile.firstName, profile.lastName].filter(Boolean);
  const role = profile.roles[0]?.join(" ");
  const nameSize = Math.min(118, 950 / Math.max(...name.map((part) => part.length), 1));
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        background: "#fff",
        color: "#111",
        height: "100%",
        width: "100%",
        textTransform: "uppercase",
        fontFamily: "DM Sans",
      }}
    >
      {/* ImageResponse embeds the local SVG directly into the generated PNG. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" src={`data:image/svg+xml;base64,${portrait.toString("base64")}`} width={504} height={630} />
      <div style={{ display: "flex", flexDirection: "column", width: 640 }}>
        {name.map((part, index) => (
          <div key={index} style={{ fontSize: nameSize, letterSpacing: "-0.045em", lineHeight: 0.95 }}>
            {part}
          </div>
        ))}
        {role && (
          <div
            style={{
              fontSize: 32,
              letterSpacing: "0.1em",
              marginTop: 42,
              paddingTop: 24,
              borderTop: "2px solid #111",
            }}
          >
            {role}
          </div>
        )}
      </div>
    </div>,
    { width: 1200, height: 630, fonts: [{ name: "DM Sans", data: font, weight: 400 }] },
  );
}
