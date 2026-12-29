import React, { useEffect, useRef, useState, useMemo } from "react";
import {
  Play,
  Pause,
  SkipForward,
  ArrowDown,
  Mic2,
  Sliders,
  Disc3,
  CreditCard,
} from "lucide-react";
import { RELEASES, SERVICE_IMAGES, PASILLO17_LOGO } from "../constants";

const HERO_TRACK_IDS = [6, 3, 9]; // NIKA, SPONSOR, PERDIDO EN ALCOHOL

const GUARANTEES = [
  { icon: Mic2, label: "Te guiamos en cada toma" },
  { icon: Sliders, label: "Revisiones incluidas" },
  { icon: Disc3, label: "Entrega en WAV y MP3" },
  { icon: CreditCard, label: "2 pagos sin interés en Estándar" },
];

const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const emblemRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [logoFailed, setLogoFailed] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const heroTracks = useMemo(() => {
    const picked = HERO_TRACK_IDS.map((id) => RELEASES.find((r) => r.id === id)).filter(
      (r): r is NonNullable<typeof r> => Boolean(r && r.audio)
    );
    return picked.length > 0 ? picked : RELEASES.slice(0, 3);
  }, []);

  const currentTrack = heroTracks[trackIndex];

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let cx = 0;
    let cy = 0;
    let rafId = 0;

    const measure = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      const sRect = section.getBoundingClientRect();
      width = sRect.width;
      height = sRect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      if (emblemRef.current) {
        const eRect = emblemRef.current.getBoundingClientRect();
        cx = eRect.left - sRect.left + eRect.width / 2;
        cy = eRect.top - sRect.top + eRect.height / 2;
      } else {
        cx = width * 0.5;
        cy = height * 0.55;
      }
    };

    const draw = (tSec: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const baseRadius = Math.min(width, height) * 0.28;
      for (let ring = 0; ring < 3; ring++) {
        const radius = baseRadius + ring * 28;
        const speed = (ring % 2 === 0 ? 1 : -1) * (0.05 + ring * 0.02);
        ctx.lineWidth = 2.2 - ring * 0.55;
        ctx.strokeStyle = `rgba(96, 165, 250, ${0.24 - ring * 0.06})`;
        ctx.lineCap = "round";

        for (let seg = 0; seg < 3; seg++) {
          const startAngle = tSec * speed + (Math.PI * 2 * seg) / 3;
          const arcLen = 0.85 + ring * 0.14;
          ctx.beginPath();
          ctx.arc(cx, cy, radius, startAngle, startAngle + arcLen);
          ctx.stroke();
        }
      }
    };

    measure();
    window.addEventListener("resize", measure);

    if (reducedMotion) {
      draw(0.4);
    } else {
      const start = performance.now();
      const loop = (now: number) => {
        draw((now - start) / 1000);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener("resize", measure);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const audioEl = audioRef.current;
    if (!audioEl) return;
    if (isPlaying) {
      audioEl.play().catch(() => setIsPlaying(false));
    }
  }, [trackIndex]);

  useEffect(() => {
    const onOtherAudioPlay = () => {
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
    };
    window.addEventListener("pasillo17-stop-hero-audio", onOtherAudioPlay);
    return () => window.removeEventListener("pasillo17-stop-hero-audio", onOtherAudioPlay);
  }, []);

  const togglePlay = async () => {
    const audioEl = audioRef.current;
    if (!audioEl) return;

    if (isPlaying) {
      audioEl.pause();
      setIsPlaying(false);
    } else {
      window.dispatchEvent(new CustomEvent("pasillo17-stop-showcase-audio"));
      try {
        await audioEl.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleNextTrack = (e: React.MouseEvent) => {
    e.stopPropagation();
    setTrackIndex((prev) => (prev + 1) % heroTracks.length);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div id="inicio">
      <audio
        ref={audioRef}
        src={currentTrack.audio}
        preload="metadata"
        onEnded={() => setTrackIndex((prev) => (prev + 1) % heroTracks.length)}
      />

      {/* Dramatic Dark VoxGod-Style Hero with Electric Blue Radial Halo (ZERO prices upfront) */}
      <section
        ref={sectionRef}
        className="voxgod-hero relative overflow-hidden text-white pt-20 pb-14 sm:pt-26 sm:pb-18 md:pt-32 md:pb-24"
      >
        <div className="pf-luz pf-l1" aria-hidden="true" />
        <div className="pf-luz pf-l2" aria-hidden="true" />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        />
        <div className="pf-grano" aria-hidden="true" />

        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 relative z-10">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-9 lg:gap-10 items-center">
            {/* Copy Column (Mobile centered like voxgod-pro, Desktop left-aligned) */}
            <div className="text-center lg:text-left flex flex-col items-center lg:items-start">
              <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.18em] text-[#60A5FA] mb-3">
                Pasillo17 Estudio · La Plata, Argentina
              </p>

              <h1 className="font-black italic text-[clamp(2.25rem,8.4vw,4.25rem)] leading-[0.98] tracking-[-0.03em] text-white text-balance">
                El sonido que buscás
                <br />
                <span className="inline-block bg-[#0066FF] text-white rounded-[0.16em] px-[0.22em] pt-[0.04em] pb-[0.1em] mt-2 -rotate-[1.5deg] shadow-[0_18px_40px_-10px_rgba(0,102,255,0.75)]">
                  para tus canciones.
                </span>
              </h1>

              <p className="mt-5 text-[15px] sm:text-lg text-white/80 font-medium leading-relaxed max-w-[42ch]">
                Grabación, beats a medida, mezcla y mastering en La Plata. Traé
                tu idea —aunque sea tu primera vez en un estudio— y la trabajamos
                juntos sin apuros hasta que suene firme.
              </p>

              {/* Mobile Visual Placement right above buttons (exact voxgod-pro mobile flow) */}
              <div className="lg:hidden mt-7 mb-2 w-full flex justify-center">
                <div className="relative w-[min(92%,310px)] pb-11 flex flex-col items-center">
                  <div className="animate-flota relative w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-gradient-to-br from-[#162344] via-[#0D1221] to-[#06080F] border-2 border-[#60A5FA]/35 shadow-[0_28px_50px_-14px_rgba(0,102,255,0.45)] flex items-center justify-center p-5 overflow-hidden">
                    <div className="absolute inset-2.5 rounded-full border border-white/10 pointer-events-none" />
                    {!logoFailed ? (
                      <img
                        src={PASILLO17_LOGO}
                        alt="Logo Pasillo17 Estudio"
                        onError={() => setLogoFailed(true)}
                        className="relative z-10 w-full h-full object-contain drop-shadow-[0_10px_22px_rgba(0,102,255,0.5)]"
                      />
                    ) : (
                      <div className="relative z-10 flex flex-col items-center justify-center">
                        <span className="font-black italic text-6xl tracking-tighter leading-none text-white">
                          17
                        </span>
                        <span className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#60A5FA] mt-1">
                          PASILLO STUDIO
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Mobile Tilted Mini-Player */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 -rotate-1 w-full max-w-[306px] bg-[#101525] text-white rounded-[18px] p-2 pr-2.5 border border-[#60A5FA]/30 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.85)] flex items-center gap-2.5 z-20">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? "Pausar vista previa" : "Reproducir vista previa"}
                      className="relative w-11 h-11 rounded-[12px] overflow-hidden shrink-0"
                    >
                      <img
                        src={currentTrack.image}
                        alt={currentTrack.title}
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.src = SERVICE_IMAGES.standard;
                        }}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute inset-0 bg-[#0066FF]/75 flex items-center justify-center text-white">
                        {isPlaying ? (
                          <Pause size={17} fill="currentColor" />
                        ) : (
                          <Play size={17} fill="currentColor" className="ml-0.5" />
                        )}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={togglePlay}
                      className="text-left leading-tight min-w-0 flex-1"
                    >
                      <small className="block text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#60A5FA]">
                        {isPlaying ? "SONANDO AHORA" : "PROBÁ EL SONIDO"}
                      </small>
                      <b className="block text-[13px] font-extrabold text-white truncate mt-0.5">
                        {currentTrack.title} · {currentTrack.artist}
                      </b>
                    </button>

                    <button
                      type="button"
                      onClick={handleNextTrack}
                      aria-label="Siguiente pista"
                      className="w-9 h-9 rounded-full bg-white/10 active:bg-[#0066FF] text-white flex items-center justify-center shrink-0"
                    >
                      <SkipForward size={14} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Confirmed Funnel CTAs (Zero upfront price, 48px+ full-width on mobile) */}
              <div className="mt-6 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollTo("trabajos")}
                  className="min-h-[50px] px-7 py-3.5 rounded-full bg-[#0066FF] hover:bg-[#2575FF] text-white font-extrabold text-sm sm:text-[15px] inline-flex items-center justify-center gap-2.5 transition-all active:scale-[0.98] shadow-[0_18px_38px_-10px_rgba(0,102,255,0.75)]"
                >
                  <Play size={16} fill="currentColor" />
                  <span>Escuchar cómo suena</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo("proceso")}
                  className="min-h-[50px] px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/18 border border-white/25 text-white font-extrabold text-sm sm:text-[15px] inline-flex items-center justify-center gap-2 backdrop-blur-sm transition-all active:scale-[0.98]"
                >
                  <span>Ver cómo trabajamos</span>
                  <ArrowDown size={16} />
                </button>
              </div>
            </div>

            {/* Desktop Visual Centerpiece: Floating Logo 17 + Tilted Working Mini-Player */}
            <div className="hidden lg:flex justify-center">
              <div
                ref={emblemRef}
                className="relative w-[370px] pb-12 flex flex-col items-center"
              >
                <div className="animate-flota relative w-72 h-72 rounded-full bg-gradient-to-br from-[#162344] via-[#0D1221] to-[#06080F] border-2 border-[#60A5FA]/35 shadow-[0_36px_64px_-16px_rgba(0,102,255,0.45)] flex items-center justify-center p-7 overflow-hidden">
                  <div className="absolute inset-3 rounded-full border border-white/10 pointer-events-none" />
                  <div className="absolute inset-7 rounded-full border border-[#60A5FA]/20 pointer-events-none" />
                  <div
                    className="absolute inset-0 pointer-events-none opacity-40"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 20%, rgba(0,102,255,0.5), transparent 62%)",
                    }}
                  />

                  {!logoFailed ? (
                    <img
                      src={PASILLO17_LOGO}
                      alt="Logo Pasillo17 Estudio"
                      onError={() => setLogoFailed(true)}
                      className="relative z-10 w-full h-full object-contain drop-shadow-[0_12px_24px_rgba(0,102,255,0.5)]"
                    />
                  ) : (
                    <div className="relative z-10 flex flex-col items-center justify-center text-center">
                      <span className="font-black italic text-8xl tracking-tighter leading-none text-white">
                        17
                      </span>
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#60A5FA] mt-1">
                        PASILLO STUDIO
                      </span>
                    </div>
                  )}
                </div>

                {/* Desktop Tilted Working Mini-Player */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 -rotate-2 hover:rotate-0 transition-transform duration-200 w-max bg-[#101525] text-white rounded-[20px] p-2 pr-3.5 border border-[#60A5FA]/30 shadow-[0_24px_48px_-14px_rgba(0,0,0,0.85)] flex items-center gap-3 z-20">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? "Pausar vista previa" : "Reproducir vista previa"}
                    className="relative w-12 h-12 rounded-[12px] overflow-hidden shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
                  >
                    <img
                      src={currentTrack.image}
                      alt={currentTrack.title}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = SERVICE_IMAGES.standard;
                      }}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute inset-0 bg-[#0B0D14]/55 group-hover:bg-[#0066FF]/85 transition-colors flex items-center justify-center text-white">
                      {isPlaying ? (
                        <Pause size={18} fill="currentColor" />
                      ) : (
                        <Play size={18} fill="currentColor" className="ml-0.5" />
                      )}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={togglePlay}
                    className="text-left leading-tight min-w-0 pr-1"
                  >
                    <small className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#60A5FA]">
                      {isPlaying ? "SONANDO EN ESTUDIO" : "ESCUCHÁ EL ESTUDIO"}
                    </small>
                    <b className="block text-[15px] font-extrabold text-white whitespace-nowrap max-w-[180px] truncate mt-0.5">
                      {currentTrack.title} · {currentTrack.artist}
                    </b>
                  </button>

                  <div className="flex items-center gap-2 pl-1 border-l border-white/15">
                    {isPlaying && (
                      <div className="flex items-end gap-0.5 h-4 w-4" aria-hidden="true">
                        <span
                          className="w-1 h-full bg-[#60A5FA] rounded-full eq-bar-playing"
                          style={{ "--eq-dur": "0.55s", "--eq-delay": "0s" } as React.CSSProperties}
                        />
                        <span
                          className="w-1 h-full bg-[#60A5FA] rounded-full eq-bar-playing"
                          style={{ "--eq-dur": "0.42s", "--eq-delay": "0.12s" } as React.CSSProperties}
                        />
                        <span
                          className="w-1 h-full bg-[#60A5FA] rounded-full eq-bar-playing"
                          style={{ "--eq-dur": "0.65s", "--eq-delay": "0.06s" } as React.CSSProperties}
                        />
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={handleNextTrack}
                      aria-label="Cambiar pista de muestra"
                      title="Siguiente pista"
                      className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#0066FF] text-white flex items-center justify-center transition-colors shrink-0"
                    >
                      <SkipForward size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VoxGod-Style Dark 4-Guarantee Strip (`sellos-b`) */}
      <div className="bg-[#06080E] text-white border-y border-white/10">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-8 py-4 sm:py-5">
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 m-0 p-0 list-none">
            {GUARANTEES.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center justify-center lg:justify-start gap-2.5 text-center lg:text-left"
              >
                <span className="w-8 h-8 rounded-xl bg-[#0066FF]/20 border border-[#60A5FA]/30 text-[#60A5FA] flex items-center justify-center shrink-0">
                  <Icon size={15} />
                </span>
                <span className="text-[11.5px] sm:text-[13px] font-bold text-white/90 leading-tight">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Hero;
