"use client";

import { useEffect, useState } from "react";

type Poll = {
  _id: string;
  question: string;
  options: { text: string; votes: number }[];
  selectedIndex: number | null;
};

export default function PollCard({ context = "global" }: { context?: string }) {
  const [poll, setPoll] = useState<Poll | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const url = `/api/polls?context=${encodeURIComponent(context)}`;
    fetch(url)
      .then((r) => r.json())
      .then((data) => {
        if (!data) {
          setPoll(null);
          return;
        }
        setPoll(data);
        setSelected(data.selectedIndex ?? null);
      })
      .catch(() => setPoll(null));
  }, [context]);

  async function vote(index: number) {
    if (!poll || submitting || selected !== null) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/polls/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pollId: poll._id, optionIndex: index }),
      });

      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        setError(j.error ?? "Vote failed");
      } else {
        setSelected(index);
        setPoll({
          ...poll,
          options: poll.options.map((o, i) =>
            i === index ? { ...o, votes: o.votes + 1 } : o
          ),
        });
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (!poll) return null;
  const total = poll.options.reduce((s, o) => s + (o.votes || 0), 0) || 1;
  const hasVoted = selected !== null;

  return (
    <div className="rounded-2xl border border-[#272146] bg-gradient-to-b from-[#151024] via-[#0b0715] to-[#05030a] p-4 shadow-sm">
      <h3 className="text-lg font-semibold mb-2">Poll</h3>
      <p className="mb-3">{poll.question}</p>

      <div className="space-y-3">
        {poll.options.map((opt, index) => {
          const pct = Math.round((opt.votes / total) * 100);
          const isSelected = selected === index;

          return (
            <button
              key={index}
              onClick={() => vote(index)}
              disabled={submitting || hasVoted}
              className={`w-full text-left group relative ${hasVoted ? "cursor-default" : "cursor-pointer hover:bg-white/5"} transition-colors rounded-lg p-1 -mx-1`}
            >
              <div className="flex items-center justify-between mb-1 px-1">
                <span className={isSelected ? "font-semibold text-[#a3ff3b]" : "text-zinc-100"}>
                  {opt.text}
                </span>
                {hasVoted && <span className="text-xs opacity-70">{pct}%</span>}
              </div>
              <div className="h-2 w-full rounded bg-zinc-800 overflow-hidden">
                <div
                  className={"h-full transition-all duration-500 ease-out " + (isSelected ? "bg-gradient-to-r from-[#a3ff3b] to-[#7c3aed]" : "bg-zinc-600")}
                  style={{ width: hasVoted ? `${pct}%` : "0%" }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {error && <p className="text-sm text-red-400 mt-3 animate-pulse">{error}</p>}
      {!hasVoted && <p className="text-xs text-zinc-500 mt-3 text-center italic">Επίλεξε προσεκτικά, δεν μπορείς να αλλάξεις ψήφο.</p>}
    </div>
  );
}