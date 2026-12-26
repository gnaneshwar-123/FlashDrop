import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
// Separate admin: PIN must match ADMIN_PIN env var set by owner in Vercel (never in code/chat).
function pinOk(req: Request) {
  const pin = process.env.ADMIN_PIN;
  return Boolean(pin) && req.headers.get("x-admin-pin") === pin;
}
export async function GET(req: Request) {
  if (!process.env.ADMIN_PIN) return NextResponse.json({ error: "Admin PIN not set. Add ADMIN_PIN in Vercel env, then redeploy." }, { status: 503 });
  if (!pinOk(req)) return NextResponse.json({ error: "Wrong PIN" }, { status: 401 });
  const [orders, customers, recipes, paid, recentOrders, dishes, lowStock] = await Promise.all([
    prisma.order.count(), prisma.user.count({ where: { role: "CUSTOMER" } }), prisma.recipe.count(),
    prisma.payment.aggregate({ _sum: { amountPaise: true }, where: { status: "SUCCESS" } }),
    prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 30, include: { items: true } }),
    prisma.recipe.findMany({ orderBy: { title: "asc" }, select: { id: true, slug: true, title: true, cuisine: true, published: true } }),
    prisma.product.findMany({ where: { stockPacks: { lte: 5 } }, include: { ingredient: { select: { name: true } } }, take: 30 })]);
  return NextResponse.json({ stats: { orders, customers, recipes, revenuePaise: paid._sum.amountPaise ?? 0 },
    recentOrders, dishes, lowStock });
}
export async function PATCH(req: Request) {
  if (!pinOk(req)) return NextResponse.json({ error: "Wrong PIN" }, { status: 401 });
  const { orderId, status, recipeId, published } = await req.json();
  if (orderId && status) {
    const o = await prisma.order.update({ where: { id: orderId }, data: { status } });
    await prisma.notification.create({ data: { userId: o.userId, title: "Order update", body: `Your order is now ${status.replaceAll("_"," ")}.` } });
    return NextResponse.json({ ok: true });
  }
  if (recipeId && typeof published === "boolean") {
    await prisma.recipe.update({ where: { id: recipeId }, data: { published } });
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ error: "Nothing to update" }, { status: 400 });
}
