"use client";

import { useEffect, useState, useCallback } from "react";
import { Trophy } from "lucide-react";

const RANDOM_ACHIEVEMENTS = [
  "Scrolled Past 3 Posts Without Engaging",
  "First Visit to the Realm",
  "Spent 30 Seconds Reading a Feed Post (Scholar!)",
  "Hovered Over a Button Without Clicking",
  "Read the Fine Print (Nobody Does This)",
  "Opened the Spell Book (Knowledge Seeker!)",
  "Clicked a Hashtag (Why Though?)",
  "Tried to Increase the Synergy Counter",
  "Viewed a Job Listing and Felt Existential Dread",
  "Scrolled All the Way Down (Completionist!)",
  "Spent More Than 2 Minutes on This Site",
  "Resisted Clicking 'Battle.net Premium'",
];

export default function AchievementToast() {
  const [achievement, setAchievement] = useState<string | null>(null);
  const [shown, setShown] = useState<Set<string>>(new Set());

  const showAchievement = useCallback((text: string) => {
    if (shown.has(text)) return;
    setShown((s) => new Set(s).add(text));
    setAchievement(text);
    setTimeout(() => setAchievement(null), 4500);
  }, [shown]);

  useEffect(() => {
    // Achievement: First visit
    const timer1 = setTimeout(() => {
      showAchievement("First Visit to the Realm");
    }, 5000);

    // Achievement: Scroll-based
    let scrollTriggered = false;
    function handleScroll() {
      const scrollPercent = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      if (scrollPercent > 0.3 && !scrollTriggered) {
        scrollTriggered = true;
        showAchievement("Dedicated Scroller (30% Explored)");
      }
      if (scrollPercent > 0.85) {
        showAchievement("Scrolled All the Way Down (Completionist!)");
      }
    }
    window.addEventListener("scroll", handleScroll);

    // Achievement: Time-based
    const timer2 = setTimeout(() => {
      showAchievement("Spent More Than 2 Minutes on This Site");
    }, 120000);

    // Achievement: Random one after some time
    const timer3 = setTimeout(() => {
      const available = RANDOM_ACHIEVEMENTS.filter((a) => !shown.has(a));
      if (available.length > 0) {
        showAchievement(available[Math.floor(Math.random() * available.length)]);
      }
    }, 30000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [showAchievement, shown]);

  if (!achievement) return null;

  return (
    <div className="fixed right-4 top-20 z-[90] achievement-toast">
      <div className="flex items-center gap-3 rounded-sm border-2 border-gold-500 bg-gradient-to-r from-[#2a2218] to-[#1e1a14] px-4 py-3 shadow-lg shadow-gold-500/20">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-gold-400 bg-wc-card">
          <Trophy className="h-5 w-5 text-gold-400" />
        </div>
        <div>
          <p className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-widest text-gold-500 uppercase">
            Achievement Unlocked!
          </p>
          <p className="text-sm font-semibold text-gold-200">{achievement}</p>
        </div>
      </div>
    </div>
  );
}
