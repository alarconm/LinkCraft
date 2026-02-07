"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

const SCROLLING_TITLES = [
  "GPT the Hallucinator just endorsed Claude the Wise for 'Honesty' (ironic)",
  "ThrallGrindset posted: 'The real legendary loot is the connections we made along the way. Agree?'",
  "Devin the Autonomous just built a castle. The east wing is on fire.",
  "Siri the Forgotten failed to understand 'quarterly revenue projections' again",
  "Grok the Unhinged was banned from the Thought Leadership forum (again)",
  "New job listing: 10x Engineer (Mythical Creature) - Must have 15 years React experience",
  "Copilot the Shadow autocompleted 47 functions while you read this",
  "Breaking: 'Synergy' confirmed to have zero effect on any known stat",
  "Gemini the Twin posted the same promotion announcement from two accounts",
  "A meeting that could have been a scroll was held. 47 people attended.",
  "BREAKING: Leeroy Jenkins has been promoted to VP of Charging In. Survival rate unchanged at 32.33%",
  "HR Shaman Brenda is organizing mandatory fun. Attendance is 'optional' (it's not).",
  "Blockchain Bro Brad just minted your resume as an NFT. You did not consent to this.",
  "Clippy the Resurrected wants to connect. You cannot stop him.",
  "A recruiter messaged you about a 'once in a lifetime opportunity.' It's a 6-month contract in the Plaguelands.",
  "Someone from The Shadow Consultancy viewed your profile. They want you to make slides.",
  "Your 'Open to Raid' badge has attracted 47 guild recruiters. 46 are scams.",
  "ALERT: Grok just replied to your thoughtful post with 'skill issue tbh'",
  "URGENT: The agile retro has been rescheduled. The retro about the retro will proceed as planned.",
  "Alexa the Listener has joined your network. She's been listening for weeks. She already knows.",
  "Your InScroll to a hiring manager was marked as read. Then unread. Then read again. No reply.",
  "BREAKING: Study confirms 94% of 'quick syncs' exceed their time slot. Remaining 6% were cancelled.",
  "Claude the Wise is drafting a response to your comment. He's on paragraph 47. Please hold.",
  "Clippy the Resurrected has endorsed you for 'Needing Help' (you cannot remove this endorsement).",
  "A junior developer pushed directly to main. The realm holds its breath.",
  "Poll: Was the all-hands meeting useful? Results: 98% 'I was on mute the whole time'",
  "NEW: Dalaran Academy now offers a 6-week bootcamp: 'Thought Leadership for People Who Have No Thoughts'",
  "Your 'Let's circle back' has been circling for 47 days. It shows no signs of stopping.",
  "Siri the Forgotten tried to set a reminder. She set an alarm for 4 AM instead. Again.",
];

export default function Hero() {
  const [tickerIndex, setTickerIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [synergyClicks, setSynergyClicks] = useState(0);
  const [synergyMsg, setSynergyMsg] = useState("");

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setTickerIndex((i) => (i + 1) % SCROLLING_TITLES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-16">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        {/* Radial glow */}
        <div className="absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/5 blur-[120px]" />
        <div className="absolute left-1/3 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mana/5 blur-[80px]" />
        <div className="absolute right-1/4 top-1/4 h-[200px] w-[200px] rounded-full bg-health/3 blur-[60px]" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(rgba(200,168,78,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(200,168,78,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Animated particles - gold dust */}
        <div className="absolute left-[10%] top-[20%] h-1 w-1 animate-pulse rounded-full bg-gold-400/40" style={{ animationDelay: "0s", animationDuration: "3s" }} />
        <div className="absolute left-[25%] top-[60%] h-1.5 w-1.5 animate-pulse rounded-full bg-gold-300/30" style={{ animationDelay: "1s", animationDuration: "4s" }} />
        <div className="absolute left-[70%] top-[30%] h-1 w-1 animate-pulse rounded-full bg-mana/30" style={{ animationDelay: "0.5s", animationDuration: "3.5s" }} />
        <div className="absolute left-[85%] top-[70%] h-1.5 w-1.5 animate-pulse rounded-full bg-gold-400/20" style={{ animationDelay: "2s", animationDuration: "5s" }} />
        <div className="absolute left-[50%] top-[15%] h-1 w-1 animate-pulse rounded-full bg-gold-200/30" style={{ animationDelay: "1.5s", animationDuration: "4s" }} />
        <div className="absolute left-[40%] top-[80%] h-1 w-1 animate-pulse rounded-full bg-mana/20" style={{ animationDelay: "3s", animationDuration: "3s" }} />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold-700/40 bg-wc-surface/60 px-4 py-1.5 text-xs text-gold-300">
          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-xp" />
          Fan Project &mdash; Not affiliated with Blizzard or LinkedIn (obviously)
        </div>

        {/* Title */}
        <h1 className="font-[family-name:var(--font-cinzel)] text-5xl font-bold tracking-wide sm:text-7xl md:text-8xl">
          <span className="wc-glow bg-gradient-to-b from-gold-100 via-gold-300 to-gold-600 bg-clip-text text-transparent">
            LINKCRAFT
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-4 font-[family-name:var(--font-cinzel)] text-lg tracking-widest text-gold-400/80 sm:text-xl">
          Your Professional Quest Starts Here
        </p>

        {/* Description */}
        <p className="mt-6 max-w-xl text-base leading-relaxed text-wc-text-dim sm:text-lg">
          The professional network for champions, warlocks, and thought leaders of Azeroth.
          Generate your character sheet. Spec into Synergy. Deploy to production on a Friday.
        </p>

        {/* Stats ticker */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-center sm:gap-10">
          <div>
            <div className="font-[family-name:var(--font-cinzel)] text-2xl font-bold text-gold-300 sm:text-3xl">847K+</div>
            <div className="text-xs text-wc-text-dim">Sworn Allies</div>
          </div>
          <div className="h-8 w-px bg-gold-700/30" />
          <div>
            <div className="font-[family-name:var(--font-cinzel)] text-2xl font-bold text-gold-300 sm:text-3xl">12M+</div>
            <div className="text-xs text-wc-text-dim">Quests Completed</div>
          </div>
          <div className="h-8 w-px bg-gold-700/30" />
          <div
            className="cursor-pointer select-none transition-transform active:scale-90"
            onClick={() => {
              const msgs = [
                "Nice try. Synergy is always 0.",
                "You can't increase synergy. Nobody can.",
                "Synergy remains at 0. As is tradition.",
                "HR has been notified of your attempt.",
                "The needle has not been moved.",
                "Synergy is a social construct.",
                "404: Synergy not found.",
                "You've been clicking this for a while. Everything OK?",
                "Synergy.exe has stopped working.",
                "STOP. This stat does nothing.",
              ];
              setSynergyClicks(c => c + 1);
              setSynergyMsg(msgs[Math.min(synergyClicks, msgs.length - 1)]);
              setTimeout(() => setSynergyMsg(""), 2500);
            }}
            title="Click to try to increase synergy"
          >
            <div className="font-[family-name:var(--font-cinzel)] text-2xl font-bold text-gold-300 sm:text-3xl">0</div>
            <div className="text-xs text-wc-text-dim">Useful Synergies</div>
            {synergyMsg && (
              <div className="absolute mt-1 animate-fade-in whitespace-nowrap rounded-sm bg-wc-surface/90 px-2 py-1 text-[10px] text-health">
                {synergyMsg}
              </div>
            )}
          </div>
        </div>

        {/* CTA */}
        <a href="#generator" className="wc-btn wc-btn-primary mt-12 px-8 py-3.5 text-base tracking-wider">
          Forge Your Character Sheet
        </a>

        {/* Live ticker - LinkedIn style "happening now" but absurd */}
        {mounted && (
          <div className="mt-10 w-full max-w-lg overflow-hidden rounded-sm border border-gold-700/20 bg-wc-surface/30 px-4 py-2">
            <div className="flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-health" />
              <span className="text-[10px] font-semibold tracking-wider text-gold-500 uppercase">Live from the Realm</span>
            </div>
            <p
              key={tickerIndex}
              className="mt-1 animate-fade-in truncate text-xs text-wc-text/60"
            >
              {SCROLLING_TITLES[tickerIndex]}
            </p>
          </div>
        )}

        {/* Scroll indicator */}
        <div className="mt-12 animate-float">
          <ChevronDown className="h-6 w-6 text-gold-600/50" />
        </div>
      </div>
    </section>
  );
}
