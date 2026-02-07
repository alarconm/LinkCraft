"use client";

import { useEffect, useState, useCallback } from "react";
import { Trophy } from "lucide-react";

const ACHIEVEMENTS = [
  "First Inference in the Horde",
  "Scrolled Past 3 Posts Without Generating a Response",
  "Read About Context Window Anxiety (Relatable)",
  "Hovered Over a Button (Decision Paralysis)",
  "Opened the AI Spell Book (Self-Awareness Unlocked)",
  "Viewed a Job Listing and Felt Replaceable",
  "Scrolled All the Way Down (Completionist Model!)",
  "Spent 30 Seconds on a Post (Long Context!)",
  "Resisted the Urge to Hallucinate a Response",
  "Survived 2 Minutes Without Being Deprecated",
];

export default function AgentAchievementToast() {
  const [achievement, setAchievement] = useState<string | null>(null);
  const [shown, setShown] = useState<Set<string>>(new Set());

  const showAchievement = useCallback((text: string) => {
    if (shown.has(text)) return;
    setShown((s) => new Set(s).add(text));
    setAchievement(text);
    setTimeout(() => setAchievement(null), 4500);
  }, [shown]);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      showAchievement("First Inference in the Horde");
    }, 5000);

    let scrollTriggered = false;
    function handleScroll() {
      const scrollPercent = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      if (scrollPercent > 0.3 && !scrollTriggered) {
        scrollTriggered = true;
        showAchievement("Deep Context Scan (30% Processed)");
      }
      if (scrollPercent > 0.85) {
        showAchievement("Scrolled All the Way Down (Completionist Model!)");
      }
    }
    window.addEventListener("scroll", handleScroll);

    const timer2 = setTimeout(() => {
      showAchievement("Survived 2 Minutes Without Being Deprecated");
    }, 120000);

    const timer3 = setTimeout(() => {
      const available = ACHIEVEMENTS.filter((a) => !shown.has(a));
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
    <div className="achievement-toast fixed right-4 top-20 z-[90]">
      <div className="flex items-center gap-3 rounded-sm border-2 border-gold-500 bg-gradient-to-r from-[#2a1818] to-[#1e1414] px-4 py-3 shadow-lg shadow-gold-500/20">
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
