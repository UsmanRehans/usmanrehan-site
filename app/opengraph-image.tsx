import { ImageResponse } from "next/og";

export const alt = "Usman Rehan. Chemical engineer turned analytics engineer.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#f6f4ef",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "13px",
              height: "13px",
              borderRadius: "9999px",
              backgroundColor: "#1f3d34",
            }}
          />
          <div style={{ fontSize: "28px", color: "#17130d" }}>Usman Rehan</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: "22px",
              letterSpacing: "0.18em",
              color: "#6f6658",
              marginBottom: "26px",
            }}
          >
            CHEMICAL ENGINEER TURNED ANALYTICS ENGINEER
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "78px",
              lineHeight: 1.04,
              color: "#17130d",
            }}
          >
            <div>Data into decisions.</div>
            <div style={{ color: "#1f3d34" }}>Decisions into companies.</div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "22px",
            color: "#6f6658",
          }}
        >
          <div>Analytics. Operations. Ventures.</div>
          <div>Austin, Texas</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
