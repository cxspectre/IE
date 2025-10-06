import Hero from "@/components/Hero";
import ProblemOutcome from "@/components/ProblemOutcome";
import Services from "@/components/Services";
import RealResults from "@/components/RealResults";
import ScaleFramework from "@/components/ScaleFramework";
import Capabilities from "@/components/Capabilities";
import PerformanceAccessibility from "@/components/PerformanceAccessibility";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="container mx-auto max-w-[1200px] px-4 md:px-6">
      <Hero />
      <ProblemOutcome />
      <Services />
      <RealResults />
      <ScaleFramework />
      <Capabilities />
      <PerformanceAccessibility />
      <Contact />
      <Footer />
    </div>
  );
}
