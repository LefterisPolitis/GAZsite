import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import Poll from "@/models/Poll";

export async function POST(req: NextRequest) {
  await dbConnect();

  const body = await req.json().catch(() => ({}));
  const { pollId, optionIndex } = body;

  if (!pollId || optionIndex === undefined) {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  const store = await cookies();
  const cookieKey = `voted:${pollId}`;
  
  // STRICT CHECK: Αν υπάρχει ήδη cookie, stop.
  if (store.has(cookieKey)) {
    return NextResponse.json(
      { error: "Έχεις ήδη ψηφίσει σε αυτό το poll." }, 
      { status: 403 }
    );
  }

  const poll = await Poll.findById(pollId);
  if (!poll) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const newIdx = Number(optionIndex);
  if (!Number.isInteger(newIdx) || newIdx < 0 || newIdx >= (poll.options?.length || 0)) {
    return NextResponse.json({ error: "Invalid option" }, { status: 400 });
  }

  await Poll.updateOne(
    { _id: pollId },
    { $inc: { [`options.${newIdx}.votes`]: 1 } }
  );

  const res = NextResponse.json({ ok: true, selectedIndex: newIdx });
  
  res.cookies.set(cookieKey, String(newIdx), {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365, 
  });
  
  return res;
}