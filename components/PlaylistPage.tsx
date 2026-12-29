import React, { useState, useRef, useEffect } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  ArrowLeft,
  Clock,
  Volume2,
  ExternalLink,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import { RELEASES, SERVICE_IMAGES } from "../constants";

const PlaylistPage: React.FC = () => {
  const [currentTrack, setCurrentTrack] = useState(RELEASES[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.75);

  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrack]);

  const handlePlay = (track: (typeof RELEASES)[0]) => {
    if (currentTrack.id === track.id) {
      setIsPlaying((p) => !p);
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
    }
  };

  const handleNext = () => {
    const idx = RELEASES.findIndex((r) => r.id === currentTrack.id);
    setCurrentTrack(RELEASES[(idx + 1) % RELEASES.length]);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    const idx = RELEASES.findIndex((r) => r.id === currentTrack.id);
    setCurrentTrack(RELEASES[(idx - 1 + RELEASES.length) % RELEASES.length]);
    setIsPlaying(true);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const formatTime = (time: number) => {
    if (!time || Number.isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#0B0D14] pb-32">
      <Navbar />

      <audio
        ref={audioRef}
        src={currentTrack.audio}
        onTimeUpdate={() => {
          if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
        }}
        onLoadedMetadata={() => {
          if (audioRef.current) setDuration(audioRef.current.duration);
        }}
        onEnded={handleNext}
      />

      <main className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-24 md:pt-28 pb-10">
        <div className="mb-7">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[#424756] hover:text-[#0066FF] transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Volver al estudio</span>
          </Link>
        </div>

        {/* Top 2-Card Header matching Soundy Visual Language */}
        <div className="grid md:grid-cols-12 gap-5 mb-8 items-stretch">
          <div className="md:col-span-5 rounded-[24px] bg-white border border-[#0B0D14]/10 p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#424756] pb-3 mb-4 border-b border-[#0B0D14]/10">
              <span>Sonando ahora</span>
              <span>Master 24-bit</span>
            </div>

            <div className="aspect-square rounded-[18px] overflow-hidden bg-[#0B0D14] mb-4">
              <img
                src={currentTrack.image}
                alt={currentTrack.title}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src = SERVICE_IMAGES.standard;
                }}
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0066FF]">
                {currentTrack.artist}
              </div>
              <div className="font-black italic uppercase text-2xl tracking-[-0.02em] leading-tight mt-0.5 truncate">
                {currentTrack.title}
              </div>
            </div>
          </div>

          <div className="md:col-span-7 cierre-bg rounded-[28px] text-white p-7 sm:p-10 flex flex-col justify-between shadow-[0_24px_54px_-22px_rgba(0,102,255,0.45)]">
            <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-[0.16em] text-white/80 pb-4 border-b border-white/20">
              <span>Catálogo Pasillo17</span>
              <span>{RELEASES.length} Producciones</span>
            </div>

            <div className="my-7">
              <h1 className="font-black italic text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-[-0.03em] mb-4">
                Trabajos del estudio
              </h1>
              <p className="text-sm sm:text-base text-white/90 font-medium leading-relaxed max-w-lg">
                Escuchá grabaciones, beats a medida, mezclas y masters realizados
                en Pasillo17 junto a artistas independientes y referentes de la
                escena.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="px-6 py-3.5 rounded-full bg-[#0B0D14] hover:bg-[#171B29] text-white font-extrabold text-xs uppercase tracking-[0.1em] inline-flex items-center gap-2 transition-colors shadow-lg"
              >
                {isPlaying ? (
                  <Pause size={15} fill="currentColor" />
                ) : (
                  <Play size={15} fill="currentColor" />
                )}
                <span>{isPlaying ? "Pausar" : "Reproducir playlist"}</span>
              </button>

              {currentTrack.link && currentTrack.link !== "#" && (
                <a
                  href={currentTrack.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/35 text-white font-extrabold text-xs uppercase tracking-[0.1em] inline-flex items-center gap-2 transition-colors"
                >
                  <span>Abrir video</span>
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Clean White Rounded Tracklist */}
        <div className="rounded-[24px] bg-white border border-[#0B0D14]/10 overflow-hidden">
          <div className="hidden md:grid grid-cols-[44px_2fr_1fr_90px] gap-4 px-6 py-4 border-b border-[#0B0D14]/10 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#424756]">
            <div className="text-center">#</div>
            <div>Canción</div>
            <div>Artista</div>
            <div className="text-right">
              <Clock size={14} className="ml-auto" />
            </div>
          </div>

          <div className="divide-y divide-[#0B0D14]/10">
            {RELEASES.map((track, idx) => {
              const isCurrent = currentTrack.id === track.id;
              return (
                <div
                  key={track.id}
                  onClick={() => handlePlay(track)}
                  className={`grid grid-cols-[34px_1fr_auto] md:grid-cols-[44px_2fr_1fr_90px] gap-4 items-center px-4 sm:px-6 py-4 cursor-pointer transition-colors ${
                    isCurrent
                      ? "bg-[#0066FF] text-white"
                      : "hover:bg-[#F7F9FC]"
                  }`}
                >
                  <div className="text-center font-extrabold text-xs tabular-nums opacity-75">
                    {String(idx + 1).padStart(2, "0")}
                  </div>

                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src={track.image}
                      alt={track.title}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = SERVICE_IMAGES.standard;
                      }}
                      className="w-11 h-11 rounded-xl object-cover shrink-0 bg-[#0B0D14]"
                    />
                    <div className="min-w-0">
                      <div className="font-extrabold italic uppercase text-sm sm:text-base tracking-tight truncate">
                        {track.title}
                      </div>
                      <div
                        className={`text-xs font-semibold truncate md:hidden ${
                          isCurrent ? "text-white/85" : "text-[#424756]"
                        }`}
                      >
                        {track.artist}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`hidden md:block text-xs font-bold truncate ${
                      isCurrent ? "text-white/90" : "text-[#424756]"
                    }`}
                  >
                    {track.artist}
                  </div>

                  <div
                    className={`text-right text-xs font-bold tabular-nums ${
                      isCurrent ? "text-white" : "text-[#424756]"
                    }`}
                  >
                    {isCurrent && duration > 0 ? formatTime(duration) : track.streams || "Master"}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Persistent Bottom Player */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#0B0D14]/95 backdrop-blur-xl border-t border-white/15 text-white px-4 sm:px-6 py-3.5">
        <div className="max-w-[1160px] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 md:w-1/3 min-w-0">
            <img
              src={currentTrack.image}
              alt={currentTrack.title}
              referrerPolicy="no-referrer"
              className="w-11 h-11 rounded-xl object-cover bg-black shrink-0"
            />
            <div className="min-w-0">
              <div className="font-extrabold text-sm truncate">{currentTrack.title}</div>
              <div className="text-xs text-white/65 truncate">{currentTrack.artist}</div>
            </div>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <button type="button" onClick={handlePrev} aria-label="Anterior" className="p-2 text-white/75">
              <SkipBack size={18} />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? "Pausar" : "Reproducir"}
              className="w-10 h-10 rounded-full bg-[#0066FF] text-white flex items-center justify-center"
            >
              {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ml-0.5" />}
            </button>
            <button type="button" onClick={handleNext} aria-label="Siguiente" className="p-2 text-white/75">
              <SkipForward size={18} />
            </button>
          </div>

          <div className="hidden md:flex flex-col items-center w-1/3">
            <div className="flex items-center gap-5 mb-1.5">
              <button type="button" onClick={handlePrev} aria-label="Anterior" className="text-white/70 hover:text-white">
                <SkipBack size={18} />
              </button>
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? "Pausar" : "Reproducir"}
                className="w-10 h-10 rounded-full bg-[#0066FF] hover:bg-[#2575FF] text-white flex items-center justify-center transition-colors"
              >
                {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ml-0.5" />}
              </button>
              <button type="button" onClick={handleNext} aria-label="Siguiente" className="text-white/70 hover:text-white">
                <SkipForward size={18} />
              </button>
            </div>

            <div className="w-full max-w-md flex items-center gap-2.5 text-[11px] font-bold text-white/65 tabular-nums">
              <span>{formatTime(currentTime)}</span>
              <div className="flex-1 h-1.5 rounded-full bg-white/15 relative overflow-hidden">
                <div
                  className="h-full bg-[#60A5FA] rounded-full"
                  style={{ width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }}
                />
                <input
                  type="range"
                  min={0}
                  max={duration || 1}
                  step={0.1}
                  value={currentTime}
                  onChange={handleSeek}
                  aria-label="Progreso de audio"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <div className="hidden md:flex items-center justify-end gap-3 w-1/3">
            <Volume2 size={16} className="text-white/70" />
            <div className="w-24 h-1.5 rounded-full bg-white/15 relative overflow-hidden">
              <div
                className="h-full bg-[#60A5FA] rounded-full"
                style={{ width: `${volume * 100}%` }}
              />
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                aria-label="Volumen"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaylistPage;
