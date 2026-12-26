"use client";
// Separate admin entry: open /admin directly. No links from the customer app.
// PIN is checked server-side against ADMIN_PIN env var (owner sets it in Vercel).
import { useState } from "react";
export default function Admin() {
  const [pin, setPin] = useState(""); const [data, setData] = useState<any>(null); const [msg, setMsg] = useState("");
  async function load(p = pin) {
    const r = await fetch("/api/admin", { headers: { "x-admin-pin": p } });
    const d = await r.json(); if (d.error) { setMsg(d.error); setData(null); } else { setData(d); setMsg(""); }
  }
  async function patch(body: any) {
    await fetch("/api/admin", { method: "PATCH", headers: { "x-admin-pin": pin, "Content-Type": "application/json" }, body: JSON.stringify(body) });
    load();
  }
  if (!data) return <main className="wrap"><h1 className="h">FLASH<b style={{color:"#ff5a1f"}}>DROP</b> Admin</h1>
    <p className="muted">Owner only. Enter admin PIN.</p>
    <input className="input" type="password" inputMode="numeric" value={pin} onChange={(e)=>setPin(e.target.value)} placeholder="Admin PIN"/>
    {msg && <p className="muted">{msg}</p>}
    <button className="btn" onClick={()=>load()}>Unlock</button></main>;
  return <main className="admin"><h1>FlashDrop Administration</h1>
    <div className="grid">
      <div className="stat">Orders<br/><b>{data.stats.orders}</b></div>
      <div className="stat">Customers<br/><b>{data.stats.customers}</b></div>
      <div className="stat">Recipes<br/><b>{data.stats.recipes}</b></div>
      <div className="stat">Verified Revenue<br/><b>₹{Math.round(data.stats.revenuePaise/100)}</b></div></div>
    <h2>Recent orders</h2>
    {data.recentOrders.map((o: any) => <div key={o.id} className="card"><div className="pad">
      <div className="row"><b>#{String(o.id).slice(-6).toUpperCase()} · ₹{Math.round(o.totalPaise/100)}</b>
      <select className="fd-lang" value={o.status} onChange={(e)=>patch({ orderId: o.id, status: e.target.value })}>
        {["PLACED","ACCEPTED","PREPARING","OUT_FOR_DELIVERY","DELIVERED","CANCELLED"].map((s)=><option key={s}>{s}</option>)}
      </select></div>
      <div className="muted">{o.items?.map((i: any)=>i.titleSnapshot).join(", ")}</div></div></div>)}
    <h2>Low stock</h2>
    {data.lowStock.map((p: any) => <div key={p.id} className="card"><div className="pad">⚠️ {p.ingredient.name} — {p.stockPacks} packs left</div></div>)}
    {!data.lowStock.length && <p className="muted">No low-stock items.</p>}
    <h2>Dishes ({data.dishes.length})</h2>
    {data.dishes.map((d: any) => <div key={d.id} className="row" style={{padding:"8px 0",borderBottom:"1px solid #26262e"}}>
      <span>{d.title} <span className="muted">{d.cuisine}</span></span>
      <button className="btn2" onClick={()=>patch({ recipeId: d.id, published: !d.published })}>{d.published ? "Hide" : "Show"}</button></div>)}
  </main>;
}
