import { redirect } from "next/navigation";
import PostCard from "@/components/PostCard";

const BASE = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

async function fetchPostsByCategory(category: string, limit = 12) {
  const res = await fetch(
    `${BASE}/api/posts?category=${encodeURIComponent(category)}&limit=${limit}`,
    { cache: "no-store" }
  );
  if (!res.ok) throw new Error(`Failed to fetch posts for ${category}`);
  return res.json();
}

export default async function CategoryPage(props: { params: Promise<{ name: string }> }) {
  const { name } = await props.params;
  const category = decodeURIComponent(name ?? "");

  // ✅ ΕΝΑ μικρό guard: αν είναι backlog (οποιαδήποτε πεζά/κεφαλαία) → /backlog
  if (category.toLowerCase() === "backlog") {
    redirect("/backlog");
  }

  if (category.toLowerCase() === "2025") {
    redirect("/2025");
  }

  if (category.toLowerCase() === "essays"){
    redirect("/essays");
  }

  const posts = await fetchPostsByCategory(category, 12);

  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      {/* Header */}
      <header className="flex items-center justify-between mb-6">
        <div className="text-3xl font-extrabold tracking-tight">GAZ</div>
        <nav className="flex gap-6 text-sm">
          <a href="/" className="opacity-80 hover:opacity-100">Main</a>
          <a href="/backlog" className="opacity-80 hover:opacity-100">Backlog</a>
          <a href="/2025" className="opacity-80 hover:opacity-100">2025</a>
          <a href="/category/gnwmi" className="opacity-80 hover:opacity-100">Γνώμη μου</a>
        </nav>
      </header>

      <div className="text-center mb-6">
        <h1 className="text-3xl md:text-4xl font-bold">Κατηγορία: {category}</h1>
      </div>

      {posts?.length ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((p: any) => (
            <PostCard
              key={p._id}
              title={p.title}
              excerpt={p.excerpt}
              coverUrl={p.coverUrl}
              category={p.category}
            />
          ))}
        </div>
      ) : (
        <p className="text-center opacity-75">Δεν υπάρχουν άρθρα σε αυτή την κατηγορία ακόμη.</p>
      )}
    </main>
  );
}
