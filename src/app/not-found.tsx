import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#05030a] text-zinc-100 px-4 text-center">
      <h1 className="text-9xl font-bold text-zinc-800 select-none">404</h1>
      <h2 className="text-2xl font-semibold mt-4">Page Not Found</h2>
      <p className="mt-2 opacity-60 max-w-md mx-auto">
        Φαίνεται πως χάθηκες στο Backlog. Η σελίδα που ψάχνεις δεν υπάρχει ή μετακινήθηκε.
      </p>
      <Link
        href="/"
        className="mt-8 px-6 py-3 rounded-full bg-zinc-100 text-zinc-900 font-medium hover:bg-lime-400 transition-colors"
      >
        Επιστροφή στο Main Menu
      </Link>
    </div>
  );
}