import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export const dynamic = "force-dynamic";
// Phase 1 acceptance test: real SELECT 1 against Supabase PostgreSQL. No demo fallback.
export async function GET() {
  if (!process.env.DATABASE_URL) return NextResponse.json({ ok:false, error:"DATABASE_URL not set" }, { status:503 });
  try { await prisma.$queryRaw`SELECT 1`; return NextResponse.json({ ok:true, database:"connected" }); }
  catch { return NextResponse.json({ ok:false, error:"database query failed" }, { status:503 }); }
}
