import { prisma } from "@/lib/prisma";
import { supabaseConfigured } from "@/lib/supabase";
export const dynamic = "force-dynamic";
export default async function Home() {
  let recipes: any[] = []; let dbError = "";
  if (supabaseConfigured) {
    try { recipes = await prisma.recipe.findMany({ where: { published: true }, take: 20, orderBy: { createdAt: "desc" } }); }
    catch (e) { dbError = "Database connection failed. Check DATABASE_URL / DIRECT_URL in .env."; }
  }
  return <main className="wrap">
    <div className="muted">Hi, welcome to FlashDrop 👋</div>
    <h1 className="h">What's cooking<br/>today?</h1>
    <div className="search">🔍 Search recipes, cuisines…</div>
    <div className="cats">{[["🍜","Korean"],["🍣","Japanese"],["🥟","Chinese"],["🍲","Thai"],["🍛","Vietnamese"],["🍱","More Asian"]].map(([e,n])=><div className="cat" key={n}><i>{e}</i>{n}</div>)}</div>
    <h2>Trending Recipes</h2>
    {!supabaseConfigured && <div className="card"><div className="pad"><b>Setup pending</b><p className="muted">Supabase is not connected yet. Add your real keys to <code>.env</code> (see .env.example), run the migration, then published recipes will appear here. No demo data is shown.</p></div></div>}
    {dbError && <div className="card"><div className="pad">{dbError}</div></div>}
    {supabaseConfigured && !dbError && recipes.length===0 && <p className="muted">No published recipes yet. Add them from the admin dashboard.</p>}
    {recipes.map(r=><a className="card" key={r.id} href={`/recipes/${r.slug}`} style={{display:"block"}}>
      {r.imageUrl && <img src={r.imageUrl} alt={r.title}/>}
      <div className="pad"><b>{r.title}</b><div className="muted">⏱ {r.prepMinutes+r.cookMinutes} min · {r.difficulty} · 🌶 {r.spiceLevel}/5</div></div></a>)}
    <nav className="nav"><a href="/">🏠</a><a href="/feed">🎬</a><a href="/cart">🛒</a><a href="/admin">📊</a></nav>
  </main>;
}
