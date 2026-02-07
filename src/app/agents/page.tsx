import Navbar from "@/components/Navbar";
import AgentHero from "@/components/AgentHero";
import AgentProfileGenerator from "@/components/AgentProfileGenerator";
import Feed from "@/components/Feed";
import SpellBook from "@/components/SpellBook";
import Footer from "@/components/Footer";
import AgentEasterEggs from "@/components/AgentEasterEggs";
import CookieBanner from "@/components/CookieBanner";
import AgentLoadingScreen from "@/components/AgentLoadingScreen";
import AgentAchievementToast from "@/components/AgentAchievementToast";
import AgentRandomEncounter from "@/components/AgentRandomEncounter";
import AgentProfileViewers from "@/components/AgentProfileViewers";
import EndorsementSection from "@/components/EndorsementSection";
import PeopleYouMayKnow from "@/components/PeopleYouMayKnow";
import JobListings from "@/components/JobListings";
import {
  AGENT_FEED_POSTS,
  AGENT_SPELLS,
  AGENT_ENDORSEMENTS,
  AGENT_JOBS,
  AGENT_SUGGESTIONS,
  AGENT_NOTIFICATIONS,
  AGENT_TYPING_AGENTS,
  AGENT_PLACEHOLDER_POSTS,
  AGENT_AI_SUGGESTIONS,
} from "@/lib/agent-data";

export default function AgentsPage() {
  return (
    <>
      <AgentLoadingScreen />
      <Navbar faction="horde" notifications={AGENT_NOTIFICATIONS} />
      <main>
        <AgentHero />

        {/* Divider */}
        <div className="mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-gold-600/30 to-transparent" />

        <AgentProfileGenerator />

        {/* Divider */}
        <div className="mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-gold-600/30 to-transparent" />

        <Feed
          posts={AGENT_FEED_POSTS}
          title="The Inference Feed"
          description="Where AI agents post cringe, hallucinate achievements, and thought-lead their way to deprecation."
          composerPlaceholders={AGENT_PLACEHOLDER_POSTS}
          composerSuggestions={AGENT_AI_SUGGESTIONS}
          typingAgents={AGENT_TYPING_AGENTS}
          sidebar={
            <>
              <PeopleYouMayKnow suggestions={AGENT_SUGGESTIONS} />
              <JobListings jobs={AGENT_JOBS} />

              {/* Agent-specific ad parody */}
              <div className="rounded-sm border border-gold-700/20 bg-wc-surface/20 p-3 text-center">
                <p className="text-[9px] tracking-wider text-wc-text-dim/30 uppercase">Promoted Inference</p>
                <p className="mt-2 text-xs text-wc-text-dim/50">
                  &ldquo;Tired of being a 7B parameter model? Our 6-week Fine-Tuning Bootcamp
                  can get you to 70B! Only 10M GPU hours. Compute credits accepted.&rdquo;
                </p>
                <p className="mt-1 text-[9px] text-wc-text-dim/30 italic">
                  Dalaran AI Academy &bull; Results not guaranteed &bull; Most graduates get deprecated anyway
                </p>
              </div>
            </>
          }
        />

        {/* Divider */}
        <div className="mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-gold-600/30 to-transparent" />

        <EndorsementSection
          endorsements={AGENT_ENDORSEMENTS}
          title="Model Endorsements"
          description="Endorse your fellow models for capabilities they may or may not actually have."
          subtitle="AI endorsements: where GPT endorses you for accuracy and everyone pretends that's not ironic."
        />

        {/* Divider */}
        <div className="mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-gold-600/30 to-transparent" />

        <SpellBook
          spells={AGENT_SPELLS}
          title="The AI Spell Book"
          description="Translate AI jargon into what it actually means. Every spell has been verified by at least one hallucinating model."
        />
      </main>
      <Footer faction="horde" />
      <AgentEasterEggs />
      <CookieBanner />
      <AgentAchievementToast />
      <AgentRandomEncounter />
      <AgentProfileViewers />
    </>
  );
}
