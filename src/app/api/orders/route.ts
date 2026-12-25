import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { priceKit, requireUser } from "@/lib/kit";
const DELIVERY_FEE = 4900, FREE_ABOVE = 49900;
export async function POST(req: Request) {
  const user = await requireUser(req);
  if (!user) return NextResponse.json({ error: "Login required" }, { status: 401 });
  const { address, paymentMethod = "COD" } = await req.json();
  if (paymentMethod !== "COD") return NextResponse.json({ error: "Online payment gateway not connected yet. Use COD." }, { status: 400 });
  if (!address?.line1 || !address?.city || !/^[1-9][0-9]{5}$/.test(address?.pinCode ?? ""))
    return NextResponse.json({ error: "Enter address with a valid 6-digit PIN code" }, { status: 400 });
  const cart = await prisma.cart.findUnique({ where: { userId: user.id }, include: { items: true } });
  if (!cart?.items.length) return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  try {
    const kits = await Promise.all(cart.items.map((i: any) => priceKit(i.recipeId, i.servings, i.excludedIngredientIds)));
    const subtotal = kits.reduce((s: any, k: any, idx: any) => s + k.totalPaise * cart.items[idx].quantity, 0);
    const delivery = subtotal >= FREE_ABOVE ? 0 : DELIVERY_FEE;
    const order = await prisma.$transaction(async (tx: any) => {
      const addr = await tx.address.create({ data: { userId: user.id, ...address } });
      const o = await tx.order.create({ data: { userId: user.id, addressId: addr.id, status: "PLACED",
        subtotalPaise: subtotal, deliveryFeePaise: delivery, totalPaise: subtotal + delivery } });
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
      await tx.payment.create({ data: { orderId: o.id, method: "COD", status: "PENDING", amountPaise: subtotal + delivery } });
      await tx.cartItem.deleteMany({ where: { cartId: cart.id } });
      return o;
    });
    return NextResponse.json({ orderId: order.id, totalPaise: order.totalPaise, status: order.status });
  } catch (e) { return NextResponse.json({ error: (e as Error).message }, { status: 400 }); }
}
