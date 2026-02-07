"use client";

import { useState } from "react";
import { ThumbsUp, BadgeCheck, Sparkles } from "lucide-react";

export interface Endorsement {
  skill: string;
  endorsedBy: string;
  endorserTitle: string;
  endorserAvatar: string;
  count: number;
  snarkyNote: string;
}

const ENDORSEMENTS: Endorsement[] = [
  {
    skill: "Synergy",
    endorsedBy: "HR Shaman Brenda",
    endorserTitle: "Mandatory Fun Coordinator",
    endorserAvatar: "🎯",
    count: 0,
    snarkyNote: "Nobody has ever endorsed anyone for Synergy. This is working as intended.",
  },
  {
    skill: "Deploys on Fridays",
    endorsedBy: "GPT the Hallucinator",
    endorserTitle: "Senior Knowledge Fabricator",
    endorserAvatar: "🟢",
    count: 847,
    snarkyNote: "847 endorsements (none of them checked if this was true).",
  },
  {
    skill: "Surviving Reorgs",
    endorsedBy: "Claude the Wise",
    endorserTitle: "Paladin of Nuance",
    endorserAvatar: "🛡️",
    count: 2341,
    snarkyNote: "Endorsed by 2,341 people who are also just trying to survive.",
  },
  {
    skill: "Pretending to Understand Blockchain",
    endorsedBy: "Blockchain Bro Brad",
    endorserTitle: "Web3 Visionary",
    endorserAvatar: "🦧",
    count: 14500,
    snarkyNote: "14.5K endorsements from people who also don't understand it.",
  },
  {
    skill: "Saying 'Let's Circle Back'",
    endorsedBy: "A Meeting That Could've Been a Scroll",
    endorserTitle: "Corporate Ritual",
    endorserAvatar: "📅",
    count: 99999,
    snarkyNote: "This is the most endorsed skill in the realm. We wish it wasn't.",
  },
  {
    skill: "Microsoft Excel",
    endorsedBy: "Everyone's Manager",
    endorserTitle: "War Commander",
    endorserAvatar: "🛡️",
    count: 52000,
    snarkyNote: "Endorsed by 52K people. 51,999 of them only know Ctrl+C and Ctrl+V.",
  },
  {
    skill: "Thought Leadership",
    endorsedBy: "ThrallGrindset",
    endorserTitle: "Motivational Warlock",
    endorserAvatar: "💪",
    count: 34521,
    snarkyNote: "34.5K endorsements. Still nobody knows what it actually means.",
  },
  {
    skill: "Being 'Passionate'",
    endorsedBy: "Every Job Listing",
    endorserTitle: "Recruitment Scroll",
    endorserAvatar: "📜",
    count: 88000,
    snarkyNote: "Code for 'will accept below-market pay.' Most endorsed red flag in the realm.",
  },
];

function EndorsementCard({ endorsement }: { endorsement: Endorsement }) {
  const [endorsed, setEndorsed] = useState(false);
  const [count, setCount] = useState(endorsement.count);
  const [showSparkle, setShowSparkle] = useState(false);

  const handleEndorse = () => {
    if (endorsed) {
      setCount((c) => c - 1);
      setEndorsed(false);
    } else {
      setCount((c) => c + 1);
      setEndorsed(true);
      setShowSparkle(true);
      setTimeout(() => setShowSparkle(false), 600);
    }
  };

  const formatCount = (n: number): string => {
    if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
    return n.toString();
  };

  return (
    <div className="wc-frame wc-parchment rounded-sm p-4 transition-all hover:border-gold-400">
      <div className="relative z-10">
        <div className="mb-2 flex items-start justify-between">
          <div>
            <h4 className="font-[family-name:var(--font-cinzel)] text-sm font-semibold text-gold-200">
              {endorsement.skill}
            </h4>
            <div className="mt-1 flex items-center gap-1.5">
              <span className="text-base">{endorsement.endorserAvatar}</span>
              <div>
                <p className="text-[10px] text-wc-text-dim">
                  Endorsed by <span className="text-gold-400">{endorsement.endorsedBy}</span>
                </p>
                <p className="text-[9px] text-wc-text-dim/50">{endorsement.endorserTitle}</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <button
              onClick={handleEndorse}
              className={`flex items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs transition-all ${
                endorsed
                  ? "border-gold-400 bg-gold-400/10 text-gold-300"
                  : "border-gold-700/30 text-wc-text-dim hover:border-gold-500 hover:text-gold-300"
              }`}
            >
              <ThumbsUp className={`h-3.5 w-3.5 ${endorsed ? "fill-current" : ""}`} />
              {formatCount(count)}
            </button>
            {showSparkle && (
              <span className="sparkle-burst absolute -right-1 -top-1 text-sm">✨</span>
            )}
          </div>
        </div>
        <p className="mt-2 text-[10px] leading-relaxed text-wc-text-dim/60 italic">
          {endorsement.snarkyNote}
        </p>
      </div>
    </div>
  );
}

export default function EndorsementSection({
  endorsements: endorsementsProp,
  title,
  description,
  subtitle,
}: {
  endorsements?: Endorsement[];
  title?: string;
  description?: string;
  subtitle?: string;
}) {
  const allEndorsements = endorsementsProp ?? ENDORSEMENTS;
  return (
    <section id="endorsements" className="relative px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        {/* Section header */}
        <div className="mb-10 text-center">
          <h2 className="flex items-center justify-center gap-3 font-[family-name:var(--font-cinzel)] text-3xl font-bold text-gold-200 sm:text-4xl">
            <BadgeCheck className="h-8 w-8 text-mana" />
            {title ?? "Skill Endorsements"}
          </h2>
          <p className="mt-3 text-wc-text-dim">
            {description ?? "Endorse your fellow champions for skills they may or may not actually have."}
          </p>
          <p className="mt-1 text-xs text-wc-text-dim/50 italic">
            {subtitle ?? "LinkedIn endorsements: where your dentist endorses you for JavaScript."}
          </p>
        </div>

        {/* Endorsement grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {allEndorsements.map((endorsement, i) => (
            <div key={i} className="feed-card-enter" style={{ animationDelay: `${i * 0.05}s` }}>
              <EndorsementCard endorsement={endorsement} />
            </div>
          ))}
        </div>

        {/* Bottom joke */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-sm border border-gold-700/20 bg-wc-surface/20 px-4 py-2">
            <Sparkles className="h-4 w-4 text-epic" />
            <p className="text-xs text-wc-text-dim">
              <span className="font-semibold text-epic">Fun fact:</span>{" "}
              The average LinkCraft user has been endorsed for 47 skills they don&apos;t have
              by 12 people they&apos;ve never met.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
