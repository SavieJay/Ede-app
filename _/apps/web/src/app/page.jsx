import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import OperationsSection from "../components/OperationsSection";
import VisionMissionSection from "../components/VisionMissionSection";
import CoreValuesSection from "../components/CoreValuesSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#121212]">
      {/* HEADER */}
      <Header />

      {/* Main content */}
      <div>
        {/* HERO SECTION */}
        <HeroSection />

        {/* ABOUT SECTION */}
        <AboutSection />

        {/* OPERATIONS SECTION */}
        <OperationsSection />

        {/* VISION & MISSION SECTION */}
        <VisionMissionSection />

        {/* CORE VALUES SECTION */}
        <CoreValuesSection />

        {/* CONTACT SECTION */}
        <ContactSection />
      </div>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
