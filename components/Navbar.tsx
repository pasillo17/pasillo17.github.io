import React, { useState, useEffect } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { PASILLO17_LOGO } from "../constants";

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    if (!isHome) {
      navigate("/");
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 120);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else if (id === "inicio") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const overDarkHero = isHome && !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        overDarkHero
          ? "bg-transparent text-white"
          : "bg-[#090C14]/92 backdrop-blur-md text-white border-b border-white/10 shadow-[0_12px_30px_-16px_rgba(0,0,0,0.68)]"
      }`}
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-8 h-14 md:h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Authentic Pasillo17 Logo */}
        <button
          type="button"
          onClick={() => scrollToSection("inicio")}
          className="inline-flex items-center shrink-0 group focus:outline-none min-h-[44px]"
          aria-label="Pasillo17 Estudio Inicio"
        >
          <img
            src={PASILLO17_LOGO}
            alt="Pasillo17 Estudio"
            className="h-7 sm:h-8 md:h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03] drop-shadow-[0_4px_12px_rgba(0,102,255,0.35)]"
          />
        </button>

        {/* Zone 2: Clean Desktop Funnel Navigation */}
        <nav
          className="hidden md:flex items-center gap-6 lg:gap-7"
          aria-label="Navegación principal"
        >
          <button
            type="button"
            onClick={() => scrollToSection("trabajos")}
            className="text-[13px] font-extrabold uppercase tracking-[0.08em] whitespace-nowrap text-white/85 hover:text-white transition-colors"
          >
            Escuchá
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("proceso")}
            className="text-[13px] font-extrabold uppercase tracking-[0.08em] whitespace-nowrap text-white/85 hover:text-white transition-colors"
          >
            Cómo trabajamos
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("planes")}
            className="text-[13px] font-extrabold uppercase tracking-[0.08em] whitespace-nowrap text-white/85 hover:text-white transition-colors"
          >
            Planes
          </button>
          <Link
            to="/trabajos"
            className={`text-[13px] font-extrabold uppercase tracking-[0.08em] whitespace-nowrap transition-colors ${
              location.pathname === "/trabajos"
                ? "text-[#60A5FA]"
                : "text-white/85 hover:text-white"
            }`}
          >
            Catálogo
          </Link>
          <Link
            to="/cursos"
            className={`text-[13px] font-extrabold uppercase tracking-[0.08em] whitespace-nowrap transition-colors ${
              location.pathname === "/cursos"
                ? "text-[#60A5FA]"
                : "text-white/85 hover:text-white"
            }`}
          >
            Cursos
          </Link>
        </nav>

        {/* Zone 3: Desktop Primary Action */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href="https://wa.me/5492216248756?text=Buenas%20Alejo!%20Estuve%20viendo%20la%20web%20de%20Pasillo17%20y%20quer%C3%ADa%20consultar%20por%20una%20sesi%C3%B3n."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0066FF] hover:bg-[#2575FF] text-white font-extrabold text-[13px] uppercase tracking-[0.06em] whitespace-nowrap transition-all active:scale-95 shadow-[0_10px_24px_-8px_rgba(0,102,255,0.75)]"
          >
            <MessageCircle size={15} />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Menu Trigger (Clean 44x44px touch target, no redundant CTA pill) */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          className="md:hidden w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-[#090C14]/98 backdrop-blur-lg text-white border-b border-white/10 px-5 py-4 shadow-2xl">
          <div className="flex flex-col">
            <button
              type="button"
              onClick={() => scrollToSection("trabajos")}
              className="text-left min-h-[48px] flex items-center font-extrabold text-sm uppercase tracking-[0.06em] border-b border-white/10"
            >
              Escuchá cómo suena
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("proceso")}
              className="text-left min-h-[48px] flex items-center font-extrabold text-sm uppercase tracking-[0.06em] border-b border-white/10"
            >
              Cómo trabajamos
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("incluye")}
              className="text-left min-h-[48px] flex items-center font-extrabold text-sm uppercase tracking-[0.06em] border-b border-white/10"
            >
              Qué incluye cada sesión
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("preguntas")}
              className="text-left min-h-[48px] flex items-center font-extrabold text-sm uppercase tracking-[0.06em] border-b border-white/10"
            >
              Dudas frecuentes
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("planes")}
              className="text-left min-h-[48px] flex items-center font-extrabold text-sm uppercase tracking-[0.06em] text-[#60A5FA] border-b border-white/10"
            >
              Ver Planes y Precios
            </button>
            <div className="grid grid-cols-2 gap-2.5 pt-3">
              <Link
                to="/trabajos"
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] rounded-xl bg-white/10 flex items-center justify-center font-extrabold text-xs uppercase tracking-[0.06em]"
              >
                Catálogo (11)
              </Link>
              <Link
                to="/cursos"
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] rounded-xl bg-white/10 flex items-center justify-center font-extrabold text-xs uppercase tracking-[0.06em]"
              >
                Cursos
              </Link>
            </div>
            <a
              href="https://wa.me/5492216248756?text=Buenas%20Alejo!%20Estuve%20viendo%20la%20web%20de%20Pasillo17%20y%20quer%C3%ADa%20consultar%20por%20una%20sesi%C3%B3n."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-3 w-full min-h-[48px] rounded-full bg-[#0066FF] text-white font-extrabold text-xs uppercase tracking-[0.08em] inline-flex items-center justify-center gap-2"
            >
              <MessageCircle size={16} />
              <span>Hablar por WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
