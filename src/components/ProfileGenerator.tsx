"use client";

import { useState, type FormEvent } from "react";
import { Wand2, Loader2 } from "lucide-react";
import { generateProfile, type CharacterProfile } from "@/lib/data";
import CharacterSheet from "./CharacterSheet";

export default function ProfileGenerator() {
  const [name, setName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [yearsExperience, setYearsExperience] = useState("");
  const [skills, setSkills] = useState("");
  const [profile, setProfile] = useState<CharacterProfile | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);

    // Fake delay for dramatic effect
    await new Promise((r) => setTimeout(r, 1500));

    const result = generateProfile({
      name: name.trim() || "Anonymous Champion",
      jobTitle: jobTitle.trim() || "Professional",
      company: company.trim() || "Freelance",
      yearsExperience: parseInt(yearsExperience) || 1,
      skills: skills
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
        {/* Section header */}
        <div className="mb-12 text-center">
          <h2 className="font-[family-name:var(--font-cinzel)] text-3xl font-bold text-gold-200 sm:text-4xl">
            Forge Your Character Sheet
          </h2>
          <p className="mt-3 text-wc-text-dim">
            Enter your boring real-world credentials. Receive your true identity.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Form */}
          <div>
            <form onSubmit={handleSubmit} className="wc-frame wc-parchment rounded-sm p-6">
              <div className="relative z-10 space-y-4">
                {/* Name */}
                <div>
                  <label className="mb-1 block font-[family-name:var(--font-cinzel)] text-xs font-semibold tracking-wider text-gold-400 uppercase">
                    Champion Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your real name (we'll make it cooler)"
                    className="w-full rounded-sm border border-gold-700/30 bg-wc-bg/60 px-3 py-2.5 text-sm text-wc-text placeholder:text-wc-text-dim/50 focus:border-gold-500 focus:outline-none"
                  />
                </div>

                {/* Job Title */}
                <div>
                  <label className="mb-1 block font-[family-name:var(--font-cinzel)] text-xs font-semibold tracking-wider text-gold-400 uppercase">
                    Mortal Job Title
                  </label>
                  <input
                    type="text"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="e.g. Senior Software Engineer"
                    className="w-full rounded-sm border border-gold-700/30 bg-wc-bg/60 px-3 py-2.5 text-sm text-wc-text placeholder:text-wc-text-dim/50 focus:border-gold-500 focus:outline-none"
                  />
                </div>

                {/* Company */}
                <div>
                  <label className="mb-1 block font-[family-name:var(--font-cinzel)] text-xs font-semibold tracking-wider text-gold-400 uppercase">
                    Current Guild (Company)
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Google, Startup, Self-Employed"
                    className="w-full rounded-sm border border-gold-700/30 bg-wc-bg/60 px-3 py-2.5 text-sm text-wc-text placeholder:text-wc-text-dim/50 focus:border-gold-500 focus:outline-none"
                  />
                </div>

                {/* Years */}
                <div>
                  <label className="mb-1 block font-[family-name:var(--font-cinzel)] text-xs font-semibold tracking-wider text-gold-400 uppercase">
                    Years of XP
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="50"
                    value={yearsExperience}
                    onChange={(e) => setYearsExperience(e.target.value)}
                    placeholder="How many years in the grind?"
                    className="w-full rounded-sm border border-gold-700/30 bg-wc-bg/60 px-3 py-2.5 text-sm text-wc-text placeholder:text-wc-text-dim/50 focus:border-gold-500 focus:outline-none"
                  />
                </div>

                {/* Skills */}
                <div>
                  <label className="mb-1 block font-[family-name:var(--font-cinzel)] text-xs font-semibold tracking-wider text-gold-400 uppercase">
                    Skills (comma separated)
                  </label>
                  <input
                    type="text"
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    placeholder="e.g. JavaScript, Leadership, Excel"
                    className="w-full rounded-sm border border-gold-700/30 bg-wc-bg/60 px-3 py-2.5 text-sm text-wc-text placeholder:text-wc-text-dim/50 focus:border-gold-500 focus:outline-none"
                  />
                  <p className="mt-1 text-[10px] text-wc-text-dim">
                    Try: javascript, python, react, leadership, management, excel, sales, agile, design, marketing
                  </p>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="wc-btn wc-btn-primary mt-2 flex w-full items-center justify-center gap-2 py-3 text-sm disabled:opacity-60"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Forging Character Sheet...
                    </>
                  ) : (
                    <>
                      <Wand2 className="h-4 w-4" />
                      Generate My Character Sheet
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Fun hints below form */}
            <div className="mt-4 rounded-sm border border-gold-700/20 bg-wc-surface/30 p-3">
              <p className="text-[11px] text-wc-text-dim leading-relaxed">
                <span className="text-gold-500">Pro tip:</span> Try &ldquo;intern&rdquo; or &ldquo;CEO&rdquo; as job titles.
                Enter &ldquo;LinkedIn&rdquo; as your company for a surprise.
                Secret names: <span className="text-gold-400">Leeroy Jenkins</span>, <span className="text-epic">Clippy</span>,{" "}
                <span className="text-mana">Sam Altman</span>, <span className="text-health">Steve Jobs</span>, and more...
              </p>
            </div>
          </div>

          {/* Character Sheet Output */}
          <div>
            {profile ? (
              <CharacterSheet profile={profile} />
            ) : (
              <div className="flex h-full min-h-[400px] items-center justify-center rounded-sm border-2 border-dashed border-gold-700/20">
                <div className="text-center">
                  <div className="mx-auto mb-4 text-5xl opacity-30">⚔️</div>
                  <p className="font-[family-name:var(--font-cinzel)] text-sm text-gold-600/40">
                    Your character sheet will appear here
                  </p>
                  <p className="mt-1 text-xs text-wc-text-dim/40">
                    Fill out the form and click generate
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
