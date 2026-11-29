import { ImageResponse } from "next/og";
import { COMPANY, PRODUCTS } from "@/lib/site";

export const alt = `${COMPANY.name}: AI software, products and IT services in Dubai, UAE`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #0C0C17 0%, #161630 100%)",
          color: "#F2F2FA",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>
          <span>Z</span>
          <span style={{ color: "#8E8EFF" }}>A</span>
          <span style={{ color: "#00C9A7" }}>I</span>
          <span>MAH</span>
          <span style={{ fontSize: 16, letterSpacing: 6, marginLeft: 18, color: "#8C8CA6", fontWeight: 600 }}>TECHNOLOGIES</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 70, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, maxWidth: 960 }}>
            We build AI that works for UAE businesses.
          </div>
          <div style={{ fontSize: 28, color: "#BCBCD0", maxWidth: 900, lineHeight: 1.35 }}>
            {`${PRODUCTS.funnl.name} · ${PRODUCTS.sprintx.name} · custom AI development · IT consulting`}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 22, color: "#8C8CA6" }}>
          <span>zaimahtech.ae</span>
          <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 12, height: 12, borderRadius: 99, background: "#00C9A7" }} />
            <span>{COMPANY.location}</span>
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
