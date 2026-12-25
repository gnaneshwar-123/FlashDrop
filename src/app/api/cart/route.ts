import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { priceKit, requireUser } from "@/lib/kit";
export async function POST(req: Request) {
  const user = await requireUser(req);
  if (!user) return NextResponse.json({ error: "Login required" }, { status: 401 });
  const { recipeId, servings = 2, excludedIngredientIds = [] } = await req.json();
  try {
    const kit = await priceKit(recipeId, servings, excludedIngredientIds);
    const cart = await prisma.cart.upsert({ where: { userId: user.id }, create: { userId: user.id }, update: {} });
    const item = await prisma.cartItem.create({ data: { cartId: cart.id, recipeId, servings, excludedIngredientIds, kitPricePaise: kit.totalPaise } });
    return NextResponse.json({ item, lines: kit.lines });
  } catch (e) { return NextResponse.json({ error: (e as Error).message }, { status: 400 }); }
}
export async function GET(req: Request) {
  const user = await requireUser(req);
  if (!user) return NextResponse.json({ error: "Login required" }, { status: 401 });
  const cart = await prisma.cart.findUnique({ where: { userId: user.id }, include: { items: true } });
  const items = await Promise.all((cart?.items ?? []).map(async (i: any) => ({
    ...i, title: (await prisma.recipe.findUnique({ where: { id: i.recipeId }, select: { title: true } }))?.title ?? "Recipe",
  })));
  return NextResponse.json({ items, subtotalPaise: items.reduce((s: any, i: any) => s + i.kitPricePaise * i.quantity, 0) });
}
export async function DELETE(req: Request) {
  const user = await requireUser(req);
  if (!user) return NextResponse.json({ error: "Login required" }, { status: 401 });
  const { itemId } = await req.json();
  await prisma.cartItem.deleteMany({ where: { id: itemId, cart: { userId: user.id } } });
  return NextResponse.json({ ok: true });
}
