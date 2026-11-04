import React from "react";
import { motion } from "framer-motion";
import { Headphones, ArrowUpRight, Sparkles } from "lucide-react";

const AsteriskIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M11 2h2v7.2l6.2-3.6 1 1.7L14 11l6.2 3.7-1 1.7L13 12.8V20h-2v-7.2l-6.2 3.6-1-1.7L10 11 3.8 7.3l1-1.7L11 9.2V2z" />
  </svg>
);

const Hero: React.FC = () => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-28 pb-8 bg-[#04060C] border-b border-white/10">
      {/* Subtle Electric Blue Architectural Glows */}
      <div className="absolute top-1/4 left-1/4 w-[550px] h-[550px] bg-brand-blue/20 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[400px] bg-blue-600/15 rounded-full blur-[150px] pointer-events-none"></div>

      {/* Top Editorial Micro-Header Bar */}
      <div className="max-w-7xl w-full mx-auto px-6 relative z-10 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10 text-[11px] uppercase tracking-[0.22em] text-slate-400 font-semibold">
        <div className="flex items-center gap-3">
          <AsteriskIcon className="w-4 h-4 text-brand-blue" />
          <span className="text-white font-extrabold">PASILLO17 ESTUDIO</span>
          <span>/</span>
          <span>PRODUCCIÓN MUSICAL</span>
        </div>
        <div className="hidden sm:flex items-center gap-6">
          <span>LA PLATA · BUENOS AIRES</span>
          <span>·</span>
          <span className="text-blue-400 font-bold">HASTA 2 PAGOS SIN INTERÉS</span>
        </div>
      </div>

      {/* Main Editorial Centerpiece */}
      <div className="max-w-7xl w-full mx-auto px-6 my-auto py-12 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          {/* Left: Bold Geometric Montserrat Display Typography */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-xs font-extrabold uppercase tracking-[0.22em] text-blue-400 mb-4 flex items-center gap-2"
            >
              <span>01</span>
              <span className="w-6 h-[1px] bg-blue-400"></span>
              <span>GRABACIÓN · MEZCLA · MASTERING · VIDEO SESIÓN</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-6xl md:text-7xl xl:text-[5.25rem] font-display font-black leading-[0.94] tracking-tighter uppercase text-[#F2F2EE]"
            >
              LLEVÁ TU MÚSICA <br />
              <span className="text-brand-blue">AL SIGUIENTE</span>{" "}
              <span className="text-[#EAEAE4]">NIVEL.</span>
            </motion.h1>
          </div>

          {/* Right: Editorial Spec Column + Circular Stamp CTA */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="lg:col-span-4 flex flex-col justify-between gap-8 lg:pl-6 lg:border-l border-white/10"
          >
            <p className="text-sm md:text-base text-slate-300 leading-relaxed font-medium">
              Un espacio pensado para trabajar tu canción con dedicación y buen
              clima. Desde la creación del beat y la grabación de voces hasta la{" "}
              <span className="text-white font-bold">
                mezcla, el mastering y el contenido visual
              </span>{" "}
              para que salgas con tu proyecto terminado.
            </p>

            {/* Circular Stamp Button + Secondary Audio Trigger */}
            <div className="flex items-center gap-6">
              <button
                onClick={() => scrollToSection("pricing")}
                className="group relative w-28 h-28 md:w-32 md:h-32 rounded-full bg-[#EAEAE4] hover:bg-brand-blue text-[#04060C] hover:text-white transition-all duration-300 flex flex-col items-center justify-center shrink-0 shadow-[0_0_40px_rgba(0,102,255,0.3)] hover:scale-105"
              >
                <span className="text-xs font-extrabold uppercase tracking-widest">
                  ver planes
                </span>
                <ArrowUpRight
                  size={18}
                  className="mt-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </button>

              <div className="flex flex-col gap-3">
                <button
                  onClick={() => scrollToSection("comparador")}
                  className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.15em] text-white hover:text-blue-400 transition-colors text-left"
                >
                  <Headphones size={16} className="text-brand-blue shrink-0" />
                  <span>ESCUCHAR ANTES / DESPUÉS →</span>
                </button>

                <button
                  onClick={() => scrollToSection("quiz")}
                  className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400 hover:text-white transition-colors text-left"
                >
                  <Sparkles size={13} className="text-blue-400 shrink-0" />
                  <span>GUÍA EN 3 PASOS PARA ELEGIR PLAN</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clean Unboxed Editorial Metrics Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14 pt-8 border-t border-white/10">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-1">
              01 / REPRODUCCIONES
            </div>
            <div className="text-2xl md:text-3xl font-display font-black text-white tracking-tighter">
              +80M{" "}
              <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
                Streams
              </span>
            </div>
          </div>

          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-1">
              02 / TRAYECTORIA
            </div>
            <div className="text-2xl md:text-3xl font-display font-black text-white tracking-tighter">
              +75{" "}
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Proyectos
              </span>
            </div>
          </div>

          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-1">
              03 / FACILIDAD DE PAGO
            </div>
            <div className="text-2xl md:text-3xl font-display font-black text-white tracking-tighter">
              2 PAGOS{" "}
              <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
                Sin Interés
              </span>
            </div>
          </div>

          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-1">
              04 / MODALIDAD
            </div>
            <div className="text-2xl md:text-3xl font-display font-black text-white tracking-tighter">
              1 A 1{" "}
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                En Cabina
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Giant Bleed Cropped Wordmark at Bottom */}
      <div className="max-w-7xl w-full mx-auto px-6 relative z-0 overflow-hidden pt-2 select-none pointer-events-none">
        <div className="flex items-center justify-between text-[11vw] xl:text-[9.5rem] font-display font-black leading-[0.8] tracking-tighter text-white/[0.05] uppercase">
          <span>PASILLO</span>
          <AsteriskIcon className="w-[6vw] h-[6vw] max-w-[75px] max-h-[75px] text-brand-blue/40 shrink-0 mx-2" />
          <span>17</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
