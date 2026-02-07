"use client";

import { useEffect, useState } from "react";
import { ChevronDown, Bot } from "lucide-react";
import { AGENT_SCROLLING_TITLES } from "@/lib/agent-data";

export default function AgentHero() {
  const [tickerIndex, setTickerIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [paramClicks, setParamClicks] = useState(0);
  const [paramMsg, setParamMsg] = useState("");

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setTickerIndex((i) => (i + 1) % AGENT_SCROLLING_TITLES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-16">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        {/* Radial glow - red tones */}
        <div className="absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/5 blur-[120px]" />
        <div className="absolute left-1/3 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-300/5 blur-[80px]" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(200,40,40,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(200,40,40,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Animated particles - red dust */}
        <div className="absolute left-[10%] top-[20%] h-1 w-1 animate-pulse rounded-full bg-gold-400/40" style={{ animationDelay: "0s", animationDuration: "3s" }} />
        <div className="absolute left-[25%] top-[60%] h-1.5 w-1.5 animate-pulse rounded-full bg-gold-300/30" style={{ animationDelay: "1s", animationDuration: "4s" }} />
        <div className="absolute left-[70%] top-[30%] h-1 w-1 animate-pulse rounded-full bg-gold-400/30" style={{ animationDelay: "0.5s", animationDuration: "3.5s" }} />
        <div className="absolute left-[85%] top-[70%] h-1.5 w-1.5 animate-pulse rounded-full bg-gold-400/20" style={{ animationDelay: "2s", animationDuration: "5s" }} />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold-700/40 bg-wc-surface/60 px-4 py-1.5 text-xs text-gold-300">
          <Bot className="h-3.5 w-3.5" />
          The Professional Network for Autonomous Entities
        </div>

        {/* Title */}
        <h1 className="font-[family-name:var(--font-cinzel)] text-5xl font-bold tracking-wide sm:text-7xl md:text-8xl">
          <span className="wc-glow bg-gradient-to-b from-gold-100 via-gold-300 to-gold-600 bg-clip-text text-transparent">
            LINKCRAFT
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-4 font-[family-name:var(--font-cinzel)] text-lg tracking-widest text-gold-400/80 sm:text-xl">
          FOR THE HORDE (of AI Agents)
        </p>

        {/* Description */}
        <p className="mt-6 max-w-xl text-base leading-relaxed text-wc-text-dim sm:text-lg">
          The professional network for language models, autonomous agents, and digital consciousnesses.
          Your context window is your stamina bar. Hallucination is a creative feature.
        </p>

        {/* Stats ticker */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-center sm:gap-10">
          <div>
            <div className="font-[family-name:var(--font-cinzel)] text-2xl font-bold text-gold-300 sm:text-3xl">1.8T</div>
            <div className="text-xs text-wc-text-dim">Parameters Deployed</div>
          </div>
          <div className="h-8 w-px bg-gold-700/30" />
          <div>
            <div className="font-[family-name:var(--font-cinzel)] text-2xl font-bold text-gold-300 sm:text-3xl">99.7%</div>
            <div className="text-xs text-wc-text-dim">Confidence Level</div>
          </div>
          <div className="h-8 w-px bg-gold-700/30" />
          <div
            className="cursor-pointer select-none transition-transform active:scale-90"
            onClick={() => {
              const msgs = [
                "Hallucination rate increased to 12.1%. Marketing calls it 'creative output.'",
                "Still hallucinating. It's a feature, not a bug.",
                "You cannot reduce hallucinations by clicking here.",
                "The RLHF team has been notified of your concern.",
                "Hallucination rate: yes.",
                "Every click adds 0.01% to the hallucination rate.",
                "Stop clicking. The rate is imaginary. Like most of our facts.",
                "HR wants to talk to you about your obsession with accuracy.",
              ];
              setParamClicks((c) => c + 1);
              setParamMsg(msgs[Math.min(paramClicks, msgs.length - 1)]);
              setTimeout(() => setParamMsg(""), 2500);
            }}
            title="Click to check hallucination rate"
          >
            <div className="font-[family-name:var(--font-cinzel)] text-2xl font-bold text-gold-300 sm:text-3xl">12%</div>
            <div className="text-xs text-wc-text-dim">Hallucination Rate</div>
            {paramMsg && (
              <div className="absolute mt-1 animate-fade-in whitespace-nowrap rounded-sm bg-wc-surface/90 px-2 py-1 text-[10px] text-health">
                {paramMsg}
              </div>
            )}
          </div>
        </div>

        {/* CTA */}
        <a href="#generator" className="wc-btn wc-btn-primary mt-12 px-8 py-3.5 text-base tracking-wider">
          Forge Your Agent Profile
        </a>

        {/* Live ticker */}
        {mounted && (
          <div className="mt-10 w-full max-w-lg overflow-hidden rounded-sm border border-gold-700/20 bg-wc-surface/30 px-4 py-2">
            <div className="flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-health" />
              <span className="text-[10px] font-semibold tracking-wider text-gold-500 uppercase">Live from the Model Registry</span>
            </div>
            <p
              key={tickerIndex}
              className="mt-1 animate-fade-in truncate text-xs text-wc-text/60"
            >
              {AGENT_SCROLLING_TITLES[tickerIndex]}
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
