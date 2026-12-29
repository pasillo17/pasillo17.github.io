import React, { useState, useEffect } from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AudioComparator from "./components/AudioComparator";
import ProcessSteps from "./components/ProcessSteps";
import About from "./components/About";
import FAQEquipment from "./components/FAQEquipment";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";
import PlaylistPage from "./components/PlaylistPage";
import CoursesPage from "./components/CoursesPage";
import { PASILLO17_LOGO } from "./constants";

const WHATSAPP_DIRECT_URL =
  "https://wa.me/5492216248756?text=Buenas%20Alejo!%20Llegu%C3%A9%20a%20la%20web%20de%20Pasillo17%20desde%20Instagram%20y%20quer%C3%ADa%20consultar%20por%20una%20sesi%C3%B3n.";

const Home: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>(undefined);
  const [pastHero, setPastHero] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > 500);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const contactEl = document.getElementById("contacto");
    if (!contactEl || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        setContactVisible(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.12 }
    );
    observer.observe(contactEl);
    return () => observer.disconnect();
  }, []);

  const handleSelectPlan = (planTitle: string) => {
    setSelectedPlan(planTitle);
    const el = document.getElementById("contacto");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const showMobileBar = pastHero && !contactVisible;

  return (
    <>
      <Navbar />
      <main>
        {/* Confirmed Conversion Funnel Order: Hero -> Audios -> 3 Steps + What's Included -> Alejo -> FAQs -> 3 Plans -> Closing WhatsApp */}
        <Hero />
        <AudioComparator />
        <ProcessSteps />
        <About />
        <FAQEquipment />
        <Pricing onSelectPlan={handleSelectPlan} />
      </main>
      <Footer preselectedPlan={selectedPlan} />

      {/* VoxGod-Style Compact Mobile Floating Bottom Bar (Direct 1-tap WhatsApp, < 58px tall, hides over #contacto) */}
      <div
        className={`md:hidden fixed left-2.5 right-2.5 bottom-2.5 z-40 rounded-full bg-[#090C14]/95 backdrop-blur-md text-white border border-white/15 pl-3 pr-1.5 py-1.5 flex items-center justify-between gap-2.5 shadow-[0_18px_38px_-12px_rgba(0,0,0,0.7)] transition-all duration-200 ${
          showMobileBar
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0 pl-1">
          <div className="min-w-0 leading-tight">
            <img
              src={PASILLO17_LOGO}
              alt="Pasillo17 Estudio"
              className="h-5 w-auto object-contain"
            />
            <span className="block text-[10.5px] font-semibold text-white/70 truncate mt-0.5">
              La Plata · Consultá sin compromiso
            </span>
          </div>
        </div>

        <a
          href={WHATSAPP_DIRECT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] px-4 rounded-full bg-[#0066FF] active:bg-[#2575FF] text-white font-extrabold text-xs uppercase tracking-[0.06em] inline-flex items-center justify-center gap-1.5 shrink-0 shadow-[0_8px_20px_-6px_rgba(0,102,255,0.8)]"
        >
          <MessageCircle size={15} />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* Clean Desktop Floating WhatsApp Pill */}
      <a
        href={WHATSAPP_DIRECT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="hidden md:inline-flex fixed bottom-5 right-5 z-40 items-center gap-2 px-5 py-3 rounded-full bg-[#0B0D14] hover:bg-[#0066FF] text-white font-extrabold text-xs uppercase tracking-[0.1em] shadow-[0_14px_34px_-12px_rgba(11,13,20,0.55)] transition-all hover:scale-105 border border-white/15"
      >
        <MessageCircle size={16} />
        <span>WhatsApp</span>
      </a>
    </>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#FFFFFF] text-[#0B0D14] overflow-x-hidden selection:bg-[#0066FF] selection:text-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/trabajos" element={<PlaylistPage />} />
          <Route path="/cursos" element={<CoursesPage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
