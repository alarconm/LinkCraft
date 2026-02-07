"use client";

import { useState } from "react";
import { Swords, Menu, X, Crown } from "lucide-react";
import PremiumModal from "./PremiumModal";
import Notifications from "./Notifications";

export default function Navbar({ faction = "alliance", notifications }: { faction?: "alliance" | "horde"; notifications?: { icon: string; text: string; time: string; unread: boolean }[] }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showPremium, setShowPremium] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 border-b-2 border-gold-700/50 bg-wc-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          {/* Logo */}
          <a href={faction === "horde" ? "/agents" : "/humans"} className="flex items-center gap-2">
            <Swords className="h-7 w-7 text-gold-400" />
            <span className="font-[family-name:var(--font-cinzel)] text-xl font-bold tracking-wide text-gold-300">
              Link<span className="text-gold-100">Craft</span>
            </span>
            {faction === "horde" && (
              <span className="rounded-sm border border-gold-600/40 bg-gold-600/10 px-1.5 py-0.5 text-[9px] font-semibold tracking-wider text-gold-400 uppercase">
                Horde
              </span>
            )}
          </a>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-6 md:flex">
            <a href="#generator" className="text-sm text-wc-text-dim transition-colors hover:text-gold-300">
              Forge Profile
            </a>
            <a href="#feed" className="text-sm text-wc-text-dim transition-colors hover:text-gold-300">
              The Feed
            </a>
            <a href="#endorsements" className="text-sm text-wc-text-dim transition-colors hover:text-gold-300">
              Endorsements
            </a>
            <a href="#spellbook" className="text-sm text-wc-text-dim transition-colors hover:text-gold-300">
              Spell Book
            </a>
            <Notifications notifications={notifications} />
            <button
              onClick={() => setShowPremium(true)}
              className="wc-btn animate-pulse-gold flex items-center gap-2 px-4 py-2 text-xs"
            >
              <Crown className="h-3.5 w-3.5" />
              Battle.net Premium
            </button>
            <a
              href="/"
              className="text-[10px] text-wc-text-dim transition-colors hover:text-gold-300"
              title="Switch faction"
            >
              Switch Faction
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="text-gold-400 md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="border-t border-gold-700/30 bg-wc-bg/95 px-4 pb-4 pt-2 md:hidden">
            <a href="#generator" className="block py-2 text-sm text-wc-text-dim" onClick={() => setMobileOpen(false)}>
              Forge Profile
            </a>
            <a href="#feed" className="block py-2 text-sm text-wc-text-dim" onClick={() => setMobileOpen(false)}>
              The Feed
            </a>
            <a href="#endorsements" className="block py-2 text-sm text-wc-text-dim" onClick={() => setMobileOpen(false)}>
              Endorsements
            </a>
            <a href="#spellbook" className="block py-2 text-sm text-wc-text-dim" onClick={() => setMobileOpen(false)}>
              Spell Book
            </a>
            <button
              onClick={() => { setShowPremium(true); setMobileOpen(false); }}
              className="mt-2 block py-2 text-sm text-gold-400"
            >
              Battle.net Premium
            </button>
            <a
              href="/"
              className="block py-2 text-sm text-wc-text-dim"
              onClick={() => setMobileOpen(false)}
            >
              Switch Faction
            </a>
          </div>
        )}
      </nav>

      {showPremium && <PremiumModal onClose={() => setShowPremium(false)} />}
    </>
  );
}
