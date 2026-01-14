import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-black/40 py-8 text-center text-sm text-zinc-500">
      <div className="mx-auto max-w-6xl px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="opacity-70">
          © {new Date().getFullYear()} GAZ Project. All rights reserved.
        </div>

        <nav className="flex flex-wrap justify-center gap-6">
          <Link href="/about" className="hover:text-zinc-300 transition">About</Link>
          <Link href="/privacy" className="hover:text-zinc-300 transition">Privacy Policy</Link>
          <Link href="/contact" className="hover:text-zinc-300 transition">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}