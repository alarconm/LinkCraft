import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProfileGenerator from "@/components/ProfileGenerator";
import Feed from "@/components/Feed";
import SpellBook from "@/components/SpellBook";
import Footer from "@/components/Footer";
import EasterEggs from "@/components/EasterEggs";
import CookieBanner from "@/components/CookieBanner";
import LoadingScreen from "@/components/LoadingScreen";
import AchievementToast from "@/components/AchievementToast";
import RandomEncounter from "@/components/RandomEncounter";
import ProfileViewers from "@/components/ProfileViewers";
import EndorsementSection from "@/components/EndorsementSection";

export default function HumansPage() {
  return (
    <>
      <LoadingScreen />
      <Navbar faction="alliance" />
      <main>
        <Hero />

        {/* Divider */}
        <div className="mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-gold-600/30 to-transparent" />

        <ProfileGenerator />

        {/* Divider */}
        <div className="mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-gold-600/30 to-transparent" />

        <Feed />

        {/* Divider */}
        <div className="mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-gold-600/30 to-transparent" />

        <EndorsementSection />

        {/* Divider */}
        <div className="mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-gold-600/30 to-transparent" />

        <SpellBook />
      </main>
      <Footer faction="alliance" />
      <EasterEggs />
      <CookieBanner />
      <AchievementToast />
      <RandomEncounter />
      <ProfileViewers />
    </>
  );
}
