import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
export default async function RecipePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const recipe = await prisma.recipe.findFirst({
    where: { slug, published: true },
    include: {
      ingredients: { include: { ingredient: true } },
      steps: { orderBy: { position: "asc" } },
    },
  });
  if (!recipe) notFound();
  return <main className="wrap">
    <a href="/">← Back</a>
    {recipe.imageUrl && <img src={recipe.imageUrl} alt={recipe.title} style={{width:"100%",borderRadius:24,marginTop:16}}/>}
    <h1 className="h">{recipe.title}</h1>
    <p className="muted">{recipe.description}</p>
    <div>
      <span className="chip on">⏱ {recipe.prepMinutes + recipe.cookMinutes} min</span>
      <span className="chip">🍽 {recipe.servings} servings</span>
      <span className="chip">🔥 {recipe.difficulty}</span>
      <span className="chip">🌶 {recipe.spiceLevel}/5</span>
    </div>
    <h2>Ingredients</h2>
    {recipe.ingredients.map((i: any) => <div key={i.id} className="card"><div className="pad">
      <b>{i.ingredient.name}</b> — {i.quantity} {i.ingredient.unit}
      {i.note && <div className="muted">{i.note}</div>}
      {i.substitution && <div className="muted">Substitute: {i.substitution}</div>}
    </div></div>)}
    <h2>Cooking Steps</h2>
    {recipe.steps.map((s: any) => <div key={s.id} className="card"><div className="pad">
      <b>{String(s.position).padStart(2,"0")} · {s.title}</b>
      <p className="muted">{s.body}</p>
      {s.timerSeconds && <span className="chip">⏲ {Math.round(s.timerSeconds/60)} min timer</span>}
    </div></div>)}
    <a className="btn" href={`/pantry/${recipe.slug}`}>Check My Pantry & Build Kit</a>
    <nav className="nav"><a href="/">🏠</a><a href="/feed">🎬</a><a href="/cart">🛒</a><a href="/admin">📊</a></nav>
  </main>;
}
