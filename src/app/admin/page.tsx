// src/app/admin/page.tsx
"use client";
import { useState } from "react";
import SiteHeader from "@/components/SiteHeader";

type Tab = "post" | "now-playing" | "poll";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<Tab>("post");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const [post, setPost] = useState({
    title: "",
    subtitle: "",
    slug: "",
    category: "Backlog",
    coverUrl: "",
    excerpt: "",
    content: "",
    award: "none",
    verdictNote: "",
  });

  const [np, setNP] = useState({
    title: "",
    platform: "PC",
    coverUrl: "",
    progress: 0,
    miniReview: "",
  });

  const [pollQ, setPollQ] = useState("");
  const [pollContext, setPollContext] = useState("global");
  const [pollOpts, setPollOpts] = useState("");

  async function handleCreatePost() {
    setLoading(true);
    setMsg("");
    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...post,
          tags: [],
        }),
      });
      if (res.ok) {
        setMsg("✅ Post created successfully!");
        setPost({ ...post, title: "", slug: "", content: "" }); 
      } else {
        setMsg("❌ Error creating post");
      }
    } catch (e) {
      setMsg("❌ Network error");
    }
    setLoading(false);
  }

  async function handleCreateNP() {
    setLoading(true);
    setMsg("");
    try {
      const res = await fetch("/api/now-playing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(np),
      });
      if (res.ok) setMsg("✅ Now Playing updated!");
      else setMsg("❌ Error");
    } catch (e) {
      setMsg("❌ Network error");
    }
    setLoading(false);
  }

  async function handleCreatePoll() {
    setLoading(true);
    setMsg("");
    try {
      const options = pollOpts
        .split(",")
        .map((s) => ({ text: s.trim() }))
        .filter((o) => o.text);

      const res = await fetch("/api/polls", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: pollQ,
          options,
          context: pollContext,
          isActive: true,
        }),
      });
      if (res.ok) setMsg("✅ Poll created!");
      else setMsg("❌ Error");
    } catch (e) {
      setMsg("❌ Network error");
    }
    setLoading(false);
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-6 min-h-screen">
      <SiteHeader active="home" />

      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <div className="text-xs font-mono text-zinc-500">SECURE AREA</div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-8 border-b border-zinc-800 pb-2">
        {(["post", "now-playing", "poll"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`px-4 py-2 rounded-t-lg text-sm font-bold uppercase tracking-wide transition-colors ${
              activeTab === t
                ? "bg-lime-400 text-black"
                : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800"
            }`}
          >
            {t.replace("-", " ")}
          </button>
        ))}
      </div>

      {/* Feedback Message */}
      {msg && (
        <div className="mb-6 p-4 rounded bg-zinc-900 border border-zinc-700 text-center animate-pulse">
          {msg}
        </div>
      )}

      {/* --- POST FORM --- */}
      {activeTab === "post" && (
        <section className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Title" val={post.title} set={(v) => setPost({ ...post, title: v })} />
            <Input label="Subtitle" val={post.subtitle} set={(v) => setPost({ ...post, subtitle: v })} />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <Input label="Slug (URL)" val={post.slug} set={(v) => setPost({ ...post, slug: v })} />
             <div className="flex flex-col gap-2">
                <label className="text-xs uppercase text-zinc-500 font-bold">Category</label>
                <select 
                  className="bg-zinc-900 border border-zinc-700 p-3 rounded focus:border-lime-400 outline-none"
                  value={post.category}
                  onChange={e => setPost({...post, category: e.target.value})}
                >
                    <option value="Backlog">Backlog</option>
                    <option value="2025">2025</option>
                    <option value="gnwmi">Γνώμη μου (Essays)</option>
                </select>
             </div>
          </div>

          <Input label="Cover Image URL" val={post.coverUrl} set={(v) => setPost({ ...post, coverUrl: v })} />
          <Input label="Excerpt (Short summary)" val={post.excerpt} set={(v) => setPost({ ...post, excerpt: v })} />

          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase text-zinc-500 font-bold">Content (Markdown)</label>
            <textarea
              className="bg-zinc-900 border border-zinc-700 p-3 rounded h-64 font-mono text-sm focus:border-lime-400 outline-none"
              value={post.content}
              onChange={(e) => setPost({ ...post, content: e.target.value })}
              placeholder="# Title&#10;**Bold text**&#10;..."
            />
          </div>

          {/* Verdict Section */}
          <div className="border-t border-zinc-800 pt-4 mt-4">
            <h3 className="text-lg font-semibold mb-4">Verdict & Award</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase text-zinc-500 font-bold">Award</label>
                    <select 
                    className="bg-zinc-900 border border-zinc-700 p-3 rounded focus:border-lime-400 outline-none"
                    value={post.award}
                    onChange={e => setPost({...post, award: e.target.value})}
                    >
                        <option value="none">None</option>
                        <option value="gold">Gold</option>
                        <option value="silver">Silver</option>
                        <option value="bronze">Bronze</option>
                        <option value="dnf">DNF</option>
                    </select>
                </div>
                <Input label="Verdict Note" val={post.verdictNote} set={(v) => setPost({ ...post, verdictNote: v })} />
            </div>
          </div>

          <SubmitBtn onClick={handleCreatePost} loading={loading} text="Create Post" />
        </section>
      )}

      {/* --- NOW PLAYING FORM --- */}
      {activeTab === "now-playing" && (
        <section className="space-y-4 max-w-xl animate-in fade-in slide-in-from-bottom-4">
          <Input label="Game Title" val={np.title} set={(v) => setNP({ ...np, title: v })} />
          <Input label="Platform" val={np.platform} set={(v) => setNP({ ...np, platform: v })} />
          <Input label="Cover URL" val={np.coverUrl} set={(v) => setNP({ ...np, coverUrl: v })} />
          
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase text-zinc-500 font-bold">Progress (0-100)</label>
            <input
              type="number"
              className="bg-zinc-900 border border-zinc-700 p-3 rounded focus:border-lime-400 outline-none"
              value={np.progress}
              onChange={(e) => setNP({ ...np, progress: Number(e.target.value) })}
            />
          </div>
          
          <Input label="Mini Review" val={np.miniReview} set={(v) => setNP({ ...np, miniReview: v })} />
          <SubmitBtn onClick={handleCreateNP} loading={loading} text="Update Now Playing" />
        </section>
      )}

      {/* --- POLL FORM --- */}
      {activeTab === "poll" && (
        <section className="space-y-4 max-w-xl animate-in fade-in slide-in-from-bottom-4">
          <Input label="Question" val={pollQ} set={setPollQ} />
          
          <div className="flex flex-col gap-2">
                <label className="text-xs uppercase text-zinc-500 font-bold">Context (Where to show)</label>
                <select 
                  className="bg-zinc-900 border border-zinc-700 p-3 rounded focus:border-lime-400 outline-none"
                  value={pollContext}
                  onChange={e => setPollContext(e.target.value)}
                >
                    <option value="global">Global (Home Page)</option>
                    <option value="backlog">Backlog Page</option>
                </select>
             </div>

          <Input
            label="Options (comma separated)"
            val={pollOpts}
            set={setPollOpts}
            placeholder="Option A, Option B, Option C"
          />
          <SubmitBtn onClick={handleCreatePoll} loading={loading} text="Create Poll" />
        </section>
      )}
    </main>
  );
}

//Helpers 

function Input({
  label,
  val,
  set,
  placeholder,
}: {
  label: string;
  val: string;
  set: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs uppercase text-zinc-500 font-bold">{label}</label>
      <input
        className="bg-zinc-900 border border-zinc-700 p-3 rounded focus:border-lime-400 outline-none transition-colors"
        value={val}
        onChange={(e) => set(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

function SubmitBtn({ onClick, loading, text }: { onClick: () => void; loading: boolean; text: string }) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="w-full mt-6 bg-lime-500 hover:bg-lime-400 text-black font-bold py-3 rounded transition-transform active:scale-95 disabled:opacity-50"
    >
      {loading ? "Processing..." : text}
    </button>
  );
}