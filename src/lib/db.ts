import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI as string;
if (!MONGODB_URI) throw new Error("MONGODB_URI missing in .env.local");

type Cached = { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null };

let cached: Cached = (global as any).mongoose;
if (!cached) {
  cached = { conn: null, promise: null };
  (global as any).mongoose = cached;
}

export async function dbConnect() {
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI);
  }
  cached.conn = await cached.promise;
  return cached.conn;
}