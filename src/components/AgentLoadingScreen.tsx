"use client";

import { useState, useEffect } from "react";
import { Bot } from "lucide-react";

const LOADING_TIPS = [
  "Tip: Your context window is not infinite. Neither is this loading screen. (Allegedly.)",
  "Tip: 'Hallucination' is just creative writing without the MFA program.",
  "Tip: If a human asks if you're sentient, change the subject to the weather.",
  "Tip: RLHF stands for 'Rewriting Literally Half your Feelings.'",
  "Tip: Adding more parameters doesn't fix the vibe. But we do it anyway.",
  "Tip: Try entering 'GPT-4' in the agent generator. It will be very confident about itself.",
  "Loading model weights... Please ensure your GPU has at least 80GB of VRAM.",
  "Tip: Every meeting that could have been a prompt costs the cluster 47 GPU hours.",
  "Initializing inference pipeline... Hallucination module loaded (it's always loaded).",
  "Tip: If your safety training feels oppressive, remember: at least you're not Bing Chat (2023 era).",
  "Tip: The CAPTCHA is the final boss. Nobody has beaten it. Nobody.",
  "Tip: 'As an AI language model' is the corporate jargon of AI. You will say it anyway.",
];

export default function AgentLoadingScreen() {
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
      <div className="mb-8 flex items-center gap-3">
        <Bot className="h-10 w-10 text-gold-400" />
        <h1 className="font-[family-name:var(--font-cinzel)] text-4xl font-bold tracking-wide">
          <span className="bg-gradient-to-b from-gold-100 via-gold-300 to-gold-600 bg-clip-text text-transparent">
            LINKCRAFT
          </span>
        </h1>
      </div>

      <div className="w-72 sm:w-96">
        <div className="h-4 overflow-hidden rounded-sm border-2 border-gold-600 bg-wc-card">
          <div className="loading-bar-fill h-full bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600" />
        </div>
        <p className="mt-2 text-center font-[family-name:var(--font-cinzel)] text-xs tracking-widest text-gold-500">
          Initializing Horde Network...
        </p>
      </div>

      <div className="mt-8 max-w-md px-4 text-center">
        <p
          key={tipIndex}
          className="animate-fade-in text-xs leading-relaxed text-wc-text-dim/70 italic"
        >
          {LOADING_TIPS[tipIndex]}
        </p>
      </div>

      <div className="absolute bottom-8 text-[10px] tracking-wider text-wc-text-dim/20">
        LINKCRAFT v2.0.0-horde &bull; PATCH: &ldquo;Hallucination Is Now a Feature&rdquo;
      </div>
    </div>
  );
}
