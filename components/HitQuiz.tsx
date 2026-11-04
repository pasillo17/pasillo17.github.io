import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

const GeometricAsterisk = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M11 2h2v20h-2V2zm8.66 4l1 1.73-17.32 10-1-1.73 17.32-10zM3.34 7.73l1-1.73 17.32 10-1 1.73-17.32-10z" />
  </svg>
);

interface QuizOption {
  id: string;
  label: string;
  sublabel: string;
  scorePlan: "basic" | "standard" | "premium" | "deluxe";
}

const QUESTIONS: {
  step: number;
  title: string;
  subtitle: string;
  options: QuizOption[];
}[] = [
  {
    step: 1,
    title: "¿EN QUÉ ETAPA ESTÁ TU CANCIÓN HOY?",
    subtitle: "Elegí la opción que mejor se adapte a lo que tenés armado",
    options: [
      {
        id: "have_beat",
        label: "Ya tengo el beat / pista lista",
        sublabel: "Necesito grabar las voces en el estudio, mezclar y masterizar",
        scorePlan: "basic",
      },
      {
        id: "need_beat",
        label: "Tengo una idea o letra y necesito armar el Beat desde cero",
        sublabel: "Quiero producir la instrumental a medida y grabar las voces",
        scorePlan: "standard",
      },
      {
        id: "need_visual",
        label: "Quiero la producción completa + Video Visualizer y Fotos",
        sublabel: "Busco llevarme la canción terminada junto con el material visual en el estudio",
        scorePlan: "premium",
      },
      {
        id: "full_industry",
        label: "Busco un proyecto integral con Videoclip Oficial",
        sublabel: "Producción completa + Videoclip (@FourPolo) + Mastering DT.Bilardo",
        scorePlan: "deluxe",
      },
    ],
  },
  {
    step: 2,
    title: "¿QUÉ ES LO QUE MÁS TE INTERESA SUMAR EN ESTA SESIÓN?",
    subtitle: "Así te recomendamos el plan que mejor te rinda",
    options: [
      {
        id: "goal_clean",
        label: "Grabar cómodo y lograr un sonido limpio para plataformas",
        sublabel: "Capturar bien las voces y tener una mezcla prolija",
        scorePlan: "basic",
      },
      {
        id: "goal_hit",
        label: "Trabajar el beat y las voces paso a paso en el estudio",
        sublabel: "Dedicarle tiempo a los arreglos, melodías y dirección vocal",
        scorePlan: "standard",
      },
      {
        id: "goal_viral",
        label: "Tener también videos y fotos para difundir en redes",
        sublabel: "Salir con el Video Visualizer en formato horizontal y vertical (Reels/TikTok)",
        scorePlan: "premium",
      },
      {
        id: "goal_chart",
        label: "Armar un lanzamiento audiovisual completo a medida",
        sublabel: "Trabajar todo el proyecto de audio y video con el equipo completo",
        scorePlan: "deluxe",
      },
    ],
  },
  {
    step: 3,
    title: "¿PARA CUÁNDO TENÉS PENSADO GRABAR?",
    subtitle: "Coordinamos día y horario por WhatsApp según tu disponibilidad",
    options: [
      {
        id: "time_now",
        label: "Esta semana o la próxima",
        sublabel: "Ya tengo todo listo para coordinar fecha",
        scorePlan: "standard",
      },
      {
        id: "time_2payments",
        label: "Durante este mes (aprovechando los 2 pagos sin interés)",
        sublabel: "Reservo con el 50% de seña y el resto al terminar el tema",
        scorePlan: "premium",
      },
      {
        id: "time_consult",
        label: "Más adelante, primero quiero sacarme algunas dudas",
        sublabel: "Charlamos sobre la idea antes de definir fecha",
        scorePlan: "standard",
      },
    ],
  },
];

const PLAN_RESULTS = {
  basic: {
    name: "PLAN BÁSICO",
    price: "$70.000",
    paymentHighlight: "Reserva de turno con seña",
    badge: "RECOMENDADO PARA VOS",
    reason:
      "Como ya contás con la pista, con este plan tenés 2 horas de grabación con acompañamiento vocal, afinación detallada y mezcla + mastering para que tu canción quede lista para subir.",
    perks: [
      "2 Horas de Grabación con guía vocal",
      "Mezcla de voces + Mastering digital",
      "Revisiones incluidas para ajustar detalles",
    ],
  },
  standard: {
    name: "PLAN ESTÁNDAR",
    price: "$160.000",
    paymentHighlight: "Hasta 2 pagos sin interés de $80.000 (50% al reservar / 50% al entregar)",
    badge: "RECOMENDADO PARA VOS",
    reason:
      "Ideal para armar tu canción desde cero: producimos el beat a medida, grabamos durante 4 horas con dirección vocal y trabajamos la mezcla y el master completo.",
    perks: [
      "Beat personalizado desde cero",
      "4 Horas de Grabación + Dirección Vocal",
      "Mezcla completa, Master y Stems",
    ],
  },
  premium: {
    name: "PLAN PREMIUM",
    price: "$210.000",
    paymentHighlight: "Hasta 2 pagos sin interés de $105.000 (50% al reservar / 50% al entregar)",
    badge: "AUDIO + VIDEO EN ESTUDIO",
    reason:
      "Además del Beat 100% Exclusivo y 6 horas de estudio, te llevás la Sesión de Fotos y la Video Sesión Visualizer (adaptada en horizontal, reel y vertical) para acompañar la salida del tema.",
    perks: [
      "Beat 100% Exclusivo + 6 Horas de Estudio",
      "Video Sesión Visualizer en el Estudio (multiplataforma, reel y vertical)",
      "Sesión de Fotos + Mezcla y Mastering",
    ],
  },
  deluxe: {
    name: "PLAN DELUXE",
    price: "Personalizado",
    paymentHighlight: "Presupuesto a medida según el proyecto",
    badge: "PROYECTO INTEGRAL",
    reason:
      "Pensado para desarrollar el proyecto completo: producción musical en Pasillo17, mastering oficial por DT.Bilardo y rodaje de videoclip junto a @FourPolo.",
    perks: [
      "Producción Musical Completa + Mastering DT.Bilardo",
      "Videoclip Oficial junto a @FourPolo",
      "Acompañamiento en el lanzamiento y distribución",
    ],
  },
};

const HitQuiz: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<QuizOption[]>([]);
  const [artistName, setArtistName] = useState("");

  const handleSelectOption = (option: QuizOption) => {
    const updated = [...answers, option];
    setAnswers(updated);
    setCurrentStep((prev) => prev + 1);
  };

  const handleReset = () => {
    setAnswers([]);
    setCurrentStep(0);
  };

  const getRecommendedPlanKey = (): "basic" | "standard" | "premium" | "deluxe" => {
    if (answers.length === 0) return "standard";
    const first = answers[0]?.scorePlan;
    const second = answers[1]?.scorePlan;

    if (first === "deluxe" || second === "deluxe") return "deluxe";
    if (first === "premium" || second === "premium") return "premium";
    if (first === "basic" && second === "basic") return "basic";
    return "standard";
  };

  const recommendedKey = getRecommendedPlanKey();
  const result = PLAN_RESULTS[recommendedKey];

  const buildWhatsappUrl = () => {
    const namePart = artistName.trim() ? `Soy ${artistName.trim()}. ` : "";
    const step1Text = answers[0]?.label || "";
    const step2Text = answers[1]?.label || "";
    const step3Text = answers[2]?.label || "";

    const text = `Buenas Alejo! ${namePart}Estuve viendo la web de Pasillo17:\n• Etapa: ${step1Text}\n• Idea: ${step2Text}\n• Fecha estimada: ${step3Text}\n\nMe interesó el *${result.name} (${result.price})*. ¿Cómo podemos coordinar?`;
    return `https://wa.me/5492216248756?text=${encodeURIComponent(text)}`;
  };

  return (
    <section
      id="quiz"
      className="py-28 relative bg-[#04060C] overflow-hidden border-t border-white/10"
    >
      {/* Background Blue Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-brand-blue/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-8 border-b border-white/10 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <GeometricAsterisk className="w-5 h-5 text-brand-blue" />
              <span className="text-[11px] font-bold tracking-[0.25em] text-blue-400 uppercase">
                05 / GUÍA RÁPIDA EN 3 PASOS
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-poster font-black text-[#EAEAE4] uppercase tracking-tighter leading-[0.95]">
              ¿NO SABÉS QUÉ PLAN{" "}
              <span className="text-brand-blue">ELEGIR?</span>
            </h2>
          </div>
          <p className="text-slate-400 text-sm md:text-base font-medium max-w-md leading-relaxed">
            Respondé estas 3 preguntas según lo que tengas pensado y te
            orientamos con el plan ideal para tu proyecto.
          </p>
        </div>

        {/* Main Interactive Poster Card */}
        <div className="rounded-[1.75rem] border border-white/15 bg-[#080D1A] p-7 md:p-10 pb-16 relative overflow-hidden shadow-2xl">
          {/* Top Technical Spec Bar */}
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 pb-4 mb-8 border-b border-white/10">
            <span>
              {currentStep < QUESTIONS.length
                ? `PASO 0${currentStep + 1} — 0${QUESTIONS.length}`
                : "RECOMENDACIÓN PERSONALIZADA"}
            </span>
            <GeometricAsterisk className="w-4 h-4 text-brand-blue" />
            <span>PASILLO 17 ESTUDIO</span>
          </div>

          <AnimatePresence mode="wait">
            {currentStep < QUESTIONS.length ? (
              <motion.div
                key={`step-${currentStep}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="relative z-10"
              >
                <h3 className="text-2xl md:text-3xl font-poster font-black text-[#EAEAE4] uppercase tracking-tighter leading-tight mb-2">
                  {QUESTIONS[currentStep].title}
                </h3>
                <p className="text-slate-400 text-sm mb-8">
                  {QUESTIONS[currentStep].subtitle}
                </p>

                <div className="grid gap-4">
                  {QUESTIONS[currentStep].options.map((opt, idx) => (
                    <button
                      key={opt.id}
                      onClick={() => handleSelectOption(opt)}
                      className="w-full text-left p-5 md:p-6 rounded-2xl border border-white/15 bg-[#04060C] hover:bg-[#EAEAE4] hover:border-[#EAEAE4] text-[#EAEAE4] hover:text-[#04060C] transition-all duration-300 group flex items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-4">
                        <span className="font-poster font-black text-xl text-brand-blue group-hover:text-brand-blue leading-none mt-0.5">
                          0{idx + 1}
                        </span>
                        <div>
                          <div className="text-base md:text-lg font-bold transition-colors">
                            {opt.label}
                          </div>
                          <div className="text-xs md:text-sm text-slate-400 group-hover:text-[#04060C]/75 mt-1 transition-colors">
                            {opt.sublabel}
                          </div>
                        </div>
                      </div>
                      <div className="w-11 h-11 rounded-full bg-white/5 border border-white/15 group-hover:bg-brand-blue group-hover:border-brand-blue flex items-center justify-center shrink-0 transition-all">
                        <ArrowRight
                          size={18}
                          className="text-[#EAEAE4] group-hover:text-white group-hover:translate-x-0.5 transition-all"
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="text-left relative z-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest bg-[#EAEAE4] text-[#04060C]">
                    <GeometricAsterisk className="w-3.5 h-3.5 text-brand-blue" />
                    {result.badge}
                  </span>
                  <button
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white transition-colors"
                  >
                    <RotateCcw size={13} /> Volver a empezar
                  </button>
                </div>

                {/* Solid Electric Blue Result Poster */}
                <div className="p-7 md:p-9 rounded-2xl bg-[#0066FF] text-white mb-6 relative overflow-hidden">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-6 border-b border-white/25">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-[0.2em] text-white/80 mb-1">
                        TU PLAN IDEAL EN PASILLO17:
                      </div>
                      <h3 className="text-3xl md:text-4xl font-poster font-black text-white uppercase tracking-tighter leading-none">
                        {result.name}
                      </h3>
                    </div>
                    <div className="md:text-right">
                      <div className="text-3xl md:text-4xl font-poster font-black text-[#04060C] leading-none">
                        {result.price}
                      </div>
                      <div className="text-xs font-bold text-white/90 uppercase tracking-wider mt-2">
                        {result.paymentHighlight}
                      </div>
                    </div>
                  </div>

                  <p className="text-white/95 text-sm md:text-base leading-relaxed mb-6 font-medium">
                    {result.reason}
                  </p>

                  <div className="grid sm:grid-cols-3 gap-3 mb-6">
                    {result.perks.map((perk, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-[#04060C]/25 border border-white/20 flex items-start gap-2.5"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-[#EAEAE4] shrink-0 mt-0.5"
                        />
                        <span className="text-xs font-bold text-white leading-snug">
                          {perk}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Optional Artist Name Input */}
                  <div className="mb-6">
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/90 mb-2">
                      Tu Nombre o Nombre Artístico (opcional):
                    </label>
                    <input
                      type="text"
                      value={artistName}
                      onChange={(e) => setArtistName(e.target.value)}
                      placeholder="Escribí tu nombre acá..."
                      className="w-full px-4 py-3.5 rounded-xl bg-[#04060C] border border-white/20 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#EAEAE4]"
                    />
                  </div>

                  <a
                    href={buildWhatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 px-6 rounded-xl bg-[#EAEAE4] hover:bg-[#04060C] text-[#04060C] hover:text-[#EAEAE4] font-black text-sm md:text-base uppercase tracking-widest flex items-center justify-center gap-3 shadow-2xl transition-all"
                  >
                    <MessageCircle size={20} />
                    CONSULTAR POR WHATSAPP
                    <ArrowUpRight size={18} />
                  </a>

                  <div className="mt-4 flex items-center justify-center gap-2 text-xs text-white/85 font-medium">
                    <ShieldCheck size={15} />
                    <span>
                      Hablás directo conmigo para sacarte cualquier duda y
                      coordinar sin compromiso.
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Giant Cropped Bottom Wordmark */}
          <div className="absolute -bottom-4 left-4 right-4 font-poster font-black text-[3.8rem] leading-[0.78] text-white/[0.04] uppercase tracking-tighter select-none pointer-events-none whitespace-nowrap overflow-hidden">
            PROYECTO * 17
          </div>
        </div>
      </div>
    </section>
  );
};

export default HitQuiz;
