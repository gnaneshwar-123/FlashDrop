"use client";
import { useEffect, useRef, useState } from "react";
import Comments from "@/components/Comments";
import { authToken } from "@/components/Chrome";
type Reel = { id: string; slug: string; title: string; description: string; cuisine: string; videoUrl: string; prepMinutes: number; cookMinutes: number; spiceLevel: number };
export default function ReelFeed({ reels }: { reels: Reel[] }) {
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const [muted, setMuted] = useState(true);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const [showComments, setShowComments] = useState<string | null>(null);
  const [following, setFollowing] = useState(false);
  useEffect(() => { try {
    setLiked(JSON.parse(localStorage.getItem("fd-liked") || "{}"));
    setSaved(JSON.parse(localStorage.getItem("fd-saved") || "{}"));
    setFollowing(localStorage.getItem("fd-follow") === "1");
    const slug = location.hash.replace("#", "");
    if (slug) document.getElementById("reel-" + slug)?.scrollIntoView();
  } catch {} }, []);
  async function social(action: string, id: string) {
    const t = await authToken(); if (!t) return;
    fetch("/api/social", { method: "POST", headers: { Authorization: `Bearer ${t}`, "Content-Type": "application/json" },
      body: JSON.stringify({ action, recipeId: id }) }).catch(() => {});
  }
  function toggle(kind: "liked" | "saved", id: string) {
    const cur = kind === "liked" ? liked : saved; const next = { ...cur, [id]: !cur[id] };
    (kind === "liked" ? setLiked : setSaved)(next);
    localStorage.setItem(kind === "liked" ? "fd-liked" : "fd-saved", JSON.stringify(next));
    social(kind === "liked" ? (next[id] ? "like" : "unlike") : (next[id] ? "save" : "unsave"), id);
  }
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const v = e.target as HTMLVideoElement;
        if (e.intersectionRatio > 0.65) { v.play().catch(() => {}); } else { v.pause(); }
      });
    }, { threshold: [0.65] });
    refs.current.forEach((v) => v && obs.observe(v));
    return () => obs.disconnect();
  }, [reels]);
  if (!reels.length) return <main className="wrap"><h1 className="h">Recipe Reels 🎬</h1><p className="muted">No published recipe videos yet.</p></main>;
  return <main className="reels">
    {reels.map((r, i) => <section className="reel" key={r.id} id={`reel-${r.slug}`}>
      <video ref={(el) => { refs.current[i] = el; }} src={r.videoUrl} loop muted={muted} playsInline preload="metadata"
        onClick={(e) => { const v = e.currentTarget; v.paused ? v.play() : v.pause(); }} />
      <div className="reel-shade" />
      <button className="reel-sound" onClick={() => setMuted(!muted)}>{muted ? "🔇" : "🔊"}</button>
      <div className="reel-actions">
        <button onClick={() => toggle("liked", r.id)}>{liked[r.id] ? "❤️" : "🤍"}</button>
        <button onClick={() => toggle("saved", r.id)}>{saved[r.id] ? "🔖" : "📑"}</button>
        <button onClick={() => setShowComments(showComments === r.id ? null : r.id)}>💬</button>
        <a href={`/recipes/${r.slug}`}>🍜</a>
      </div>
      <div className="reel-info">
        <div className="chip on">{r.cuisine}</div>
        <button className="chip" onClick={() => { const v = !following; setFollowing(v); localStorage.setItem("fd-follow", v ? "1" : "0"); }}>
          {following ? "✓ Following FlashDrop Kitchen" : "+ Follow FlashDrop Kitchen"}</button>
        <h2>{r.title}</h2>
        <p>{r.description}</p>
        <div>⏱ {r.prepMinutes + r.cookMinutes} min · 🌶 {r.spiceLevel}/5</div>
        <a className="btn" href={`/recipes/${r.slug}`}>View Recipe & Order Kit</a>
        {showComments === r.id && <div style={{maxHeight:"38dvh",overflowY:"auto"}}><Comments recipeId={r.id}/></div>}
      </div>
    </section>)}
    <nav className="nav"><a href="/">🏠<small>Home</small></a><a href="/feed" className="nav-on">🎬<small>Reels</small></a><a href="/cart">🛒<small>Cart</small></a><a href="/profile">👤<small>Profile</small></a></nav>
  </main>;
}
