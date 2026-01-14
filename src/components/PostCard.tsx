import Image from "next/image";
import Link from "next/link";

type Props = {
  title: string;
  excerpt?: string;
  coverUrl?: string;
  category: string;
  slug?: string;
};

export default function PostCard({
  title,
  excerpt,
  coverUrl,
  category,
  slug,
}: Props) {
  const inner = (
    <article
      className="
        h-full flex flex-col  
        rounded-2xl border border-[#272146]
        bg-gradient-to-b from-[#151024] via-[#0b0715] to-[#05030a]
        hover:border-[#a3ff3b]/70 hover:shadow-[0_0_30px_rgba(124,58,237,0.7)]
        transition-transform duration-200 hover:-translate-y-1
        p-4 shadow-sm
      "
    >
      <div className="text-[0.65rem] uppercase tracking-[0.2em] text-zinc-400 mb-2">
        {category === "gnwmi" ? "Essays" : category}
      </div>
      
      <div className="aspect-[16/9] relative mb-3 rounded-xl overflow-hidden bg-black/40 shrink-0">
        {coverUrl && (
          <Image
            src={coverUrl}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
          />
        )}
      </div>
      
      <div className="flex flex-col flex-1">
         <h3 className="font-semibold text-lg mb-2 leading-tight">{title}</h3>
         {excerpt && (
            <p className="text-sm opacity-80 line-clamp-3 mt-auto">
               {excerpt}
            </p>
         )}
      </div>
    </article>
  );

  return slug ? <Link href={`/${slug}`} className="block h-full">{inner}</Link> : inner;
}