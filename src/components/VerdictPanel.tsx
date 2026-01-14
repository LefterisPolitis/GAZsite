import Image from "next/image";
import clsx from "clsx";

type Props = {
  coverUrl?: string;
  title: string;
  verdictNote?: string;
  award?: "gold" | "silver" | "bronze" | "dnf" | null;
};

const awardConfig: Record<
  NonNullable<Props["award"]>,
  {
    label: string;
    medalSrc: string;
    chipClass: string;
  }
> = {
  gold: {
    label: "Gold",
    medalSrc: "/awards/gold.png",
    chipClass:
      "bg-[#facc15]/10 text-[#fde68a] border border-[#facc15]/60 shadow-[0_0_20px_rgba(250,204,21,0.45)]",
  },
  silver: {
    label: "Silver",
    medalSrc: "/awards/silver.png",
    chipClass:
      "bg-zinc-200/5 text-zinc-100 border border-zinc-400/70 shadow-[0_0_18px_rgba(148,163,184,0.4)]",
  },
  bronze: {
    label: "Bronze",
    medalSrc: "/awards/bronze.png",
    chipClass:
      "bg-[#fb923c]/10 text-[#fed7aa] border border-[#fb923c]/70 shadow-[0_0_18px_rgba(248,153,73,0.45)]",
  },
  dnf: {
    label: "DNF",
    medalSrc: "/awards/dnf.png",
    chipClass:
      "bg-[#991b1b]/35 text-[#fecaca] border border-[#f87171]/70 shadow-[0_0_20px_rgba(248,113,113,0.5)]",
  },
};

export default function VerdictPanel({
  coverUrl,
  title,
  verdictNote,
  award,
}: Props) {
  const cfg = award ? awardConfig[award] : null;

  return (
    <section
      className={clsx(
        "mt-12 mx-auto max-w-3xl md:max-w-4xl",
        "rounded-3xl border border-[#3c1a72]",
        "bg-gradient-to-r from-[#10051f] via-[#13071f] to-[#041312]",
        "p-6 sm:p-7 md:p-8",
        "flex flex-col md:flex-row gap-5 md:gap-7",
        "shadow-[0_0_35px_rgba(0,0,0,0.85)] hover:shadow-[0_0_50px_rgba(124,58,237,0.8)]",
        "transition-transform duration-300 hover:-translate-y-[3px]"
      )}
    >
      {/* LEFT: Cover image */}
      {coverUrl && (
        <div className="w-full md:w-44 lg:w-52 shrink-0">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#22c55e]/40 bg-black/40">
            <Image
              src={coverUrl}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 13rem"
              className="object-cover scale-[1.03]"
            />
            <div className="absolute inset-0 pointer-events-none border border-[#7c3aed]/35 mix-blend-screen" />
          </div>
        </div>
      )}

      {/* RIGHT: κείμενο + medal */}
      <div className="flex-1 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-semibold text-lg sm:text-xl md:text-2xl">
            Τελικό Verdict — {title}
          </h3>

          {cfg && (
            <div className="flex items-center gap-3">
              {/* icon medal */}
              <div className="relative h-40 w-40 sm:h-40 sm:w-40">
                <Image
                  src={cfg.medalSrc}
                  alt={cfg.label}
                  width={180}
                  height={180}
                  className="object-contain drop-shadow-[0_0_18px_rgba(163,230,53,0.7)]"
                />
              </div>
              <span
                className={clsx(
                  "inline-flex items-center px-3.5 py-1.5 rounded-full",
                  "text-[0.7rem] sm:text-xs uppercase tracking-[0.22em]",
                  "bg-zinc-900/70 border border-zinc-700/70 text-zinc-200",
                  cfg.chipClass
                )}
              >
                {cfg.label}
              </span>
            </div>
          )}
        </div>

        <div className="text-sm sm:text-base opacity-90 leading-relaxed">
          {verdictNote ? (
            <p>{verdictNote}</p>
          ) : (
            <p className="opacity-70 text-sm">
              Δεν έχει συμπληρωθεί ακόμη συνοπτικό verdict.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
