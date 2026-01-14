import SectionTitle from "@/components/SectionTitle";
import PostCard from "@/components/PostCard";
import NowPlayingCard from "@/components/NowPlayingCard";
import PollCard from "@/components/PollCard";
import SiteHeader from "@/components/SiteHeader";
import { headers } from "next/headers";
import AdUnit from "@/components/AdUnit"; 

const BASE =
  process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

async function fetchJson<T>(path: string): Promise<T> {
  const baseHeaders = await headers();
  const proto = baseHeaders.get("x-forwarded-proto") ?? "http";
  const host =
    baseHeaders.get("x-forwarded-host") ??
    baseHeaders.get("host") ??
    "localhost:3000";

  const url = new URL(path, `${proto}://${host}`);
  const res = await fetch(url.toString(), { cache: "no-store" });
  if (!res.ok) throw new Error(`Fetch ${url} failed: ${res.status}`);
  return res.json() as Promise<T>;
}

export default async function Page() {
  const [posts, nowPlaying] = await Promise.all([
    fetchJson<any[]>("/api/posts?limit=3"),
    fetchJson<any[]>("/api/now-playing"),
  ]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <SiteHeader active="home" />

      {/* Recent posts grid */}
      <section
        id="recent"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10"
      >
        {posts?.map((p: any) => (
          <PostCard
            key={p._id}
            title={p.title}
            excerpt={p.excerpt}
            coverUrl={p.coverUrl}
            category={p.category}
            slug={p.slug}
          />
        ))}
      </section>

      <AdUnit slotId="1234567890" />

      {/* Bottom row: Now Playing + Poll */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <SectionTitle>Now Playing</SectionTitle>
          <div className="space-y-4">
            {nowPlaying?.map((n: any) => (
              <NowPlayingCard
                key={n._id}
                title={n.title}
                platform={n.platform}
                coverUrl={n.coverUrl}
                progress={n.progress}
                miniReview={n.miniReview}
              />
            ))}
          </div>
        </div>
        <div>
          <SectionTitle> </SectionTitle>
          <PollCard context="global" />
        </div>
      </section>
    </main>
  );
}
