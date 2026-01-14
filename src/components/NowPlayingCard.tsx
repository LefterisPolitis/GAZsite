import Image from "next/image";

type Props = {
  title: string;
  platform?: string;
  coverUrl?: string;
  progress?: number;
  miniReview?: string;
};

export default function NowPlayingCard({
  title,
  platform,
  coverUrl,
  progress = 0,
  miniReview,
}: Props) {
  return (
    <div
      className="
        rounded-2xl border border-[#272146]
        bg-gradient-to-r from-[#12091f] via-[#0b0715] to-[#05150d]
        p-4 shadow-sm
        hover:shadow-[0_0_26px_rgba(124,58,237,0.6)]
        transition-transform duration-200 hover:-translate-y-1
      "
    >
      <div className="flex gap-4">
        <div className="relative h-24 w-24 shrink-0 rounded-xl overflow-hidden bg-black/40">
          {coverUrl && (
            <Image src={coverUrl} alt={title} fill className="object-cover" />
          )}
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold">{title}</h3>
          {platform && (
            <div className="text-xs opacity-70 mb-2">{platform}</div>
          )}
          {miniReview && (
            <p className="text-sm opacity-90 mb-3">{miniReview}</p>
          )}
          <div className="h-2 w-full rounded bg-zinc-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#7c3aed] to-[#a3ff3b]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
