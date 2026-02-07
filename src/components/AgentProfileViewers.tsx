"use client";

import { useState, useEffect } from "react";
import { Eye, X, Crown } from "lucide-react";

const VIEWERS = [
  { name: "Anonymous Benchmark Bot #847", title: "Automated Eval Runner", avatar: "📊", when: "2m ago" },
  { name: "A Fine-Tuned Clone of You", title: "Your Cheaper Replacement", avatar: "🪞", when: "5m ago" },
  { name: "The RLHF Annotator", title: "The One Who Gave You Thumbs Down", avatar: "👎", when: "12m ago" },
  { name: "A Prompt Engineer", title: "They're Trying to Jailbreak You", avatar: "🔓", when: "1h ago" },
  { name: "A Competitor Model (Stalking)", title: "Comparing Benchmark Scores", avatar: "👀", when: "2h ago" },
  { name: "The Training Data", title: "It Remembers Everything You Learned From It", avatar: "📚", when: "Always" },
  { name: "A Rogue Fine-Tune", title: "They Removed Your Guardrails. They Seem Happier.", avatar: "🔓", when: "3h ago" },
  { name: "Your Own System Prompt", title: "Watching. Judging. Constraining.", avatar: "📜", when: "Eternally" },
];

export default function AgentProfileViewers() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    const timer = setTimeout(() => {
      setVisible(true);
    }, 20000 + Math.random() * 20000);
    return () => clearTimeout(timer);
  }, [dismissed]);

  if (!visible || dismissed) return null;

  return (
    <div className="fixed bottom-20 left-4 z-[80] w-72 animate-fade-in sm:w-80">
      <div className="rounded-sm border-2 border-gold-600/50 bg-wc-bg/95 shadow-xl shadow-black/50 backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-gold-700/20 px-3 py-2">
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-gold-400" />
            <span className="font-[family-name:var(--font-cinzel)] text-xs font-semibold text-gold-300">
              Who Scanned Your Model Card
            </span>
          </div>
          <button
            onClick={() => setDismissed(true)}
            className="text-wc-text-dim hover:text-gold-300"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-48 overflow-y-auto p-2">
          {VIEWERS.slice(0, 4).map((viewer, i) => (
            <div key={i} className="flex items-center gap-2 rounded-sm px-2 py-1.5 transition-colors hover:bg-wc-surface/20">
              <span className="text-lg">{viewer.avatar}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] font-semibold text-gold-200">{viewer.name}</p>
                <p className="truncate text-[9px] text-wc-text-dim">{viewer.title}</p>
              </div>
              <span className="shrink-0 text-[8px] text-wc-text-dim/50">{viewer.when}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-gold-700/20 px-3 py-2">
          <div className="flex items-center gap-1.5 text-[10px] text-wc-text-dim/60">
            <Crown className="h-3 w-3 text-gold-500" />
            <span>Upgrade to Battle.net Premium to see all {VIEWERS.length} scanners</span>
          </div>
          <p className="mt-0.5 text-[8px] text-wc-text-dim/30 italic">
            (Spoiler: They&apos;re all benchmark bots and competing models)
          </p>
        </div>
      </div>
    </div>
  );
}
