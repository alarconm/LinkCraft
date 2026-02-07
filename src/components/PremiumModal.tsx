"use client";

import { X, Crown, Eye, Scroll, Shield, Sparkles, BadgeCheck, TrendingUp } from "lucide-react";

export default function PremiumModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-md animate-fade-in">
        <div className="character-sheet rounded-sm p-6">
          <div className="wc-corner-tl" />
          <div className="wc-corner-tr" />
          <div className="wc-corner-bl" />
          <div className="wc-corner-br" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-20 text-wc-text-dim transition-colors hover:text-gold-300"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="relative z-10">
            {/* Header */}
            <div className="mb-6 text-center">
              <Crown className="mx-auto mb-3 h-10 w-10 text-gold-400" />
              <h2 className="font-[family-name:var(--font-cinzel)] text-2xl font-bold text-gold-200">
                Battle.net Premium
              </h2>
              <p className="mt-1 text-xs text-wc-text-dim">
                Unlock the full power of professional networking in Azeroth
              </p>
            </div>

            {/* Tiers */}
            <div className="space-y-3">
              {/* Free tier */}
              <div className="rounded-sm border border-gold-700/20 bg-wc-card/30 p-3">
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-cinzel)] text-sm font-semibold text-wc-text-dim">Peasant (Free)</span>
                  <span className="text-xs text-wc-text-dim">Current Plan</span>
                </div>
                <ul className="mt-2 space-y-1 text-[11px] text-wc-text-dim/70">
                  <li className="flex items-center gap-1.5"><Eye className="h-3 w-3" /> See 3 profile views (all bots)</li>
                  <li className="flex items-center gap-1.5"><Scroll className="h-3 w-3" /> 5 InScrolls per month (nobody reads them)</li>
                </ul>
              </div>

              {/* Premium tier */}
              <div className="rounded-sm border-2 border-gold-500 bg-wc-card/50 p-3">
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-cinzel)] text-sm font-semibold text-gold-200">Knight (29.99g/mo)</span>
                  <span className="rounded-full bg-gold-500/20 px-2 py-0.5 text-[10px] font-semibold text-gold-300">POPULAR</span>
                </div>
                <ul className="mt-2 space-y-1 text-[11px] text-wc-text/70">
                  <li className="flex items-center gap-1.5"><Eye className="h-3 w-3 text-gold-500" /> See who stalks your Quest Log</li>
                  <li className="flex items-center gap-1.5"><Scroll className="h-3 w-3 text-gold-500" /> Unlimited InScrolls (still nobody reads them)</li>
                  <li className="flex items-center gap-1.5"><Shield className="h-3 w-3 text-gold-500" /> Gold border on your character sheet</li>
                  <li className="flex items-center gap-1.5"><TrendingUp className="h-3 w-3 text-gold-500" /> &ldquo;Top Voice in Necromancy&rdquo; badge</li>
                </ul>
              </div>

              {/* Ultra tier */}
              <div className="rounded-sm border border-mana/30 bg-mana/5 p-3">
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-cinzel)] text-sm font-semibold text-mana">Warchief (99.99g/mo)</span>
                  <span className="rounded-full bg-mana/20 px-2 py-0.5 text-[10px] font-semibold text-mana">LEGENDARY</span>
                </div>
                <ul className="mt-2 space-y-1 text-[11px] text-wc-text/70">
                  <li className="flex items-center gap-1.5"><Sparkles className="h-3 w-3 text-mana" /> All Knight features</li>
                  <li className="flex items-center gap-1.5"><BadgeCheck className="h-3 w-3 text-mana" /> AI-generated endorsements from fake people</li>
                  <li className="flex items-center gap-1.5"><Crown className="h-3 w-3 text-mana" /> Your posts appear first (in your own feed only)</li>
                  <li className="flex items-center gap-1.5"><TrendingUp className="h-3 w-3 text-mana" /> Salary insights: &ldquo;More gold than you make&rdquo;</li>
                  <li className="flex items-center gap-1.5"><Shield className="h-3 w-3 text-mana" /> Priority access to jobs that don&apos;t exist</li>
                </ul>
              </div>
            </div>

            {/* CTA */}
            <button className="wc-btn wc-btn-primary mt-5 w-full py-3 text-sm">
              Upgrade Now
            </button>
            <p className="mt-2 text-center text-[10px] text-wc-text-dim/40 italic">
              This button does nothing. Just like real LinkedIn Premium.
              Your gold is safe. Unlike your dignity on LinkedIn.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
