import React from "react";
import { ArrowUpRight, Disc3, Quote } from "lucide-react";
import { Link } from "react-router-dom";
import { ARTISTS, RELEASES, TESTIMONIALS, SERVICE_IMAGES } from "../constants";

const Portfolio: React.FC = () => {
  const rowOneItems = [...ARTISTS, ...ARTISTS, ...ARTISTS];
  const rowTwoItems = [...RELEASES, ...RELEASES];

  return (
    <section
      id="trabajos"
      className="py-20 md:py-28 bg-[#F5F4F0] dark:bg-[#06070B] text-[#0A0B0F] dark:text-[#F5F4F0] border-b border-[#0A0B0F]/10 dark:border-white/10 transition-colors overflow-hidden"
    >
      {/* Header Container */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-12 md:mb-14">
        <div className="grid lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#0066FF] dark:text-[#4D94FF] mb-3">
              (05) — Artistas y Lanzamientos
            </div>
            <h2 className="font-black text-3xl sm:text-5xl md:text-[3.4rem] leading-[0.98] tracking-[-0.035em] text-balance">
              Canciones que ya están sonando.
            </h2>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <Link
              to="/trabajos"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0A0B0F] dark:bg-[#F5F4F0] hover:bg-[#0066FF] dark:hover:bg-[#0066FF] text-white dark:text-[#0A0B0F] dark:hover:text-white font-bold text-xs uppercase tracking-[0.14em] transition-colors"
            >
              <Disc3 size={16} />
              <span>Abrir reproductor completo</span>
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>

      {/* Dual-Row Marquee (bemanagement signature rhythm) */}
      <div className="marquee-wrapper space-y-4 mb-16 md:mb-20">
        {/* Row 1: Artists & Credits */}
        <div className="overflow-hidden">
          <div className="animate-marquee-left flex items-center gap-4 pr-4">
            {rowOneItems.map((artist, idx) => (
              <div
                key={`artist-${artist.id}-${idx}`}
                className="flex items-center gap-4 px-4 py-3 rounded-2xl bg-white dark:bg-[#0E1118] border border-[#0A0B0F]/10 dark:border-white/10 min-w-[270px] sm:min-w-[300px] shrink-0"
              >
                <img
                  src={artist.image}
                  alt={artist.name}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = SERVICE_IMAGES.basic;
                  }}
                  className="w-12 h-12 rounded-xl object-cover shrink-0 bg-[#0A0B0F]"
                />
                <div className="min-w-0">
                  <div className="font-black text-sm tracking-tight truncate">
                    {artist.name}
                  </div>
                  <div className="text-[11px] font-semibold text-[#0066FF] dark:text-[#60A5FA] truncate">
                    {artist.streams || artist.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Releases */}
        <div className="overflow-hidden">
          <div className="animate-marquee-right flex items-center gap-4 pr-4">
            {rowTwoItems.map((rel, idx) => (
              <Link
                key={`rel-${rel.id}-${idx}`}
                to="/trabajos"
                className="group flex items-center gap-3.5 px-4 py-3 rounded-2xl bg-white/80 dark:bg-[#0E1118]/80 hover:bg-[#0066FF] hover:text-white border border-[#0A0B0F]/10 dark:border-white/10 hover:border-[#0066FF] min-w-[260px] sm:min-w-[310px] shrink-0 transition-colors"
              >
                <img
                  src={rel.image}
                  alt={rel.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = SERVICE_IMAGES.standard;
                  }}
                  className="w-11 h-11 rounded-lg object-cover shrink-0 bg-[#0A0B0F]"
                />
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-xs uppercase tracking-[0.04em] truncate">
                    {rel.title}
                  </div>
                  <div className="text-[11px] opacity-65 group-hover:opacity-90 truncate">
                    {rel.artist}
                  </div>
                </div>
                <ArrowUpRight
                  size={15}
                  className="opacity-45 group-hover:opacity-100 shrink-0"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Artists Cards + Real Client Testimonials */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* 4 Core Artists Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-16 md:mb-20">
          {ARTISTS.map((artist) => (
            <div
              key={artist.id}
              className="group rounded-3xl overflow-hidden bg-white dark:bg-[#0E1118] border border-[#0A0B0F]/10 dark:border-white/10 flex flex-col"
            >
              <div className="aspect-square overflow-hidden bg-[#0A0B0F]">
                <img
                  src={artist.image}
                  alt={artist.name}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = SERVICE_IMAGES.basic;
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="font-black text-base sm:text-lg tracking-tight">
                    {artist.name}
                  </div>
                  <div className="text-xs text-[#0A0B0F]/60 dark:text-[#F5F4F0]/60 mt-0.5">
                    {artist.highlight}
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-[#0A0B0F]/10 dark:border-white/10 text-[11px] font-bold text-[#0066FF] dark:text-[#60A5FA]">
                  {artist.streams}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8 pt-10 border-t border-[#0A0B0F]/10 dark:border-white/10">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#0066FF] dark:text-[#4D94FF] mb-1.5">
              Artistas que pasaron por el estudio
            </div>
            <h3 className="font-black text-2xl sm:text-3xl tracking-[-0.03em]">
              Cómo se vive grabar en Pasillo17.
            </h3>
          </div>
        </div>

        {/* 3-Column Editorial Testimonials */}
        <div className="grid md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl bg-white dark:bg-[#0E1118] border border-[#0A0B0F]/10 dark:border-white/10 p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <Quote size={20} className="text-[#0066FF] mb-4 opacity-80" />
                <p className="text-sm leading-relaxed text-[#0A0B0F]/80 dark:text-[#F5F4F0]/80 font-medium">
                  “{item.quote}”
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#0A0B0F]/10 dark:border-white/10 flex items-center gap-3.5">
                <img
                  src={item.avatar}
                  alt={item.artist}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = SERVICE_IMAGES.basic;
                  }}
                  className="w-10 h-10 rounded-full object-cover bg-[#0A0B0F] shrink-0"
                />
                <div className="min-w-0">
                  <div className="font-black text-sm tracking-tight truncate">
                    {item.artist}
                  </div>
                  <div className="text-[11px] text-[#0A0B0F]/55 dark:text-[#F5F4F0]/55 truncate">
                    {item.track} · {item.planUsed}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
