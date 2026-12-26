"use client";
import { useEffect, useState } from "react";
import { Header, BottomNav, authToken, useLang } from "@/components/Chrome";
import { STR, LANGS, type Lang } from "@/lib/i18n";
const FLOW = ["PLACED","ACCEPTED","PREPARING","OUT_FOR_DELIVERY","DELIVERED"];
export default function Profile() {
  const [lang, setLang] = useLang(); const t = STR[lang];
  const [orders, setOrders] = useState<any[]>([]); const [msg, setMsg] = useState("Loading…");
  const [addresses, setAddresses] = useState<any[]>([]); const [saved, setSaved] = useState(0); const [liked, setLiked] = useState(0);
  useEffect(() => { (async () => {
    try { setAddresses(JSON.parse(localStorage.getItem("fd-addresses") || "[]"));
      setSaved(Object.values(JSON.parse(localStorage.getItem("fd-saved") || "{}")).filter(Boolean).length);
      setLiked(Object.values(JSON.parse(localStorage.getItem("fd-liked") || "{}")).filter(Boolean).length); } catch {}
    const tok = await authToken();
    if (!tok) { setMsg("Login to see your orders."); return; }
    const r = await fetch("/api/orders", { headers: { Authorization: `Bearer ${tok}` } });
    const d = await r.json(); setOrders(d.orders ?? []); setMsg(d.error ?? "");
  })(); }, []);
  async function logout() { const { supabaseBrowser } = await import("@/lib/supabase-browser");
    await supabaseBrowser().auth.signOut(); location.href = "/login"; }
  return <main className="wrap"><Header/>
    <h1 className="h">👤 Sunny</h1>
    <div className="grid" style={{gridTemplateColumns:"1fr 1fr 1fr"}}>
      <div className="stat">{t.myOrders}<br/><b>{orders.length}</b></div>
      <div className="stat">{t.saved}<br/><b>{saved}</b></div>
      <div className="stat">{t.liked}<br/><b>{liked}</b></div></div>
    <section className="sheet"><h2>{t.myOrders}</h2>{msg && <p className="muted">{msg}</p>}
      {orders.map((o: any) => <div key={o.id} style={{padding:"12px 0",borderBottom:"1px solid #26262e"}}>
        <div className="row"><b>#{String(o.id).slice(-6).toUpperCase()}</b><span className="chip on">{o.status.replaceAll("_"," ")}</span></div>
        <div className="muted">{o.items?.map((i: any) => i.titleSnapshot).join(", ")}</div>
        <div className="progress" style={{margin:"10px 0"}}><i style={{width:`${Math.max(10,((FLOW.indexOf(o.status)+1)/FLOW.length)*100)}%`}}/></div>
        <div className="muted">{FLOW.map((f)=>f.replaceAll("_"," ")).join(" → ")}</div>
        <b>₹{Math.round(o.totalPaise/100)} COD</b>{o.promoCode && <span className="muted"> · {o.promoCode}</span>}
      </div>)}
      {!orders.length && !msg && <p className="muted">No orders yet.</p>}</section>
    <section className="sheet"><h2>{t.addresses}</h2>
      <p className="muted">Saved on this device only (browser storage), not on server yet.</p>
      {addresses.map((a: any, i: number) => <div key={i} className="card"><div className="pad">{a.line1}, {a.city}, {a.state} {a.pinCode}</div></div>)}
      {!addresses.length && <p className="muted">No saved addresses. Add one at checkout.</p>}</section>
    <section className="sheet">
      <div className="row"><span>{t.language}</span>
        <select className="fd-lang" value={lang} onChange={(e)=>setLang(e.target.value as Lang)}>
          {LANGS.map((l)=><option key={l.code} value={l.code}>{l.label}</option>)}</select></div>
      <p><a href="/notifications">🔔 {t.notifications}</a></p>
      <p><a href="/help">❓ {t.help} · {t.about} · {t.terms} · {t.privacy} · {t.refund}</a></p>
      <button className="btn2" onClick={logout}>{t.logout}</button>
      <a className="btn" href="/login" style={{marginTop:12}}>{t.login} with Google</a>
    </section>
    <BottomNav active="profile"/></main>;
}
