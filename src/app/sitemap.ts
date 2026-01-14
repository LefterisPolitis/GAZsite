import { MetadataRoute } from "next";
import { dbConnect } from "@/lib/db";
import Post from "@/models/Post";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://gaz-project.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await dbConnect();
  
  const posts = await Post.find({}).sort({ publishedAt: -1 }).limit(100).select("slug updatedAt").lean();

  const postsUrls = posts.map((post: any) => ({
    url: `${BASE_URL}/${post.slug}`,
    lastModified: post.updatedAt || new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${BASE_URL}/backlog`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/2025`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/essays`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...postsUrls,
  ];
}