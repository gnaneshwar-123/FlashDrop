import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import KitBuilder from "./KitBuilder";
export const dynamic = "force-dynamic";
export default async function Pantry({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const recipe = await prisma.recipe.findFirst({ where: { slug, published: true },
    include: { ingredients: { include: { ingredient: { include: { product: true } } } } } });
  if (!recipe) notFound();
  const items = recipe.ingredients.flatMap((ri: any) => {
    const p = ri.ingredient.product?.active ? ri.ingredient.product : null;
    return p ? [{ id: ri.ingredient.id, name: ri.ingredient.name, quantity: ri.quantity, unit: ri.ingredient.unit,
      packSize: p.packSize, packUnit: p.packUnit, pricePaise: p.pricePaise, stockPacks: p.stockPacks }] : [];
  });
  return <KitBuilder title={recipe.title} recipeId={recipe.id} items={items} />;
}
