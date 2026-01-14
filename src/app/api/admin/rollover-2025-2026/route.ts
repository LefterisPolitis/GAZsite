import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import Post from "@/models/Post";
import Meta, { type MetaLean } from "@/models/Meta";

export const dynamic = "force-dynamic";

export async function GET() {
  await dbConnect();

  const THRESHOLD_UTC = Date.UTC(2026, 0, 1, 0, 0, 0);
  if (Date.now() < THRESHOLD_UTC) {
    return NextResponse.json({ ok: true, status: "skipped", reason: "not_2026_yet" });
  }
  
  const flag = await Meta.findOne({ key: "rollover_2025_2026_done" })
    .lean<MetaLean | null>();

  if (flag) {
    return NextResponse.json({
      ok: true,
      status: "already_done",
      at: flag.updatedAt?.toISOString?.() ?? null, // ασφαλές
    });
  }

  const moved = await Post.updateMany(
    { category: "2025", publishedAt: { $lt: new Date(THRESHOLD_UTC) } },
    { $set: { category: "Backlog" } }
  );

  await Meta.create({
    key: "rollover_2025_2026_done",
    value: { moved: moved.modifiedCount, threshold: new Date(THRESHOLD_UTC) },
  });

  return NextResponse.json({ ok: true, status: "migrated", moved: moved.modifiedCount });
}
