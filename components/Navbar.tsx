import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const GeometricAsterisk = ({ className = "w-3.5 h-3.5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M11 2h2v20h-2V2zm8.66 4l1 1.73-17.32 10-1-1.73 17.32-10zM3.34 7.73l1-1.73 17.32 10-1 1.73-17.32-10z" />
  </svg>
);

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleAnchorClick = (e: React.MouseEvent, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const id = href.replace("#", "");
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }, 150);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const navLinks = [
    { num: "01", name: "Sobre mí", href: "#about", type: "anchor" },
    { num: "02", name: "Lanzamientos", href: "#portfolio", type: "anchor" },
    { num: "03", name: "Audio A/B", href: "#comparador", type: "anchor" },
    { num: "04", name: "Planes", href: "#pricing", type: "anchor" },
    { num: "05", name: "Cursos", href: "/cursos", type: "route" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#04060C]/90 backdrop-blur-xl border-b border-white/15 py-3.5"
          : "bg-[#04060C]/60 backdrop-blur-md border-b border-white/10 py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Brand Identity */}
        <div
          onClick={() => {
            if (location.pathname !== "/") {
              navigate("/");
            } else {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <img
            src="https://i.imgur.com/6s2UIvX.png"
            alt="Pasillo17"
            className="h-9 md:h-11 w-auto object-contain transition-all duration-300 group-hover:drop-shadow-[0_0_15px_rgba(0,102,255,0.6)]"
          />
          <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-white/15 text-[10px] font-bold uppercase tracking-[0.25em] text-[#EAEAE4]/70">
            <GeometricAsterisk className="w-3 h-3 text-brand-blue" />
            <span>ESTUDIO</span>
          </div>
        </div>

        {/* Desktop Editorial Nav */}
        <div className="hidden lg:flex gap-7 text-xs font-bold uppercase tracking-[0.18em] items-center">
          {navLinks.map((link) =>
            link.type === "route" ? (
              <Link
                key={link.name}
                to={link.href}
                className="relative text-[#EAEAE4]/80 hover:text-white transition-colors group flex items-baseline gap-1.5"
              >
                <span className="font-poster text-brand-blue text-xs">
                  {link.num}
                </span>
                <span>{link.name}</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-blue transition-all group-hover:w-full"></span>
              </Link>
            ) : (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleAnchorClick(e, link.href)}
                className="relative text-[#EAEAE4]/80 hover:text-white transition-colors group flex items-baseline gap-1.5"
              >
                <span className="font-poster text-brand-blue text-xs">
                  {link.num}
                </span>
                <span>{link.name}</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-blue transition-all group-hover:w-full"></span>
              </a>
            ),
          )}

          <a
            href="#pricing"
            onClick={(e) => handleAnchorClick(e, "#pricing")}
            className="bg-[#EAEAE4] hover:bg-brand-blue text-[#04060C] hover:text-white px-5 py-2.5 rounded-full text-xs font-black tracking-[0.18em] uppercase transition-all flex items-center gap-1.5 shadow-lg"
          >
            <span>RESERVAR</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-[#EAEAE4] p-2 border border-white/15 rounded-xl bg-white/5"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Abrir menú"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu (Poster Style) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-[#04060C] border-b border-white/15 overflow-hidden"
          >
            <div className="flex flex-col p-6 divide-y divide-white/10">
              {navLinks.map((link) =>
                link.type === "route" ? (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-3.5 flex items-center justify-between text-lg font-poster font-bold uppercase tracking-wider text-[#EAEAE4] hover:text-brand-blue"
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-brand-blue text-sm">{link.num}</span>
                      {link.name}
                    </span>
                    <ArrowUpRight size={16} className="text-brand-blue" />
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      setMobileOpen(false);
                      handleAnchorClick(e, link.href);
                    }}
                    className="py-3.5 flex items-center justify-between text-lg font-poster font-bold uppercase tracking-wider text-[#EAEAE4] hover:text-brand-blue"
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-brand-blue text-sm">{link.num}</span>
                      {link.name}
                    </span>
                    <ArrowUpRight size={16} className="text-brand-blue" />
                  </a>
                ),
              )}
              <div className="pt-4">
                <a
                  href="#pricing"
                  onClick={(e) => {
                    setMobileOpen(false);
                    handleAnchorClick(e, "#pricing");
                  }}
                  className="bg-brand-blue text-white w-full py-3.5 rounded-xl text-xs font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2"
                >
                  <span>VER PLANES Y RESERVAR</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
