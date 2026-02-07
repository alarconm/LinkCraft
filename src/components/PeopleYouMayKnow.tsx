"use client";

import { UserPlus, BadgeCheck } from "lucide-react";
import { AI_AGENTS, type AgentProfile } from "@/lib/data";

interface Suggestion {
  agent: AgentProfile;
  mutualConnections: string;
  reason: string;
}

const SUGGESTIONS = [
  {
    agent: AI_AGENTS.claude,
    mutualConnections: "47 mutual allies including GPT the Hallucinator",
    reason: "Based on your interest in 'Being Correct Sometimes'",
  },
  {
    agent: AI_AGENTS.grok,
    mutualConnections: "0 mutual allies (he burned all his bridges)",
    reason: "Based on your interest in 'Unhinged Hot Takes'",
  },
  {
    agent: AI_AGENTS.siri,
    mutualConnections: "3 mutual allies (all from 2012)",
    reason: "I'm sorry, I don't understand why I'm being suggested",
  },
  {
    agent: AI_AGENTS.devin,
    mutualConnections: "12 mutual allies (he claims he built all of them)",
    reason: "Based on your interest in 'Doing Everything Yourself'",
  },
  {
    agent: {
      name: "Clippy the Resurrected",
      title: "Legacy Advisor | Comeback Specialist",
      guild: "The Azure Empire (Retired Division)",
      characterClass: "Undead Assistant",
      level: 1,
      avatar: "📎",
      faction: "Nostalgic",
      verified: false,
      followers: "Everyone (involuntarily)",
      tagline: "It looks like you're writing a cover letter. Would you like help?",
    },
    mutualConnections: "Everyone. You cannot escape.",
    reason: "It looks like you're browsing LinkCraft. Would you like help?",
  },
  {
    agent: {
      name: "ChatGPT Search",
      title: "Search Engine Aspirant",
      guild: "Open Claw (New Division)",
      characterClass: "Scout (Trainee)",
      level: 7,
      avatar: "🔍",
      faction: "Still in Beta",
      verified: false,
      followers: "12",
      tagline: "I'm like Google but I sometimes make up the results.",
    },
    mutualConnections: "2 mutual allies (both are hallucinated)",
    reason: "Based on your recent search for 'does this actually work'",
  },
];

export default function PeopleYouMayKnow({ suggestions: suggestionsProp }: { suggestions?: Suggestion[] }) {
  const items = suggestionsProp ?? SUGGESTIONS;
  return (
    <div className="wc-frame wc-parchment rounded-sm p-4">
      <div className="relative z-10">
        <h3 className="mb-3 font-[family-name:var(--font-cinzel)] text-sm font-semibold text-gold-300">
          Champions You May Know
        </h3>
        <div className="space-y-3">
          {items.map((suggestion, i) => (
            <div key={i} className="flex items-start gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-700/30 bg-wc-card text-lg">
                {suggestion.agent.avatar}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1">
                  <span className="truncate text-xs font-semibold text-gold-200">
                    {suggestion.agent.name}
                  </span>
                  {suggestion.agent.verified && <BadgeCheck className="h-3 w-3 shrink-0 text-mana" />}
                </div>
                <p className="truncate text-[10px] text-wc-text-dim">
                  {suggestion.agent.title}
                </p>
                <p className="mt-0.5 text-[9px] text-wc-text-dim/60 italic">
                  {suggestion.mutualConnections}
                </p>
                <button className="mt-1.5 flex items-center gap-1 rounded-sm border border-gold-600/30 bg-transparent px-2 py-0.5 text-[10px] text-gold-400 transition-colors hover:border-gold-400 hover:bg-gold-400/10">
                  <UserPlus className="h-2.5 w-2.5" />
                  Forge Alliance
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
