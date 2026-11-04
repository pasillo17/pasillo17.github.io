import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Settings2, Ear, Lightbulb } from "lucide-react";
import { FAQS, EQUIPMENT } from "../constants";

const icons = {
  settings: Settings2,
  ear: Ear,
  light: Lightbulb,
};

const GeometricAsterisk = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M11 2h2v20h-2V2zm8.66 4l1 1.73-17.32 10-1-1.73 17.32-10zM3.34 7.73l1-1.73 17.32 10-1 1.73-17.32-10z" />
  </svg>
);

const FAQEquipment: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(1);

  const toggleFaq = (id: number) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <section className="py-28 bg-[#04060C] overflow-hidden relative border-t border-white/10">
      {/* Background FX */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-brand-blue/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6">
        {/* PART 1: WHY PASILLO17 STUDIO POSTER GRID */}
        <div className="mb-28 pb-20 border-b border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-8 border-b border-white/10 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <GeometricAsterisk className="w-5 h-5 text-brand-blue" />
                <span className="text-[11px] font-bold tracking-[0.25em] text-blue-400 uppercase">
                  06 / EXPERIENCIA EN CABINA
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-poster font-black text-[#EAEAE4] tracking-tighter uppercase leading-[0.95]">
                POR QUÉ GRABAR EN{" "}
                <span className="text-brand-blue">PASILLO17</span>
              </h2>
            </div>
            <p className="text-slate-400 max-w-md text-sm md:text-base font-medium leading-relaxed">
              Un espacio pensado para que te sientas cómodo creando y logremos
              el mejor resultado en cada sesión.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-7 items-stretch">
            {/* Left 6 Cols: 3 Stacked Editorial Cards (Dark, Bone, Electric Blue) */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-5">
              {EQUIPMENT.map((item, i) => {
                const Icon = icons[item.icon];
                const isBone = i === 1;
                const isBlue = i === 2;

                const cardClass = isBone
                  ? "bg-[#EAEAE4] text-[#04060C] border-white/20"
                  : isBlue
                  ? "bg-[#0066FF] text-white border-brand-blue"
                  : "bg-[#080D1A] text-[#EAEAE4] border-white/15";

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className={`rounded-[1.5rem] border p-6 md:p-7 relative overflow-hidden shadow-xl ${cardClass}`}
                  >
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <span
                        className={`text-xs font-poster font-black tracking-widest ${
                          isBone
                            ? "text-brand-blue"
                            : isBlue
                            ? "text-[#04060C]"
                            : "text-blue-400"
                        }`}
                      >
                        0{i + 1} / ESTUDIO
                      </span>
                      <Icon
                        size={20}
                        className={
                          isBone
                            ? "text-[#04060C]"
                            : isBlue
                            ? "text-white"
                            : "text-brand-blue"
                        }
                      />
                    </div>
                    <h4
                      className={`text-xl md:text-2xl font-poster font-black uppercase tracking-tighter leading-tight mb-2 ${
                        isBone ? "text-[#04060C]" : "text-white"
                      }`}
                    >
                      {item.title}
                    </h4>
                    <p
                      className={`text-sm font-medium leading-relaxed ${
                        isBone
                          ? "text-[#04060C]/80"
                          : isBlue
                          ? "text-white/90"
                          : "text-slate-400"
                      }`}
                    >
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Right 6 Cols: 2 Tall Photographic Studio Posters */}
            <div className="lg:col-span-6 grid sm:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-[1.75rem] border border-white/15 bg-[#080D1A] p-5 pb-16 flex flex-col justify-between relative overflow-hidden min-h-[420px] shadow-2xl"
              >
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 pb-3 mb-4 border-b border-white/10">
                  <span>ACÚSTICA</span>
                  <GeometricAsterisk className="w-3.5 h-3.5 text-brand-blue" />
                  <span>TOMA VOCAL</span>
                </div>
                <div className="relative flex-grow rounded-xl overflow-hidden mb-4">
                  <img
                    src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=1200&auto=format&fit=crop"
                    alt="Cabina de Grabación Pasillo17"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04060C]/80 via-transparent to-transparent" />
                </div>
                <div className="relative z-10">
                  <span className="text-[10px] font-black uppercase tracking-widest text-blue-400 block mb-1">
                    PASILLO 17 · LA PLATA
                  </span>
                  <h4 className="text-xl md:text-2xl font-poster font-black text-[#EAEAE4] uppercase tracking-tighter leading-none">
                    CABINA VOCAL PRO
                  </h4>
                </div>
                <div className="absolute -bottom-4 left-3 right-3 font-poster font-black text-[3.5rem] leading-[0.78] text-white/[0.05] uppercase tracking-tighter select-none pointer-events-none whitespace-nowrap">
                  CABINA
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.12 }}
                className="rounded-[1.75rem] border border-brand-blue/40 bg-[#080D1A] p-5 pb-16 flex flex-col justify-between relative overflow-hidden min-h-[420px] shadow-2xl"
              >
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 pb-3 mb-4 border-b border-white/10">
                  <span>VISUALIZER</span>
                  <GeometricAsterisk className="w-3.5 h-3.5 text-brand-blue" />
                  <span>CONTROL ROOM</span>
                </div>
                <div className="relative flex-grow rounded-xl overflow-hidden mb-4">
                  <img
                    src="https://i.imgur.com/3hQmV8y.jpeg"
                    alt="Control Room Pasillo17"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04060C]/80 via-transparent to-transparent" />
                </div>
                <div className="relative z-10">
                  <span className="text-[10px] font-black uppercase tracking-widest text-blue-400 block mb-1">
                    ILUMINACIÓN & CÁMARA
                  </span>
                  <h4 className="text-xl md:text-2xl font-poster font-black text-[#EAEAE4] uppercase tracking-tighter leading-none">
                    SET VISUALIZER LED
                  </h4>
                </div>
                <div className="absolute -bottom-4 left-3 right-3 font-poster font-black text-[3.5rem] leading-[0.78] text-brand-blue/[0.08] uppercase tracking-tighter select-none pointer-events-none whitespace-nowrap">
                  VISUAL
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* PART 2: EDITORIAL FAQ ACCORDION */}
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <GeometricAsterisk className="w-5 h-5 text-brand-blue" />
                <span className="text-[11px] font-bold tracking-[0.25em] text-blue-400 uppercase">
                  07 / RESOLVÉ TUS DUDAS ANTES DE RESERVAR
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-poster font-black text-[#EAEAE4] tracking-tighter uppercase leading-[0.95]">
                PREGUNTAS <span className="text-brand-blue">FRECUENTES</span>
              </h2>
            </div>
          </div>

          <div className="space-y-4 relative z-10">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === faq.id;
              return (
                <motion.div
                  key={faq.id}
                  className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? "bg-[#EAEAE4] text-[#04060C] border-[#EAEAE4] shadow-xl"
                      : "bg-[#080D1A] text-[#EAEAE4] border-white/15 hover:border-brand-blue/50"
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="flex justify-between items-center w-full p-6 text-left font-bold transition-colors gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-poster text-xl font-black leading-none ${
                          isOpen ? "text-brand-blue" : "text-blue-400"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-base md:text-lg font-bold">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`shrink-0 transition-transform duration-300 ${
                        isOpen
                          ? "rotate-180 text-brand-blue"
                          : "text-slate-400"
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-[#04060C]/85 text-sm md:text-base font-medium leading-relaxed border-t border-[#04060C]/15 pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQEquipment;
