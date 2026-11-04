import React from "react";
import { motion } from "framer-motion";

const AsteriskMark = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M11 2h2v7.2l6.2-3.6 1 1.7L14 11l6.2 3.7-1 1.7L13 12.8V20h-2v-7.2l-6.2 3.6-1-1.7L10 11 3.8 7.3l1-1.7L11 9.2V2z" />
  </svg>
);

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative bg-[#04060C]">
      <div className="max-w-7xl mx-auto px-6 relative z-20">
        {/* Section Kicker */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-10 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
          <span>01 // SOBRE EL ESTUDIO Y FORMA DE TRABAJO</span>
          <span className="hidden sm:inline text-blue-400">
            PASILLO17 · LA PLATA
          </span>
        </div>

        {/* 3-Poster Editorial Grid Inspired by the SEKO Pinterest Reference */}
        <div className="grid lg:grid-cols-3 gap-6 items-stretch">
          {/* POSTER 1: Dark Portrait + Electric Blue Rim + Circular Badge + Giant Cropped Wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative min-h-[540px] rounded-[1.75rem] bg-[#070B14] border border-white/15 overflow-hidden flex flex-col justify-between p-7 group shadow-2xl"
          >
            {/* Dramatic Electric Blue Backdrop behind portrait */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#04060C] via-transparent to-brand-blue/30 z-10 pointer-events-none"></div>
            <img
              src="https://i.imgur.com/ijndmUm.jpeg"
              alt="Alejo (Karim ABL) - Pasillo17 Estudio"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-80 group-hover:scale-105 transition-transform duration-700"
            />

            {/* Top Asterisk */}
            <div className="relative z-20 flex items-center justify-between">
              <AsteriskMark className="w-7 h-7 text-[#F2F2EE]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/80">
                LA PLATA · AR
              </span>
            </div>

            {/* Middle Micro-Label + Floating Bone Circle Stamp */}
            <div className="relative z-20 my-auto flex items-center justify-between pt-28">
              <div className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-white leading-tight max-w-[150px]">
                PRODUCCIÓN MUSICAL <br />
                <span className="text-blue-400">DESDE LOS 13 AÑOS</span>
              </div>

              <a
                href="#portfolio"
                className="w-24 h-24 rounded-full bg-[#EAEAE4] text-[#04060C] hover:bg-brand-blue hover:text-white transition-colors flex items-center justify-center text-center text-[11px] font-extrabold uppercase tracking-wider shadow-2xl"
              >
                escuchar
              </a>
            </div>

            {/* Bottom Giant Cropped Wordmark */}
            <div className="relative z-20 -mx-7 -mb-7 pt-4 overflow-hidden select-none pointer-events-none">
              <div className="text-[4.2rem] sm:text-[4.8rem] font-display font-black leading-[0.8] tracking-tighter text-[#EAEAE4] uppercase px-5">
                KARIM
              </div>
            </div>
          </motion.div>

          {/* POSTER 2: High-Contrast Off-White / Bone Editorial Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative min-h-[540px] rounded-[1.75rem] bg-[#EAEAE4] text-[#05070E] overflow-hidden flex flex-col justify-between p-8 shadow-2xl"
          >
            {/* Top Right-Aligned Editorial Headline */}
            <div className="text-right">
              <h2 className="text-2xl sm:text-3xl font-display font-black leading-[0.95] tracking-tighter uppercase text-[#05070E]">
                PASIÓN POR EL <br />
                DETALLE Y EL <br />
                SONIDO REAL
              </h2>
              <div className="text-xl sm:text-2xl font-display font-black leading-[0.95] tracking-tighter uppercase text-brand-blue mt-1">
                EN CADA SESIÓN
              </div>
            </div>

            {/* Editorial Body Copy */}
            <div className="my-6 space-y-4 text-xs sm:text-sm text-[#1A1D24] leading-relaxed font-medium">
              <p>
                Soy Alejo, conocido en la música como{" "}
                <strong className="text-black font-extrabold">Karim ABL</strong>. Empecé a
                grabar y producir a los 13 años, aprendiendo cada día por amor a
                la música y al trabajo de estudio.
              </p>
              <p>
                Con el tiempo tuve la suerte de participar en canciones que
                superan las{" "}
                <strong className="text-black font-extrabold">
                  80 millones de reproducciones
                </strong>{" "}
                junto a artistas como Perro Primo, L-Gante, Roze y Doble P, y en
                2025 firmé como productor con{" "}
                <strong className="text-brand-blue font-extrabold">
                  Universal Music Group
                </strong>
                . Creé Pasillo17 para que cualquier artista tenga un lugar
                cómodo donde trabajar su canción de principio a fin.
              </p>
            </div>

            {/* Bottom Electric Blue Circle Stamp + Cropped Background Text */}
            <div className="relative pt-4 flex items-center justify-center">
              <div className="absolute inset-x-0 -bottom-8 text-[4.2rem] font-display font-black leading-[0.78] tracking-tighter text-black/[0.08] uppercase text-center select-none pointer-events-none">
                ESTUDIO
              </div>

              <a
                href="#pricing"
                className="relative z-10 w-28 h-28 rounded-full bg-brand-blue hover:bg-[#05070E] text-white transition-colors flex items-center justify-center text-center text-xs font-extrabold uppercase tracking-widest shadow-xl"
              >
                ver planes
              </a>
            </div>
          </motion.div>

          {/* POSTER 3: Electric Blue & Black System Stack Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative min-h-[540px] rounded-[1.75rem] bg-brand-blue text-white overflow-hidden flex flex-col justify-between p-8 shadow-2xl"
          >
            {/* Top Asterisk + Header */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <AsteriskMark className="w-7 h-7 text-white" />
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/80">
                  FLUJO DE TRABAJO
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-black leading-[0.95] tracking-tighter uppercase text-white mb-6">
                TU CANCIÓN <br />
                TRABAJADA <br />
                PASO A PASO
              </h3>

              {/* Vertical System Stack List */}
              <ul className="space-y-2.5 text-xs sm:text-sm font-semibold border-t border-white/25 pt-5">
                <li className="text-white/80 flex justify-between items-center">
                  <span>01. Idea & Beat a Medida</span>
                  <span className="text-[10px] font-bold tracking-wider">PRODUCCIÓN</span>
                </li>
                <li className="text-white font-extrabold flex justify-between items-center bg-black/25 px-3 py-2 rounded-lg -mx-2">
                  <span>02. Grabación & Guía Vocal</span>
                  <span className="text-[10px] font-bold tracking-wider">EN CABINA</span>
                </li>
                <li className="text-white/85 flex justify-between items-center">
                  <span>03. Afinación & Edición Precisa</span>
                  <span className="text-[10px] font-bold tracking-wider">MELODYNE</span>
                </li>
                <li className="text-white font-extrabold flex justify-between items-center bg-black/25 px-3 py-2 rounded-lg -mx-2">
                  <span>04. Mezcla & Mastering Final</span>
                  <span className="text-[10px] font-bold tracking-wider">24-BIT WAV</span>
                </li>
                <li className="text-white/85 flex justify-between items-center">
                  <span>05. Revisiones Junto a Vos</span>
                  <span className="text-[10px] font-bold tracking-wider">INCLUIDAS</span>
                </li>
                <li className="text-white/80 flex justify-between items-center">
                  <span>06. Video Sesión Visualizer</span>
                  <span className="text-[10px] font-bold tracking-wider">REEL / YT</span>
                </li>
              </ul>
            </div>

            {/* Bottom Giant Cropped Wordmark + Black Asterisk Stamp */}
            <div className="relative -mx-8 -mb-8 pt-8 overflow-hidden select-none pointer-events-none">
              <div className="relative flex items-center justify-center">
                <span className="text-[3.5rem] sm:text-[4rem] font-display font-black leading-[0.8] tracking-tighter text-[#EAEAE4] uppercase">
                  PASILLO17
                </span>
                <AsteriskMark className="absolute w-12 h-12 text-[#04060C]" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
