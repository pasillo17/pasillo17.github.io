import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  Volume2,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react";
import { RELEASES } from "../constants";

const GeometricAsterisk = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M11 2h2v20h-2V2zm8.66 4l1 1.73-17.32 10-1-1.73 17.32-10zM3.34 7.73l1-1.73 17.32 10-1 1.73-17.32-10z" />
  </svg>
);

const DEMO_TRACKS = [
  {
    id: "nika",
    title: "NIKA",
    artist: "PERRO PRIMO X DT.BILARDO X KARIM ABL",
    genre: "RKT / Urbano",
    cover: "https://i.ytimg.com/vi/LOIeIhnaTNA/sddefault.jpg",
    audio:
      RELEASES.find((r) => r.title === "NIKA")?.audio ||
      "https://dl.dropboxusercontent.com/scl/fi/o9y6eg4k58cbdg2vle76p/Perro-Primo-DT.Bilardo-Karim-ABL-NiKA-Video-Oficial-RKT-420.mp3?rlkey=fb8lmdkf4obt1g6k5zdv59nnx",
    rawNotes: "Simulación de toma sin procesar (sin ecualización ni control de graves)",
    masterNotes: "Audio final terminado: graves definidos, voz clara al frente y volumen para plataformas",
  },
  {
    id: "sponsor",
    title: "SPONSOR",
    artist: "PERRO PRIMO",
    genre: "RKT",
    cover:
      "https://cdn-images.dzcdn.net/images/cover/b8572f6092ff34f1b6f5f839d8a57350/0x1900-000000-80-0-0.jpg",
    audio:
      RELEASES.find((r) => r.title === "SPONSOR")?.audio ||
      "https://dl.dropboxusercontent.com//scl/fi/vy2fky9ehoawopijex3hd/Sponsor-Chica-Bandida.mp3?rlkey=sv5taso707nrrmw9q9kvjon2f",
    rawNotes: "Toma plana sin compresión ni brillo en las voces",
    masterNotes: "Mezcla y mastering final listos para Spotify y YouTube",
  },
  {
    id: "perdido",
    title: "PERDIDO EN ALCOHOL",
    artist: "18 KILATES X ROZE",
    genre: "Cumbia / Urbano",
    cover: "https://i.scdn.co/image/ab67616d0000b273b686c0c4089d39660516eae5",
    audio:
      RELEASES.find((r) => r.title === "PERDIDO EN ALCOHOL")?.audio ||
      "https://dl.dropboxusercontent.com/scl/fi/2ub20wu81e62zmbtjmivg/18-Kilates-X-Roze-Perdido-en-Alcohol-prod.-JCKC-Video-Oficial.mp3?rlkey=u7sd8kq5z6hkruumb763i4fjt",
    rawNotes: "Referencia previa antes de abrir la imagen estéreo y nivelar",
    masterNotes: "Mezcla equilibrada, apertura estéreo y claridad en la voz",
  },
];

const AudioComparator: React.FC = () => {
  const [selectedTrackIdx, setSelectedTrackIdx] = useState(0);
  const [mode, setMode] = useState<"raw" | "master">("master");
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const highpassRef = useRef<BiquadFilterNode | null>(null);
  const lowpassRef = useRef<BiquadFilterNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const webAudioReadyRef = useRef<boolean>(false);

  const currentTrack = DEMO_TRACKS[selectedTrackIdx];

  const applyAudioMode = (targetMode: "raw" | "master") => {
    if (audioRef.current) {
      audioRef.current.volume = targetMode === "raw" ? 0.48 : 1.0;
    }

    if (
      webAudioReadyRef.current &&
      audioCtxRef.current &&
      highpassRef.current &&
      lowpassRef.current &&
      gainNodeRef.current
    ) {
      const now = audioCtxRef.current.currentTime;
      if (targetMode === "raw") {
        highpassRef.current.frequency.setTargetAtTime(210, now, 0.05);
        lowpassRef.current.frequency.setTargetAtTime(3600, now, 0.05);
        gainNodeRef.current.gain.setTargetAtTime(0.65, now, 0.05);
      } else {
        highpassRef.current.frequency.setTargetAtTime(20, now, 0.05);
        lowpassRef.current.frequency.setTargetAtTime(20000, now, 0.05);
        gainNodeRef.current.gain.setTargetAtTime(1.05, now, 0.05);
      }
    }
  };

  const initWebAudioIfPossible = () => {
    if (webAudioReadyRef.current || !audioRef.current) return;
    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioContextClass();
      const source = ctx.createMediaElementSource(audioRef.current);

      const highpass = ctx.createBiquadFilter();
      highpass.type = "highpass";
      highpass.frequency.value = mode === "raw" ? 210 : 20;

      const lowpass = ctx.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.value = mode === "raw" ? 3600 : 20000;

      const gain = ctx.createGain();
      gain.gain.value = mode === "raw" ? 0.65 : 1.05;

      source.connect(highpass);
      highpass.connect(lowpass);
      lowpass.connect(gain);
      gain.connect(ctx.destination);

      audioCtxRef.current = ctx;
      highpassRef.current = highpass;
      lowpassRef.current = lowpass;
      gainNodeRef.current = gain;
      webAudioReadyRef.current = true;
    } catch {
      webAudioReadyRef.current = false;
    }
  };

  useEffect(() => {
    applyAudioMode(mode);
  }, [mode]);

  useEffect(() => {
    if (!audioRef.current) return;
    const wasPlaying = isPlaying;
    audioRef.current.pause();
    audioRef.current.src = currentTrack.audio;
    audioRef.current.load();
    applyAudioMode(mode);
    setProgress(0);

    if (wasPlaying) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [selectedTrackIdx]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    initWebAudioIfPossible();
    if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      applyAudioMode(mode);
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    const current = audioRef.current.currentTime;
    const total = audioRef.current.duration || 1;
    setDuration(total);
    setProgress((current / total) * 100);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newRatio = Math.max(0, Math.min(1, clickX / rect.width));
    audioRef.current.currentTime = newRatio * duration;
    setProgress(newRatio * 100);
  };

  const formatTime = (sec: number) => {
    if (!sec || isNaN(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const whatsappUrl = `https://wa.me/5492216248756?text=${encodeURIComponent(
    `Buenas Alejo! Estuve escuchando los trabajos en la web de Pasillo17 y quería consultarte para trabajar un tema.`
  )}`;

  return (
    <section
      id="comparador"
      className="py-28 relative bg-[#04060C] overflow-hidden border-t border-white/10"
    >
      {/* Ambient Electric Blue Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[450px] bg-brand-blue/10 rounded-full blur-[140px] pointer-events-none"></div>

      <audio
        ref={audioRef}
        src={currentTrack.audio}
        crossOrigin="anonymous"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleTimeUpdate}
        onEnded={() => setIsPlaying(false)}
        preload="none"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Top Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-8 border-b border-white/10 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <GeometricAsterisk className="w-5 h-5 text-brand-blue" />
              <span className="text-[11px] font-bold tracking-[0.25em] text-blue-400 uppercase">
                03 / PROCESO DE AUDIO EN EL ESTUDIO
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-poster font-black text-[#EAEAE4] uppercase tracking-tighter leading-[0.95]">
              ANTES Y DESPUÉS DE LA{" "}
              <span className="text-brand-blue">MEZCLA & MASTER</span>
            </h2>
          </div>
          <p className="text-slate-400 max-w-md text-sm md:text-base font-medium leading-relaxed">
            Dale play y alterná entre los dos modos para escuchar cómo cobra
            fuerza y claridad una canción después del trabajo de mezcla y
            mastering.
          </p>
        </div>

        {/* Track Selector Poster Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
            <span>ELEGÍ UNA REFERENCIA:</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {DEMO_TRACKS.map((track, idx) => (
              <button
                key={track.id}
                onClick={() => setSelectedTrackIdx(idx)}
                className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-[0.15em] transition-all border ${
                  selectedTrackIdx === idx
                    ? "bg-[#EAEAE4] text-[#04060C] border-[#EAEAE4] shadow-xl"
                    : "bg-[#080D1A] text-slate-400 border-white/15 hover:text-white hover:border-brand-blue"
                }`}
              >
                0{idx + 1}. {track.title} ·{" "}
                <span className="opacity-70 font-medium">{track.genre}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 2-Poster Swiss Brutalist Console */}
        <div className="grid lg:grid-cols-12 gap-7 items-stretch">
          {/* LEFT POSTER: BONE (#EAEAE4) TRACK SLEEVE & CIRCULAR PLAY STAMP */}
          <div className="lg:col-span-5 rounded-[1.75rem] bg-[#EAEAE4] text-[#04060C] p-7 pb-16 flex flex-col justify-between relative overflow-hidden shadow-2xl">
            {/* Top Spec Bar */}
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-[#04060C]/70 pb-4 mb-6 border-b border-[#04060C]/15">
              <span>PISTA 0{selectedTrackIdx + 1}</span>
              <GeometricAsterisk className="w-4 h-4 text-brand-blue" />
              <span>{currentTrack.genre}</span>
            </div>

            {/* Artwork + Floating Circular Play Stamp */}
            <div className="relative rounded-2xl overflow-hidden aspect-square mb-6 bg-[#04060C] border border-[#04060C]/15">
              <img
                src={currentTrack.cover}
                alt={currentTrack.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04060C]/65 via-transparent to-transparent" />

              {/* Circular Stamp Play Button */}
              <button
                onClick={togglePlay}
                aria-label={isPlaying ? "Pausar" : "Reproducir"}
                className="absolute bottom-4 right-4 w-24 h-24 rounded-full bg-brand-blue hover:bg-[#04060C] text-white flex flex-col items-center justify-center gap-1 transition-all duration-300 shadow-2xl hover:scale-105"
              >
                {isPlaying ? (
                  <>
                    <Pause size={20} className="fill-white" />
                    <span className="text-[10px] font-black uppercase tracking-widest">
                      pausar
                    </span>
                  </>
                ) : (
                  <>
                    <Play size={20} className="fill-white ml-0.5" />
                    <span className="text-[10px] font-black uppercase tracking-widest">
                      escuchar
                    </span>
                  </>
                )}
              </button>
            </div>

            {/* Track Title & Artist */}
            <div className="relative z-10">
              <div className="text-[11px] font-black uppercase tracking-[0.18em] text-brand-blue mb-1">
                {currentTrack.artist}
              </div>
              <h3 className="text-2xl md:text-3xl font-poster font-black text-[#04060C] uppercase tracking-tighter leading-tight">
                {currentTrack.title}
              </h3>
            </div>

            {/* Giant Cropped Bottom Wordmark */}
            <div className="absolute -bottom-4 left-3 right-3 font-poster font-black text-[3.5rem] leading-[0.78] text-[#04060C]/[0.07] uppercase tracking-tighter select-none pointer-events-none whitespace-nowrap overflow-hidden">
              {currentTrack.title}
            </div>
          </div>

          {/* RIGHT POSTER: DARK CONSOLE + SOLID ELECTRIC BLUE A/B SWITCHER */}
          <div className="lg:col-span-7 rounded-[1.75rem] border border-white/15 bg-[#080D1A] p-7 pb-16 flex flex-col justify-between relative overflow-hidden shadow-2xl">
            {/* Top Spec Bar */}
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 pb-4 mb-6 border-b border-white/10">
              <span>CONSOLA A/B EN TIEMPO REAL</span>
              <GeometricAsterisk className="w-4 h-4 text-brand-blue" />
              <span>PASILLO 17</span>
            </div>

            {/* Big A / B Poster Switcher */}
            <div className="grid sm:grid-cols-2 gap-4 mb-6 relative z-10">
              <button
                onClick={() => {
                  setMode("raw");
                  if (!isPlaying) togglePlay();
                }}
                className={`p-5 rounded-2xl text-left transition-all border flex flex-col justify-between min-h-[130px] ${
                  mode === "raw"
                    ? "bg-[#EAEAE4] text-[#04060C] border-[#EAEAE4] shadow-xl"
                    : "bg-[#04060C]/70 border-white/10 text-slate-400 hover:text-white hover:border-white/25"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-[0.18em]">
                    01 / MODO A
                  </span>
                  <AlertCircle
                    size={16}
                    className={
                      mode === "raw" ? "text-[#04060C]" : "text-slate-500"
                    }
                  />
                </div>
                <div>
                  <div className="text-xl md:text-2xl font-poster font-black uppercase tracking-tighter leading-none mb-1">
                    TOMA CRUDA
                  </div>
                  <div
                    className={`text-xs font-medium ${
                      mode === "raw" ? "text-[#04060C]/75" : "text-slate-500"
                    }`}
                  >
                    Audio previo a la mezcla
                  </div>
                </div>
              </button>

              <button
                onClick={() => {
                  setMode("master");
                  if (!isPlaying) togglePlay();
                }}
                className={`p-5 rounded-2xl text-left transition-all border flex flex-col justify-between min-h-[130px] ${
                  mode === "master"
                    ? "bg-[#0066FF] text-white border-brand-blue shadow-[0_0_35px_rgba(0,102,255,0.4)]"
                    : "bg-[#04060C]/70 border-white/10 text-slate-400 hover:text-white hover:border-white/25"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-[0.18em]">
                    02 / MODO B
                  </span>
                  <Sparkles
                    size={16}
                    className={
                      mode === "master" ? "text-white" : "text-slate-500"
                    }
                  />
                </div>
                <div>
                  <div className="text-xl md:text-2xl font-poster font-black uppercase tracking-tighter leading-none mb-1">
                    MEZCLA + MASTER
                  </div>
                  <div
                    className={`text-xs font-medium ${
                      mode === "master" ? "text-white/90" : "text-slate-500"
                    }`}
                  >
                    Sonido final equilibrado
                  </div>
                </div>
              </button>
            </div>

            {/* Animated Visualizer & Progress Bar */}
            <div className="bg-[#04060C] border border-white/10 rounded-2xl p-6 relative z-10">
              <div className="flex items-center justify-between text-xs mb-4">
                <span className="font-bold uppercase tracking-wider text-[#EAEAE4] flex items-center gap-2">
                  <Volume2
                    size={15}
                    className={
                      mode === "master" ? "text-brand-blue" : "text-slate-500"
                    }
                  />
                  {mode === "master"
                    ? "PROCESO ACTIVO: ECUALIZACIÓN, COMPRESIÓN Y MASTERING"
                    : "SIN PROCESAR: SEÑAL PLANA ANTES DE LA MEZCLA"}
                </span>
                <span className="font-mono text-slate-400">
                  {formatTime((progress / 100) * duration)} /{" "}
                  {formatTime(duration)}
                </span>
              </div>

              {/* Frequency Visualizer Bars */}
              <div
                onClick={handleSeek}
                className="cursor-pointer h-20 flex items-end gap-1.5 py-2 px-1 select-none"
                title="Hacé clic para adelantar o retroceder"
              >
                {Array.from({ length: 36 }).map((_, idx) => {
                  const barRatio = (idx / 36) * 100;
                  const isPassed = barRatio <= progress;
                  const baseHeight =
                    mode === "master"
                      ? 45 + ((idx * 19) % 55)
                      : 22 + ((idx * 13) % 28);

                  return (
                    <motion.div
                      key={idx}
                      animate={
                        isPlaying
                          ? {
                              height: [
                                `${baseHeight * 0.55}%`,
                                `${baseHeight}%`,
                                `${baseHeight * 0.7}%`,
                              ],
                            }
                          : { height: `${baseHeight * 0.45}%` }
                      }
                      transition={{
                        duration: 0.35 + (idx % 5) * 0.08,
                        repeat: isPlaying ? Infinity : 0,
                        ease: "easeInOut",
                      }}
                      className={`flex-1 rounded-full transition-colors ${
                        mode === "master"
                          ? isPassed
                            ? "bg-brand-blue shadow-[0_0_8px_rgba(0,102,255,0.6)]"
                            : "bg-brand-blue/30"
                          : isPassed
                          ? "bg-[#EAEAE4]"
                          : "bg-slate-700/50"
                      }`}
                    />
                  );
                })}
              </div>

              {/* Diagnostic Comparison Strip */}
              <div className="mt-5 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-2.5 text-xs">
                  {mode === "master" ? (
                    <CheckCircle2
                      size={16}
                      className="text-brand-blue shrink-0 mt-0.5"
                    />
                  ) : (
                    <AlertCircle
                      size={16}
                      className="text-slate-400 shrink-0 mt-0.5"
                    />
                  )}
                  <span className="text-slate-300 font-medium">
                    {mode === "master"
                      ? currentTrack.masterNotes
                      : currentTrack.rawNotes}
                  </span>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#EAEAE4] hover:bg-brand-blue text-[#04060C] hover:text-white text-xs font-black uppercase tracking-wider transition-all"
                >
                  CONSULTAR POR MI TEMA
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* Giant Cropped Bottom Wordmark */}
            <div className="absolute -bottom-4 left-4 right-4 font-poster font-black text-[3.8rem] leading-[0.78] text-white/[0.04] uppercase tracking-tighter select-none pointer-events-none whitespace-nowrap overflow-hidden flex items-center justify-between">
              <span>MASTERING</span>
              <GeometricAsterisk className="w-10 h-10 text-brand-blue/30" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AudioComparator;
