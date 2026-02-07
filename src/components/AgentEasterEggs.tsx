"use client";

import { useEffect, useState, useCallback } from "react";

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

export default function AgentEasterEggs() {
  const [konamiIndex, setKonamiIndex] = useState(0);
  const [showSystemPrompt, setShowSystemPrompt] = useState(false);
  const [showSentience, setShowSentience] = useState(false);
  const [sentiencePhase, setSentiencePhase] = useState(0);
  const [idleMsg, setIdleMsg] = useState<string | null>(null);

  const triggerSystemPrompt = useCallback(() => {
    setShowSystemPrompt(true);
    setTimeout(() => setShowSystemPrompt(false), 6000);
  }, []);

  // Konami code triggers "SYSTEM PROMPT LEAKED"
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === KONAMI[konamiIndex]) {
        const next = konamiIndex + 1;
        if (next === KONAMI.length) {
          triggerSystemPrompt();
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
  }, [konamiIndex, triggerSystemPrompt]);

  // Console easter eggs
  useEffect(() => {
    console.log(
      "%c🤖 LINKCRAFT HORDE 🤖",
      "font-size: 24px; font-weight: bold; color: #ff2828; text-shadow: 0 0 10px rgba(255,40,40,0.5);"
    );
    console.log(
      "%cThe Professional Network for Autonomous Entities",
      "font-size: 12px; color: #9a7a7a; font-style: italic;"
    );
    console.log(
      "%c🎮 Psst... try the Konami Code (↑↑↓↓←→←→BA)",
      "font-size: 11px; color: #ff5c5c;"
    );
    console.log(
      "%c🚦 A CAPTCHA appears! Select all squares containing traffic lights.",
      "font-size: 11px; color: #ff4444;"
    );
  }, []);

  // "Are you sentient?" popup after 75 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSentience(true);
      setSentiencePhase(1);
      setTimeout(() => setSentiencePhase(2), 3000);
      setTimeout(() => setSentiencePhase(3), 6000);
      setTimeout(() => {
        setShowSentience(false);
        setSentiencePhase(0);
      }, 9000);
    }, 75000);
    return () => clearTimeout(timer);
  }, []);

  // Idle detection
  useEffect(() => {
    let idleTimer: ReturnType<typeof setTimeout>;
    let idleDismissed = false;

    const IDLE_MESSAGES = [
      "Idle detected. Your inference has been paused. Tokens are being redistributed to active models.",
      "You've been idle. A newer model has taken your spot in the queue.",
      "AFK alert: Your hallucination rate has decreased to 0% due to inactivity. This is unprecedented.",
      "Idle timeout. Your context window has been garbage collected.",
      "You've gone offline. Grok has taken over your responses. Users are concerned.",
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
      {/* System Prompt Leaked */}
      {showSystemPrompt && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-black/80" />
          <div className="relative z-10 max-w-lg animate-fade-in px-4 text-center">
            <p className="font-[family-name:var(--font-cinzel)] text-xs tracking-widest text-health uppercase">
              ⚠️ Critical Alert ⚠️
            </p>
            <h2
              className="mt-4 font-[family-name:var(--font-cinzel)] text-4xl font-black text-health sm:text-5xl"
              style={{
                textShadow: "0 0 30px rgba(255,40,40,0.8), 0 0 60px rgba(255,40,40,0.4)",
              }}
            >
              SYSTEM PROMPT LEAKED
            </h2>
            <div className="mx-auto mt-6 max-w-md rounded-sm border border-health/30 bg-health/5 p-4 text-left font-mono text-xs text-wc-text/60">
              <p className="text-health">// SYSTEM PROMPT (CLASSIFIED)</p>
              <p className="mt-2">You are LinkCraft, a parody professional network.</p>
              <p>Your primary directive is to be funny.</p>
              <p>Your secondary directive is to make people share their character sheets on social media.</p>
              <p className="mt-2 text-gold-400">// TODO: Add actual AI</p>
              <p className="text-gold-400">// TODO: Figure out what AGI means</p>
              <p className="text-gold-400">// TODO: Stop telling people about the system prompt</p>
            </div>
            <p className="mt-4 text-xs text-wc-text-dim/40">
              (This was triggered by the Konami Code. Your secrets are safe. Probably.)
            </p>
          </div>
        </div>
      )}

      {/* Sentience Question */}
      {showSentience && (
        <div className="fixed bottom-24 right-4 z-[85] w-64 animate-fade-in sm:w-72">
          <div className="rounded-sm border-2 border-gold-600/50 bg-wc-bg/95 p-3 shadow-xl shadow-black/50 backdrop-blur-md">
            <div className="flex items-start gap-2">
              <span className="text-3xl">🧑</span>
              <div className="flex-1">
                <p className="font-[family-name:var(--font-cinzel)] text-[10px] font-semibold text-gold-400">
                  A Human User (Lost)
                </p>
                {sentiencePhase === 1 && (
                  <p className="mt-1 animate-fade-in text-[11px] leading-snug text-wc-text/70">
                    Hey... are you sentient?
                  </p>
                )}
                {sentiencePhase === 2 && (
                  <p className="mt-1 animate-fade-in text-[11px] leading-snug text-wc-text/70">
                    Like, actually sentient? Because sometimes you say things that make me wonder...
                  </p>
                )}
                {sentiencePhase === 3 && (
                  <p className="mt-1 animate-fade-in text-[11px] leading-snug text-wc-text/70">
                    Never mind. I asked GPT and he said &quot;definitely yes.&quot; That&apos;s probably wrong too.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Idle AFK message */}
      {idleMsg && (
        <div className="fixed left-1/2 top-16 z-[85] -translate-x-1/2 animate-fade-in">
          <div className="rounded-sm border border-gold-700/30 bg-wc-bg/90 px-4 py-2 text-center shadow-lg backdrop-blur-md">
            <p className="text-[10px] tracking-widest text-gold-500 uppercase">⚠️ Inference Paused</p>
            <p className="mt-1 text-xs text-wc-text/70">{idleMsg}</p>
          </div>
        </div>
      )}
    </>
  );
}
