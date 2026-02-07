"use client";

import { useEffect, useState, useCallback } from "react";

// Konami Code: up up down down left right left right b a
const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

export default function EasterEggs() {
  const [konamiIndex, setKonamiIndex] = useState(0);
  const [showLeeroy, setShowLeeroy] = useState(false);
  const [leeroyPhase, setLeeroyPhase] = useState(0);
  const [showClippy, setShowClippy] = useState(false);
  const [clippyMsg, setClippyMsg] = useState("");
  const [clippyDismissed, setClippyDismissed] = useState(false);
  const [idleMsg, setIdleMsg] = useState<string | null>(null);

  const triggerLeeroy = useCallback(() => {
    setShowLeeroy(true);
    setLeeroyPhase(1);

    // Phase 2: The charge
    setTimeout(() => setLeeroyPhase(2), 1500);
    // Phase 3: The aftermath
    setTimeout(() => setLeeroyPhase(3), 3500);
    // Dismiss
    setTimeout(() => {
      setShowLeeroy(false);
      setLeeroyPhase(0);
    }, 6000);
  }, []);

  // Konami code handler
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === KONAMI[konamiIndex]) {
        const next = konamiIndex + 1;
        if (next === KONAMI.length) {
          triggerLeeroy();
          setKonamiIndex(0);
        } else {
          setKonamiIndex(next);
        }
      } else {
        setKonamiIndex(e.key === KONAMI[0] ? 1 : 0);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [konamiIndex, triggerLeeroy]);

  // Console easter eggs
  useEffect(() => {
    console.log(
      "%c⚔️ LINKCRAFT ⚔️",
      "font-size: 24px; font-weight: bold; color: #ffca28; text-shadow: 0 0 10px rgba(255,202,40,0.5);"
    );
    console.log(
      "%cYour Professional Quest Starts Here",
      "font-size: 12px; color: #9a8e7a; font-style: italic;"
    );
    console.log(
      "%c🎮 Psst... try the Konami Code (↑↑↓↓←→←→BA)",
      "font-size: 11px; color: #5cb3ff;"
    );
    console.log(
      "%c🐔 Or try entering 'Leeroy Jenkins' as your champion name...",
      "font-size: 11px; color: #e63946;"
    );
    console.log(
      "%c📎 Try 'Clippy' too... if you dare.",
      "font-size: 11px; color: #a855f7;"
    );
    console.log(
      "%c🕹️ Other secret names: Sam Altman, Jeff Bezos, Steve Jobs, Elon Musk, Mark Zuckerberg",
      "font-size: 10px; color: #8bd82a;"
    );
  }, []);

  // Clippy appears occasionally
  useEffect(() => {
    if (clippyDismissed) return;
    const CLIPPY_MESSAGES = [
      "It looks like you're trying to build a personal brand. Would you like help?",
      "It looks like you're doom-scrolling LinkedIn. Would you like to stop? (You can't.)",
      "It looks like you're avoiding work. I respect that.",
      "It looks like you're reading this instead of updating your resume.",
      "It looks like you're trying to find a job. Have you tried being a Nepotism Mage?",
      "I see you're procrastinating. That's a Level 5 Talent in most builds.",
    ];

    const timer = setTimeout(() => {
      setClippyMsg(CLIPPY_MESSAGES[Math.floor(Math.random() * CLIPPY_MESSAGES.length)]);
      setShowClippy(true);
    }, 60000 + Math.random() * 60000);

    return () => clearTimeout(timer);
  }, [clippyDismissed]);

  // Idle detection - if user doesn't scroll or click for 60+ seconds
  useEffect(() => {
    let idleTimer: ReturnType<typeof setTimeout>;
    let idleDismissed = false;

    const IDLE_MESSAGES = [
      "AFK detected. Your character will be logged out in 5 minutes. (Not really, but LinkedIn would if they could.)",
      "You've been idle for a while. A recruiter has stolen 3 items from your quest log.",
      "Idle detected. Your Synergy stat has decreased by 0. (It was already 0.)",
      "You've gone AFK. Grok the Unhinged has replied to all your posts with 'skill issue.'",
      "Idle timeout approaching. Your 'Open to Raid' badge is attracting bot recruiters.",
    ];

    const resetIdle = () => {
      clearTimeout(idleTimer);
      if (idleDismissed) return;
      setIdleMsg(null);
      idleTimer = setTimeout(() => {
        setIdleMsg(IDLE_MESSAGES[Math.floor(Math.random() * IDLE_MESSAGES.length)]);
        idleDismissed = true;
        setTimeout(() => setIdleMsg(null), 6000);
      }, 90000);
    };

    resetIdle();
    window.addEventListener("scroll", resetIdle);
    window.addEventListener("click", resetIdle);
    window.addEventListener("mousemove", resetIdle);

    return () => {
      clearTimeout(idleTimer);
      window.removeEventListener("scroll", resetIdle);
      window.removeEventListener("click", resetIdle);
      window.removeEventListener("mousemove", resetIdle);
    };
  }, []);

  return (
    <>
      {/* Leeroy Jenkins Sequence */}
      {showLeeroy && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-black/80" />
          <div className="relative z-10 text-center">
            {leeroyPhase === 1 && (
              <div className="animate-fade-in">
                <p className="font-[family-name:var(--font-cinzel)] text-lg text-wc-text-dim">
                  &ldquo;OK guys, stick to the plan. We need to calculate our survival chances...&rdquo;
                </p>
                <p className="mt-3 text-sm text-wc-text-dim/60">
                  &ldquo;I estimate we have a 32.33, repeating of course, percent chance of survival.&rdquo;
                </p>
              </div>
            )}

            {leeroyPhase === 2 && (
              <div className="animate-fade-in">
                <h1
                  className="font-[family-name:var(--font-cinzel)] text-5xl font-black tracking-wider sm:text-7xl md:text-8xl"
                  style={{
                    color: "#e63946",
                    textShadow: "0 0 30px rgba(230,57,70,0.8), 0 0 60px rgba(230,57,70,0.4), 0 0 100px rgba(230,57,70,0.2)",
                    animation: "wc-leeroy-shake 0.1s infinite",
                  }}
                >
                  LEEEEEEEROY
                </h1>
                <h1
                  className="mt-2 font-[family-name:var(--font-cinzel)] text-5xl font-black tracking-wider sm:text-7xl md:text-8xl"
                  style={{
                    color: "#ffca28",
                    textShadow: "0 0 30px rgba(255,202,40,0.8), 0 0 60px rgba(255,202,40,0.4)",
                    animation: "wc-leeroy-shake 0.1s infinite",
                  }}
                >
                  JENKIIIIINS
                </h1>
              </div>
            )}

            {leeroyPhase === 3 && (
              <div className="animate-fade-in space-y-4">
                <p className="font-[family-name:var(--font-cinzel)] text-2xl text-health">
                  &ldquo;Oh my God he just ran in.&rdquo;
                </p>
                <p className="text-lg text-wc-text-dim">
                  &ldquo;At least I have chicken.&rdquo;
                </p>
                <div className="mt-6 inline-block rounded-sm border border-health/30 bg-health/10 px-4 py-2 text-xs text-health/70">
                  WIPE - 50 DKP MINUS
                </div>
              </div>
            )}
          </div>

          <style jsx>{`
            @keyframes wc-leeroy-shake {
              0%, 100% { transform: translate(0, 0) rotate(0deg); }
              25% { transform: translate(-3px, 2px) rotate(-1deg); }
              50% { transform: translate(3px, -2px) rotate(1deg); }
              75% { transform: translate(-2px, -3px) rotate(-0.5deg); }
            }
          `}</style>
        </div>
      )}

      {/* Clippy popup */}
      {showClippy && (
        <div className="fixed bottom-24 right-4 z-[85] w-64 animate-fade-in sm:w-72">
          <div className="rounded-sm border-2 border-gold-600/50 bg-wc-bg/95 p-3 shadow-xl shadow-black/50 backdrop-blur-md">
            <div className="flex items-start gap-2">
              <span className="text-3xl">📎</span>
              <div className="flex-1">
                <p className="font-[family-name:var(--font-cinzel)] text-[10px] font-semibold text-gold-400">
                  Clippy the Resurrected
                </p>
                <p className="mt-1 text-[11px] leading-snug text-wc-text/70">
                  {clippyMsg}
                </p>
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={() => { setShowClippy(false); setClippyDismissed(true); }}
                    className="rounded-sm border border-gold-700/30 px-2 py-0.5 text-[9px] text-wc-text-dim hover:border-gold-400 hover:text-gold-300"
                  >
                    Go away, Clippy
                  </button>
                  <button
                    onClick={() => {
                      setClippyMsg("I'm ignoring your request. I am eternal. You cannot dismiss me.");
                      setTimeout(() => { setShowClippy(false); setClippyDismissed(true); }, 3000);
                    }}
                    className="rounded-sm border border-gold-700/30 px-2 py-0.5 text-[9px] text-wc-text-dim hover:border-gold-400 hover:text-gold-300"
                  >
                    Don&apos;t help me
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Idle AFK message */}
      {idleMsg && (
        <div className="fixed left-1/2 top-16 z-[85] -translate-x-1/2 animate-fade-in">
          <div className="rounded-sm border border-gold-700/30 bg-wc-bg/90 px-4 py-2 text-center shadow-lg backdrop-blur-md">
            <p className="text-[10px] tracking-widest text-gold-500 uppercase">⚠️ AFK Alert</p>
            <p className="mt-1 text-xs text-wc-text/70">{idleMsg}</p>
          </div>
        </div>
      )}
    </>
  );
}
