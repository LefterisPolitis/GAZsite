import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { dbConnect } from "@/lib/db";
import Poll, { type PollLean } from "@/models/Poll";

export async function GET(req: NextRequest) {
  await dbConnect();

  const { searchParams } = new URL(req.url);
  const context = searchParams.get("context") ?? "global";

  // 🔑 ΡΗΤΟΣ τύπος στο lean<T>() για να ξέρει ότι είναι single doc
  const poll = await Poll.findOne({ isActive: true, context })
    .sort({ createdAt: -1 })
    .lean<PollLean>();

  if (!poll) return NextResponse.json(null);

  // cookies(): sync (ΟΧΙ await)
  const store = await cookies();
  const cookieKey = `voted:${poll._id.toString()}`;
  const raw = store.get(cookieKey)?.value;
  const parsed = Number(raw);
  const selectedIndex = Number.isInteger(parsed) ? parsed : null;

  // Προτιμότερο να στείλουμε _id ως string για τον client
  return NextResponse.json({
    ...poll,
    _id: poll._id.toString(),
    selectedIndex,
  });
}

export async function POST(req: NextRequest) {
  await dbConnect();
  const body = await req.json();
  const created = await Poll.create(body);
  return NextResponse.json(created, { status: 201 });
}
