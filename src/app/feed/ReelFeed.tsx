"use client";
import { useEffect, useRef, useState } from "react";
type Reel = { id: string; slug: string; title: string; description: string; cuisine: string; videoUrl: string; prepMinutes: number; cookMinutes: number; spiceLevel: number };
export default function ReelFeed({ reels }: { reels: Reel[] }) {
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const [muted, setMuted] = useState(true);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState<Record<string, boolean>>({});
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
    {reels.map((r, i) => <section className="reel" key={r.id}>
      <video ref={(el) => { refs.current[i] = el; }} src={r.videoUrl} loop muted={muted} playsInline preload="metadata"
        onClick={(e) => { const v = e.currentTarget; v.paused ? v.play() : v.pause(); }} />
      <div className="reel-shade" />
      <button className="reel-sound" onClick={() => setMuted(!muted)}>{muted ? "🔇" : "🔊"}</button>
      <div className="reel-actions">
        <button onClick={() => setLiked({ ...liked, [r.id]: !liked[r.id] })}>{liked[r.id] ? "❤️" : "🤍"}</button>
        <button onClick={() => setSaved({ ...saved, [r.id]: !saved[r.id] })}>{saved[r.id] ? "🔖" : "📑"}</button>
        <a href={`/recipes/${r.slug}`}>🍜</a>
      </div>
      <div className="reel-info">
        <div className="chip on">{r.cuisine}</div>
        <h2>{r.title}</h2>
        <p>{r.description}</p>
        <div>⏱ {r.prepMinutes + r.cookMinutes} min · 🌶 {r.spiceLevel}/5</div>
        <a className="btn" href={`/recipes/${r.slug}`}>View Recipe & Order Kit</a>
      </div>
    </section>)}
    <nav className="nav"><a href="/">🏠</a><a href="/feed">🎬</a><a href="/cart">🛒</a><a href="/admin">📊</a></nav>
  </main>;
}
