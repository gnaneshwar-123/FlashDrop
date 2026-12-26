import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/kit";
export async function GET(req: Request) {
  const recipeId = new URL(req.url).searchParams.get("recipeId");
  if (!recipeId) return NextResponse.json({ error: "recipeId required" }, { status: 400 });
  const [comments, likes, saves] = await Promise.all([
    prisma.comment.findMany({ where: { recipeId }, orderBy: { createdAt: "desc" }, take: 50,
      include: { user: { select: { name: true } } } }),
    prisma.like.count({ where: { recipeId } }), prisma.save.count({ where: { recipeId } })]);
  return NextResponse.json({ comments, likes, saves });
}
export async function POST(req: Request) {
  const user = await requireUser(req);
  if (!user) return NextResponse.json({ error: "Login required" }, { status: 401 });
  const { action, recipeId, body } = await req.json();
  if (!recipeId) return NextResponse.json({ error: "recipeId required" }, { status: 400 });
  try {
    if (action === "like") await prisma.like.upsert({ where: { userId_recipeId: { userId: user.id, recipeId } }, create: { userId: user.id, recipeId }, update: {} });
    else if (action === "unlike") await prisma.like.deleteMany({ where: { userId: user.id, recipeId } });
    else if (action === "save") await prisma.save.upsert({ where: { userId_recipeId: { userId: user.id, recipeId } }, create: { userId: user.id, recipeId }, update: {} });
    else if (action === "unsave") await prisma.save.deleteMany({ where: { userId: user.id, recipeId } });
    else if (action === "comment") {
      if (!body?.trim()) return NextResponse.json({ error: "Write a comment" }, { status: 400 });
      const c = await prisma.comment.create({ data: { userId: user.id, recipeId, body: body.trim().slice(0, 500) } });
      return NextResponse.json({ comment: c });
    } else return NextResponse.json({ error: "Unknown action" }, { status: 400 });
    return NextResponse.json({ ok: true });
  } catch (e) { return NextResponse.json({ error: (e as Error).message }, { status: 400 }); }
}
