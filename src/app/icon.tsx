import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "64px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#06080C",
          color: "#F4F7FA",
          fontSize: 28,
          fontWeight: 700,
        }}
      >
        DA
      </div>
    ),
    size,
  );
}
