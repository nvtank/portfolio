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
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f6f3eb",
          color: "#25241f",
          padding: "45px 55px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 18,
          }}
        >
          <span>NGUYEN VAN TUAN ANH</span>
          <span>FULL-STACK / DEVOPS / CLOUD</span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 135,
            fontWeight: 900,
            letterSpacing: -9,
            lineHeight: 0.95,
          }}
        >
          <div style={{ display: "flex" }}>
            FROM <span style={{ color: "#f45126", marginLeft: 25 }}>CODE</span>
          </div>
          <div style={{ display: "flex", color: "#d93128", marginLeft: 115 }}>
            TO CLOUD.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #25241f",
            paddingTop: 20,
            fontSize: 18,
          }}
        >
          <span>FROM THE FIRST COMMIT TO THE BIGGER PICTURE.</span>
          <span>NVT®</span>
        </div>
      </div>
    ),
    size,
  );
}
