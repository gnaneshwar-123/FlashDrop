import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Comments from "@/components/Comments";
export const dynamic = "force-dynamic";
export default async function RecipePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const recipe = await prisma.recipe.findFirst({ where: { slug, published: true },
    include: { ingredients: { include: { ingredient: { include: { product: true } } } },
      steps: { orderBy: { position: "asc" } } } });
  if (!recipe) notFound();
  const kit = recipe.ingredients.reduce((s: number, i: any) => s + (i.ingredient.product?.pricePaise ?? 0), 0);
  return <main className="wrap">
    <a href="/">← FLASH<b style={{color:"#ff5a1f"}}>DROP</b></a>
    {recipe.videoUrl && <video src={recipe.videoUrl} controls playsInline muted loop
      style={{width:"100%",height:420,objectFit:"cover",borderRadius:24,marginTop:16,background:"#000"}}/>}
    <h1 className="h">{recipe.title}</h1>
    <p className="muted">{recipe.description}</p>
    <div><span className="chip on">⏱ {recipe.prepMinutes + recipe.cookMinutes} min</span>
      <span className="chip">🍽 {recipe.servings} servings</span><span className="chip">🔥 {recipe.difficulty}</span>
      <span className="chip">🌶 {recipe.spiceLevel}/5</span><span className="chip">{recipe.cuisine}</span>
      {kit>0 && <span className="chip">Kit ₹{Math.round(kit/100)}</span>}</div>
    <h2>Ingredients</h2>
    {recipe.ingredients.map((i: any) => <div key={i.id} className="card"><div className="pad">
      <b>{i.ingredient.name}</b> — {i.quantity} {i.ingredient.unit}
      {i.ingredient.product && <span className="muted"> · pack ₹{Math.round(i.ingredient.product.pricePaise/100)}</span>}
      {i.note && <div className="muted">{i.note}</div>}
      {i.substitution && <div className="muted">Substitute: {i.substitution}</div>}
    </div></div>)}
    <h2>Cooking Steps</h2>
    {recipe.steps.map((s: any) => <div key={s.id} className="card"><div className="pad">
      <b>{String(s.position).padStart(2,"0")} · {s.title}</b><p className="muted">{s.body}</p>
      {s.timerSeconds && <span className="chip">⏲ {Math.round(s.timerSeconds/60)} min timer</span>}
    </div></div>)}
    <a className="btn" href={`/cook/${recipe.slug}`}>▶ Start Cooking</a>
    <a className="btn" href={`/pantry/${recipe.slug}`} style={{marginTop:12,background:"#26262e"}}>Check My Pantry & Build Kit</a>
    <Comments recipeId={recipe.id}/>
    <nav className="nav"><a href="/">🏠<small>Home</small></a><a href="/feed">🎬<small>Reels</small></a>
      <a href="/cart">🛒<small>Cart</small></a><a href="/profile">👤<small>Profile</small></a></nav>
  </main>;
}
