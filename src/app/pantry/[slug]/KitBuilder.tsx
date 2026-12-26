"use client";
import { useMemo, useState } from "react";
type Item = { id: string; name: string; quantity: number; unit: string; packSize: number; packUnit: string; pricePaise: number; stockPacks: number };
export default function KitBuilder({ title, recipeId, items }: { title: string; recipeId: string; items: Item[] }) {
  const [owned, setOwned] = useState<Record<string, boolean>>({});
  const [servings, setServings] = useState(2);
  const lines = items.map((i) => {
    const need = (i.quantity * servings) / 2;
    const packs = Math.max(1, Math.ceil(need / i.packSize));
    return { ...i, need, packs, total: packs * i.pricePaise, out: packs > i.stockPacks };
  });
  const buy = lines.filter((l) => !owned[l.id]);
  const total = useMemo(() => buy.reduce((s: any, l: any) => s + l.total, 0), [buy]);
  return <main className="wrap">
    <a href="/feed">← Reels</a>
    <h1 className="h">{title}</h1>
    <p className="muted">Tick what you already have at home. We remove it from your kit.</p>
    <div>
      <span className="chip">Servings</span>
      {[2, 4, 6].map((n) => <button key={n} className={servings === n ? "chip on" : "chip"} onClick={() => setServings(n)}>{n}</button>)}
    </div>
    {lines.map((l) => <label key={l.id} className="card" style={{ display: "flex", gap: 12, alignItems: "center", padding: 16, opacity: owned[l.id] ? 0.45 : 1 }}>
      <input type="checkbox" checked={!!owned[l.id]} onChange={() => setOwned({ ...owned, [l.id]: !owned[l.id] })} />
      <span style={{ flex: 1 }}><b>{l.name}</b><br /><span className="muted">Need {Math.round(l.need)} {l.unit} · {l.packs} × {l.packSize}{l.packUnit} pack{l.out ? " · OUT OF STOCK" : ""}</span></span>
      <b>{owned[l.id] ? "Owned" : `₹${(l.total / 100).toFixed(0)}`}</b>
    </label>)}
    <div className="card"><div className="pad">
      <b>Kit total: ₹{(total / 100).toFixed(0)}</b>
      <div className="muted">{buy.length} items to buy · {lines.length - buy.length} already at home</div>
    </div></div>
    <button className="btn" disabled={!buy.length || buy.some((l) => l.out)} onClick={async () => {
      const { supabaseBrowser } = await import("@/lib/supabase-browser");
      const t = (await supabaseBrowser().auth.getSession()).data.session?.access_token;
      if (!t) { location.href = "/login"; return; }
      const r = await fetch("/api/cart", { method: "POST", headers: { Authorization: `Bearer ${t}`, "Content-Type": "application/json" },
        body: JSON.stringify({ recipeId, servings, excludedIngredientIds: lines.filter((l: any) => owned[l.id]).map((l: any) => l.id) }) });
      const d = await r.json();
      if (d.error) alert(d.error); else location.href = "/cart";
    }}>Add Kit to Cart</button>
    <nav className="nav"><a href="/">🏠<small>Home</small></a><a href="/feed">🎬<small>Reels</small></a><a href="/cart">🛒<small>Cart</small></a><a href="/profile">👤<small>Profile</small></a></nav>
  </main>;
}
