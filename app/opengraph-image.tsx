import { ImageResponse } from "next/og";
import { person, projects } from "./data/portfolio";

export const alt = `${person.name}, front-end developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const plates = [
  ["#ebf0f9", "#091434"],
  ["#091434", "#ffffff"],
  ["#ff8066", "#091434"],
  ["#74dfb9", "#091434"],
  ["#fec13e", "#091434"],
  ["#9dbefa", "#091434"],
];

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", backgroundImage: "linear-gradient(200deg, #2267ee, #0044c9 45%, #052688)", color: "#fff", padding: 64 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          {projects.map((p, i) => (
            <div key={p.id} style={{ display: "flex", alignItems: "center", height: 76, padding: "0 26px", borderRadius: 12, fontSize: 32, background: plates[i][0], color: plates[i][1] }}>
              {p.name}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 138, letterSpacing: -7, lineHeight: 1 }}>{person.name}</div>
          <div style={{ fontSize: 36, marginTop: 28 }}>Front-end developer. Vue/Nuxt, React/Next.js, Claude Code.</div>
        </div>
      </div>
    ),
    size,
  );
}
