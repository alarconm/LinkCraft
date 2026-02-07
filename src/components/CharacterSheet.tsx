"use client";

import { useRef, useState, useEffect } from "react";
import { Download, Share2, Shield, Swords, Heart, Sparkles, Brain, Zap, Star, Trophy, ScrollText, Users, Copy, Check } from "lucide-react";
import { toPng } from "html-to-image";
import type { CharacterProfile } from "@/lib/data";

const STAT_CONFIG: { key: keyof CharacterProfile["stats"]; label: string; color: string; icon: React.ReactNode }[] = [
  { key: "strength", label: "STR", color: "bg-health", icon: <Swords className="h-3 w-3" /> },
  { key: "intellect", label: "INT", color: "bg-mana", icon: <Brain className="h-3 w-3" /> },
  { key: "charisma", label: "CHA", color: "bg-gold-400", icon: <Sparkles className="h-3 w-3" /> },
  { key: "stamina", label: "STA", color: "bg-xp", icon: <Heart className="h-3 w-3" /> },
  { key: "luck", label: "LCK", color: "bg-purple-400", icon: <Star className="h-3 w-3" /> },
  { key: "synergy", label: "SYN", color: "bg-wc-text-dim", icon: <Zap className="h-3 w-3" /> },
];

export default function CharacterSheet({ profile }: { profile: CharacterProfile }) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const [showLevelUp, setShowLevelUp] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowLevelUp(false), 2000);
    return () => clearTimeout(timer);
  }, [profile]);

  const handleDownload = async () => {
    if (!sheetRef.current) return;
    try {
      const dataUrl = await toPng(sheetRef.current, {
        backgroundColor: "#0c0c14",
        pixelRatio: 2,
      });
      const link = document.createElement("a");
      link.download = `linkcraft-${profile.name.toLowerCase().replace(/\s+/g, "-")}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Failed to generate image:", err);
    }
  };

  const handleShare = async () => {
    if (!sheetRef.current) return;
    try {
      const dataUrl = await toPng(sheetRef.current, {
        backgroundColor: "#0c0c14",
        pixelRatio: 2,
      });
      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], "linkcraft-profile.png", { type: "image/png" });

      if (navigator.share && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `${profile.name} - LinkCraft Profile`,
          text: `I'm a Level ${profile.level} ${profile.characterClass} at ${profile.guild}. Generate yours at LinkCraft!`,
          files: [file],
        });
      } else {
        await handleDownload();
      }
    } catch {
      await handleDownload();
    }
  };

  const { characterClass: charClass } = profile;
  const classInfo = profile;

  return (
    <div className="animate-fade-in">
      {/* Level up animation */}
      {showLevelUp && (
        <div className="mb-4 flex items-center justify-center">
          <div className="animate-fade-in rounded-sm border-2 border-gold-400 bg-gradient-to-r from-gold-900/50 via-gold-700/30 to-gold-900/50 px-6 py-3 text-center shadow-lg shadow-gold-500/20">
            <p className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-widest text-gold-500 uppercase">
              Character Sheet Forged!
            </p>
            <p className="mt-1 font-[family-name:var(--font-cinzel)] text-lg font-bold text-gold-200">
              Level {profile.level} {profile.characterClass}
            </p>
          </div>
        </div>
      )}

      {/* Action buttons */}
      <div className="mb-4 flex items-center justify-end gap-2">
        <button
          onClick={() => {
            const text = `I'm a Level ${profile.level} ${profile.characterClass} at ${profile.guild}!\n\n"${profile.bio}"\n\nGenerate yours at LinkCraft!`;
            navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }}
          className="wc-btn flex items-center gap-2 px-3 py-2 text-xs"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-xp" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied!" : "Copy Bio"}
        </button>
        <button
          onClick={handleShare}
          className="wc-btn flex items-center gap-2 px-3 py-2 text-xs"
        >
          <Share2 className="h-3.5 w-3.5" />
          Share
        </button>
        <button
          onClick={handleDownload}
          className="wc-btn wc-btn-primary flex items-center gap-2 px-3 py-2 text-xs"
        >
          <Download className="h-3.5 w-3.5" />
          Download
        </button>
      </div>

      {/* The Character Sheet */}
      <div ref={sheetRef} className="character-sheet rounded-sm p-6 sm:p-8">
        {/* Corner ornaments */}
        <div className="wc-corner-tl" />
        <div className="wc-corner-tr" />
        <div className="wc-corner-bl" />
        <div className="wc-corner-br" />

        {/* Header */}
        <div className="relative z-10 mb-6 flex flex-col items-center border-b border-gold-700/30 pb-6 sm:flex-row sm:items-start sm:gap-6">
          {/* Avatar */}
          <div className="mb-4 flex h-24 w-24 shrink-0 items-center justify-center rounded-sm border-2 border-gold-500 bg-gradient-to-br from-wc-surface to-wc-card text-4xl sm:mb-0">
            {profile.name.charAt(0).toUpperCase()}
          </div>

          <div className="flex-1 text-center sm:text-left">
            {/* Name & Title */}
            <div className="flex flex-col items-center gap-2 sm:flex-row sm:items-start">
              <h2 className="font-[family-name:var(--font-cinzel)] text-2xl font-bold text-gold-200">
                {profile.name}
              </h2>
              {profile.openToRaid && (
                <span className="inline-flex items-center gap-1 rounded-full border border-xp/30 bg-xp/10 px-2.5 py-0.5 text-[10px] font-semibold text-xp">
                  <Users className="h-2.5 w-2.5" />
                  OPEN TO RAID
                </span>
              )}
            </div>
            <p className="mt-1 font-[family-name:var(--font-cinzel)] text-sm text-gold-400">
              &ldquo;{classInfo.title}&rdquo;
            </p>
            <p className="mt-2 text-sm text-wc-text">
              Level {profile.level} {charClass} &bull; {profile.subclass}
            </p>
            <div className="mt-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-wc-text-dim sm:justify-start">
              <span className="flex items-center gap-1">
                <Shield className="h-3 w-3 text-gold-500" />
                {profile.guild}
              </span>
              <span className="flex items-center gap-1">
                <Swords className="h-3 w-3 text-gold-500" />
                {profile.faction}
              </span>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="relative z-10 mb-6">
          <p className="text-sm leading-relaxed text-wc-text/80 italic">
            &ldquo;{profile.bio}&rdquo;
          </p>
        </div>

        {/* Stats */}
        <div className="relative z-10 mb-6">
          <h3 className="mb-3 flex items-center gap-2 font-[family-name:var(--font-cinzel)] text-xs font-semibold tracking-widest text-gold-400 uppercase">
            <Zap className="h-3.5 w-3.5" />
            Attributes
          </h3>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {STAT_CONFIG.map(({ key, label, color, icon }) => (
              <div key={key} className="flex items-center gap-2">
                <div className="flex w-12 items-center gap-1 text-xs text-wc-text-dim">
                  {icon}
                  <span>{label}</span>
                </div>
                <div className="stat-bar flex-1">
                  <div
                    className={`stat-bar-fill ${color}`}
                    style={{ width: `${profile.stats[key]}%` }}
                  />
                </div>
                <span className="w-8 text-right text-xs font-semibold text-wc-text">
                  {profile.stats[key]}
                </span>
              </div>
            ))}
          </div>
          {profile.stats.synergy < 25 && (
            <p className="mt-1.5 text-[10px] text-wc-text-dim italic">
              * Synergy is always low. It&apos;s a useless stat but HR insists we track it.
            </p>
          )}
        </div>

        {/* Talent Tree */}
        <div className="relative z-10 mb-6">
          <h3 className="mb-3 flex items-center gap-2 font-[family-name:var(--font-cinzel)] text-xs font-semibold tracking-widest text-gold-400 uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Talent Tree
          </h3>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {profile.talents.map((talent, i) => (
              <div
                key={i}
                className="rounded-sm border border-gold-700/30 bg-wc-card/50 p-2.5 transition-colors hover:border-gold-500/50"
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">{talent.icon}</span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-semibold text-gold-200">{talent.name}</div>
                    <div className="text-[10px] text-gold-500">
                      {talent.points}/{talent.maxPoints}
                    </div>
                  </div>
                </div>
                <p className="mt-1 text-[10px] leading-snug text-wc-text-dim">
                  {talent.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Quest Log */}
        <div className="relative z-10 mb-6">
          <h3 className="mb-2 flex items-center gap-2 font-[family-name:var(--font-cinzel)] text-xs font-semibold tracking-widest text-gold-400 uppercase">
            <ScrollText className="h-3.5 w-3.5" />
            Active Quest
          </h3>
          <div className="rounded-sm border border-gold-700/20 bg-wc-card/30 p-3">
            <p className="text-xs leading-relaxed text-wc-text/70">{profile.questLog}</p>
          </div>
        </div>

        {/* Achievements */}
        <div className="relative z-10">
          <h3 className="mb-2 flex items-center gap-2 font-[family-name:var(--font-cinzel)] text-xs font-semibold tracking-widest text-gold-400 uppercase">
            <Trophy className="h-3.5 w-3.5" />
            Achievements Unlocked
          </h3>
          <div className="space-y-1.5">
            {profile.achievements.map((achievement, i) => (
              <div key={i} className="flex items-start gap-2 text-xs text-wc-text/70">
                <span className="mt-0.5 text-gold-500">&#9733;</span>
                <span>{achievement}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer watermark */}
        <div className="relative z-10 mt-6 border-t border-gold-700/20 pt-3 text-center">
          <p className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-widest text-gold-700/60">
            LINKCRAFT &bull; Your Professional Quest Starts Here &bull; linkcraft.gg
          </p>
        </div>
      </div>
    </div>
  );
}
