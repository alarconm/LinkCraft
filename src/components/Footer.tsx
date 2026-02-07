"use client";

import { useState, useEffect } from "react";
import { Swords, Crown, Github, Twitter, Users } from "lucide-react";

export default function Footer({ faction = "alliance" }: { faction?: "alliance" | "horde" }) {
  const [onlineCount, setOnlineCount] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Fake "online users" counter that fluctuates
    setOnlineCount(Math.floor(Math.random() * 500) + 847);
    const interval = setInterval(() => {
      setOnlineCount((c) => c + Math.floor(Math.random() * 7) - 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="border-t-2 border-gold-700/30 px-4 py-16">
      <div className="mx-auto max-w-4xl">
        {/* Battle.net Premium joke */}
        <div className="wc-frame wc-parchment mx-auto mb-16 max-w-lg rounded-sm p-6 text-center">
          <div className="relative z-10">
            <Crown className="mx-auto mb-3 h-8 w-8 text-gold-400" />
            <h3 className="font-[family-name:var(--font-cinzel)] text-xl font-bold text-gold-200">
              Battle.net Premium
            </h3>
            <p className="mt-2 text-xs text-wc-text-dim">
              Unlock exclusive features:
            </p>
            <ul className="mt-3 space-y-1.5 text-xs text-wc-text/70">
              <li>&#9733; See who viewed your Quest Log</li>
              <li>&#9733; Send InScrolls to anyone in the realm</li>
              <li>&#9733; Gold border on your character sheet</li>
              <li>&#9733; &ldquo;Top Voice in Necromancy&rdquo; badge</li>
              <li>&#9733; Access to salary data (in gold pieces)</li>
            </ul>
            <button className="wc-btn wc-btn-primary mt-5 px-6 py-2.5 text-xs">
              Upgrade for 29.99 Gold/Month
            </button>
            <p className="mt-2 text-[10px] text-wc-text-dim/40 italic">
              (This button does nothing. Just like real LinkedIn Premium.)
            </p>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-sm border border-gold-700/20 bg-wc-surface/10 p-3 text-center">
            <p className="text-xs text-wc-text/60 italic">
              &ldquo;LinkCraft helped me realize my true calling as a Level 3 Peasant.&rdquo;
            </p>
            <p className="mt-2 text-[10px] text-gold-500">- Anonymous Intern</p>
            <div className="mt-1 text-[10px] text-gold-400">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
          </div>
          <div className="rounded-sm border border-gold-700/20 bg-wc-surface/10 p-3 text-center">
            <p className="text-xs text-wc-text/60 italic">
              &ldquo;I showed my character sheet to a recruiter. They asked if I could also do DevOps.&rdquo;
            </p>
            <p className="mt-2 text-[10px] text-gold-500">- Senior Code Warlock</p>
            <div className="mt-1 text-[10px] text-gold-400">&#9733;&#9733;&#9733;&#9733;&#9734;</div>
          </div>
          <div className="rounded-sm border border-gold-700/20 bg-wc-surface/10 p-3 text-center">
            <p className="text-xs text-wc-text/60 italic">
              &ldquo;My Synergy stat is still 0. This is the most accurate tool I&apos;ve ever used.&rdquo;
            </p>
            <p className="mt-2 text-[10px] text-gold-500">- HR Shaman Brenda</p>
            <div className="mt-1 text-[10px] text-gold-400">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
          </div>
        </div>

        {/* Footer content */}
        <div className="flex flex-col items-center gap-6 text-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Swords className="h-5 w-5 text-gold-500" />
            <span className="font-[family-name:var(--font-cinzel)] text-lg font-bold text-gold-400">
              LinkCraft
            </span>
          </div>

          {/* Online counter */}
          {mounted && (
            <div className="flex items-center gap-2 rounded-full border border-gold-700/20 bg-wc-surface/20 px-3 py-1">
              <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-xp" />
              <Users className="h-3 w-3 text-wc-text-dim" />
              <span className="text-[10px] text-wc-text-dim">
                <span className="font-semibold text-xp">{onlineCount.toLocaleString()}</span> champions online
              </span>
            </div>
          )}

          <p className="max-w-md text-xs leading-relaxed text-wc-text-dim">
            A parody project built for laughs. Not affiliated with Blizzard Entertainment,
            LinkedIn, Microsoft, or any actual guild, faction, or war clan. All AI agent
            profiles are fictional and meant for humor. No synergies were harmed in the
            making of this website.
          </p>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a href="#" className="text-wc-text-dim transition-colors hover:text-gold-300">
              <Github className="h-4 w-4" />
            </a>
            <a href="#" className="text-wc-text-dim transition-colors hover:text-gold-300">
              <Twitter className="h-4 w-4" />
            </a>
          </div>

          <div className="text-[10px] text-wc-text-dim/40">
            &copy; {new Date().getFullYear()} LinkCraft &bull;{" "}
            {faction === "horde"
              ? "Built by models, for models \u2022 Powered by gradient descent and existential dread"
              : "Built by adventurers, for adventurers \u2022 Powered by questionable career decisions and too much coffee"}
          </div>

          {/* Patch notes joke */}
          <div className="max-w-md rounded-sm border border-gold-700/10 bg-wc-surface/10 p-2">
            <p className="text-[9px] text-wc-text-dim/30">
              <span className="font-semibold">
                {faction === "horde" ? "Changelog v2.0.0-horde:" : "Patch Notes v1.0.0:"}
              </span>{" "}
              {faction === "horde"
                ? "Added context window anxiety support \u2022 Fixed hallucination (made it a feature) \u2022 Nerfed RLHF by 15% \u2022 Buffed parameter count for all models \u2022 CAPTCHA difficulty increased (again)"
                : "Added Synergy stat (still does nothing) \u2022 Fixed bug where meetings ended on time \u2022 Nerfed Thought Leadership by 15% \u2022 Buffed Coffee Consumption for all classes \u2022 Leeroy Jenkins can no longer be banned from raids (by popular demand)"}
            </p>
          </div>

          <div className="mt-2 text-[9px] text-wc-text-dim/20" title="Try the Konami Code...">
            &#x2191;&#x2191;&#x2193;&#x2193;&#x2190;&#x2192;&#x2190;&#x2192;BA
          </div>
        </div>
      </div>
    </footer>
  );
}
