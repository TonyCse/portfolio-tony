import { ImageResponse } from "next/og";

export const alt = "Tony Cseresznyak — Développeur full-stack orienté front-end";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Image Open Graph générée au build : fond clair de la maquette, nom et accent. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 72,
          background: "#F5F5F2",
          color: "#121212",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#5E5E59" }}>tony / portfolio</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>
            Tony Cseresznyak
          </div>
          <div style={{ display: "flex", fontSize: 36, color: "#5E5E59" }}>
            Développeur full-stack · orienté front-end — mobile dans toute la France
          </div>
        </div>
        <div style={{ display: "flex", width: 120, height: 8, background: "#F2B705" }} />
      </div>
    ),
    size,
  );
}
