import { HeroSection } from "@/components/sections/HeroSection";
import { LazySections } from "@/components/sections/LazySections";

export default function HomePage() {
  return (
    <main id="main-content">
      <HeroSection />
      <LazySections />
    </main>
  );
}
