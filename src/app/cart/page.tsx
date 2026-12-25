"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase-browser";
type Item = { id: string; title: string; servings: number; quantity: number; kitPricePaise: number };
export default function Cart() {
  const [items, setItems] = useState<Item[]>([]); const [msg, setMsg] = useState("Loading…");
  const [form, setForm] = useState({ line1: "", city: "", state: "", pinCode: "" });
  async function token() { return (await supabaseBrowser().auth.getSession()).data.session?.access_token; }
  async function load() {
    const t = await token(); if (!t) { setMsg("Please login first."); return; }
    const r = await fetch("/api/cart", { headers: { Authorization: `Bearer ${t}` } });
    const d = await r.json(); setItems(d.items ?? []); setMsg(d.error ?? "");
  }
  useEffect(() => { load(); }, []);
  const subtotal = items.reduce((s, i) => s + i.kitPricePaise * i.quantity, 0);
  const delivery = subtotal >= 49900 || !subtotal ? 0 : 4900;
  async function checkout() {
    const t = await token();
    const r = await fetch("/api/orders", { method: "POST", headers: { Authorization: `Bearer ${t}`, "Content-Type": "application/json" },
      body: JSON.stringify({ address: form, paymentMethod: "COD" }) });
    const d = await r.json();
    setMsg(d.error ?? `Order placed! ID ${d.orderId} · ₹${(d.totalPaise / 100).toFixed(0)} COD`);
    if (!d.error) load();
  }
  return <main className="wrap"><h1 className="h">Your Cart 🛒</h1>
    {msg && <p className="muted">{msg}</p>}
    {!items.length && !msg && <p className="muted">Cart empty. Watch a reel and order its kit.</p>}
    {items.map(i => <div key={i.id} className="card"><div className="pad"><b>{i.title}</b>
      <div className="muted">{i.servings} servings × {i.quantity}</div><b>₹{(i.kitPricePaise * i.quantity / 100).toFixed(0)}</b></div></div>)}
    {!!items.length && <>
      <div className="card"><div className="pad">
        <div>Subtotal ₹{(subtotal / 100).toFixed(0)}</div>
        <div>Delivery {delivery ? `₹${delivery / 100}` : "FREE"}</div>
        <b>Total ₹{((subtotal + delivery) / 100).toFixed(0)}</b>
      </div></div>
      {(["line1", "city", "state", "pinCode"] as const).map(k =>
        <input key={k} className="input" placeholder={k === "pinCode" ? "PIN code" : k} value={form[k]}
          onChange={e => setForm({ ...form, [k]: e.target.value })} />)}
      <button className="btn" onClick={checkout}>Place Order · Cash on Delivery</button>
    </>}
    <nav className="nav"><a href="/">🏠</a><a href="/feed">🎬</a><a href="/cart">🛒</a><a href="/admin">📊</a></nav></main>;
}
