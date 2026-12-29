import { ImageResponse } from "next/og"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

// Full bleed: iOS rounds the corners itself
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#0a0a0a" }}>
        <svg viewBox="0 0 40 40" width={180} height={180}>
          <path d="M26.4 14.6a8.4 8.4 0 1 0 0 10.8" fill="none" stroke="#fff" strokeWidth={5} />
        </svg>
      </div>
    ),
    size
  )
}
