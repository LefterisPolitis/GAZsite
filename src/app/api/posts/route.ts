// src/app/api/posts/route.ts
import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import Post from "@/models/Post";

export async function GET(req: NextRequest) {
  await dbConnect();
  const { searchParams } = new URL(req.url);

  const limit = Number(searchParams.get("limit") ?? 3);
  const skip = Number(searchParams.get("skip") ?? 0);
  const category = searchParams.get("category") ?? undefined;
  const year = searchParams.get("year");

  const filter: Record<string, any> = {};
  if (category) filter.category = category;
  if (year) {
    const y = Number(year);
    const from = new Date(y, 0, 1);
    const to = new Date(y + 1, 0, 1);
    filter.publishedAt = { $gte: from, $lt: to };
  }

  const posts = await Post.find(filter)
    .sort({ publishedAt: -1, _id: -1 })
    .skip(skip)
    .limit(limit)
    .select("title slug excerpt coverUrl category publishedAt") // <-- περιλαμβάνει slug
    .lean();

  return NextResponse.json(posts);
}
