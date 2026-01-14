import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import Goty from "@/models/Goty";

export async function GET(req: NextRequest) {
  await dbConnect();
  const { searchParams } = new URL(req.url);
  const year = Number(searchParams.get("year") ?? new Date().getFullYear());

  const list = await Goty.find({ year }).sort({ rank: 1 }).lean();
  const dto = list.map((x: any) => ({ ...x, _id: x._id?.toString?.() ?? x._id }));
  return NextResponse.json(dto);
}

export async function POST(req: NextRequest) {
  await dbConnect();
  const body = await req.json();
  const created = await Goty.create(body);
  return NextResponse.json(created, { status: 201 });
}
