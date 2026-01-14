import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";

export type NavKey = "home" | "backlog" | "2025" | "essays";

const navItems: { key: NavKey; label: string; href: string }[] = [
  { key: "home", label: "Main", href: "/" },
  { key: "backlog", label: "Backlog", href: "/backlog" },
  { key: "2025", label: "2025", href: "/2025" },
  { key: "essays", label: "Γνώμη μου", href: "/essays" },
];

export default function SiteHeader({ active = "home" }: { active?: NavKey }) {
  return (
    <header className="w-full mb-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Logo Section */}
        <Link href="/" className="relative group block shrink-0">
          {/* Mobile: h-36 (144px) | Desktop: h-44 (176px) */}
          <div className="relative h-36 w-80 sm:h-44 sm:w-96">
            <Image
              src="/gaz-logo.png"
              alt="GAZ (Project Z)"
              fill
              sizes="(max-width: 640px) 320px, 384px"
              className="object-contain drop-shadow-[0_0_14px_rgba(124,58,237,0.7)] group-hover:scale-105 transition-transform duration-200"
              priority
            />
          </div>
        </Link>

        {/* MENU Section */}
        <div className="flex flex-col items-center md:items-end gap-3">
          {/* Διακοσμητική γραμμή */}
          <div className="h-px w-full md:w-64 bg-gradient-to-r from-transparent via-[#22c55e]/70 to-transparent md:via-[#22c55e]/70 md:to-[#22c55e]/10" />

          <nav>
            <ul className="flex items-center gap-5 sm:gap-8">
              {navItems.map((item) => {
                const isActive = item.key === active;
                return (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      className={clsx(
                        "relative group inline-flex flex-col items-center",
                        "text-[0.7rem] sm:text-xs tracking-[0.28em] uppercase",
                        "transition-colors duration-200",
                        isActive
                          ? "text-lime-300"
                          : "text-zinc-300/70 hover:text-lime-200"
                      )}
                    >
                      <span className="font-medium">{item.label}</span>
                      <span className="mt-1 h-[2px] w-full overflow-hidden rounded-full bg-zinc-700/60">
                        <span
                          className={clsx(
                            "block h-full w-full bg-gradient-to-r from-[#22c55e] via-[#a855f7] to-[#22c55e]",
                            "transition-transform duration-200",
                            isActive
                              ? "translate-x-0"
                              : "-translate-x-full group-hover:translate-x-0"
                          )}
                        />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}