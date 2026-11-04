import React from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import AudioComparator from "./components/AudioComparator";
import Pricing from "./components/Pricing";
import HitQuiz from "./components/HitQuiz";
import FAQEquipment from "./components/FAQEquipment";
import Footer from "./components/Footer";
import PlaylistPage from "./components/PlaylistPage";
import CoursesPage from "./components/CoursesPage";

const Home = () => (
  <>
    <Navbar />
    <main>
      <Hero />
      <About />
      <Portfolio />
      <AudioComparator />
      <Pricing />
      <HitQuiz />
      <FAQEquipment />
    </main>
    <Footer />

    {/* Floating Editorial Stamp WhatsApp CTA */}
    <a
      href="https://wa.me/5492216248756?text=Buenas%20Alejo!%20Estuve%20viendo%20la%20web%20de%20Pasillo17%20y%20quer%C3%ADa%20consultar%20disponibilidad%20para%20grabar."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#EAEAE4] hover:bg-brand-blue text-[#04060C] hover:text-white font-black text-xs uppercase tracking-[0.18em] shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:scale-105 transition-all border border-white/20"
    >
      <MessageCircle size={17} className="fill-current" />
      <span className="hidden sm:inline">WHATSAPP</span>
    </a>
  </>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#04060C] overflow-x-hidden selection:bg-brand-blue selection:text-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/trabajos" element={<PlaylistPage />} />
          <Route path="/cursos" element={<CoursesPage />} />
          {/* Fallback to Home so any subpath or anchor hash always renders Home instead of blank screen */}
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
