"use client";
import { useEffect, useState } from "react";
import { Header, BottomNav, useLang } from "@/components/Chrome";
import MapEmbed from "@/components/MapEmbed";
import { STR } from "@/lib/i18n";
export default function MapPage() {
  const [lang] = useLang(); const t = STR[lang];
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [msg, setMsg] = useState(""); const [locating, setLocating] = useState(false);
  useEffect(() => { try { const s = JSON.parse(localStorage.getItem("fd-location") || "null");
    if (s?.lat != null && s?.lng != null) setCoords(s); } catch {} }, []);
  function useMyLocation() {
    if (!navigator.geolocation) { setMsg(t.locationUnsupported); return; }
    setLocating(true); setMsg(t.locating);
    navigator.geolocation.getCurrentPosition((pos) => {
      const lat = Number(pos.coords.latitude.toFixed(6)), lng = Number(pos.coords.longitude.toFixed(6));
      setCoords({ lat, lng }); setLocating(false); setMsg("");
      try { localStorage.setItem("fd-location", JSON.stringify({ lat, lng })); } catch {}
    }, () => { setLocating(false); setMsg(t.locationDenied); },
    { enableHighAccuracy: true, timeout: 10000 });
  }
  return <><Header /><main className="wrap">
    <h1 className="h">{t.deliverTo}</h1>
    <p className="muted">FlashDrop delivery location</p>
    {coords ? <>
      <MapEmbed lat={coords.lat} lng={coords.lng} height={340} />
      <p className="muted">{t.locationDetected}: {coords.lat}, {coords.lng}</p>
    </> : <div className="card"><div className="pad">
      <b>📍</b><p className="muted">Tap below to see your location on the map inside FlashDrop.</p>
    </div></div>}
    <button className="btn" onClick={useMyLocation} disabled={locating} style={{ width: "100%", marginTop: 12 }}>
      {locating ? t.locating : t.useMyLocation}</button>
    {msg && !locating && <p className="muted">{msg}</p>}
    <a href="/cart" style={{ display: "block", textAlign: "center", marginTop: 14, color: "#ff8a3d", fontWeight: 700 }}>🛒 Go to Cart / Checkout</a>
  </main><BottomNav active="" /></>;
}
