"use client";
export default function MapEmbed({ lat, lng, height = 260 }: { lat: number; lng: number; height?: number }) {
  return <div style={{ borderRadius: 16, overflow: "hidden", border: "1px solid #ff5a1f", margin: "10px 0", background: "#161616" }}>
    <iframe title="Google Map" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
      src={`https://www.google.com/maps?q=${lat},${lng}&z=16&output=embed`}
      style={{ width: "100%", height, border: 0, display: "block" }} allowFullScreen />
  </div>;
}
