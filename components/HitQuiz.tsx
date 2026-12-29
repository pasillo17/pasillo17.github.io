import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CornerDownLeft,
  X,
  ArrowRight,
  ArrowLeft,
  Check,
  MessageCircle,
  RotateCcw,
} from "lucide-react";
import { SERVICES } from "../constants";

interface QuizAnswers {
  stage: "beat_ready" | "from_scratch" | "full_launch" | null;
  visual: "audio_only" | "visualizer" | "videoclip" | null;
  genre: string;
  artistName: string;
}

const INITIAL_ANSWERS: QuizAnswers = {
  stage: null,
  visual: null,
  genre: "",
  artistName: "",
};

const GENRES = [
  "RKT / Cumbia 420 / Turreo",
  "Trap / Reggaeton / Urbano",
  "Pop / Melódico / Acústico",
  "Otro estilo (lo vemos juntos)",
];

const HitQuiz: React.FC = () => {
  const [isPressed, setIsPressed] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [answers, setAnswers] = useState<QuizAnswers>(INITIAL_ANSWERS);

  const triggerKeycap = () => {
    setIsPressed(true);
    setTimeout(() => {
      setIsPressed(false);
      setModalOpen(true);
    }, 140);
  };

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  const computeRecommendedService = () => {
    if (answers.visual === "videoclip") {
      return SERVICES.find((s) => s.id === "deluxe") || SERVICES[3];
    }
    if (answers.visual === "visualizer") {
      return SERVICES.find((s) => s.id === "premium") || SERVICES[2];
    }
    if (answers.stage === "beat_ready") {
      return SERVICES.find((s) => s.id === "basic") || SERVICES[0];
    }
    if (answers.stage === "full_launch") {
      return SERVICES.find((s) => s.id === "premium") || SERVICES[2];
    }
    return SERVICES.find((s) => s.id === "standard") || SERVICES[1];
  };

  const recommended = computeRecommendedService();

  const stageLabel =
    answers.stage === "beat_ready"
      ? "Ya tengo el beat, quiero grabar y mezclar mis voces"
      : answers.stage === "from_scratch"
      ? "Quiero armar el beat y grabar el tema desde cero"
      : "Quiero producción completa lista para lanzar";

  const visualLabel =
    answers.visual === "audio_only"
      ? "Solo audio (mezcla y mastering)"
      : answers.visual === "visualizer"
      ? "Video Sesión Visualizer en el estudio + fotos"
      : "Videoclip oficial con @FourPolo + Mastering DT.Bilardo";

  const whatsappHref = (() => {
    const intro = answers.artistName.trim()
      ? `Buenas Alejo! Soy ${answers.artistName.trim()}.`
      : "Buenas Alejo!";
    const msg = `${intro} Hice la guía rápida en la web de Pasillo17 y me recomendó el Plan ${recommended.title} (${recommended.price}).\n\n• Etapa: ${stageLabel}\n• Visual: ${visualLabel}\n• Estilo: ${answers.genre || "A definir"}\n\n¿Qué días tenés disponibles para charlar y coordinar?`;
    return `https://wa.me/5492216248756?text=${encodeURIComponent(msg)}`;
  })();

  const resetQuiz = () => {
    setAnswers(INITIAL_ANSWERS);
    setStep(1);
  };

  return (
    <section
      id="guia"
      className="py-20 md:py-28 bg-[#F5F4F0] dark:bg-[#06070B] text-[#0A0B0F] dark:text-[#F5F4F0] border-b border-[#0A0B0F]/10 dark:border-white/10 transition-colors"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
        <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#0066FF] dark:text-[#4D94FF] mb-4">
          (04) — Empezá acá
        </div>

        <h2 className="font-black text-3xl sm:text-5xl md:text-[3.5rem] leading-[1.0] tracking-[-0.035em] text-balance max-w-3xl mx-auto">
          Un toque y encontramos tu plan.
        </h2>

        <p className="mt-4 text-sm sm:text-base text-[#0A0B0F]/70 dark:text-[#F5F4F0]/65 max-w-xl mx-auto leading-relaxed">
          Si dudás entre grabar sobre una pista, producir de cero o sumar video
          en el estudio, apretá la tecla y en 30 segundos te orientamos.
        </p>

        {/* Giant Tactile 3D Mechanical Studio Keycap (bemanagement signature interaction) */}
        <div className="mt-12 md:mt-14 flex flex-col items-center">
          <div className="keycap-well p-3.5 sm:p-4 rounded-[2rem] border border-[#0A0B0F]/20 dark:border-white/15 inline-block">
            <button
              type="button"
              onClick={triggerKeycap}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  triggerKeycap();
                }
              }}
              aria-label="Apretá acá para abrir la guía rápida de 3 pasos"
              className={`keycap-body ${
                isPressed ? "is-pressed" : ""
              } w-[290px] sm:w-[400px] md:w-[460px] h-[124px] sm:h-[148px] rounded-[1.4rem] p-2.5 text-left cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0066FF]/50`}
            >
              <div className="keycap-top w-full h-full rounded-[1.05rem] px-6 sm:px-8 py-5 flex flex-col justify-between border border-white/10">
                {/* Top row: studio LED bar + 17 legend */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-[#60A5FA]">
                    <span className="w-2 h-2 rounded-full bg-[#0066FF] shadow-[0_0_10px_#0066FF]" />
                    PASILLO 17 · PAD
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/40">
                    3 PASOS
                  </span>
                </div>

                {/* Bottom row: Big Enter CTA */}
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <div className="font-black text-2xl sm:text-3xl tracking-[-0.03em] text-white leading-none">
                      Apretá acá
                    </div>
                    <div className="text-[11px] font-medium text-white/50 mt-1">
                      Elegí tu plan ideal y pasá a WhatsApp
                    </div>
                  </div>
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#0066FF] text-white flex items-center justify-center shadow-[0_6px_18px_rgba(0,102,255,0.45)] shrink-0">
                    <CornerDownLeft size={22} strokeWidth={2.5} />
                  </div>
                </div>
              </div>
            </button>
          </div>

          <span className="mt-5 text-xs font-semibold text-[#0A0B0F]/50 dark:text-[#F5F4F0]/45">
            Hacé clic en la tecla o presioná Enter cuando esté seleccionada
          </span>
        </div>
      </div>

      {/* 3-Step Quick Recommendation Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-3xl bg-[#F5F4F0] dark:bg-[#0E1118] text-[#0A0B0F] dark:text-[#F5F4F0] border border-[#0A0B0F]/15 dark:border-white/15 shadow-2xl overflow-hidden text-left"
            >
              {/* Modal Top Bar */}
              <div className="px-6 sm:px-8 py-5 border-b border-[#0A0B0F]/10 dark:border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-md bg-[#0066FF] text-white font-black text-xs flex items-center justify-center">
                    17
                  </span>
                  <div>
                    <div className="font-bold text-xs uppercase tracking-[0.16em] text-[#0066FF] dark:text-[#60A5FA]">
                      {step < 4 ? `Guía rápida · Paso ${step} de 3` : "Plan recomendado"}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Cerrar guía rápida"
                  className="w-9 h-9 rounded-full border border-[#0A0B0F]/15 dark:border-white/15 flex items-center justify-center hover:bg-[#0A0B0F] hover:text-white dark:hover:bg-white dark:hover:text-[#0A0B0F] transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Progress Hairline */}
              <div className="h-1 bg-[#0A0B0F]/10 dark:bg-white/10">
                <div
                  className="h-full bg-[#0066FF] transition-all duration-300"
                  style={{ width: `${(step / 4) * 100}%` }}
                />
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8">
                {step === 1 && (
                  <div>
                    <h3 className="font-black text-2xl tracking-[-0.025em] mb-2">
                      ¿En qué punto está tu canción hoy?
                    </h3>
                    <p className="text-xs sm:text-sm text-[#0A0B0F]/65 dark:text-[#F5F4F0]/65 mb-6">
                      Elegí la opción que mejor describa lo que ya tenés armado.
                    </p>

                    <div className="space-y-3">
                      {[
                        {
                          id: "beat_ready" as const,
                          title: "Ya tengo el beat listo",
                          desc: "Quiero ir al estudio a grabar mis voces, afinar, mezclar y masterizar.",
                        },
                        {
                          id: "from_scratch" as const,
                          title: "Tengo una idea o letra y quiero armar todo de cero",
                          desc: "Necesito beat personalizado, dirección vocal, arreglos, mezcla y master.",
                        },
                        {
                          id: "full_launch" as const,
                          title: "Quiero un lanzamiento completo con audio y visual",
                          desc: "Busco producir el tema con beat exclusivo y contenido listo para redes.",
                        },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setAnswers((prev) => ({ ...prev, stage: opt.id }));
                            setStep(2);
                          }}
                          className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                            answers.stage === opt.id
                              ? "border-[#0066FF] bg-[#0066FF]/10"
                              : "border-[#0A0B0F]/12 dark:border-white/12 bg-white dark:bg-[#06070B] hover:border-[#0066FF]"
                          }`}
                        >
                          <div>
                            <div className="font-bold text-sm">{opt.title}</div>
                            <div className="text-xs text-[#0A0B0F]/60 dark:text-[#F5F4F0]/60 mt-0.5">
                              {opt.desc}
                            </div>
                          </div>
                          <ArrowRight size={16} className="text-[#0066FF] shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h3 className="font-black text-2xl tracking-[-0.025em] mb-2">
                      ¿Querés sumar contenido visual al lanzamiento?
                    </h3>
                    <p className="text-xs sm:text-sm text-[#0A0B0F]/65 dark:text-[#F5F4F0]/65 mb-6">
                      Podés salir solo con tu audio terminado o llevarte también video y fotos.
                    </p>

                    <div className="space-y-3">
                      {[
                        {
                          id: "audio_only" as const,
                          title: "Solo audio por ahora",
                          desc: "Me enfoco en que la canción suene impecable en plataformas.",
                        },
                        {
                          id: "visualizer" as const,
                          title: "Video Sesión Visualizer en el estudio + fotos",
                          desc: "Formato horizontal para YouTube y vertical para Reels/TikTok.",
                        },
                        {
                          id: "videoclip" as const,
                          title: "Videoclip Oficial + Mastering DT.Bilardo",
                          desc: "Producción integral junto a @FourPolo pensada a medida.",
                        },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setAnswers((prev) => ({ ...prev, visual: opt.id }));
                            setStep(3);
                          }}
                          className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                            answers.visual === opt.id
                              ? "border-[#0066FF] bg-[#0066FF]/10"
                              : "border-[#0A0B0F]/12 dark:border-white/12 bg-white dark:bg-[#06070B] hover:border-[#0066FF]"
                          }`}
                        >
                          <div>
                            <div className="font-bold text-sm">{opt.title}</div>
                            <div className="text-xs text-[#0A0B0F]/60 dark:text-[#F5F4F0]/60 mt-0.5">
                              {opt.desc}
                            </div>
                          </div>
                          <ArrowRight size={16} className="text-[#0066FF] shrink-0" />
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold opacity-60 hover:opacity-100"
                    >
                      <ArrowLeft size={14} />
                      <span>Volver al paso 1</span>
                    </button>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <h3 className="font-black text-2xl tracking-[-0.025em] mb-2">
                      ¿Qué estilo buscás y cómo te llamás?
                    </h3>
                    <p className="text-xs sm:text-sm text-[#0A0B0F]/65 dark:text-[#F5F4F0]/65 mb-5">
                      Elegí un género de referencia para prepararnos antes de charlar.
                    </p>

                    <div className="grid sm:grid-cols-2 gap-2.5 mb-5">
                      {GENRES.map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setAnswers((prev) => ({ ...prev, genre: g }))}
                          className={`text-left px-4 py-3 rounded-xl border text-xs font-bold transition-colors ${
                            answers.genre === g
                              ? "border-[#0066FF] bg-[#0066FF] text-white"
                              : "border-[#0A0B0F]/12 dark:border-white/12 bg-white dark:bg-[#06070B] hover:border-[#0066FF]"
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>

                    <div className="mb-6">
                      <label
                        htmlFor="quiz-artist-name"
                        className="block text-[11px] font-bold uppercase tracking-[0.14em] opacity-65 mb-2"
                      >
                        Tu nombre o proyecto artístico (opcional)
                      </label>
                      <input
                        id="quiz-artist-name"
                        type="text"
                        value={answers.artistName}
                        onChange={(e) =>
                          setAnswers((prev) => ({ ...prev, artistName: e.target.value }))
                        }
                        placeholder="Ej: Santi / Tu AKA"
                        className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#06070B] border border-[#0A0B0F]/15 dark:border-white/15 text-sm font-medium focus:outline-none focus:border-[#0066FF]"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold opacity-60 hover:opacity-100"
                      >
                        <ArrowLeft size={14} />
                        <span>Atrás</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setStep(4)}
                        className="px-6 py-3 rounded-full bg-[#0066FF] hover:bg-[#0052CC] text-white font-bold text-xs uppercase tracking-[0.12em] inline-flex items-center gap-2 transition-colors"
                      >
                        <span>Ver mi plan ideal</span>
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div>
                    <div className="p-5 rounded-2xl bg-[#0A0B0F] text-white mb-6">
                      <div className="flex items-baseline justify-between gap-4 flex-wrap pb-4 mb-4 border-b border-white/15">
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#60A5FA]">
                            Recomendación para tu tema
                          </div>
                          <h3 className="font-black text-3xl tracking-tight mt-0.5">
                            Plan {recommended.title}
                          </h3>
                        </div>
                        <div className="text-right">
                          <div className="font-black text-2xl sm:text-3xl tabular-nums">
                            {recommended.price}
                          </div>
                          {recommended.installments && (
                            <div className="text-[11px] font-semibold text-[#60A5FA]">
                              {recommended.installments}
                            </div>
                          )}
                        </div>
                      </div>

                      <ul className="space-y-2">
                        {recommended.features.map((feat, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-white/85">
                            <Check size={14} className="text-[#60A5FA] mt-0.5 shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-4 px-6 rounded-full bg-[#0066FF] hover:bg-[#0052CC] text-white font-bold text-xs uppercase tracking-[0.14em] flex items-center justify-center gap-2 shadow-lg transition-colors"
                    >
                      <MessageCircle size={16} />
                      <span>Enviar resumen por WhatsApp</span>
                    </a>

                    <div className="mt-4 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={resetQuiz}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold opacity-65 hover:opacity-100"
                      >
                        <RotateCcw size={13} />
                        <span>Volver a responder</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setModalOpen(false)}
                        className="text-xs font-semibold opacity-65 hover:opacity-100"
                      >
                        Ver todos los planes
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default HitQuiz;
