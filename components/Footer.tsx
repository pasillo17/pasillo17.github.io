import React from "react";
import { motion } from "framer-motion";
import { MessageCircle, Instagram, Youtube, ArrowUpRight } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

// Icono de TikTok personalizado (SVG)
const TikTokIcon = ({
  size = 18,
  className = "",
}: {
  size?: number;
  className?: string;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const GeometricAsterisk = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M11 2h2v20h-2V2zm8.66 4l1 1.73-17.32 10-1-1.73 17.32-10zM3.34 7.73l1-1.73 17.32 10-1 1.73-17.32-10z" />
  </svg>
);

const Footer: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleFooterAnchor = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    if (href === "#" || href === "") {
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 150);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    const id = href.replace("#", "");
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer
      id="contact"
      className="pt-24 pb-10 bg-[#04060C] border-t border-white/10 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-blue/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Editorial Poster CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[2rem] bg-[#0066FF] text-white p-8 md:p-14 mb-20 relative overflow-hidden shadow-[0_0_60px_rgba(0,102,255,0.25)]"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10 relative z-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.25em] text-white/80 mb-4">
                <GeometricAsterisk className="w-4 h-4 text-[#04060C]" />
                <span>PASILLO17 ESTUDIO · LA PLATA</span>
              </div>
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-poster font-black text-white mb-4 tracking-tighter uppercase leading-[0.95]">
                ¿TENÉS UN PROYECTO EN MENTE?{" "}
                <span className="text-[#04060C]">HABLEMOS.</span>
              </h2>
              <p className="text-white/90 max-w-xl text-base md:text-lg font-medium leading-relaxed">
                Escribime por WhatsApp para contarme tu idea, sacarte cualquier duda
                o coordinar un día en el estudio.
              </p>
            </div>

            {/* Circular Stamp Button */}
            <a
              href="https://wa.me/5492216248756?text=Buenas%20Alejo!%20Estuve%20viendo%20la%20web%20de%20Pasillo17%20y%20quer%C3%ADa%20consultarte%20para%20grabar%20en%20el%20estudio."
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 w-36 h-36 md:w-40 md:h-40 rounded-full bg-[#EAEAE4] hover:bg-[#04060C] text-[#04060C] hover:text-[#EAEAE4] flex flex-col items-center justify-center gap-1 transition-all duration-300 shadow-2xl group hover:scale-105"
            >
              <MessageCircle size={22} className="mb-0.5" />
              <span className="text-xs font-bold tracking-tight lowercase">
                escribir por
              </span>
              <span className="text-xs font-black tracking-wider uppercase flex items-center gap-0.5">
                whatsapp <ArrowUpRight size={14} />
              </span>
            </a>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12 text-left pt-8 border-t border-white/10">
          <div>
            <img
              src="https://i.imgur.com/6s2UIvX.png"
              alt="Pasillo17"
              className="h-14 mb-6 object-contain"
            />
            <p className="text-slate-400 text-sm leading-relaxed">
              Tu estudio de producción musical en La Plata. Un espacio cómodo y
              profesional para trabajar tus canciones al detalle.
            </p>
          </div>

          <div>
            <h5 className="text-[#EAEAE4] font-bold mb-6 uppercase text-xs tracking-[0.2em]">
              Navegación
            </h5>
            <ul className="text-slate-400 text-sm space-y-3">
              <li>
                <a
                  href="#"
                  onClick={(e) => handleFooterAnchor(e, "#")}
                  className="hover:text-brand-blue transition-colors"
                >
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleFooterAnchor(e, "#about")}
                  className="hover:text-brand-blue transition-colors"
                >
                  Sobre el estudio
                </a>
              </li>
              <li>
                <a
                  href="#portfolio"
                  onClick={(e) => handleFooterAnchor(e, "#portfolio")}
                  className="hover:text-brand-blue transition-colors"
                >
                  Portafolio
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  onClick={(e) => handleFooterAnchor(e, "#pricing")}
                  className="hover:text-brand-blue transition-colors"
                >
                  Planes
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-[#EAEAE4] font-bold mb-6 uppercase text-xs tracking-[0.2em]">
              Seguinos
            </h5>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/pasillo17"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full border border-white/15 bg-white/5 flex items-center justify-center hover:bg-brand-blue hover:border-brand-blue hover:text-white text-slate-300 transition-all duration-300"
              >
                <Instagram size={18} />
              </a>

              <a
                href="https://www.youtube.com/@KarimBeatz"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full border border-white/15 bg-white/5 flex items-center justify-center hover:bg-brand-blue hover:border-brand-blue hover:text-white text-slate-300 transition-all duration-300"
              >
                <Youtube size={18} />
              </a>

              <a
                href="https://www.tiktok.com/@pasillo.17"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full border border-white/15 bg-white/5 flex items-center justify-center hover:bg-brand-blue hover:border-brand-blue hover:text-white text-slate-300 transition-all duration-300"
              >
                <TikTokIcon size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-center gap-4">
          <div className="text-slate-500 text-xs uppercase tracking-[0.25em]">
            © 2026 Pasillo17 Estudio · Karim ABL
          </div>
          <div className="text-slate-500 text-xs uppercase tracking-[0.25em]">
            La Plata · Buenos Aires · Argentina
          </div>
        </div>
      </div>

      {/* Giant Cropped Bottom Wordmark */}
      <div className="w-full overflow-hidden select-none pointer-events-none pt-8 leading-none">
        <div className="max-w-7xl mx-auto px-4 flex items-baseline justify-between font-poster font-black text-[11vw] lg:text-[9.5rem] leading-[0.78] tracking-tighter text-[#EAEAE4]/[0.05] uppercase translate-y-[15%]">
          <span>PASILLO</span>
          <GeometricAsterisk className="w-[6vw] h-[6vw] max-w-[75px] max-h-[75px] text-brand-blue/30 self-center" />
          <span>17</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
