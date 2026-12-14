import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Philosophy from "./components/Philosophy";
import Ecosystem from "./components/Ecosystem";
import Showcase from "./components/Showcase";
import Projects from "./components/Projects";
import Process from "./components/Process";
import Trust from "./components/Trust";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import MobileBar from "./components/MobileBar";
import LeadModal from "./components/LeadModal";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-[Inter] text-[#111111] antialiased">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-[#111111] focus:px-5 focus:py-3 focus:text-white">Saltar al contenido</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Philosophy />
        <Ecosystem />
        <Showcase />
        <Projects />
        <Process />
        <Trust />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
      <LeadModal />
    </div>
  );
}
