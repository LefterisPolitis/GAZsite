import YearGrid, { YearGridItem } from "@/components/YearGrid";
import GotyTop3 from "@/components/GotyTop3";
import SiteHeader from "@/components/SiteHeader";
import { dbConnect } from "@/lib/db";
import Post from "@/models/Post";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function Page2025() {
  await dbConnect();

  const year = 2025;
  const from = new Date(year, 0, 1);
  const to = new Date(year + 1, 0, 1);

  const docs = await Post.find({
    category: "2025",
    publishedAt: { $gte: from, $lt: to },
  })
    .sort({ publishedAt: -1, _id: -1 })
    .limit(3)
    .select("title slug excerpt coverUrl category publishedAt")
    .lean();

  const initial: YearGridItem[] = docs.map((d: any) => ({
    _id: d._id.toString(),
    slug: d.slug,
    title: d.title,
    excerpt: d.excerpt,
    coverUrl: d.coverUrl,
    category: d.category,
    publishedAt: d.publishedAt?.toString(),
  }));

  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <SiteHeader active="2025" />

      <div className="text-center mb-6">
        <h1 className="text-4xl font-bold">2025</h1>
      </div>

      <YearGrid initial={initial} category="2025" year={year} />
      <GotyTop3 year={year} />
    </main>
  );
}
