import { prisma } from "@/lib/prisma";
import ReelFeed from "./ReelFeed";
export const dynamic = "force-dynamic";
export default async function Feed() {
  const reels = await prisma.recipe.findMany({
    where: { published: true, videoUrl: { not: null } },
    orderBy: { createdAt: "desc" }, take: 100,
    select: { id: true, slug: true, title: true, description: true, cuisine: true, videoUrl: true, prepMinutes: true, cookMinutes: true, spiceLevel: true },
  });
  return <ReelFeed reels={reels.map((r: any) => ({ ...r, videoUrl: r.videoUrl! }))} />;
}
