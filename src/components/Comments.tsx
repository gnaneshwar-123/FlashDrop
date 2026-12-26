"use client";
import { useEffect, useState } from "react";
import { authToken, useLang } from "./Chrome";
import { STR } from "@/lib/i18n";
type C = { id: string; body: string; createdAt: string; user?: { name: string | null } };
export default function Comments({ recipeId }: { recipeId: string }) {
  const [lang] = useLang(); const t = STR[lang];
  const [list, setList] = useState<C[]>([]); const [body, setBody] = useState(""); const [msg, setMsg] = useState("");
  async function load() { try { const r = await fetch(`/api/social?recipeId=${recipeId}`); const d = await r.json(); setList(d.comments ?? []); } catch {} }
  useEffect(() => { load(); }, [recipeId]);
  async function post() {
    const tok = await authToken(); if (!tok) { location.href = "/login"; return; }
    const r = await fetch("/api/social", { method: "POST", headers: { Authorization: `Bearer ${tok}`, "Content-Type": "application/json" },
      body: JSON.stringify({ action: "comment", recipeId, body }) });
    const d = await r.json(); if (d.error) setMsg(d.error); else { setBody(""); setMsg(""); load(); }
  }
  return <section className="sheet"><h2>{t.comments} · {list.length}</h2>
    {list.map((c) => <div key={c.id} style={{padding:"10px 0",borderBottom:"1px solid #26262e"}}>
      <b>{c.user?.name || "Sunny"}</b> <span className="muted">{new Date(c.createdAt).toLocaleDateString()}</span>
      <div>{c.body}</div></div>)}
    {!list.length && <p className="muted">No comments yet. Be first!</p>}
    <input className="input" value={body} onChange={(e)=>setBody(e.target.value)} placeholder={t.writeComment}/>
    {msg && <p className="muted">{msg}</p>}
    <button className="btn" onClick={post}>{t.postComment}</button></section>;
}
