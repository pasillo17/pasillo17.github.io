import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { EQUIPMENT, SERVICE_IMAGES, ALEJO_PHOTO } from "../constants";

const About: React.FC = () => {
  const [portraitSrc, setPortraitSrc] = useState(ALEJO_PHOTO);

  return (
    <section
      id="nosotros"
      className="py-16 sm:py-20 md:py-24 bg-[#FFFFFF] text-[#0B0D14]"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-9 lg:gap-14 items-center">
          {/* Left Copy */}
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0066FF]">
              04 · Quién está detrás
            </p>
            <h2 className="mt-1.5 font-black italic text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.02] text-[#0B0D14]">
              Hecho en La Plata
            </h2>

            <div className="mt-5 space-y-4 text-sm sm:text-base text-[#424756] font-medium leading-relaxed">
              <p>
                Soy Alejo (
                <strong className="text-[#0B0D14] font-extrabold">Karim ABL</strong>).
                Arranqué haciendo beats a los 13 años y con el tiempo tuve la
                posibilidad de trabajar y compartir estudio con artistas como{" "}
                <strong className="text-[#0B0D14] font-extrabold">
                  Perro Primo, L-Gante, Doble P y Roze
                </strong>
                , además de firmar con{" "}
                <strong className="text-[#0B0D14] font-extrabold">
                  Universal Music Group
                </strong>{" "}
                en 2025.
              </p>
              <p>
                Armé Pasillo17 con una idea simple: que vengas tranquilo —sea tu
                primera vez frente a un micrófono o ya tengas temas afuera— y
                trabajemos tu canción sin apuros ni poses.
              </p>
            </div>

            {/* Studio Portrait Card */}
            <div className="mt-6 flex items-center gap-4 p-3.5 rounded-[22px] bg-[#F5F8FC] border border-[#0B0D14]/10 max-w-md">
              <img
                src={portraitSrc}
                alt="Alejo Karim ABL en Pasillo17 Estudio"
                referrerPolicy="no-referrer"
                onError={() => setPortraitSrc(SERVICE_IMAGES.standard)}
                className="w-16 h-16 rounded-2xl object-cover shrink-0 bg-[#0B0D14]"
              />
              <div>
                <div className="font-black italic text-base text-[#0B0D14] leading-tight">
                  Alejo — Karim ABL
                </div>
                <div className="text-xs font-semibold text-[#424756] mt-0.5">
                  Productor en Pasillo17 · Sesiones presenciales y mezcla online
                </div>
              </div>
            </div>

            <a
              href="https://www.instagram.com/pasillo17.estudio/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0B0D14] hover:bg-[#0066FF] text-white font-extrabold text-sm transition-colors group"
            >
              <span>Seguinos en Instagram</span>
              <span className="opacity-70 font-semibold hidden sm:inline group-hover:opacity-100">
                @pasillo17.estudio
              </span>
              <ArrowUpRight size={16} />
            </a>
          </div>

          {/* Right: 3 Clean Studio Space Pillars on White */}
          <ul className="space-y-3.5 sm:space-y-4 m-0 p-0 list-none">
            {EQUIPMENT.map((item, idx) => (
              <li
                key={item.id}
                className="rounded-[24px] bg-[#F5F8FC] border border-[#0B0D14]/10 hover:border-[#0066FF]/45 p-5 sm:p-7 transition-colors"
              >
                <div className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0066FF] mb-1.5">
                  0{idx + 1} · En el estudio
                </div>
                <h3 className="font-black italic text-lg sm:text-xl tracking-[-0.02em] text-[#0B0D14] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#424756] font-medium leading-relaxed">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
