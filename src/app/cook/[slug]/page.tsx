import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import CookClient from "./CookClient";
export const dynamic = "force-dynamic";
export default async function Cook({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const recipe = await prisma.recipe.findFirst({ where: { slug, published: true },
    include: { steps: { orderBy: { position: "asc" } },
      ingredients: { include: { ingredient: true } } } });
  if (!recipe) notFound();
  return <CookClient title={recipe.title} slug={recipe.slug}
    steps={recipe.steps.map((s: any) => ({ title: s.title, body: s.body, timerSeconds: s.timerSeconds }))}
    ingredients={recipe.ingredients.map((i: any) => `${i.ingredient.name} — ${i.quantity} ${i.ingredient.unit}`)}/>;
}
