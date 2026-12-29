import { ImageResponse } from "next/og";

export const alt =
  "ORYX Hospitality & Cruise Ship Training Center — Yangon, Myanmar";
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
          justifyContent: "space-between",
          padding: "72px 80px",
          background:
            "radial-gradient(circle at 12% 8%, rgba(194,106,53,0.55), transparent 42%), radial-gradient(circle at 90% 95%, rgba(62,140,125,0.45), transparent 45%), linear-gradient(140deg, #143a36 0%, #0d2a27 62%, #1a4a44 100%)",
          color: "#f7f1e5",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 28,
            border: "1px solid rgba(228,169,123,0.4)",
            borderRadius: 36,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 90,
            top: 60,
            width: 280,
            height: 380,
            borderRadius: "140px 140px 28px 28px",
            border: "2px solid rgba(228,169,123,0.35)",
            display: "flex",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 16,
              height: 16,
              background: "#e4a97b",
              transform: "rotate(45deg)",
              display: "flex",
            }}
          />
          <div
            style={{
              fontSize: 26,
              letterSpacing: 9,
              color: "#e4a97b",
              fontWeight: 700,
              display: "flex",
            }}
          >
            ORYX
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 68,
              lineHeight: 1.08,
              fontWeight: 700,
              maxWidth: 880,
              display: "flex",
              flexDirection: "column",
              color: "#f7f1e5",
            }}
          >
            <span>Hospitality &amp; Cruise Ship</span>
            <span>Training Center</span>
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#e4a97b",
              letterSpacing: 1,
              display: "flex",
            }}
          >
            Practical careers. Real skills. Yangon, Myanmar.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 21,
            color: "rgba(247,241,229,0.68)",
          }}
        >
          <div style={{ display: "flex", gap: 12 }}>
            <span>Housekeeping</span>
            <span>·</span>
            <span>F&amp;B Service</span>
            <span>·</span>
            <span>Front Office</span>
            <span>·</span>
            <span>Kitchen</span>
            <span>·</span>
            <span>Cruise Ship</span>
          </div>
          <div
            style={{
              display: "flex",
              background: "#c26a35",
              color: "#fffdf8",
              fontWeight: 700,
              padding: "10px 22px",
              borderRadius: 999,
            }}
          >
            Apply now
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
