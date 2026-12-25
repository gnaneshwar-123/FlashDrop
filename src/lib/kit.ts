import { prisma } from "./prisma";
export async function priceKit(recipeId: string, servings: number, excluded: string[]) {
  const recipe = await prisma.recipe.findFirst({ where: { id: recipeId, published: true },
    include: { ingredients: { include: { ingredient: { include: { product: true } } } } } });
  if (!recipe) throw new Error("Recipe not found");
  const lines = recipe.ingredients.filter((ri: any) => !excluded.includes(ri.ingredientId)).map((ri: any) => {
    const p = ri.ingredient.product;
    if (!p || !p.active) throw new Error(`${ri.ingredient.name} is unavailable`);
    const need = ri.quantity * servings / recipe.servings;
    const packs = Math.max(1, Math.ceil(need / p.packSize));
    if (packs > p.stockPacks) throw new Error(`${ri.ingredient.name} is out of stock`);
    return { ingredientId: ri.ingredientId, name: ri.ingredient.name, productId: p.id, packs, pricePaise: packs * p.pricePaise };
  });
  return { recipe, lines, totalPaise: lines.reduce((s: any, l: any) => s + l.pricePaise, 0) };
}
export async function requireUser(req: Request) {
  const token = req.headers.get("authorization")?.replace("Bearer ", "");
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!token || !url || !anon) return null;
  const { createClient } = await import("@supabase/supabase-js");
  const { data } = await createClient(url, anon).auth.getUser(token);
  return data.user;
}
