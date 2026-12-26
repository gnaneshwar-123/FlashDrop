"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase-browser";
import { useLang } from "@/components/Chrome";
import { STR } from "@/lib/i18n";
import MapEmbed from "@/components/MapEmbed";
type Item = { id: string; title: string; servings: number; quantity: number; kitPricePaise: number };
export default function Cart() {
  const [items, setItems] = useState<Item[]>([]); const [msg, setMsg] = useState("Loading…");
  const [form, setForm] = useState({ line1: "", city: "", state: "", pinCode: "" });
  const [promo, setPromo] = useState(""); const [applied, setApplied] = useState("");
  const [addresses, setAddresses] = useState<any[]>([]);
  const [lang] = useLang(); const t = STR[lang];
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locMsg, setLocMsg] = useState(""); const [locating, setLocating] = useState(false);
  useEffect(() => { try { setAddresses(JSON.parse(localStorage.getItem("fd-addresses") || "[]"));
    const saved = JSON.parse(localStorage.getItem("fd-location") || "null");
    if (saved?.lat != null && saved?.lng != null) setCoords(saved); } catch {} }, []);
  function useMyLocation() {
    if (!navigator.geolocation) { setLocMsg(t.locationUnsupported); return; }
    setLocating(true); setLocMsg(t.locating);
    navigator.geolocation.getCurrentPosition((pos) => {
      const lat = Number(pos.coords.latitude.toFixed(6)), lng = Number(pos.coords.longitude.toFixed(6));
      setCoords({ lat, lng }); setLocating(false); setLocMsg("");
      try { localStorage.setItem("fd-location", JSON.stringify({ lat, lng })); } catch {}
      const pin = `📍 ${lat},${lng}`;
      setForm((f) => f.line1.includes(pin) ? f
        : { ...f, line1: f.line1 ? `${f.line1} (${pin})` : pin });
    }, () => { setLocating(false); setLocMsg(t.locationDenied); },
    { enableHighAccuracy: true, timeout: 10000 });
  }
  async function token() { return (await supabaseBrowser().auth.getSession()).data.session?.access_token; }
  async function load() {
    const t = await token(); if (!t) { setMsg("Please login first."); return; }
    const r = await fetch("/api/cart", { headers: { Authorization: `Bearer ${t}` } });
    const d = await r.json(); setItems(d.items ?? []); setMsg(d.error ?? "");
  }
  useEffect(() => { load(); }, []);
  const subtotal = items.reduce((s: any, i: any) => s + i.kitPricePaise * i.quantity, 0);
  const delivery = subtotal >= 49900 || !subtotal ? 0 : 4900;
  const discount = applied === "FLASH50" && subtotal >= 49900 ? 5000 : applied === "FIRST100" && subtotal >= 69900 ? 10000 : 0;
  async function checkout() {
    const t = await token();
    const r = await fetch("/api/orders", { method: "POST", headers: { Authorization: `Bearer ${t}`, "Content-Type": "application/json" },
      body: JSON.stringify({ address: form, paymentMethod: "COD", promoCode: applied }) });
    const d = await r.json();
    setMsg(d.error ?? `Order placed! ID ${d.orderId} · ₹${(d.totalPaise / 100).toFixed(0)} COD`);
    if (!d.error) load();
  }
  return <main className="wrap"><h1 className="h">Your Cart 🛒</h1>
    {msg && <p className="muted">{msg}</p>}
    {!items.length && !msg && <p className="muted">Cart empty. Watch a reel and order its kit.</p>}
    {items.map((i: any) => <div key={i.id} className="card"><div className="pad"><b>{i.title}</b>
      <div className="muted">{i.servings} servings × {i.quantity}</div><b>₹{(i.kitPricePaise * i.quantity / 100).toFixed(0)}</b></div></div>)}
    {!!items.length && <>
      <div className="card"><div className="pad">
        <div>Subtotal ₹{(subtotal / 100).toFixed(0)}</div>
        <div>Delivery {delivery ? `₹${delivery / 100}` : "FREE"}</div>
        {discount > 0 && <div>Promo {applied} −₹{discount / 100}</div>}
        <b>Total ₹{((subtotal + delivery - discount) / 100).toFixed(0)}</b>
      </div></div>
      <div className="row"><input className="input" placeholder="Promo code (FLASH50 / FIRST100)" value={promo}
          onChange={e => setPromo(e.target.value.toUpperCase())}/>
        <button className="btn2" onClick={() => setApplied(promo.trim())}>Apply</button></div>
      {applied && !discount && <p className="muted">Promo needs higher subtotal (FLASH50 ₹499+, FIRST100 ₹699+ first order). Server checks at checkout.</p>}
      {!!addresses.length && <><h3>Saved addresses (this device)</h3>
        {addresses.map((a: any, idx: number) => <button key={idx} className="chip" onClick={() => setForm(a)}>
          {a.line1}, {a.city} {a.pinCode}</button>)}</>}
      <button className="btn2" onClick={useMyLocation} disabled={locating}
        style={{width:"100%",margin:"10px 0 4px",background:"#2a1608",color:"#ff8a3d",border:"1px solid #ff5a1f"}}>
        {locating ? t.locating : t.useMyLocation}</button>
      {locMsg && !locating && <p className="muted">{locMsg}</p>}
      {coords && <>
        <MapEmbed lat={coords.lat} lng={coords.lng} height={240} />
        <p className="muted">{t.locationDetected}: {coords.lat}, {coords.lng} ·{" "}
          <a href={`https://www.google.com/maps?q=${coords.lat},${coords.lng}`} target="_blank"
            rel="noopener noreferrer" style={{color:"#ff8a3d",fontWeight:700}}>{t.openInMaps}</a></p>
      </>}
      {(["line1", "city", "state", "pinCode"] as const).map((k) =>
        <input key={k} className="input" placeholder={k === "pinCode" ? "PIN code" : k} value={form[k]}
          onChange={e => setForm({ ...form, [k]: e.target.value })} />)}
      <button className="btn2" onClick={() => { const next = [...addresses, form];
          setAddresses(next); localStorage.setItem("fd-addresses", JSON.stringify(next)); setMsg("Address saved on this device."); }}>
          Save address (this device)</button>
      <button className="btn" onClick={checkout} style={{marginTop:12}}>Place Order · Cash on Delivery</button>
      <p className="muted">Online payment is not connected yet — COD only. No fake payment success.</p>
    </>}
    <nav className="nav"><a href="/">🏠<small>Home</small></a><a href="/feed">🎬<small>Reels</small></a><a href="/cart" className="nav-on">🛒<small>Cart</small></a><a href="/profile">👤<small>Profile</small></a></nav></main>;
}
