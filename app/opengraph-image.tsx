import { ImageResponse } from "next/og";

export const alt = "Calmiro — Online Therapy with Bhumika MU";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#faf7f2",
          borderLeft: "24px solid #7a9e7e",
        }}
      >
        <div style={{ fontSize: 34, color: "#62876a", marginBottom: 24, letterSpacing: 2 }}>CALMIRO</div>
        <div style={{ fontSize: 68, color: "#2a2520", lineHeight: 1.15, maxWidth: 960 }}>
          You don&apos;t have to carry it alone.
        </div>
        <div style={{ fontSize: 32, color: "#6b6560", marginTop: 32 }}>
          Private, one-on-one online therapy with Bhumika MU · calmiro.in
        </div>
      </div>
    ),
    size,
  );
}
