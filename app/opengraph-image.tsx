import { ImageResponse } from "next/og";

export const alt = "Nguyen Van Tuan Anh — From code to cloud";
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
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(135deg, #061b14, #12372a 58%, #2d6a4f)",
          color: "#fff8e7",
          padding: "74px 82px",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "68%",
            zIndex: 2,
          }}
        >
          <div
            style={{
              display: "flex",
              fontFamily: "monospace",
              letterSpacing: "0.18em",
              color: "#95d5b2",
              fontSize: 21,
            }}
          >
            NGUYEN VAN TUAN ANH · PORTFOLIO
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 74, lineHeight: 1.02 }}>
              From code to cloud.
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 26,
                fontFamily: "sans-serif",
                color: "#d8f3dc",
                fontSize: 25,
              }}
            >
              Full-stack · DevOps/CloudOps · Data · AI
            </div>
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            width: 430,
            height: 430,
            borderRadius: "50%",
            right: -30,
            top: 90,
            background:
              "radial-gradient(circle at 45% 35%, #ffd980, #40916c 34%, #0a271d 72%)",
            border: "2px solid rgba(255,248,231,.25)",
            boxShadow: "0 0 100px rgba(242,184,75,.25)",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 360,
            height: 120,
            borderRadius: "50%",
            right: 5,
            bottom: 34,
            background: "#061b14",
            transform: "rotate(-5deg)",
          }}
        />
      </div>
    ),
    size,
  );
}
