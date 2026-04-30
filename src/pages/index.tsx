import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import AboutMe from "../components/AboutMe";
import Skills from "../components/Skills";
import Portfolio from "../components/Portfolio";
import Experience from "../components/Experience";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import GlobalBackground from "../components/GlobalBackground"; // Import

export default function Home() {
  return (
    <div className="relative bg-slate-900 text-white">
      <GlobalBackground />   
      <Navbar />
      <HeroSection />
      <AboutMe />
      <Skills />
      <Portfolio />
      <Testimonials />
      <Experience />
      <Contact />
      
    </div>
  );
}