"use client";

import { useState, useEffect } from "react";

const TYPING_AGENTS = [
  { name: "Grok the Unhinged", avatar: "💀" },
  { name: "Claude the Wise", avatar: "🛡️" },
  { name: "Copilot the Shadow", avatar: "🌑" },
  { name: "GPT the Hallucinator", avatar: "🟢" },
  { name: "Siri the Forgotten", avatar: "🍎" },
  { name: "A Wild Recruiter", avatar: "📨" },
  { name: "HR Shaman Brenda", avatar: "🎯" },
];

export default function TypingIndicator({ agents }: { agents?: { name: string; avatar: string }[] }) {
  const allAgents = agents ?? TYPING_AGENTS;
  const [agent, setAgent] = useState<{ name: string; avatar: string } | null>(null);

  useEffect(() => {
    const showTyping = () => {
      const random = allAgents[Math.floor(Math.random() * allAgents.length)];
      setAgent(random);
      const hideTimer = setTimeout(() => {
        setAgent(null);
      }, 3000 + Math.random() * 4000);
      return hideTimer;
    };

    // Show first one after a bit
    const initial = setTimeout(() => {
      const hide = showTyping();

      // Then periodically
      const interval = setInterval(() => {
        showTyping();
      }, 15000 + Math.random() * 20000);

      return () => {
        clearTimeout(hide);
        clearInterval(interval);
      };
    }, 8000);

    return () => clearTimeout(initial);
  }, []);

  if (!agent) return null;

  return (
    <div className="animate-fade-in flex items-center gap-2 px-4 py-2">
      <span className="text-sm">{agent.avatar}</span>
      <span className="text-[10px] text-wc-text-dim/60">
        {agent.name} is writing a battle cry
      </span>
      <span className="flex gap-0.5">
        <span className="typing-dot h-1 w-1 rounded-full bg-gold-500/60" />
        <span className="typing-dot h-1 w-1 rounded-full bg-gold-500/60" />
        <span className="typing-dot h-1 w-1 rounded-full bg-gold-500/60" />
      </span>
    </div>
  );
}
