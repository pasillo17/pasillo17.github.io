import React from "react";
import {
  FileAudio,
  Mic2,
  SlidersHorizontal,
  Sparkles,
  AudioWaveform,
  Music2,
  Layers,
  Headphones,
  CheckCircle2,
} from "lucide-react";

const STEPS = [
  {
    number: "01",
    icon: FileAudio,
    title: "Traés tu idea o pista",
    description:
      "Podés venir con un beat listo, una referencia de YouTube o solo una letra grabada en notas de voz. Arrancamos desde donde estés, sin presión.",
  },
  {
    number: "02",
    icon: Mic2,
    title: "Grabamos sin apuros y con guía",
    description:
      "Probamos tomas tranquilos y te acompañamos en cabina con sugerencias de melodías, tiempos y coros hasta que te convenza cómo suena.",
  },
  {
    number: "03",
    icon: SlidersHorizontal,
    title: "Mezcla, mastering y ajustes",
    description:
      "Trabajamos cada pista al detalle, te mandamos la versión para que la escuches tranquilo en tu casa y pulimos lo que haga falta antes de cerrar.",
  },
];

const INCLUDED_MODULES = [
  {
    icon: Mic2,
    tag: "En cabina",
    title: "Dirección Vocal",
    description:
      "Acompañamiento toma por toma para encontrar tu mejor interpretación, energía y cadencia frente al micrófono.",
  },
  {
    icon: Sparkles,
    tag: "Precisión",
    title: "Afinación Natural",
    description:
      "Corrección detallada con Melodyne y Auto-Tune cuidando que tu voz suene firme, afinada y sin perder tu identidad.",
  },
  {
    icon: Music2,
    tag: "Plan Estándar",
    title: "Beats Personalizados",
    description:
      "Instrumentales armadas desde cero a la medida de tu estilo y referencia, con opción de exclusividad real.",
  },
  {
    icon: Layers,
    tag: "Producción",
    title: "Arreglos y Coros",
    description:
      "Dobles, ad-libs, cortes de pista y detalles musicales que levantan el estribillo y hacen que el tema enganche.",
  },
  {
    icon: AudioWaveform,
    tag: "Balance",
    title: "Mezcla por Pistas",
    description:
      "Ecualización, compresión y efectos para que la voz corte bien adelante y el bajo pegue limpio en cualquier parlante.",
  },
  {
    icon: Headphones,
    tag: "Entrega final",
    title: "Mastering para Plataformas",
    description:
      "Volumen competitivo y claridad profesional en WAV y MP3, listo para subir a Spotify, YouTube y redes.",
  },
];

const ProcessSteps: React.FC = () => {
  return (
    <>
      {/* BLOCK 2 — Soft Grey (#EEF2F7): 3 Steps ("De la idea al tema listo, en tres pasos") */}
      <section
        id="proceso"
        className="py-16 sm:py-20 md:py-24 bg-[#EEF2F7] text-[#0B0D14] border-y border-[#0B0D14]/8"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-9 sm:mb-12">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0066FF]">
              02 · Cómo trabajamos
            </p>
            <h2 className="mt-1.5 font-black italic text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.02] text-balance">
              De la idea al tema listo, en tres pasos
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#424756] font-medium leading-relaxed">
              Si nunca grabaste en un estudio, no pasa nada: el proceso es simple,
              ordenado y pensado para que disfrutes hacer tu música.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {STEPS.map(({ number, icon: Icon, title, description }) => (
              <div
                key={number}
                className="rounded-[26px] bg-white border border-[#0B0D14]/8 p-6 sm:p-7 shadow-[0_18px_36px_-24px_rgba(11,13,20,0.22)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="font-black italic text-4xl sm:text-[42px] leading-none tracking-[-0.04em] text-[#0066FF]">
                      {number}
                    </span>
                    <span className="w-11 h-11 rounded-2xl bg-[#EEF2F7] text-[#0066FF] flex items-center justify-center">
                      <Icon size={20} />
                    </span>
                  </div>

                  <h3 className="font-black italic text-xl sm:text-[22px] tracking-[-0.02em] leading-snug text-[#0B0D14]">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] text-[#424756] font-medium leading-relaxed">
                    {description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#0B0D14]/8 flex items-center gap-2 text-xs font-extrabold text-[#0066FF]">
                  <CheckCircle2 size={15} />
                  <span>Sin apuros ni complicaciones</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK 3 — Full-Bleed Electric Blue (#0066FF): VoxGod Brand-Colored Value Section */}
      <section
        id="incluye"
        className="relative py-16 sm:py-20 md:py-24 bg-[#0066FF] text-white overflow-hidden"
      >
        {/* Subtle Radial Depth Highlights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full opacity-35 blur-[110px]"
          style={{
            background: "radial-gradient(circle, #60A5FA 0%, transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -right-20 w-[440px] h-[440px] rounded-full opacity-45 blur-[110px]"
          style={{
            background: "radial-gradient(circle, #003CB3 0%, transparent 70%)",
          }}
        />

        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9 sm:mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-white/85">
                03 · Qué incluye cada producción
              </p>
              <h2 className="mt-1.5 font-black italic text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.02] text-white text-balance">
                Todo lo que hacemos por tu canción
              </h2>
            </div>

            <p className="text-sm sm:text-base text-white/90 font-medium leading-relaxed max-w-md">
              No es solo prender un micrófono: cada tema pasa por etapas reales
              de dirección, edición, mezcla y mastering para competir afuera.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {INCLUDED_MODULES.map(({ icon: Icon, tag, title, description }) => (
              <div
                key={title}
                className="rounded-[24px] bg-[#0B0D14] text-white border border-white/15 p-6 shadow-[0_22px_44px_-22px_rgba(4,12,38,0.68)] hover:-translate-y-0.5 transition-transform"
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="w-11 h-11 rounded-2xl bg-[#0066FF] text-white flex items-center justify-center shadow-[0_10px_22px_-6px_rgba(0,102,255,0.75)]">
                    <Icon size={20} />
                  </span>
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#60A5FA]">
                    {tag}
                  </span>
                </div>

                <h3 className="font-black italic text-lg sm:text-xl tracking-[-0.02em] text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-white/78 font-medium leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ProcessSteps;
