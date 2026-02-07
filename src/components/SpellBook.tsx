"use client";

import { useState } from "react";
import { BookOpen, Zap, Clock, Droplets, Search } from "lucide-react";
import { CORPORATE_SPELLS, type CorporateSpell } from "@/lib/data";

function SpellCard({ spell }: { spell: CorporateSpell }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="group cursor-pointer"
      onClick={() => setFlipped(!flipped)}
    >
      <div className="wc-frame wc-parchment rounded-sm p-4 transition-all duration-300 hover:border-gold-400">
        <div className="relative z-10">
          {!flipped ? (
            <>
              {/* Corporate side */}
              <div className="mb-2 text-[10px] font-semibold tracking-widest text-wc-text-dim uppercase">
                Corporate Speak
              </div>
              <p className="font-[family-name:var(--font-cinzel)] text-base font-semibold text-gold-200">
                &ldquo;{spell.corporate}&rdquo;
              </p>
              <p className="mt-2 text-[10px] text-gold-600/60 italic">click to translate...</p>
            </>
          ) : (
            <>
              {/* Warcraft spell side */}
              <div className="mb-1 flex items-center justify-between">
                <span className="text-[10px] font-semibold tracking-widest text-mana uppercase">
                  {spell.school}
                </span>
                <div className="flex items-center gap-2 text-[10px] text-wc-text-dim">
                  <span className="flex items-center gap-0.5">
                    <Droplets className="h-2.5 w-2.5 text-mana" />
                    {spell.manaCost}
                  </span>
                  <span className="flex items-center gap-0.5">
                    <Clock className="h-2.5 w-2.5 text-gold-500" />
                    {spell.cooldown}
                  </span>
                </div>
              </div>
              <p className="flex items-center gap-1.5 font-[family-name:var(--font-cinzel)] text-base font-semibold text-gold-200">
                <Zap className="h-4 w-4 text-gold-400" />
                {spell.spell}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-wc-text/70">
                {spell.description}
              </p>
              <p className="mt-2 text-[10px] text-gold-600/60 italic">click to flip back</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SpellBook({
  spells,
  title,
  description,
}: {
  spells?: CorporateSpell[];
  title?: string;
  description?: string;
}) {
  const allSpells = spells ?? CORPORATE_SPELLS;
  const [search, setSearch] = useState("");

  const filtered = search
    ? allSpells.filter(
        (s) =>
          s.corporate.toLowerCase().includes(search.toLowerCase()) ||
          s.spell.toLowerCase().includes(search.toLowerCase())
      )
    : allSpells;

  return (
    <section id="spellbook" className="relative px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        {/* Section header */}
        <div className="mb-10 text-center">
          <h2 className="flex items-center justify-center gap-3 font-[family-name:var(--font-cinzel)] text-3xl font-bold text-gold-200 sm:text-4xl">
            <BookOpen className="h-8 w-8 text-gold-400" />
            {title ?? "The Corporate Spell Book"}
          </h2>
          <p className="mt-3 text-wc-text-dim">
            {description ?? "Every piece of corporate jargon, translated to its true Warcraft spell form. Click to reveal."}
          </p>
        </div>

        {/* Search */}
        <div className="mx-auto mb-8 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-wc-text-dim" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder='Search spells... (try "synergy" or "meeting")'
              className="w-full rounded-sm border border-gold-700/30 bg-wc-surface/50 py-2.5 pl-10 pr-3 text-sm text-wc-text placeholder:text-wc-text-dim/50 focus:border-gold-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Spell grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((spell, i) => (
            <SpellCard key={i} spell={spell} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-sm text-wc-text-dim">
              No spells found. That corporate phrase might be too obscure even for our grimoire.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
