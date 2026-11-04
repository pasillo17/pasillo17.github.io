import React from "react";
import { motion } from "framer-motion";
import { Play, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { ARTISTS, RELEASES, TESTIMONIALS } from "../constants";

const GeometricAsterisk = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M11 2h2v20h-2V2zm8.66 4l1 1.73-17.32 10-1-1.73 17.32-10zM3.34 7.73l1-1.73 17.32 10-1 1.73-17.32-10z" />
  </svg>
);

const Portfolio: React.FC = () => {
  const carouselReleases = [...RELEASES, ...RELEASES, ...RELEASES];

  return (
    <section
      id="portfolio"
      className="relative py-28 bg-[#04060C] overflow-hidden border-t border-white/10"
    >
      {/* Background Electric Blue Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-brand-blue/10 rounded-full blur-[140px] pointer-events-none" />

      {/* PART 1: ARTIST POSTER GRID */}
      <div className="max-w-7xl mx-auto px-6 relative z-20 mb-28">
        {/* Section Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-8 border-b border-white/10 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <GeometricAsterisk className="w-5 h-5 text-brand-blue" />
              <span className="text-[11px] font-bold tracking-[0.25em] text-blue-400 uppercase">
                02 / TRAYECTORIA & CRÉDITOS
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-poster font-black text-[#EAEAE4] uppercase tracking-tighter leading-[0.95]">
              ARTISTAS CON LOS QUE{" "}
              <span className="text-brand-blue">TRABAJÉ</span>
            </h2>
          </div>
          <p className="text-slate-400 max-w-md text-sm md:text-base font-medium leading-relaxed">
            Algunos de los artistas con los que tuve la oportunidad de compartir
            sesiones y producciones.
          </p>
        </div>

        {/* 4-Poster Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ARTISTS.map((artist, i) => {
            const isBone = i === 1;
            const isBlue = i === 2;

            const cardBg = isBone
              ? "bg-[#EAEAE4] text-[#04060C] border-white/20"
              : isBlue
              ? "bg-[#0066FF] text-white border-brand-blue"
              : "bg-[#080D1A] text-[#EAEAE4] border-white/15 hover:border-brand-blue/60";

            const watermarkColor = isBone
              ? "text-[#04060C]/[0.07]"
              : isBlue
              ? "text-[#04060C]/20"
              : "text-white/[0.05]";

            return (
              <motion.div
                key={artist.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`relative rounded-[1.75rem] border p-6 pb-16 flex flex-col justify-between overflow-hidden group min-h-[410px] transition-all duration-300 shadow-2xl ${cardBg}`}
              >
                {/* Top Poster Spec Row */}
                <div
                  className={`flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] pb-4 mb-5 border-b ${
                    isBone
                      ? "border-[#04060C]/15 text-[#04060C]/70"
                      : isBlue
                      ? "border-white/25 text-white/80"
                      : "border-white/10 text-slate-400"
                  }`}
                >
                  <span>0{i + 1} / CRÉDITO</span>
                  <GeometricAsterisk
                    className={`w-3.5 h-3.5 ${
                      isBone
                        ? "text-brand-blue"
                        : isBlue
                        ? "text-[#04060C]"
                        : "text-brand-blue"
                    }`}
                  />
                  <span>{artist.streams || "ARTISTA"}</span>
                </div>

                {/* Artist Portrait Frame */}
                <div className="relative mb-6 overflow-hidden rounded-2xl aspect-[4/3] border border-black/10 bg-[#04060C]">
                  <img
                    src={artist.image}
                    alt={artist.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04060C]/70 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-[#04060C]/85 text-[#EAEAE4] text-[10px] font-bold uppercase tracking-widest border border-white/15">
                    {artist.role || "Sesión"}
                  </span>
                </div>

                {/* Editorial Title & Highlight */}
                <div className="relative z-10">
                  <h3
                    className={`text-2xl font-poster font-black uppercase tracking-tighter leading-tight mb-2 ${
                      isBone ? "text-[#04060C]" : "text-white"
                    }`}
                  >
                    {artist.name}
                  </h3>
                  {artist.highlight && (
                    <p
                      className={`text-xs font-medium leading-relaxed ${
                        isBone
                          ? "text-[#04060C]/75"
                          : isBlue
                          ? "text-white/90"
                          : "text-slate-400"
                      }`}
                    >
                      {artist.highlight}
                    </p>
                  )}
                </div>

                {/* Giant Cropped Bottom Wordmark */}
                <div
                  className={`absolute -bottom-4 left-3 right-3 font-poster font-black text-[3.4rem] leading-[0.78] uppercase tracking-tighter select-none pointer-events-none whitespace-nowrap overflow-hidden ${watermarkColor}`}
                >
                  {artist.name}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* PART 2: LATEST RELEASES MARQUEE */}
      <div className="relative z-20 mb-28 pt-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <GeometricAsterisk className="w-5 h-5 text-brand-blue" />
              <span className="text-[11px] font-bold tracking-[0.25em] text-blue-400 uppercase">
                CATÁLOGO DE LANZAMIENTOS · 20 — 26
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-poster font-black text-[#EAEAE4] tracking-tighter uppercase leading-[0.95] mb-2">
              ÚLTIMOS <span className="text-brand-blue">LANZAMIENTOS</span>
            </h2>
            <p className="text-slate-400 font-medium text-sm md:text-base">
              Algunas de las canciones trabajadas recientemente en el estudio.
            </p>
          </div>

          {/* Circular Editorial Stamp Button to /trabajos */}
          <Link
            to="/trabajos"
            className="shrink-0 w-28 h-28 md:w-32 md:h-32 rounded-full bg-[#EAEAE4] hover:bg-brand-blue text-[#04060C] hover:text-white flex flex-col items-center justify-center gap-0.5 transition-all duration-300 shadow-2xl group hover:scale-105"
          >
            <span className="text-[11px] font-bold tracking-tight lowercase">
              escuchar
            </span>
            <span className="text-xs font-black tracking-wider uppercase flex items-center gap-0.5">
              playlist <ArrowUpRight size={13} />
            </span>
          </Link>
        </div>

        {/* MARQUEE CONTAINER */}
        <div className="relative w-full overflow-hidden py-10">
          <div className="absolute top-0 bottom-0 left-0 w-12 md:w-32 bg-gradient-to-r from-[#04060C] to-transparent z-20 pointer-events-none"></div>
          <div className="absolute top-0 bottom-0 right-0 w-12 md:w-32 bg-gradient-to-l from-[#04060C] to-transparent z-20 pointer-events-none"></div>

          <motion.div
            className="flex gap-7 px-6"
            animate={{ x: ["0%", "-33.33%"] }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 55,
            }}
            whileHover={{ animationPlayState: "paused" }}
            style={{ width: "fit-content" }}
          >
            {carouselReleases.map((release, i) => {
              const isNika = release.title === "NIKA";

              return (
                <a
                  key={`${release.id}-${i}`}
                  href={release.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex-shrink-0 w-[290px] md:w-[340px] rounded-[1.5rem] bg-[#080D1A] border border-white/15 hover:border-brand-blue p-4 flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 shadow-2xl overflow-hidden"
                >
                  {/* Top Technical Bar on Sleeve */}
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 pb-3 mb-3 border-b border-white/10">
                    <span className="text-blue-400">
                      {release.streams || "SINGLE"}
                    </span>
                    <GeometricAsterisk className="w-3 h-3 text-brand-blue" />
                    <span>PASILLO 17</span>
                  </div>

                  {/* Cover Artwork */}
                  <div className="relative w-full aspect-square rounded-xl overflow-hidden mb-4 bg-[#04060C]">
                    <img
                      src={release.image}
                      alt={release.title}
                      className={`w-full h-full object-cover transition-transform duration-700 opacity-90 group-hover:opacity-100 ${
                        isNika
                          ? "scale-125 group-hover:scale-[1.35]"
                          : "group-hover:scale-105"
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#04060C]/80 via-transparent to-transparent" />

                    {/* Floating Circular Play Stamp */}
                    <div className="absolute bottom-3 right-3 w-12 h-12 rounded-full bg-brand-blue text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                      <Play size={16} className="fill-white ml-0.5" />
                    </div>
                  </div>

                  {/* Release Info */}
                  <div className="relative z-10">
                    <div className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.18em] mb-1 truncate">
                      {release.artist}
                    </div>
                    <h3 className="text-xl font-poster font-black text-[#EAEAE4] uppercase tracking-tighter leading-tight truncate">
                      {release.title}
                    </h3>
                  </div>
                </a>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* PART 3: CLIENT TESTIMONIALS IN 3-POSTER SWISS GRID */}
      <div className="max-w-7xl mx-auto px-6 relative z-20 pt-16 border-t border-white/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <GeometricAsterisk className="w-5 h-5 text-brand-blue" />
              <span className="text-[11px] font-bold tracking-[0.25em] text-blue-400 uppercase">
                EXPERIENCIAS EN CABINA
              </span>
            </div>
            <h3 className="text-3xl sm:text-5xl font-poster font-black text-[#EAEAE4] uppercase tracking-tighter leading-[0.95]">
              LO QUE DICEN LOS QUE{" "}
              <span className="text-brand-blue">GRABAN EN EL ESTUDIO</span>
            </h3>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => {
            const isMiddleBone = idx === 1;
            const isLastBlue = idx === 2;

            const posterStyle = isMiddleBone
              ? "bg-[#EAEAE4] text-[#04060C] border-white/20"
              : isLastBlue
              ? "bg-[#0066FF] text-white border-brand-blue"
              : "bg-[#080D1A] text-[#EAEAE4] border-white/15";

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`relative rounded-[1.75rem] border p-7 pb-16 flex flex-col justify-between overflow-hidden shadow-2xl ${posterStyle}`}
              >
                <div>
                  <div
                    className={`flex items-center justify-between gap-2 pb-4 mb-6 border-b text-[10px] font-bold uppercase tracking-[0.18em] ${
                      isMiddleBone
                        ? "border-[#04060C]/15 text-[#04060C]/70"
                        : isLastBlue
                        ? "border-white/25 text-white/85"
                        : "border-white/10 text-blue-400"
                    }`}
                  >
                    <span>0{idx + 1} / {item.metric}</span>
                    <GeometricAsterisk
                      className={`w-3.5 h-3.5 ${
                        isMiddleBone
                          ? "text-brand-blue"
                          : isLastBlue
                          ? "text-[#04060C]"
                          : "text-brand-blue"
                      }`}
                    />
                    <span>{item.planUsed}</span>
                  </div>

                  <p
                    className={`text-sm sm:text-base leading-relaxed mb-8 font-medium ${
                      isMiddleBone
                        ? "text-[#04060C]/90"
                        : isLastBlue
                        ? "text-white"
                        : "text-slate-300"
                    }`}
                  >
                    "{item.quote}"
                  </p>
                </div>

                <div
                  className={`relative z-10 flex items-center gap-3.5 pt-4 border-t ${
                    isMiddleBone
                      ? "border-[#04060C]/15"
                      : isLastBlue
                      ? "border-white/25"
                      : "border-white/10"
                  }`}
                >
                  <img
                    src={item.avatar}
                    alt={item.artist}
                    className="w-12 h-12 rounded-full object-cover border-2 border-brand-blue"
                  />
                  <div>
                    <div
                      className={`text-base font-poster font-black uppercase tracking-tight flex items-center gap-1.5 leading-none ${
                        isMiddleBone ? "text-[#04060C]" : "text-white"
                      }`}
                    >
                      {item.artist}
                      <CheckCircle2
                        size={14}
                        className={
                          isLastBlue ? "text-[#04060C]" : "text-brand-blue"
                        }
                      />
                    </div>
                    <div
                      className={`text-xs mt-1 font-medium ${
                        isMiddleBone
                          ? "text-[#04060C]/70"
                          : isLastBlue
                          ? "text-white/80"
                          : "text-slate-400"
                      }`}
                    >
                      {item.track}
                    </div>
                  </div>
                </div>

                {/* Giant Cropped Bottom Wordmark */}
                <div
                  className={`absolute -bottom-4 left-3 right-3 font-poster font-black text-[3.4rem] leading-[0.78] uppercase tracking-tighter select-none pointer-events-none whitespace-nowrap overflow-hidden ${
                    isMiddleBone
                      ? "text-[#04060C]/[0.06]"
                      : isLastBlue
                      ? "text-[#04060C]/15"
                      : "text-white/[0.04]"
                  }`}
                >
                  {item.artist}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
