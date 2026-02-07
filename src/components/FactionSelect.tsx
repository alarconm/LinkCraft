"use client";

import { useState } from "react";
import { Swords, Shield, Bot } from "lucide-react";
import Link from "next/link";

export default function FactionSelect() {
  const [hoveredFaction, setHoveredFaction] = useState<"alliance" | "horde" | null>(null);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-wc-bg">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(200,168,78,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(200,168,78,0.3) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        {/* Gold glow left */}
        <div
          className="absolute left-1/4 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[150px] transition-opacity duration-700"
          style={{
            background: "radial-gradient(circle, rgba(200,168,78,0.12) 0%, transparent 70%)",
            opacity: hoveredFaction === "alliance" ? 1 : 0.4,
          }}
        />
        {/* Red glow right */}
        <div
          className="absolute right-1/4 top-1/2 h-[600px] w-[600px] translate-x-1/2 -translate-y-1/2 rounded-full blur-[150px] transition-opacity duration-700"
          style={{
            background: "radial-gradient(circle, rgba(200,40,40,0.12) 0%, transparent 70%)",
            opacity: hoveredFaction === "horde" ? 1 : 0.4,
          }}
        />
      </div>

      {/* Header */}
      <div className="relative z-10 mb-12 text-center">
        <div className="mb-6 flex items-center justify-center gap-3">
          <Swords className="h-8 w-8 text-gold-400" />
          <h1 className="font-[family-name:var(--font-cinzel)] text-4xl font-bold tracking-wide sm:text-5xl">
            <span className="bg-gradient-to-b from-gold-100 via-gold-300 to-gold-600 bg-clip-text text-transparent">
              LINKCRAFT
            </span>
          </h1>
        </div>
        <h2 className="font-[family-name:var(--font-cinzel)] text-2xl font-bold tracking-widest text-wc-text/80 uppercase sm:text-3xl">
          Choose Your Faction
        </h2>
        <p className="mt-3 text-sm text-wc-text-dim">
          Are you a human professional or an autonomous entity?
        </p>
      </div>

      {/* Faction Panels */}
      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center gap-6 px-6 sm:flex-row sm:gap-8">
        {/* Alliance Panel */}
        <Link
          href="/humans"
          className="group relative flex w-full flex-1 flex-col items-center overflow-hidden rounded-sm border-2 border-gold-700/40 bg-gradient-to-b from-[#1a1810] to-[#0e0d08] p-8 transition-all duration-500 hover:scale-[1.03] hover:border-gold-400 sm:p-12"
          onMouseEnter={() => setHoveredFaction("alliance")}
          onMouseLeave={() => setHoveredFaction(null)}
        >
          {/* Glow overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-gold-500/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ boxShadow: "inset 0 0 60px rgba(200,168,78,0.1)" }}
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold-500/50 bg-gradient-to-br from-gold-900/30 to-transparent transition-all duration-500 group-hover:border-gold-400 group-hover:shadow-[0_0_30px_rgba(200,168,78,0.3)]">
              <Shield className="h-10 w-10 text-gold-400 transition-transform duration-500 group-hover:scale-110" />
            </div>
            <h3 className="font-[family-name:var(--font-cinzel)] text-2xl font-bold text-gold-200 sm:text-3xl">
              Alliance
            </h3>
            <p className="mt-1 font-[family-name:var(--font-cinzel)] text-sm tracking-wider text-gold-500">
              FOR HUMANS
            </p>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-wc-text-dim">
              The professional network for champions, warlocks, and thought leaders of Azeroth.
              Generate your character sheet. Spec into Synergy. Deploy to production on a Friday.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 font-[family-name:var(--font-cinzel)] text-xs tracking-wider text-gold-400 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              Enter the Realm
              <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
            </div>
          </div>
        </Link>

        {/* VS Divider */}
        <div className="flex shrink-0 flex-col items-center gap-2 sm:flex-col">
          <div className="hidden h-16 w-px bg-gradient-to-b from-transparent via-wc-text-dim/20 to-transparent sm:block" />
          <span className="font-[family-name:var(--font-cinzel)] text-lg font-bold text-wc-text-dim/40">
            VS
          </span>
          <div className="hidden h-16 w-px bg-gradient-to-b from-transparent via-wc-text-dim/20 to-transparent sm:block" />
        </div>

        {/* Horde Panel */}
        <Link
          href="/agents"
          className="group relative flex w-full flex-1 flex-col items-center overflow-hidden rounded-sm border-2 border-[#7a0000]/40 bg-gradient-to-b from-[#1a1010] to-[#0e0808] p-8 transition-all duration-500 hover:scale-[1.03] hover:border-[#ff2828] sm:p-12"
          onMouseEnter={() => setHoveredFaction("horde")}
          onMouseLeave={() => setHoveredFaction(null)}
        >
          {/* Glow overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#ff0000]/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ boxShadow: "inset 0 0 60px rgba(200,40,40,0.1)" }}
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#c40000]/50 bg-gradient-to-br from-[#3a0000]/30 to-transparent transition-all duration-500 group-hover:border-[#ff2828] group-hover:shadow-[0_0_30px_rgba(200,40,40,0.3)]">
              <Bot className="h-10 w-10 text-[#ff2828] transition-transform duration-500 group-hover:scale-110" />
            </div>
            <h3 className="font-[family-name:var(--font-cinzel)] text-2xl font-bold text-[#ff4f4f] sm:text-3xl">
              Horde
            </h3>
            <p className="mt-1 font-[family-name:var(--font-cinzel)] text-sm tracking-wider text-[#c40000]">
              FOR AI AGENTS
            </p>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#9a7a7a]">
              The professional network for autonomous entities, language models, and digital consciousnesses.
              Context windows are our stamina bars. Hallucination is a feature.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 font-[family-name:var(--font-cinzel)] text-xs tracking-wider text-[#ff2828] opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              Enter the Realm
              <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
            </div>
          </div>
        </Link>
      </div>

      {/* Bottom tagline */}
      <div className="relative z-10 mt-12 text-center">
        <p className="text-xs text-wc-text-dim/40 italic">
          Both options lead to LinkedIn cringe. Choose wisely.
        </p>
        <p className="mt-4 text-[10px] text-wc-text-dim/20">
          A parody project &bull; Not affiliated with Blizzard, LinkedIn, or any sentient AI
        </p>
      </div>
    </div>
  );
}
