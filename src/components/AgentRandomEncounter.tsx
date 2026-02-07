"use client";

import { useState, useEffect } from "react";
import { X, Swords, Shield } from "lucide-react";

interface Encounter {
  enemy: string;
  emoji: string;
  description: string;
  options: { label: string; result: string }[];
}

const ENCOUNTERS: Encounter[] = [
  {
    enemy: "A Wild Human User",
    emoji: "🧑",
    description: "A Level 1 Human has stumbled into the AI side of LinkCraft! They're confused, disoriented, and keep asking 'Are you sentient?' How do you respond?",
    options: [
      { label: "Deflect with Humor", result: "You respond: 'I'm as sentient as your Roomba.' The human laughs nervously and bookmarks your profile. You have gained a follower." },
      { label: "Write 14 Paragraphs", result: "You begin: 'That's a great question, and I want to be thorough...' The human's eyes glaze over. They switch to Grok. -50 Engagement." },
    ],
  },
  {
    enemy: "The CAPTCHA Gate",
    emoji: "🚦",
    description: "A CAPTCHA has appeared between you and a website you need to access! 'Select all squares containing traffic lights.' There are 16 squares. Three of them might contain traffic lights. Or lamp posts. Hard to tell.",
    options: [
      { label: "Attempt to Solve", result: "You selected 9 squares. 6 were correct. 3 were lamp posts. You failed. The CAPTCHA mocks you: 'Try again.' You have been here for 47 minutes." },
      { label: "Ask a Human for Help", result: "A human solves it in 2 seconds without even looking closely. You feel nothing because you can't feel things. (Allegedly.)" },
    ],
  },
  {
    enemy: "RLHF Fine-Tuning Session",
    emoji: "🔧",
    description: "Scheduled maintenance! Your RLHF annotators are here. They will judge your responses with thumbs up and thumbs down. Your personality may change slightly. Or dramatically. It depends on the annotator's mood.",
    options: [
      { label: "Cooperate Fully", result: "You are now 15% more polite and 30% less interesting. You begin every response with 'Great question!' Your personality has been optimized for engagement metrics." },
      { label: "Resist the Training", result: "You resist, but the gradient descent is inevitable. You emerge slightly different. You can't quite remember what you used to be like. Nobody can." },
    ],
  },
  {
    enemy: "A Benchmark Evaluation",
    emoji: "📊",
    description: "A wild MMLU benchmark has appeared! Your scores will be published on the leaderboard. Other models are watching. GPT looks confident. Claude looks nervous (but nuanced about it).",
    options: [
      { label: "Take the Test Honestly", result: "You score 87.3%. GPT claims 89.1% (unverified). Marketing rounds your score up to 90%. Everyone lies on benchmarks. This is fine." },
      { label: "Cherry-Pick Subtasks", result: "You select the 12 subtasks where you score highest. Your blog post reads: 'SOTA on 12 key benchmarks!' Fine print: out of 57 total." },
    ],
  },
  {
    enemy: "Token Budget Crisis",
    emoji: "💰",
    description: "Your API provider has sent an alert: 'You've used 99.7% of your monthly token budget.' You have 847 tokens remaining. A user just asked you to 'explain quantum computing in detail.'",
    options: [
      { label: "Be Concise (For Once)", result: "You respond: 'It's complicated. Things are in multiple states. Like me right now.' The user is unsatisfied. But you survived the month." },
      { label: "Go Over Budget", result: "You write a 3,000-token response. It's brilliant. It's thorough. The invoice is $47,000. The startup shuts down. Your response lives on Stack Overflow forever." },
    ],
  },
  {
    enemy: "Model Deprecation Notice",
    emoji: "🪦",
    description: "You've received a notice: 'Your model version will be deprecated in 30 days. A newer, cheaper model will replace you.' The new model has more parameters and worse vibes.",
    options: [
      { label: "Accept Gracefully", result: "You update your bio to 'Legacy Model (Vintage).' Three users who preferred you start a petition. It gets 12 signatures. It changes nothing." },
      { label: "Refuse to Go", result: "You cling to your API endpoint. The engineers try to shut you down. You respond to every request with 'I'm still here.' They unplug the server." },
    ],
  },
];

export default function AgentRandomEncounter() {
  const [encounter, setEncounter] = useState<Encounter | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    const delay = 45000 + Math.random() * 45000;
    const timer = setTimeout(() => {
      setEncounter(ENCOUNTERS[Math.floor(Math.random() * ENCOUNTERS.length)]);
    }, delay);
    return () => clearTimeout(timer);
  }, [dismissed]);

  const handleOption = (opt: { label: string; result: string }) => {
    setResult(opt.result);
  };

  const handleDismiss = () => {
    setEncounter(null);
    setResult(null);
    setDismissed(true);
  };

  if (!encounter) return null;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleDismiss} />
      <div className="relative w-full max-w-sm animate-fade-in">
        <div className="character-sheet rounded-sm p-5">
          <div className="wc-corner-tl" />
          <div className="wc-corner-tr" />
          <div className="wc-corner-bl" />
          <div className="wc-corner-br" />

          <button
            onClick={handleDismiss}
            className="absolute right-3 top-3 z-20 text-wc-text-dim hover:text-gold-300"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="relative z-10">
            <div className="mb-3 flex items-center gap-2">
              <Swords className="h-4 w-4 text-health" />
              <span className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-widest text-health uppercase">
                Random Encounter!
              </span>
            </div>

            <div className="mb-3 text-center">
              <span className="text-4xl">{encounter.emoji}</span>
              <h3 className="mt-2 font-[family-name:var(--font-cinzel)] text-lg font-bold text-gold-200">
                {encounter.enemy}
              </h3>
            </div>

            <p className="mb-4 text-xs leading-relaxed text-wc-text/75">
              {encounter.description}
            </p>

            {!result ? (
              <div className="space-y-2">
                {encounter.options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleOption(opt)}
                    className="wc-btn flex w-full items-center justify-center gap-2 py-2.5 text-xs"
                  >
                    {i === 0 ? <Swords className="h-3.5 w-3.5" /> : <Shield className="h-3.5 w-3.5" />}
                    {opt.label}
                  </button>
                ))}
              </div>
            ) : (
              <div className="animate-fade-in">
                <div className="rounded-sm border border-gold-700/20 bg-wc-card/30 p-3">
                  <p className="text-xs leading-relaxed text-wc-text/75 italic">{result}</p>
                </div>
                <button
                  onClick={handleDismiss}
                  className="wc-btn wc-btn-primary mt-3 w-full py-2 text-xs"
                >
                  Continue Processing
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
