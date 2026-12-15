import { ImageResponse } from "next/og";

export const alt = "SAI Emprendimiento | Fundación SAI — Emprende en Colombia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "linear-gradient(135deg, #fff7ed 0%, #ffffff 48%, #f0f9ff 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "18px",
              background: "linear-gradient(135deg, #f26b44, #b84a7c, #4da1d6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              fontSize: "26px",
              fontWeight: 800,
            }}
          >
            SAI
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "28px", fontWeight: 800, color: "#0f172a" }}>
              SAI Emprendimiento
            </span>
            <span style={{ fontSize: "18px", color: "#64748b" }}>
              Fundación SAI · Servicio · Aprendizaje · Innovación
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "54px",
              fontWeight: 800,
              lineHeight: 1.1,
              color: "#0f172a",
            }}
          >
            Convierte tu idea en un emprendimiento sostenible
          </div>
          <div style={{ fontSize: "26px", color: "#475569", lineHeight: 1.4 }}>
            Lean Canvas con IA, simulador financiero en COP, ruta legal colombiana y convocatorias de capital semilla.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #e2e8f0",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#f26b44",
            fontWeight: 700,
          }}
        >
          <span>100% gratuito para jóvenes y emprendedores en Colombia</span>
          <span>fundacionsai.org</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
