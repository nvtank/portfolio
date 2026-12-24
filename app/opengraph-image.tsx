import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
export const alt = "Nguyen Van Tuan Anh — Selected work";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function OpenGraphImage() {
  const data = await readFile(
    path.join(process.cwd(), "public", "works", "vision.png"),
  );
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          background: "black",
          color: "white",
          width: "100%",
          height: "100%",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "32px 56px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 15,
          }}
        >
          <span>NGUYEN VAN TUAN ANH</span>
          <span>PORTFOLIO</span>
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div
            style={{
              width: 782,
              height: 438,
              borderRadius: 22,
              backgroundImage:
                "url(data:image/png;base64," + data.toString("base64") + ")",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 15,
          }}
        >
          <span>CLOUD / DEVOPS ENGINEER</span>
          <span>DA NANG, VIET NAM</span>
        </div>
      </div>
    ),
    size,
  );
}
