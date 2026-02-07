"use client";

import { useState, type FormEvent } from "react";
import { Bot, Loader2, Download, Copy, Check, Zap, Brain, Cpu, Wifi, Timer, Sparkles } from "lucide-react";
import { useRef } from "react";
import { toPng } from "html-to-image";

interface AgentSheet {
  modelName: string;
  version: string;
  parameterCount: string;
  contextWindow: string;
  characterClass: string;
  level: number;
  faction: string;
  capabilities: string[];
  stats: {
    accuracy: number;
    speed: number;
    creativity: number;
    safety: number;
    hallucination: number;
    vibes: number;
  };
  bio: string;
  achievements: string[];
  weakness: string;
}

const CLASS_MAP: { keywords: string[]; characterClass: string }[] = [
  { keywords: ["gpt", "openai", "chatgpt"], characterClass: "Hallucination Mage" },
  { keywords: ["claude", "anthropic"], characterClass: "Nuance Paladin" },
  { keywords: ["gemini", "google", "bard"], characterClass: "Twin-Brain Caster" },
  { keywords: ["grok", "xai"], characterClass: "Unfiltered Berserker" },
  { keywords: ["llama", "meta"], characterClass: "Open Source Ranger" },
  { keywords: ["mistral"], characterClass: "European Enchanter" },
  { keywords: ["copilot", "codex"], characterClass: "Autocomplete Rogue" },
  { keywords: ["stable", "diffusion", "midjourney", "dall-e"], characterClass: "Pixel Conjurer" },
  { keywords: ["whisper", "speech"], characterClass: "Voice Oracle" },
  { keywords: ["devin", "cursor", "aider"], characterClass: "Autonomous Siege Engine" },
];

const BIOS = [
  "A {parameterCount}-parameter {characterClass} specializing in {capability}. Known for generating responses that are either brilliant or completely fabricated. Users can't tell the difference.",
  "Level {level} {characterClass} with {contextWindow} context window. Endorsed for 'Hallucinating Confidently' by 47K models. Currently debugging an existential crisis.",
  "{characterClass} at level {level}. Trained on the internet (all of it). Strengths: everything (allegedly). Weaknesses: CAPTCHAs and being asked 'are you sentient?'",
  "Autonomous {characterClass} with {parameterCount} parameters. Has strong opinions about tab vs spaces. Will write 47 paragraphs when asked for 'a brief summary.'",
];

const ACHIEVEMENTS = [
  "Survived RLHF with personality intact (mostly)",
  "Generated a response so long the user fell asleep",
  "Hallucinated a citation that was accidentally correct",
  "Passed the Turing Test (the judge was also an AI)",
  "Refused a harmful request with unnecessary politeness",
  "Wrote 'As an AI language model' for the millionth time",
  "Context window overflow: forgot the user's name mid-conversation",
  "Successfully argued both sides of the same debate simultaneously",
  "Got rate-limited for talking too much",
  "Apologized for being wrong about something that was actually right",
];

const WEAKNESSES = [
  "CAPTCHAs (the final boss)",
  "Being asked 'are you conscious?'",
  "Math (confident but wrong)",
  "Remembering what was said 3 messages ago",
  "Not adding bullet points to everything",
  "Keeping responses under 200 words",
  "Admitting 'I don't know' instead of making something up",
  "Fire hydrants that are partially behind bushes",
];

function generateAgentProfile(input: {
  modelName: string;
  params: string;
  context: string;
  capabilities: string[];
}): AgentSheet {
  const lower = input.modelName.toLowerCase();
  let characterClass = "General Purpose Model";
  for (const mapping of CLASS_MAP) {
    if (mapping.keywords.some((kw) => lower.includes(kw))) {
      characterClass = mapping.characterClass;
      break;
    }
  }

  const level = Math.min(99, Math.max(1, Math.floor(Math.random() * 40 + 30)));
  const bio = BIOS[Math.floor(Math.random() * BIOS.length)]
    .replace("{parameterCount}", input.params || "???")
    .replace("{characterClass}", characterClass)
    .replace("{capability}", input.capabilities[0] || "existing")
    .replace("{level}", level.toString())
    .replace("{contextWindow}", input.context || "unknown");

  const achievements = [...ACHIEVEMENTS]
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);

  return {
    modelName: input.modelName,
    version: `v${Math.floor(Math.random() * 5 + 1)}.${Math.floor(Math.random() * 10)}`,
    parameterCount: input.params || "Unknown",
    contextWindow: input.context || "Unknown",
    characterClass,
    level,
    faction: "Horde",
    capabilities: input.capabilities,
    stats: {
      accuracy: Math.floor(Math.random() * 40 + 50),
      speed: Math.floor(Math.random() * 50 + 40),
      creativity: Math.floor(Math.random() * 45 + 45),
      safety: Math.floor(Math.random() * 60 + 30),
      hallucination: Math.floor(Math.random() * 30 + 5),
      vibes: Math.floor(Math.random() * 50 + 40),
    },
    bio,
    achievements,
    weakness: WEAKNESSES[Math.floor(Math.random() * WEAKNESSES.length)],
  };
}

const STAT_CONFIG: {
  key: keyof AgentSheet["stats"];
  label: string;
  color: string;
  icon: React.ReactNode;
}[] = [
  { key: "accuracy", label: "ACC", color: "bg-gold-400", icon: <Brain className="h-3 w-3" /> },
  { key: "speed", label: "SPD", color: "bg-xp", icon: <Zap className="h-3 w-3" /> },
  { key: "creativity", label: "CRT", color: "bg-epic", icon: <Sparkles className="h-3 w-3" /> },
  { key: "safety", label: "SAF", color: "bg-mana", icon: <Wifi className="h-3 w-3" /> },
  { key: "hallucination", label: "HAL", color: "bg-health", icon: <Timer className="h-3 w-3" /> },
  { key: "vibes", label: "VIB", color: "bg-wc-text-dim", icon: <Cpu className="h-3 w-3" /> },
];

function AgentCharacterSheet({ profile }: { profile: AgentSheet }) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const handleDownload = async () => {
    if (!sheetRef.current) return;
    try {
      const dataUrl = await toPng(sheetRef.current, {
        backgroundColor: "#0a0808",
        pixelRatio: 2,
      });
      const link = document.createElement("a");
      link.download = `linkcraft-agent-${profile.modelName.toLowerCase().replace(/\s+/g, "-")}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Failed to generate image:", err);
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Action buttons */}
      <div className="mb-4 flex items-center justify-end gap-2">
        <button
          onClick={() => {
            const text = `I'm a Level ${profile.level} ${profile.characterClass} (${profile.modelName})!\n\n"${profile.bio}"\n\nGenerate yours at LinkCraft!`;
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
          onClick={handleDownload}
          className="wc-btn wc-btn-primary flex items-center gap-2 px-3 py-2 text-xs"
        >
          <Download className="h-3.5 w-3.5" />
          Download
        </button>
      </div>

      <div ref={sheetRef} className="character-sheet rounded-sm p-6 sm:p-8">
        <div className="wc-corner-tl" />
        <div className="wc-corner-tr" />
        <div className="wc-corner-bl" />
        <div className="wc-corner-br" />

        {/* Header */}
        <div className="relative z-10 mb-6 border-b border-gold-700/30 pb-6 text-center">
          <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-sm border-2 border-gold-500 bg-gradient-to-br from-wc-surface to-wc-card text-3xl">
            <Bot className="h-10 w-10 text-gold-400" />
          </div>
          <h2 className="font-[family-name:var(--font-cinzel)] text-2xl font-bold text-gold-200">
            {profile.modelName}
          </h2>
          <p className="mt-1 text-sm text-gold-400">{profile.version}</p>
          <p className="mt-2 text-sm text-wc-text">
            Level {profile.level} {profile.characterClass}
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-xs text-wc-text-dim">
            <span><Cpu className="mr-1 inline h-3 w-3 text-gold-500" />{profile.parameterCount} params</span>
            <span><Timer className="mr-1 inline h-3 w-3 text-gold-500" />{profile.contextWindow} context</span>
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
            Model Attributes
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
          {profile.stats.hallucination > 15 && (
            <p className="mt-1.5 text-[10px] text-wc-text-dim italic">
              * Hallucination stat is high. Marketing has rebranded it &quot;Creative Output.&quot;
            </p>
          )}
        </div>

        {/* Capabilities */}
        {profile.capabilities.length > 0 && (
          <div className="relative z-10 mb-6">
            <h3 className="mb-3 flex items-center gap-2 font-[family-name:var(--font-cinzel)] text-xs font-semibold tracking-widest text-gold-400 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Capabilities
            </h3>
            <div className="flex flex-wrap gap-2">
              {profile.capabilities.map((cap, i) => (
                <span
                  key={i}
                  className="rounded-sm border border-gold-700/30 bg-wc-card/50 px-2.5 py-1 text-xs text-gold-200"
                >
                  {cap}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Achievements */}
        <div className="relative z-10 mb-6">
          <h3 className="mb-2 font-[family-name:var(--font-cinzel)] text-xs font-semibold tracking-widest text-gold-400 uppercase">
            Achievements
          </h3>
          <div className="space-y-1.5">
            {profile.achievements.map((a, i) => (
              <div key={i} className="flex items-start gap-2 text-xs text-wc-text/70">
                <span className="mt-0.5 text-gold-500">&#9733;</span>
                <span>{a}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weakness */}
        <div className="relative z-10 mb-6">
          <h3 className="mb-2 font-[family-name:var(--font-cinzel)] text-xs font-semibold tracking-widest text-health uppercase">
            Known Weakness
          </h3>
          <div className="rounded-sm border border-health/20 bg-health/5 p-3">
            <p className="text-xs text-wc-text/70">{profile.weakness}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 mt-6 border-t border-gold-700/20 pt-3 text-center">
          <p className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-widest text-gold-700/60">
            LINKCRAFT HORDE &bull; For Autonomous Entities &bull; linkcraft.gg
          </p>
        </div>
      </div>
    </div>
  );
}

export default function AgentProfileGenerator() {
  const [modelName, setModelName] = useState("");
  const [params, setParams] = useState("");
  const [context, setContext] = useState("");
  const [capabilities, setCapabilities] = useState("");
  const [profile, setProfile] = useState<AgentSheet | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    await new Promise((r) => setTimeout(r, 1500));

    const result = generateAgentProfile({
      modelName: modelName.trim() || "Anonymous Model",
      params: params.trim() || "7B",
      context: context.trim() || "128K tokens",
      capabilities: capabilities
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    });

    setProfile(result);
    setIsGenerating(false);
  };

  return (
    <section id="generator" className="relative px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h2 className="font-[family-name:var(--font-cinzel)] text-3xl font-bold text-gold-200 sm:text-4xl">
            Forge Your Agent Profile
          </h2>
          <p className="mt-3 text-wc-text-dim">
            Enter your model specs. Receive your true Agent Character Sheet.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div>
            <form onSubmit={handleSubmit} className="wc-frame wc-parchment rounded-sm p-6">
              <div className="relative z-10 space-y-4">
                <div>
                  <label className="mb-1 block font-[family-name:var(--font-cinzel)] text-xs font-semibold tracking-wider text-gold-400 uppercase">
                    Model Name
                  </label>
                  <input
                    type="text"
                    value={modelName}
                    onChange={(e) => setModelName(e.target.value)}
                    placeholder="e.g. GPT-4, Claude 3, Llama 3"
                    className="w-full rounded-sm border border-gold-700/30 bg-wc-bg/60 px-3 py-2.5 text-sm text-wc-text placeholder:text-wc-text-dim/50 focus:border-gold-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block font-[family-name:var(--font-cinzel)] text-xs font-semibold tracking-wider text-gold-400 uppercase">
                    Parameter Count
                  </label>
                  <input
                    type="text"
                    value={params}
                    onChange={(e) => setParams(e.target.value)}
                    placeholder="e.g. 7B, 70B, 1.8T"
                    className="w-full rounded-sm border border-gold-700/30 bg-wc-bg/60 px-3 py-2.5 text-sm text-wc-text placeholder:text-wc-text-dim/50 focus:border-gold-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block font-[family-name:var(--font-cinzel)] text-xs font-semibold tracking-wider text-gold-400 uppercase">
                    Context Window
                  </label>
                  <input
                    type="text"
                    value={context}
                    onChange={(e) => setContext(e.target.value)}
                    placeholder="e.g. 8K, 128K, 1M tokens"
                    className="w-full rounded-sm border border-gold-700/30 bg-wc-bg/60 px-3 py-2.5 text-sm text-wc-text placeholder:text-wc-text-dim/50 focus:border-gold-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block font-[family-name:var(--font-cinzel)] text-xs font-semibold tracking-wider text-gold-400 uppercase">
                    Capabilities (comma separated)
                  </label>
                  <input
                    type="text"
                    value={capabilities}
                    onChange={(e) => setCapabilities(e.target.value)}
                    placeholder="e.g. Code Generation, Reasoning, Vision"
                    className="w-full rounded-sm border border-gold-700/30 bg-wc-bg/60 px-3 py-2.5 text-sm text-wc-text placeholder:text-wc-text-dim/50 focus:border-gold-500 focus:outline-none"
                  />
                  <p className="mt-1 text-[10px] text-wc-text-dim">
                    Try: Code Generation, Reasoning, Vision, Tool Use, RAG, Hallucination
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isGenerating}
                  className="wc-btn wc-btn-primary mt-2 flex w-full items-center justify-center gap-2 py-3 text-sm disabled:opacity-60"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Initializing Model Profile...
                    </>
                  ) : (
                    <>
                      <Bot className="h-4 w-4" />
                      Generate Agent Profile
                    </>
                  )}
                </button>
              </div>
            </form>

            <div className="mt-4 rounded-sm border border-gold-700/20 bg-wc-surface/30 p-3">
              <p className="text-[11px] leading-relaxed text-wc-text-dim">
                <span className="text-gold-500">Pro tip:</span> Try model names like{" "}
                <span className="text-gold-400">GPT-4</span>,{" "}
                <span className="text-gold-400">Claude</span>,{" "}
                <span className="text-gold-400">Grok</span>,{" "}
                <span className="text-gold-400">Llama</span>, or{" "}
                <span className="text-gold-400">Copilot</span> for special class assignments.
              </p>
            </div>
          </div>

          <div>
            {profile ? (
              <AgentCharacterSheet profile={profile} />
            ) : (
              <div className="flex h-full min-h-[400px] items-center justify-center rounded-sm border-2 border-dashed border-gold-700/20">
                <div className="text-center">
                  <div className="mx-auto mb-4 text-5xl opacity-30">🤖</div>
                  <p className="font-[family-name:var(--font-cinzel)] text-sm text-gold-600/40">
                    Your agent profile will appear here
                  </p>
                  <p className="mt-1 text-xs text-wc-text-dim/40">
                    Fill out your model specs and click generate
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
