import { ImageResponse } from "next/og";
import { OG_MASCOT, OG_MASCOT_SRC } from "@/lib/og-mascot";

export const alt = "Tony Cseresznyak — Développeur full-stack orienté front-end";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Image Open Graph générée au build, aux couleurs de la DA (fond clair, encre, gris) avec la mascotte. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "72px 80px",
          background: "#F5F5F2",
          color: "#121212",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
          <div style={{ display: "flex", fontSize: 26, color: "#5E5E59" }}>tony / portfolio</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ display: "flex", fontSize: 96, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>
              Tony Cseresznyak
            </div>
            <div style={{ display: "flex", fontSize: 34, color: "#5E5E59", lineHeight: 1.3 }}>
              Développeur full-stack orienté front-end
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#5E5E59" }}>mobile dans toute la France</div>
        </div>
        <img src={OG_MASCOT_SRC} width={300} height={Math.round((300 * OG_MASCOT.height) / OG_MASCOT.width)} alt="" style={{ display: "flex" }} />
      </div>
    ),
    size,
  );
}
