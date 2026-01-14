"use client";
import { useState } from "react";
import PostCard from "./PostCard";

export type YearGridItem = {
  _id: string;
  slug: string;
  title: string;
  excerpt?: string;
  coverUrl?: string;
  category: string;
  publishedAt?: string;
};

export default function YearGrid({
  initial,
  category,
  year,
  pageSize = 3,
}: {
  initial: YearGridItem[];
  category: string;
  year?: number;   
  pageSize?: number;
}) {
  const [items, setItems] = useState<YearGridItem[]>(initial);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(initial.length < pageSize);

  async function loadMore() {
    if (loading || done) return;
    setLoading(true);
    const url = new URL("/api/posts", window.location.origin);
    url.searchParams.set("category", category);
    url.searchParams.set("limit", String(pageSize));
    url.searchParams.set("skip", String(items.length));
    if (year) url.searchParams.set("year", String(year));

    const res = await fetch(url.toString(), { cache: "no-store" });
    const more: YearGridItem[] = await res.json();
    setItems((prev) => [...prev, ...more]);
    if (more.length < pageSize) setDone(true);
    setLoading(false);
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((p) => (
          <PostCard
            key={p._id}
            title={p.title}
            excerpt={p.excerpt}
            coverUrl={p.coverUrl}
            category={p.category}
            slug={p.slug}         
          />
        ))}
      </div>

      <div className="text-center mt-6">
        <button
          onClick={loadMore}
          disabled={loading || done}
          className="px-4 py-2 rounded-xl border bg-white/5 hover:bg-white/10 disabled:opacity-50"
        >
          {done ? "No more" : loading ? "Loading..." : "Show More"}
        </button>
      </div>
    </>
  );
}
