import { prisma } from "@/lib/prisma";
import { supabaseConfigured } from "@/lib/supabase";
export const dynamic = "force-dynamic";
export default async function Admin() {
  let stats = { orders:0, customers:0, recipes:0, revenue:0 }; let note = supabaseConfigured ? "" : "Connect Supabase in .env to see real numbers. No demo metrics are shown.";
  if (supabaseConfigured) {
    try {
      const [orders, customers, recipes, paid] = await Promise.all([
        prisma.order.count(), prisma.user.count({ where:{ role:"CUSTOMER" } }),
        prisma.recipe.count(), prisma.payment.aggregate({ _sum:{ amountPaise:true }, where:{ status:"SUCCESS" } })]);
      stats = { orders, customers, recipes, revenue:(paid._sum.amountPaise ?? 0)/100 };
    } catch { note = "Database connection failed. Check .env."; }
  }
  return <main className="admin"><h1>FlashDrop Administration</h1><p className="muted">{note}</p>
    <div className="grid">
      <div className="stat">Today's Orders<br/><b>{stats.orders}</b></div>
      <div className="stat">Customers<br/><b>{stats.customers}</b></div>
      <div className="stat">Recipes<br/><b>{stats.recipes}</b></div>
      <div className="stat">Verified Revenue<br/><b>₹{stats.revenue}</b></div>
    </div>
    <p className="muted">Sections (Phase 9): Recipes · Products · Inventory · Kit Pricing · Customers · Orders · Payments · Delivery · Promotions · Reports · Settings. Admin access must be protected by role check (Phase 2) before launch.</p>
  </main>;
}
