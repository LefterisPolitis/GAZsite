import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import NowPlaying from "@/models/NowPlaying";

export async function GET() {
  await dbConnect();
  const list = await NowPlaying.find().sort({ updatedAt: -1 }).limit(5).lean();
  return NextResponse.json(list);
}