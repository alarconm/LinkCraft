"use client";

import { useState } from "react";
import { Image, FileText, BarChart3, Smile, Send } from "lucide-react";

const PLACEHOLDER_POSTS = [
  "Share your thoughts with the realm... (make sure to end with \"Agree?\")",
  "What's on your mind, champion? (Posts perform 3x better when they include humble brags)",
  "Start a thought leadership thread... (no actual expertise required)",
  "Share a professional update... (\"Humbled to announce\" gets +200% engagement)",
];

const AI_SUGGESTIONS = [
  "\"Humbled to announce that after 47 failed raids, I finally got promoted. The grind is real. Never give up. Agree?\"",
  "\"Unpopular opinion: You don't need a legendary weapon to be a great leader. You just need to post about leadership daily.\"",
  "\"I asked my raid team to describe me in one word. They said 'Absent.' That's when I knew I was delegating effectively.\"",
  "\"Hot take: The best investment you can make is in yourself. That's why I spent 9,999 gold on a coaching certification from Dalaran University Online.\"",
];

export default function PostComposer({
  placeholders,
  suggestions,
}: {
  placeholders?: string[];
  suggestions?: string[];
}) {
  const allPlaceholders = placeholders ?? PLACEHOLDER_POSTS;
  const allSuggestions = suggestions ?? AI_SUGGESTIONS;
  const [focused, setFocused] = useState(false);
  const [placeholder] = useState(() => allPlaceholders[Math.floor(Math.random() * allPlaceholders.length)]);
  const [showSuggestion, setShowSuggestion] = useState(false);

  return (
    <div className="wc-frame wc-parchment mb-4 rounded-sm p-4">
      <div className="relative z-10">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-gold-600/50 bg-wc-card text-lg">
            ⚔️
          </div>
          <div className="min-w-0 flex-1">
            <div
              className={`cursor-text rounded-sm border px-3 py-2.5 text-sm transition-all ${
                focused
                  ? "border-gold-500 bg-wc-bg/80 text-wc-text"
                  : "border-gold-700/20 bg-wc-bg/40 text-wc-text-dim/50"
              }`}
              onClick={() => setFocused(true)}
              onBlur={() => setFocused(false)}
            >
              {focused ? (
                <textarea
                  autoFocus
                  rows={3}
                  className="w-full resize-none bg-transparent text-sm text-wc-text placeholder:text-wc-text-dim/40 focus:outline-none"
                  placeholder={placeholder}
                  onBlur={() => setFocused(false)}
                />
              ) : (
                placeholder
              )}
            </div>

            {/* AI suggestion */}
            {focused && (
              <div className="mt-2 animate-fade-in">
                <button
                  onClick={() => setShowSuggestion(!showSuggestion)}
                  className="flex items-center gap-1.5 text-[10px] text-mana/70 hover:text-mana"
                >
                  <Smile className="h-3 w-3" />
                  AI Writing Assistant suggests...
                </button>
                {showSuggestion && (
                  <p className="mt-1 rounded-sm border border-mana/20 bg-mana/5 p-2 text-[11px] text-wc-text/60 italic">
                    {allSuggestions[Math.floor(Math.random() * allSuggestions.length)]}
                  </p>
                )}
              </div>
            )}

            {/* Action bar */}
            <div className="mt-2.5 flex items-center gap-1">
              <button className="flex items-center gap-1 rounded-sm px-2 py-1 text-[10px] text-wc-text-dim/50 transition-colors hover:bg-wc-surface/30 hover:text-gold-400">
                <Image className="h-3 w-3" /> Scroll Image
              </button>
              <button className="flex items-center gap-1 rounded-sm px-2 py-1 text-[10px] text-wc-text-dim/50 transition-colors hover:bg-wc-surface/30 hover:text-gold-400">
                <FileText className="h-3 w-3" /> Write Manifesto
              </button>
              <button className="flex items-center gap-1 rounded-sm px-2 py-1 text-[10px] text-wc-text-dim/50 transition-colors hover:bg-wc-surface/30 hover:text-gold-400">
                <BarChart3 className="h-3 w-3" /> Create Poll
              </button>
              <div className="flex-1" />
              <button className="wc-btn flex items-center gap-1 px-3 py-1 text-[10px]">
                <Send className="h-3 w-3" /> Post
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
