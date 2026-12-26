import { prisma } from "@/lib/prisma";
import { supabaseConfigured } from "@/lib/supabase";
import HomeClient, { type Dish } from "./HomeClient";
export const dynamic = "force-dynamic";
export default async function Home() {
  let dishes: Dish[] = []; let dbError = "";
  if (supabaseConfigured) {
    try {
      const recipes = await prisma.recipe.findMany({ where: { published: true }, take: 100,
        orderBy: { createdAt: "asc" },
        include: { ingredients: { include: { ingredient: { include: { product: true } } } } } });
      dishes = recipes.map((r: any) => ({ id:r.id, slug:r.slug, title:r.title, description:r.description,
        cuisine:r.cuisine, videoUrl:r.videoUrl, prepMinutes:r.prepMinutes, cookMinutes:r.cookMinutes,
        spiceLevel:r.spiceLevel, difficulty:r.difficulty,
        kitPricePaise: r.ingredients.reduce((s:number,ri:any)=>s+(ri.ingredient.product?.pricePaise??0),0) }));
    } catch { dbError = "Database connection failed. Check DATABASE_URL / DIRECT_URL in Vercel env."; }
  }
  return <HomeClient dishes={dishes} dbError={dbError} configured={supabaseConfigured}/>;
}
