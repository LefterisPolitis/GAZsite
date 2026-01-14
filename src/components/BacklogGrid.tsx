"use client";
import { useState } from "react";
import PostCard from "@/components/PostCard";

type PostDTO = {
  _id: string;
  title: string;
  excerpt?: string;
  coverUrl?: string;
  category: string;
};

const LIMIT = 3;

export default function BacklogGrid({ initial }: { initial: PostDTO[] }) {
  const [posts, setPosts] = useState<PostDTO[]>(initial);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function loadMore() {
    if (loading || done) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/posts?category=Backlog&limit=${LIMIT}&skip=${posts.length}`, { cache: "no-store" });
      const more: PostDTO[] = await res.json();
      if (!more.length) {
        setDone(true);
      } else {
        setPosts((prev) => [...prev, ...more]);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((p) => (
          <PostCard
            key={p._id}
            title={p.title}
            excerpt={p.excerpt}
            coverUrl={p.coverUrl}
            category={p.category}
          />
        ))}
      </div>

      <div className="flex justify-center mt-6">
        {!done && (
          <button
            onClick={loadMore}
            disabled={loading}
            className="px-5 py-2 rounded-xl border bg-white/5 hover:bg-white/10 transition text-sm"
          >
            {loading ? "Loading..." : "Show More"}
          </button>
        )}
        {done && <div className="text-sm opacity-70">No more articles</div>}
      </div>
    </>
  );
}
