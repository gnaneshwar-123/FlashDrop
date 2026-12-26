import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { priceKit, requireUser } from "@/lib/kit";
const DELIVERY_FEE = 4900, FREE_ABOVE = 49900;
export async function POST(req: Request) {
  const user = await requireUser(req);
  if (!user) return NextResponse.json({ error: "Login required" }, { status: 401 });
  const { address, paymentMethod = "COD", promoCode = "" } = await req.json();
  if (paymentMethod !== "COD") return NextResponse.json({ error: "Online payment gateway not connected yet. Use COD." }, { status: 400 });
  if (!address?.line1 || !address?.city || !/^[1-9][0-9]{5}$/.test(address?.pinCode ?? ""))
    return NextResponse.json({ error: "Enter address with a valid 6-digit PIN code" }, { status: 400 });
  const cart = await prisma.cart.findUnique({ where: { userId: user.id }, include: { items: true } });
  if (!cart?.items.length) return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  try {
    const kits = await Promise.all(cart.items.map((i: any) => priceKit(i.recipeId, i.servings, i.excludedIngredientIds)));
    const subtotal = kits.reduce((s: any, k: any, idx: any) => s + k.totalPaise * cart.items[idx].quantity, 0);
    const delivery = subtotal >= FREE_ABOVE ? 0 : DELIVERY_FEE;
    // Server-validated promos (same as Space): FLASH50 / FIRST100
    let discount = 0; const code = String(promoCode).trim().toUpperCase();
    if (code === "FLASH50") { if (subtotal < 49900) return NextResponse.json({ error: "FLASH50 needs ₹499+ subtotal" }, { status: 400 }); discount = 5000; }
    else if (code === "FIRST100") {
      if (subtotal < 69900) return NextResponse.json({ error: "FIRST100 needs ₹699+ subtotal" }, { status: 400 });
      if (await prisma.order.count({ where: { userId: user.id } })) return NextResponse.json({ error: "FIRST100 is for first order only" }, { status: 400 });
      discount = 10000;
    } else if (code) return NextResponse.json({ error: "Invalid promo code" }, { status: 400 });
    const total = subtotal + delivery - discount;
    const order = await prisma.$transaction(async (tx: any) => {
      const addr = await tx.address.create({ data: { userId: user.id, ...address } });
      const o = await tx.order.create({ data: { userId: user.id, addressId: addr.id, status: "PLACED",
        subtotalPaise: subtotal, deliveryFeePaise: delivery, discountPaise: discount, promoCode: code || null, totalPaise: total } });
      for (let idx = 0; idx < cart.items.length; idx++) {
        const i = cart.items[idx], k = kits[idx];
        await tx.orderItem.create({ data: { orderId: o.id, recipeId: i.recipeId, titleSnapshot: k.recipe.title,
          servings: i.servings, quantity: i.quantity, unitPricePaise: k.totalPaise, includedIngredients: k.lines } });
        for (const l of k.lines) {
          const upd = await tx.product.updateMany({ where: { id: l.productId, stockPacks: { gte: l.packs * i.quantity } },
            data: { stockPacks: { decrement: l.packs * i.quantity } } });
          if (!upd.count) throw new Error(`${l.name} just went out of stock`);
          await tx.stockTransaction.create({ data: { productId: l.productId, deltaPacks: -l.packs * i.quantity, reason: `Order ${o.id}` } });
        }
      }
      await tx.payment.create({ data: { orderId: o.id, method: "COD", status: "PENDING", amountPaise: total } });
      await tx.cartItem.deleteMany({ where: { cartId: cart.id } });
      await tx.notification.create({ data: { userId: user.id, title: "Order placed 🎉", body: `Order ${o.id} confirmed. Pay ₹${Math.round(total/100)} cash on delivery.` } });
      return o;
    });
    return NextResponse.json({ orderId: order.id, totalPaise: order.totalPaise, status: order.status });
  } catch (e) { return NextResponse.json({ error: (e as Error).message }, { status: 400 }); }
}

export async function GET(req: Request) {
  const user = await requireUser(req);
  if (!user) return NextResponse.json({ error: "Login required" }, { status: 401 });
  const orders = await prisma.order.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" },
    include: { items: true } });
  return NextResponse.json({ orders });
}
