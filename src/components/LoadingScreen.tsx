"use client";

import { useState, useEffect } from "react";
import { Swords } from "lucide-react";

const LOADING_TIPS = [
  "Tip: Don't deploy to production on a Friday. Unless you're a Berserker.",
  "Tip: 'Synergy' has never increased anyone's DPS. Stop putting it on your resume.",
  "Tip: If a recruiter says 'competitive salary,' it means they can't afford you.",
  "Tip: The real end-game content is the meetings we attended along the way.",
  "Tip: Remember to drink water and take breaks between LinkedIn doom-scrolling sessions.",
  "Tip: 'Open to Work' badge: +10 Visibility, -20 Negotiating Power.",
  "Tip: Your character's Synergy stat is always low. This is working as intended.",
  "Tip: Try entering 'Leeroy Jenkins' in the character generator. We dare you.",
  "Loading WoW references... Please ensure your Nostalgia stat is above 50.",
  "Tip: Every meeting that could have been a scroll costs the realm 47 gold per attendee.",
  "Generating corporate jargon translations... Synergizing the deliverables...",
  "Tip: If your boss says 'we're a family here,' check your inventory for a red flag.",
];

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [tipIndex, setTipIndex] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    setTipIndex(Math.floor(Math.random() * LOADING_TIPS.length));

    const tipTimer = setInterval(() => {
      setTipIndex((i) => (i + 1) % LOADING_TIPS.length);
    }, 2500);

    const hideTimer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => setVisible(false), 500);
    }, 3000);

    return () => {
      clearInterval(tipTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[300] flex flex-col items-center justify-center bg-wc-bg transition-opacity duration-500 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Logo */}
      <div className="mb-8 flex items-center gap-3">
        <Swords className="h-10 w-10 text-gold-400" />
        <h1 className="font-[family-name:var(--font-cinzel)] text-4xl font-bold tracking-wide">
          <span className="bg-gradient-to-b from-gold-100 via-gold-300 to-gold-600 bg-clip-text text-transparent">
            LINKCRAFT
          </span>
        </h1>
      </div>

      {/* Loading bar */}
      <div className="w-72 sm:w-96">
        <div className="h-4 overflow-hidden rounded-sm border-2 border-gold-600 bg-wc-card">
          <div className="loading-bar-fill h-full bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600" />
        </div>
        <p className="mt-2 text-center font-[family-name:var(--font-cinzel)] text-xs tracking-widest text-gold-500">
          Entering the Realm...
        </p>
      </div>

      {/* Loading tip */}
      <div className="mt-8 max-w-md px-4 text-center">
        <p
          key={tipIndex}
          className="animate-fade-in text-xs leading-relaxed text-wc-text-dim/70 italic"
        >
          {LOADING_TIPS[tipIndex]}
        </p>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-8 text-[10px] tracking-wider text-wc-text-dim/20">
        LINKCRAFT v1.0.0 &bull; PATCH: &ldquo;Synergy Still Does Nothing&rdquo;
      </div>
    </div>
  );
}
