"use client";
import { useEffect, useState } from "react";
import { LANGS, STR, type Lang } from "@/lib/i18n";
export function useLang(): [Lang, (l: Lang) => void] {
  const [lang, setLang] = useState<Lang>("en");
  useEffect(() => {
    const read = () => { const s = localStorage.getItem("fd-lang") as Lang | null; if (s) setLang(s); };
    read(); window.addEventListener("fd-lang", read); return () => window.removeEventListener("fd-lang", read);
  }, []);
  return [lang, (l) => { setLang(l); localStorage.setItem("fd-lang", l); window.dispatchEvent(new Event("fd-lang")); }];
}
export function Header() {
  const [lang, setLang] = useLang();
  const [mapsUrl, setMapsUrl] = useState("https://www.google.com/maps/search/?api=1&query=restaurants+near+me");
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("fd-location") || "null");
      if (saved?.lat != null && saved?.lng != null)
        setMapsUrl(`https://www.google.com/maps?q=${saved.lat},${saved.lng}`);
    } catch {}
  }, []);
  return <header className="fd-header">
    <a href="/" className="fd-logo"><img src="/logo.webp" alt="FlashDrop logo" width={42} height={42} style={{borderRadius:10}} /><span>FLASH<b>DROP</b><small>{STR[lang].tagline}</small></span></a>
    <span style={{display:"flex",gap:8,alignItems:"center"}}>
      <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="fd-lang"
        style={{textDecoration:"none",whiteSpace:"nowrap"}} aria-label={STR[lang].openInMaps}>{STR[lang].deliverTo}</a>
      <select aria-label="Language" className="fd-lang" value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
        {LANGS.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
      </select>
    </span>
  </header>;
}
export function BottomNav({ active }: { active: string }) {
  const [lang] = useLang(); const t = STR[lang];
  const items = [["home","/","🏠",t.home],["reels","/feed","🎬",t.reels],["cart","/cart","🛒",t.cart],["profile","/profile","👨‍🍳",t.profile]] as const;
  return <nav className="nav">{items.map(([k,href,icon,label]) =>
    <a key={k} href={href} className={active===k?"nav-on":""}><span>{icon}</span><small>{label}</small></a>)}</nav>;
}
export async function authToken(): Promise<string | undefined> {
  try { const { supabaseBrowser } = await import("@/lib/supabase-browser");
    return (await supabaseBrowser().auth.getSession()).data.session?.access_token; } catch { return undefined; }
}
