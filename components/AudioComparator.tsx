import React, { useState, useRef, useEffect, useMemo } from "react";
import { Play, Pause, Volume2, ArrowUpRight, Disc3 } from "lucide-react";
import { Link } from "react-router-dom";
import { RELEASES, ARTISTS, SERVICE_IMAGES } from "../constants";

const SHOWCASE_IDS = [6, 3, 9, 11, 2, 1];

const AudioComparator: React.FC = () => {
  const showcaseReleases = useMemo(() => {
    const picked = SHOWCASE_IDS.map((id) => RELEASES.find((r) => r.id === id)).filter(
      (r): r is NonNullable<typeof r> => Boolean(r)
    );
    return picked.length > 0 ? picked : RELEASES.slice(0, 6);
  }, []);

  const [currentTrack, setCurrentTrack] = useState(showcaseReleases[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const onStopRequest = () => {
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
    };
    window.addEventListener("pasillo17-stop-showcase-audio", onStopRequest);
    return () => {
      window.removeEventListener("pasillo17-stop-showcase-audio", onStopRequest);
    };
  }, []);

  const startPlayback = async () => {
    const audioEl = audioRef.current;
    if (!audioEl) return;

    window.dispatchEvent(new CustomEvent("pasillo17-stop-hero-audio"));
    try {
      await audioEl.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const togglePlay = async () => {
    const audioEl = audioRef.current;
    if (!audioEl) return;
    if (isPlaying) {
      audioEl.pause();
      setIsPlaying(false);
    } else {
      await startPlayback();
    }
  };

  const selectAndPlayTrack = (track: (typeof RELEASES)[0]) => {
    if (currentTrack.id === track.id) {
      togglePlay();
      return;
    }
    setCurrentTrack(track);
    setCurrentTime(0);
    setDuration(0);
    setTimeout(() => {
      startPlayback();
    }, 40);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime;
      setCurrentTime(nextTime);
    }
  };

  const formatTime = (secs: number) => {
    if (!secs || Number.isNaN(secs)) return "0:00";
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <section
      id="trabajos"
      className="py-16 sm:py-20 md:py-24 bg-[#FFFFFF] text-[#0B0D14]"
    >
      <audio
        ref={audioRef}
        src={currentTrack.audio}
        preload="metadata"
        onTimeUpdate={() => {
          if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
        }}
        onLoadedMetadata={() => {
          if (audioRef.current) setDuration(audioRef.current.duration);
        }}
        onEnded={() => setIsPlaying(false)}
      />

      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div className="max-w-xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0066FF]">
              01 · Escuchá el resultado
            </p>
            <h2 className="mt-1.5 font-black italic text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.02]">
              Así suena Pasillo17
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#424756] font-medium leading-relaxed">
              Antes de hablar de planes, dale play a producciones reales
              trabajadas acá y sacá tus propias conclusiones.
            </p>
          </div>

          <div className="hidden md:flex flex-wrap items-center gap-2.5">
            <Link
              to="/trabajos"
              className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#0B0D14] hover:bg-[#0066FF] text-white font-extrabold text-xs uppercase tracking-[0.06em] inline-flex items-center gap-2 transition-colors"
            >
              <Disc3 size={15} />
              <span>Ver los 11 trabajos</span>
            </Link>
            <Link
              to="/cursos"
              className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#EEF2F7] hover:bg-[#0B0D14] text-[#0B0D14] hover:text-white font-extrabold text-xs uppercase tracking-[0.06em] inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Cursos</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        {/* Sleek Dark Studio Now-Playing Bar (Direct Audio — No A/B) */}
        <div className="rounded-[22px] bg-[#0B0D14] text-white p-4 sm:p-5 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-[0_20px_44px_-22px_rgba(11,13,20,0.45)]">
          <div className="flex items-center gap-3.5 min-w-0">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pausar canción" : "Reproducir canción"}
              className="w-12 h-12 rounded-full bg-[#0066FF] hover:bg-[#2575FF] text-white flex items-center justify-center shrink-0 transition-transform active:scale-95 shadow-[0_10px_24px_-8px_rgba(0,102,255,0.75)]"
            >
              {isPlaying ? (
                <Pause size={19} fill="currentColor" />
              ) : (
                <Play size={19} fill="currentColor" className="ml-0.5" />
              )}
            </button>
            <img
              src={currentTrack.image}
              alt={currentTrack.title}
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.src = SERVICE_IMAGES.standard;
              }}
              className="w-11 h-11 rounded-xl object-cover shrink-0 bg-black"
            />
            <div className="min-w-0">
              <div className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#60A5FA] truncate">
                {currentTrack.artist}
              </div>
              <div className="font-black italic uppercase text-base sm:text-lg tracking-tight truncate">
                {currentTrack.title}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-1 max-w-md text-xs font-bold text-white/70 tabular-nums">
            <Volume2 size={15} className="text-[#60A5FA] shrink-0 hidden sm:block" />
            <span className="w-9">{formatTime(currentTime)}</span>
            <div className="relative flex-1 h-2.5 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-[#0066FF] rounded-full"
                style={{
                  width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%`,
                }}
              />
              <input
                type="range"
                min={0}
                max={duration || 1}
                step={0.1}
                value={currentTime}
                onChange={handleSeek}
                aria-label="Posición de la canción"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
            <span className="w-9 text-right">{formatTime(duration)}</span>
          </div>
        </div>

        {/* Mobile Swipe Hint */}
        <div className="md:hidden flex items-center justify-between text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#424756] mb-3 px-0.5">
          <span>Tocá un tema para reproducir</span>
          <span className="text-[#0066FF]">Deslizá →</span>
        </div>

        {/* 6 Playable Releases: Horizontal Touch Snap Rail on Mobile, 3-Col Grid on Desktop */}
        <div className="flex md:grid md:grid-cols-3 gap-3.5 sm:gap-4 overflow-x-auto md:overflow-visible pb-2 md:pb-0 -mx-5 px-5 md:mx-0 md:px-0 no-scrollbar snap-x snap-mandatory">
          {showcaseReleases.map((rel) => {
            const active = currentTrack.id === rel.id && isPlaying;
            const selected = currentTrack.id === rel.id;
            return (
              <div
                key={rel.id}
                className={`snap-start flex-none w-[80vw] max-w-[300px] md:w-auto md:max-w-none rounded-[22px] border p-4 sm:p-5 flex flex-col justify-between transition-all duration-200 ${
                  selected
                    ? "bg-[#0B0D14] text-white border-[#0066FF] shadow-[0_18px_36px_-18px_rgba(0,102,255,0.45)]"
                    : "bg-[#F5F8FC] text-[#0B0D14] border-[#0B0D14]/10 hover:bg-white hover:shadow-[0_16px_32px_-20px_rgba(11,13,20,0.2)]"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => selectAndPlayTrack(rel)}
                    aria-label={active ? `Pausar ${rel.title}` : `Reproducir ${rel.title}`}
                    className="relative w-14 h-14 rounded-2xl overflow-hidden bg-[#0B0D14] shrink-0 group"
                  >
                    <img
                      src={rel.image}
                      alt={rel.title}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = SERVICE_IMAGES.standard;
                      }}
                      className="w-full h-full object-cover"
                    />
                    <span
                      className={`absolute inset-0 flex items-center justify-center text-white transition-colors ${
                        active
                          ? "bg-[#0066FF]/90"
                          : "bg-black/45 group-hover:bg-[#0066FF]/85"
                      }`}
                    >
                      {active ? (
                        <Pause size={18} fill="currentColor" />
                      ) : (
                        <Play size={18} fill="currentColor" className="ml-0.5" />
                      )}
                    </span>
                  </button>

                  <div className="min-w-0">
                    <div
                      className={`text-[11px] font-extrabold uppercase tracking-[0.12em] truncate ${
                        selected ? "text-[#60A5FA]" : "text-[#0066FF]"
                      }`}
                    >
                      {rel.tag || rel.streams}
                    </div>
                    <b className="block font-black italic uppercase text-[15px] sm:text-base tracking-[-0.02em] truncate mt-0.5">
                      {rel.title}
                    </b>
                    <div
                      className={`text-xs font-semibold truncate ${
                        selected ? "text-white/70" : "text-[#424756]"
                      }`}
                    >
                      {rel.artist}
                    </div>
                  </div>
                </div>

                <div
                  className={`mt-4 pt-3 border-t flex items-center justify-between text-xs font-extrabold ${
                    selected ? "border-white/15" : "border-[#0B0D14]/10"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => selectAndPlayTrack(rel)}
                    className={`min-h-[36px] inline-flex items-center transition-colors ${
                      selected
                        ? "text-[#60A5FA] hover:text-white"
                        : "text-[#0B0D14] hover:text-[#0066FF]"
                    }`}
                  >
                    {active ? "Pausar ahora" : "Escuchar ahora →"}
                  </button>
                  {rel.link && rel.link !== "#" && (
                    <a
                      href={rel.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`min-h-[36px] inline-flex items-center gap-1 transition-colors ${
                        selected
                          ? "text-white/75 hover:text-white"
                          : "text-[#424756] hover:text-[#0066FF]"
                      }`}
                    >
                      <span>Video</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Secondary Links (Full thumb-friendly buttons) */}
        <div className="md:hidden mt-4 grid grid-cols-2 gap-2.5">
          <Link
            to="/trabajos"
            className="min-h-[46px] px-4 rounded-full bg-[#0B0D14] text-white font-extrabold text-xs uppercase tracking-[0.06em] inline-flex items-center justify-center gap-1.5"
          >
            <Disc3 size={14} />
            <span>Catálogo (11)</span>
          </Link>
          <Link
            to="/cursos"
            className="min-h-[46px] px-4 rounded-full bg-[#EEF2F7] text-[#0B0D14] font-extrabold text-xs uppercase tracking-[0.06em] inline-flex items-center justify-center gap-1"
          >
            <span>Ver Cursos</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Artists Collaborators Strip (Zero view-count claims) */}
        <div className="mt-10 pt-8 border-t border-[#0B0D14]/10">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
            <h3 className="font-black italic text-xl sm:text-2xl tracking-[-0.02em] text-[#0B0D14]">
              Artistas con los que trabajamos
            </h3>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0066FF]">
              Producciones, sesiones y colaboraciones
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {ARTISTS.map((artist) => (
              <div
                key={artist.id}
                className="rounded-[20px] bg-[#F5F8FC] border border-[#0B0D14]/8 p-3 sm:p-3.5 flex items-center gap-3"
              >
                <img
                  src={artist.image}
                  alt={artist.name}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = SERVICE_IMAGES.basic;
                  }}
                  className="w-11 h-11 sm:w-13 sm:h-13 rounded-2xl object-cover bg-[#0B0D14] shrink-0"
                />
                <div className="min-w-0">
                  <div className="font-black italic text-[13px] sm:text-base tracking-tight text-[#0B0D14] truncate">
                    {artist.name}
                  </div>
                  <div className="text-[11px] font-bold text-[#0066FF] truncate">
                    {artist.role}
                  </div>
                  <div className="text-[11px] font-medium text-[#424756] truncate hidden sm:block">
                    {artist.highlight}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AudioComparator;
