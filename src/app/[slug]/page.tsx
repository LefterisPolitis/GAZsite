import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { dbConnect } from "@/lib/db";
import Post from "@/models/Post";
import VerdictPanel from "@/components/VerdictPanel";
import SiteHeader from "@/components/SiteHeader";
import AdUnit from "@/components/AdUnit"; // <-- IMPORT

export const dynamic = "force-dynamic";
export const revalidate = 0;

function escapeRegex(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await dbConnect();
  const { slug } = await params;
  const raw = decodeURIComponent(slug ?? "").trim();

  let post: any = await Post.findOne({ slug: raw }).lean();
  if (!post && raw) {
    post = await Post.findOne({
      slug: { $regex: `^${escapeRegex(raw)}$`, $options: "i" },
    }).lean();
  }

  if (!post) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-2">Δεν βρέθηκε το άρθρο</h1>
        <p className="opacity-70 mb-6">
          Το ζητούμενο περιεχόμενο δεν υπάρχει.
        </p>
      </main>
    );
  }

  const isEssay = post.category === "gnwmi";
  const published = post.publishedAt ? new Date(post.publishedAt) : null;

  return (
    <main className="mx-auto max-w-3xl px-4 py-6">
      <SiteHeader
        active={
          post.category === "Backlog"
            ? "backlog"
            : post.category === "2025"
            ? "2025"
            : post.category === "gnwmi"
            ? "essays"
            : "home"
        }
      />

      {post.coverUrl && (
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-black/40 mb-6">
          <Image
            src={post.coverUrl}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      <h1 className="text-4xl font-bold mb-2">{post.title}</h1>
      {post.subtitle && (
        <h2 className="text-lg opacity-80 mb-1">{post.subtitle}</h2>
      )}
      <div className="text-xs uppercase tracking-wider opacity-60 mb-6">
        {post.category === "gnwmi" ? "Essays" : post.category}
        {published && <> • {published.toLocaleDateString("el-GR")}</>}
      </div>

      <AdUnit slotId="0987654321" />

      {post.content ? (
        <article className="prose prose-invert prose-zinc max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.content}
          </ReactMarkdown>
        </article>
      ) : (
        <p className="opacity-70">Δεν έχει προστεθεί περιεχόμενο ακόμα.</p>
      )}

      {!isEssay && (
        <VerdictPanel
          coverUrl={post.coverUrl}
          title={post.title}
          verdictNote={post.verdictNote}
          award={post.award}
        />
      )}
    </main>
  );
}
