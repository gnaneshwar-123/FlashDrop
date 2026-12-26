"use client";
import { useEffect, useState } from "react";
import { Header, BottomNav, authToken } from "@/components/Chrome";
export default function Notifications() {
  const [list, setList] = useState<any[]>([]); const [msg, setMsg] = useState("Loading…");
  useEffect(() => { (async () => {
    const tok = await authToken(); if (!tok) { setMsg("Login first."); return; }
    const r = await fetch("/api/notifications", { headers: { Authorization: `Bearer ${tok}` } });
    const d = await r.json(); setList(d.notifications ?? []); setMsg(d.error ?? "");
    await fetch("/api/notifications", { method: "POST", headers: { Authorization: `Bearer ${tok}` } });
  })(); }, []);
  return <main className="wrap"><Header/><h1 className="h">🔔 Notifications</h1>
    {msg && <p className="muted">{msg}</p>}
    {list.map((n: any) => <div key={n.id} className="card"><div className="pad">
      <b>{n.title}</b>{!n.read && <span className="chip on">new</span>}
      <p className="muted">{n.body}</p><small className="muted">{new Date(n.createdAt).toLocaleString()}</small>
    </div></div>)}
    {!list.length && !msg && <p className="muted">No notifications yet. Order updates will appear here.</p>}
    <BottomNav active="profile"/></main>;
}
