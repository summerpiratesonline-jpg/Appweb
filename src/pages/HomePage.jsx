import Navbar from "../components/Navbar";

import HeroSection from "../sections/HeroSection";
import HowItWorks from "../sections/HowItWorks";
import FeaturesSection from "../sections/FeaturesSection";
import AppShowcase from "../sections/AppShowcase";

export default function HomePage() {
  return (
    <div className="bg-background min-h-screen">

      <Navbar />

      <HeroSection />

      <HowItWorks />

      <FeaturesSection />

      <AppShowcase />

    </div>
  );
}