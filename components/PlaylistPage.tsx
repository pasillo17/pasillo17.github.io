import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  ArrowLeft,
  Clock,
  Volume2,
  Heart,
} from "lucide-react";
import { Link } from "react-router-dom";
import { RELEASES } from "../constants";

const GeometricAsterisk = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M11 2h2v20h-2V2zm8.66 4l1 1.73-17.32 10-1-1.73 17.32-10zM3.34 7.73l1-1.73 17.32 10-1 1.73-17.32-10z" />
  </svg>
);

const PlaylistPage: React.FC = () => {
  const [currentTrack, setCurrentTrack] = useState(RELEASES[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);

  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch((e) => {
        console.error("Playback failed:", e);
        setIsPlaying(false);
      });
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrack]);

  const handlePlay = (track: (typeof RELEASES)[0]) => {
    if (currentTrack.id === track.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
    }
  };

  const onTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const onLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const onEnded = () => {
    const currentIndex = RELEASES.findIndex((r) => r.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % RELEASES.length;
    setCurrentTrack(RELEASES[nextIndex]);
    setIsPlaying(true);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(parseFloat(e.target.value));
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const handleNext = () => {
    const currentIndex = RELEASES.findIndex((r) => r.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % RELEASES.length;
    setCurrentTrack(RELEASES[nextIndex]);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    const currentIndex = RELEASES.findIndex((r) => r.id === currentTrack.id);
    const prevIndex = (currentIndex - 1 + RELEASES.length) % RELEASES.length;
    setCurrentTrack(RELEASES[prevIndex]);
    setIsPlaying(true);
  };

  return (
    <div className="min-h-screen bg-[#04060C] text-[#EAEAE4] font-sans selection:bg-brand-blue selection:text-white pb-36">
      <audio
        ref={audioRef}
        src={currentTrack.audio}
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={onLoadedMetadata}
        onEnded={onEnded}
      />

      {/* Editorial Top Bar */}
      <div className="sticky top-0 z-40 bg-[#04060C]/90 backdrop-blur-xl border-b border-white/15 px-6 py-4 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-[#EAEAE4] hover:text-brand-blue transition-colors group"
        >
          <div className="p-2 rounded-full bg-white/5 border border-white/15 group-hover:bg-brand-blue group-hover:text-white transition-colors">
            <ArrowLeft size={16} />
          </div>
          <span className="font-bold text-xs uppercase tracking-[0.2em]">
            VOLVER AL ESTUDIO
          </span>
        </Link>
        <div className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-slate-400 uppercase">
          <GeometricAsterisk className="w-3.5 h-3.5 text-brand-blue" />
          <span>CATÁLOGO PASILLO 17</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10 md:py-14 relative z-10">
        {/* Top 2-Poster Header (Bone Sleeve + Electric Blue Info Card) */}
        <div className="grid md:grid-cols-12 gap-7 mb-14 items-stretch">
          {/* Left Poster: Artwork in Bone Frame */}
          <div className="md:col-span-5 rounded-[1.75rem] bg-[#EAEAE4] text-[#04060C] p-6 pb-14 flex flex-col justify-between relative overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-[#04060C]/70 pb-3 mb-4 border-b border-[#04060C]/15">
              <span>REPRODUCIENDO</span>
              <GeometricAsterisk className="w-3.5 h-3.5 text-brand-blue" />
              <span>MASTER 24-BIT</span>
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#04060C] mb-4">
              <img
                src={currentTrack.image}
                alt={currentTrack.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative z-10">
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-blue">
                {currentTrack.artist}
              </div>
              <div className="text-3xl font-poster font-bold uppercase tracking-tight leading-none">
                {currentTrack.title}
              </div>
            </div>
            <div className="absolute -bottom-5 left-3 right-3 font-poster font-bold text-[5rem] leading-[0.74] text-[#04060C]/[0.07] uppercase tracking-tighter select-none pointer-events-none whitespace-nowrap overflow-hidden">
              {currentTrack.title}
            </div>
          </div>

          {/* Right Poster: Solid Electric Blue Editorial Card */}
          <div className="md:col-span-7 rounded-[1.75rem] bg-[#0066FF] text-white p-8 md:p-10 pb-16 flex flex-col justify-between relative overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.22em] text-white/80 pb-4 mb-6 border-b border-white/25">
              <span>PLAYLIST OFICIAL</span>
              <GeometricAsterisk className="w-4 h-4 text-[#04060C]" />
              <span>LA PLATA · ARG</span>
            </div>

            <div className="relative z-10 my-auto">
              <h1 className="text-6xl md:text-8xl font-poster font-bold uppercase tracking-tight leading-[0.86] mb-4">
                PRODUCCIONES{" "}
                <span className="text-[#04060C]">PASILLO 17</span>
              </h1>
              <p className="text-white/90 text-sm md:text-base max-w-xl font-medium leading-relaxed mb-8">
                Escuchá una selección de nuestras producciones trabajadas en el
                estudio: grabación, producción de beats, mezcla y mastering.
              </p>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="px-8 py-4 bg-[#EAEAE4] hover:bg-[#04060C] text-[#04060C] hover:text-[#EAEAE4] rounded-full font-black text-xs uppercase tracking-[0.2em] transition-all shadow-xl flex items-center gap-2.5"
                >
                  {isPlaying ? (
                    <Pause size={16} fill="currentColor" />
                  ) : (
                    <Play size={16} fill="currentColor" />
                  )}
                  {isPlaying ? "PAUSAR REPRODUCCIÓN" : "REPRODUCIR PLAYLIST"}
                </button>
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className="w-12 h-12 rounded-full border border-white/30 bg-[#04060C]/20 hover:bg-[#04060C] flex items-center justify-center transition-colors"
                >
                  <Heart
                    size={18}
                    className={
                      isLiked ? "fill-white text-white" : "text-white"
                    }
                  />
                </button>
              </div>
            </div>

            <div className="absolute -bottom-6 left-4 right-4 font-poster font-bold text-[6rem] leading-[0.74] text-[#04060C]/15 uppercase tracking-tighter select-none pointer-events-none whitespace-nowrap overflow-hidden">
              CATALOGO * 17
            </div>
          </div>
        </div>

        {/* Tracklist Table */}
        <div className="bg-[#080D1A] rounded-[1.75rem] border border-white/15 overflow-hidden shadow-2xl">
          <div className="hidden md:grid grid-cols-[auto_2fr_1fr_auto] gap-4 px-6 py-4 border-b border-white/10 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
            <div className="w-8 text-center">#</div>
            <div>CANCIONES TRABAJADAS</div>
            <div>ARTISTA</div>
            <div className="w-12 text-center">
              <Clock size={14} className="mx-auto" />
            </div>
          </div>

          <div className="divide-y divide-white/10">
            {RELEASES.map((track, index) => {
              const isCurrent = currentTrack.id === track.id;
              return (
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04 }}
                  onClick={() => handlePlay(track)}
                  className={`group grid grid-cols-[auto_1fr_auto] md:grid-cols-[auto_2fr_1fr_auto] gap-4 items-center px-4 md:px-6 py-4 cursor-pointer transition-colors ${
                    isCurrent
                      ? "bg-brand-blue text-white"
                      : "hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="w-8 text-center font-poster font-bold text-lg">
                    0{index + 1}
                  </div>

                  <div className="flex items-center gap-4 min-w-0">
                    <img
                      src={track.image}
                      alt={track.title}
                      className="w-12 h-12 rounded-xl object-cover border border-white/15"
                    />
                    <div className="min-w-0">
                      <h4 className="font-poster font-bold text-2xl uppercase tracking-tight leading-none truncate">
                        {track.title}
                      </h4>
                      <p
                        className={`text-xs truncate mt-1 ${
                          isCurrent ? "text-white/85" : "text-slate-400"
                        }`}
                      >
                        {track.artist}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`hidden md:block text-xs font-bold uppercase tracking-wider ${
                      isCurrent ? "text-white" : "text-slate-400"
                    }`}
                  >
                    {track.artist}
                  </div>

                  <div
                    className={`w-12 text-center text-xs font-mono ${
                      isCurrent ? "text-white" : "text-slate-400"
                    }`}
                  >
                    {isCurrent ? formatTime(duration) : "3:30"}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Persistent Bottom Player */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#04060C]/95 backdrop-blur-xl border-t border-white/15 px-4 md:px-6 py-3.5 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 md:gap-4 flex-1 md:w-1/3 min-w-0">
            <img
              src={currentTrack.image}
              alt={currentTrack.title}
              className="w-12 h-12 rounded-xl object-cover border border-white/15"
            />
            <div className="min-w-0">
              <h4 className="font-poster font-bold text-xl uppercase tracking-tight text-white truncate leading-none">
                {currentTrack.title}
              </h4>
              <p className="text-xs text-slate-400 truncate mt-0.5">
                {currentTrack.artist}
              </p>
            </div>
          </div>

          <div className="flex md:hidden items-center gap-4">
            <button
              onClick={() => handlePlay(currentTrack)}
              className="w-11 h-11 rounded-full bg-[#EAEAE4] text-[#04060C] flex items-center justify-center shadow-lg"
            >
              {isPlaying ? (
                <Pause fill="currentColor" size={18} />
              ) : (
                <Play fill="currentColor" size={18} className="ml-0.5" />
              )}
            </button>
          </div>

          <div className="hidden md:flex flex-col items-center w-1/3">
            <div className="flex items-center gap-6 mb-2">
              <button
                onClick={handlePrev}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <SkipBack size={20} />
              </button>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-11 h-11 rounded-full bg-[#EAEAE4] text-[#04060C] flex items-center justify-center hover:scale-105 transition-transform"
              >
                {isPlaying ? (
                  <Pause fill="currentColor" size={18} />
                ) : (
                  <Play fill="currentColor" size={18} className="ml-0.5" />
                )}
              </button>
              <button
                onClick={handleNext}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <SkipForward size={20} />
              </button>
            </div>
            <div className="w-full max-w-md flex items-center gap-3 text-xs font-mono text-slate-400">
              <span>{formatTime(currentTime)}</span>
              <div className="flex-1 h-1.5 bg-white/10 rounded-full relative group">
                <input
                  type="range"
                  min={0}
                  max={duration || 0}
                  value={currentTime}
                  onChange={handleSeek}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div
                  className="h-full bg-brand-blue rounded-full relative pointer-events-none"
                  style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}
                />
              </div>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <div className="hidden md:flex items-center justify-end gap-4 w-1/3">
            <Volume2 size={18} className="text-slate-400" />
            <div className="w-24 h-1.5 bg-white/10 rounded-full relative group">
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={volume}
                onChange={handleVolumeChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <div
                className="h-full bg-brand-blue rounded-full pointer-events-none"
                style={{ width: `${volume * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaylistPage;
