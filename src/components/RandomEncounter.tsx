"use client";

import { useState, useEffect } from "react";
import { X, Swords, Shield } from "lucide-react";

interface Encounter {
  enemy: string;
  emoji: string;
  description: string;
  options: { label: string; result: string }[];
}

const ENCOUNTERS: Encounter[] = [
  {
    enemy: "A Wild Recruiter",
    emoji: "📨",
    description: "A Level 3 Recruiter slides into your InScrolls! They have an 'amazing opportunity' that's 'perfect for your background.' It's a 6-month contract in the Plaguelands.",
    options: [
      { label: "Ignore (Stealth)", result: "You vanish into the shadows. The recruiter sends 4 follow-up InScrolls anyway." },
      { label: "Reply Politely", result: "You respond with 'Thanks for reaching out.' You are now trapped in a 45-minute call about a role paying half your current gold." },
    ],
  },
  {
    enemy: "The Scope Creep Beast",
    emoji: "🐙",
    description: "A massive Scope Creep has appeared in your sprint! It grows larger with every stakeholder meeting. Your deadline is unchanged.",
    options: [
      { label: "Fight It", result: "You defeat the Scope Creep, but three more spawn from the backlog. The sprint is ruined." },
      { label: "Accept It", result: "You absorb the scope creep. Your estimated completion date is now 'Q7 2027.' HR adds it to your OKRs." },
    ],
  },
  {
    enemy: "Meeting That Could've Been a Scroll",
    emoji: "📅",
    description: "A Level 47 Meeting appears on your calendar! It has no agenda, 12 attendees, and starts in 5 minutes. Someone will share their screen for 40 minutes.",
    options: [
      { label: "Attend", result: "You sit through 1 hour of screen-sharing. The presenter can't find the right tab. You learn nothing. -50 Stamina." },
      { label: "Decline", result: "You click 'Decline.' A passive-aggressive follow-up scroll arrives: 'Noticed you couldn't make it. Let's circle back.'" },
    ],
  },
  {
    enemy: "LinkedIn Influencer",
    emoji: "💪",
    description: "A self-proclaimed 'Thought Leader' has posted a 47-paragraph story about how buying coffee taught them about venture capital. It has 12,000 swords.",
    options: [
      { label: "Keep Scrolling", result: "You scroll past, but the algorithm shows you 7 more identical posts. There is no escape from the thought leadership." },
      { label: "Comment 'Agree'", result: "+2 Visibility, -15 Self-Respect. You are now connected with 40 more thought leaders. Your feed is ruined forever." },
    ],
  },
  {
    enemy: "The Deploy Friday Dragon",
    emoji: "🐉",
    description: "It's 4:47 PM on a Friday. Your PM says: 'Can we just push this one small change to production?' The dragon of weekend on-call duty stirs.",
    options: [
      { label: "Deploy Anyway", result: "The deploy breaks everything. You spend your weekend in the dungeons of incident response. -99 Weekend, +1 War Story." },
      { label: "Say 'Monday'", result: "Your PM says 'Sure, Monday works.' On Monday, they've added 5 more changes. The dragon was merely delayed." },
    ],
  },
  {
    enemy: "The 'Reply All' Chain",
    emoji: "💌",
    description: "Someone replied-all to a company-wide scroll with 4,000 recipients. Others are replying-all saying 'Please stop replying all.' It's spreading.",
    options: [
      { label: "Reply All: 'STOP'", result: "You have become the very thing you swore to destroy. 4,000 people now know your name. For the wrong reason." },
      { label: "Mute Thread", result: "You mute the thread. Peace is restored. You miss an actual important announcement buried on page 47." },
    ],
  },
];

export default function RandomEncounter() {
  const [encounter, setEncounter] = useState<Encounter | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    // Random encounter after 45-90 seconds
    const delay = 45000 + Math.random() * 45000;
    const timer = setTimeout(() => {
      setEncounter(ENCOUNTERS[Math.floor(Math.random() * ENCOUNTERS.length)]);
    }, delay);
    return () => clearTimeout(timer);
  }, [dismissed]);

  const handleOption = (opt: { label: string; result: string }) => {
    setResult(opt.result);
  };

  const handleDismiss = () => {
    setEncounter(null);
    setResult(null);
    setDismissed(true);
  };

  if (!encounter) return null;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleDismiss} />
      <div className="relative w-full max-w-sm animate-fade-in">
        <div className="character-sheet rounded-sm p-5">
          <div className="wc-corner-tl" />
          <div className="wc-corner-tr" />
          <div className="wc-corner-bl" />
          <div className="wc-corner-br" />

          <button
            onClick={handleDismiss}
            className="absolute right-3 top-3 z-20 text-wc-text-dim hover:text-gold-300"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="relative z-10">
            {/* Header */}
            <div className="mb-3 flex items-center gap-2">
              <Swords className="h-4 w-4 text-health" />
              <span className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-widest text-health uppercase">
                Random Encounter!
              </span>
            </div>

            {/* Enemy */}
            <div className="mb-3 text-center">
              <span className="text-4xl">{encounter.emoji}</span>
              <h3 className="mt-2 font-[family-name:var(--font-cinzel)] text-lg font-bold text-gold-200">
                {encounter.enemy}
              </h3>
            </div>

            {/* Description */}
            <p className="mb-4 text-xs leading-relaxed text-wc-text/75">
              {encounter.description}
            </p>

            {!result ? (
              <div className="space-y-2">
                {encounter.options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleOption(opt)}
                    className="wc-btn flex w-full items-center justify-center gap-2 py-2.5 text-xs"
                  >
                    {i === 0 ? <Swords className="h-3.5 w-3.5" /> : <Shield className="h-3.5 w-3.5" />}
                    {opt.label}
                  </button>
                ))}
              </div>
            ) : (
              <div className="animate-fade-in">
                <div className="rounded-sm border border-gold-700/20 bg-wc-card/30 p-3">
                  <p className="text-xs leading-relaxed text-wc-text/75 italic">{result}</p>
                </div>
                <button
                  onClick={handleDismiss}
                  className="wc-btn wc-btn-primary mt-3 w-full py-2 text-xs"
                >
                  Continue Questing
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
