"use client";
import { useMemo, useState } from "react";
import { Header, BottomNav, useLang } from "@/components/Chrome";
import { STR, dishName } from "@/lib/i18n";
import { CATEGORIES, DISH_META } from "@/lib/catalogue";
export type Dish = { id:string; slug:string; title:string; description:string; cuisine:string; videoUrl:string|null;
  prepMinutes:number; cookMinutes:number; spiceLevel:number; difficulty:string; kitPricePaise:number };
export default function HomeClient({ dishes, dbError, configured }: { dishes: Dish[]; dbError: string; configured: boolean }) {
  const [lang] = useLang(); const t = STR[lang];
  const [q, setQ] = useState(""); const [cat, setCat] = useState("All");
  const [vegOnly, setVegOnly] = useState(false); const [sort, setSort] = useState("rating");
  const list = useMemo(() => {
    let l = dishes.filter((d) => {
      const meta = DISH_META[d.slug];
      const inCat = cat === "All" || d.cuisine === cat || meta?.tags.includes(cat);
      const inQ = !q || (d.title + " " + d.cuisine).toLowerCase().includes(q.toLowerCase());
      return inCat && inQ && (!vegOnly || meta?.veg);
    });
    if (sort === "price") l = [...l].sort((a,b) => a.kitPricePaise - b.kitPricePaise);
    if (sort === "time") l = [...l].sort((a,b) => (a.prepMinutes+a.cookMinutes) - (b.prepMinutes+b.cookMinutes));
    return l;
  }, [dishes, q, cat, vegOnly, sort]);
  return <main className="wrap">
    <Header/>
    <div className="muted">{t.welcome}</div>
    <h1 className="h">{t.whats}</h1>
    <div className="search">🔍 <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder={t.search}/></div>
    <div className="offer">FLASH50<small>₹50 off above ₹499 · FIRST100: ₹100 off first order above ₹699</small></div>
    <div className="chips">{CATEGORIES.map((c)=>
      <button key={c} className={cat===c?"chip on":"chip"} onClick={()=>setCat(c)}>{c}</button>)}</div>
    <div className="row">
      <label><input type="checkbox" checked={vegOnly} onChange={(e)=>setVegOnly(e.target.checked)}/> {t.vegOnly}</label>
      <label className="muted">{t.sort} <select className="fd-lang" value={sort} onChange={(e)=>setSort(e.target.value)}>
        <option value="rating">{t.rating}</option><option value="price">{t.priceLow}</option><option value="time">{t.time}</option>
      </select></label>
    </div>
    <h2>{t.reelsForYou}</h2>
    <div className="reels-row">{dishes.filter(d=>d.videoUrl).slice(0,14).map((d)=>
      <a key={d.id} className="reel-card" href={`/feed#${d.slug}`}>
        <video src={d.videoUrl!} muted playsInline preload="metadata"/>
        <span>▶ {dishName(d.slug,d.title,lang,DISH_META[d.slug])}</span></a>)}</div>
    <h2>{t.allDishes} · {list.length}</h2>
    {!configured && <div className="card"><div className="pad"><b>Setup pending</b>
      <p className="muted">Supabase is not connected yet. Add your real keys in Vercel environment variables. No demo data is shown.</p></div></div>}
    {dbError && <div className="card"><div className="pad">{dbError}</div></div>}
    {configured && !dbError && list.length===0 && <p className="muted">{t.noDishes}</p>}
    <div className="dish-grid">{list.map((d)=>{ const meta=DISH_META[d.slug]; return <article className="dish" key={d.id}>
      {d.videoUrl && <a href={`/recipes/${d.slug}`}><video src={d.videoUrl} muted playsInline preload="metadata"/></a>}
      <div className="pad">
        <span className={meta?.veg?"veg-dot":"veg-dot nonveg-dot"}/> <span className="muted">{d.cuisine}</span>
        <h3>{dishName(d.slug,d.title,lang,meta)}</h3>
        <div className="muted">⏱ {d.prepMinutes+d.cookMinutes} {t.min} · 🌶 {d.spiceLevel}/5 · {d.difficulty}</div>
        <div className="row" style={{marginTop:10}}><b>{d.kitPricePaise?`₹${Math.round(d.kitPricePaise/100)}`:""}</b>
          <a className="add-btn" href={`/pantry/${d.slug}`}>{t.add}</a></div>
      </div></article>; })}</div>
    <BottomNav active="home"/>
  </main>;
}
