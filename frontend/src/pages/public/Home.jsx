import AboutSection from "../../components/public/home/AboutSection.jsx";
import ContactSection from "../../components/public/home/ContactSection.jsx";
import FeaturesSection from "../../components/public/home/FeaturesSection.jsx";
import HeroSection from "../../components/public/home/HeroSection.jsx";

function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}

export default Home;
