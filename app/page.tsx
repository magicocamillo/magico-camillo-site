import HomeHero from "./components/home/HomeHero";
import HomeStats from "./components/home/HomeStats";
import KitMagiaShowcase from "./components/home/KitMagiaShowcase";
import ExperienceParallax from "./components/home/ExperienceParallax";
import JourneySection from "./components/JourneySection";
import WhyChooseMe from "./components/WhyChooseMe";
import MagicPreviewSection from "./components/MagicPreviewSection";
import MagicMomentsSection from "./components/MagicMomentsSection";
import CollaborationsSection from "./components/CollaborationsSection";

export default function Home() {
  return (
    <main className="bg-black text-white">

      {/* FASE 1 — nuova apertura (parallasse: HomeHero ed ExperienceParallax) */}

      <HomeHero />

      <HomeStats />

      <KitMagiaShowcase />

      <ExperienceParallax />

      {/* Sezioni esistenti */}

      <JourneySection />

      <WhyChooseMe />

      <MagicPreviewSection />

      <MagicMomentsSection />

      <CollaborationsSection />

    </main>
  );
}
