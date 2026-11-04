import React from "react";
import { motion } from "framer-motion";
import {
  Check,
  Mic,
  AudioWaveform,
  Disc,
  Crown,
  Sparkles,
  Zap,
  ArrowRight,
  CreditCard,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { SERVICES } from "../constants";

const icons = {
  mic: Mic,
  waveform: AudioWaveform,
  disc: Disc,
  crown: Crown,
};

const GeometricAsterisk = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M11 2h2v20h-2V2zm8.66 4l1 1.73-17.32 10-1-1.73 17.32-10zM3.34 7.73l1-1.73 17.32 10-1 1.73-17.32-10z" />
  </svg>
);

const cardStyles = {
  basic: {
    base: "border-white/15 bg-[#070B14]",
    hover: "hover:border-blue-500/50 hover:shadow-[0_0_40px_rgba(0,102,255,0.15)]",
    icon: "text-blue-400",
    button: "bg-white/10 text-[#EAEAE4] hover:bg-brand-blue hover:text-white border border-white/15",
    text: "text-slate-300",
    glow: "from-blue-500/10 to-transparent",
    badge: "bg-slate-800 text-slate-300",
    installmentBox: "border-white/10 bg-white/5 text-slate-300",
    watermark: "text-white/[0.04]",
  },
  standard: {
    base: "border-brand-blue bg-[#0066FF]",
    hover: "hover:shadow-[0_0_55px_rgba(0,102,255,0.35)]",
    icon: "text-white",
    button:
      "bg-[#EAEAE4] text-[#04060C] hover:bg-white shadow-[0_10px_25px_rgba(0,0,0,0.25)]",
    text: "text-white/95",
    glow: "from-white/10 to-transparent",
    badge: "bg-[#04060C] text-[#EAEAE4]",
    installmentBox:
      "border-white/30 bg-[#04060C]/25 text-white",
    watermark: "text-[#04060C]/15",
  },
  premium: {
    base: "border-blue-400/50 bg-[#081124] shadow-[0_0_35px_rgba(0,102,255,0.18)]",
    hover:
      "hover:border-blue-400 hover:shadow-[0_0_45px_rgba(0,102,255,0.3)]",
    icon: "text-blue-300",
    button:
      "bg-brand-blue text-white hover:bg-blue-600 shadow-[0_0_25px_rgba(0,102,255,0.45)]",
    text: "text-slate-100",
    glow: "from-brand-blue/20 to-transparent",
    badge: "bg-brand-blue text-white",
    installmentBox:
      "border-blue-400/40 bg-brand-blue/15 text-blue-200",
    watermark: "text-brand-blue/[0.08]",
  },
};

const Pricing: React.FC = () => {
  const standardServices = SERVICES.slice(0, 3);
  const deluxeService = SERVICES[3];

  return (
    <section
      id="pricing"
      className="py-28 relative bg-[#04060C] overflow-hidden border-t border-white/10"
    >
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-blue/10 rounded-full blur-[130px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-20">
        {/* Top Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-white/10 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <GeometricAsterisk className="w-5 h-5 text-brand-blue" />
              <span className="text-[11px] font-bold tracking-[0.25em] text-blue-400 uppercase">
                04 / PLANES DE PRODUCCIÓN · HASTA 2 PAGOS SIN INTERÉS
              </span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-5xl md:text-6xl font-poster font-black text-[#EAEAE4] uppercase tracking-tighter leading-[0.95]"
            >
              ELEGÍ EL PLAN PARA{" "}
              <span className="text-brand-blue">TU PROYECTO</span>
            </motion.h2>
          </div>
          <p className="text-slate-400 max-w-md text-sm md:text-base font-medium leading-relaxed">
            Podés reservar tu fecha en el estudio abonando el{" "}
            <span className="text-[#EAEAE4] font-bold">50% de seña</span> y el 50%
            restante una vez terminado el trabajo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 mb-14 items-stretch">
          {standardServices.map((service, i) => {
            const Icon = icons[service.icon as keyof typeof icons];
            const styleId = service.id as keyof typeof cardStyles;
            const style = cardStyles[styleId];

            const isRecommended = service.recommended;
            const isUltra = service.id === "premium";

            const whatsappMessage = encodeURIComponent(
              `Buenas Alejo! Quería consultarte disponibilidad para el Plan ${service.title} (${service.price}).`,
            );
            const whatsappUrl = `https://wa.me/5492216248756?text=${whatsappMessage}`;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`relative rounded-[1.75rem] border p-7 md:p-8 flex flex-col overflow-hidden transition-all duration-300 ${style.base} ${style.hover} ${
                  isRecommended
                    ? "lg:-mt-4 lg:mb-4 z-10"
                    : "z-0"
                }`}
              >
                {/* Subtle gradient overlay */}
                <div
                  className={`absolute top-0 left-0 w-full h-full bg-gradient-to-b ${style.glow} opacity-50 pointer-events-none`}
                ></div>

                {/* Giant cropped bottom poster wordmark */}
                <div
                  className={`absolute -bottom-4 left-3 right-3 font-poster font-black text-[3.5rem] leading-[0.78] uppercase tracking-tighter select-none pointer-events-none overflow-hidden whitespace-nowrap ${style.watermark}`}
                >
                  {service.title}
                </div>

                <div className="relative z-10 flex flex-col h-full">
                  {/* Top Editorial Spec Row */}
                  <div className="flex items-center justify-between gap-2 mb-6 pb-4 border-b border-white/15">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`text-xs font-poster font-black tracking-widest ${
                          isRecommended ? "text-white/80" : "text-blue-400"
                        }`}
                      >
                        0{i + 1} / PLAN
                      </span>
                      <GeometricAsterisk
                        className={`w-3.5 h-3.5 ${
                          isRecommended ? "text-[#04060C]" : "text-brand-blue"
                        }`}
                      />
                    </div>

                    {isRecommended && (
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-[#04060C] text-[#EAEAE4]">
                        <Zap size={11} className="fill-current text-blue-400" /> MÁS ELEGIDO
                      </div>
                    )}

                    {isUltra && (
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-brand-blue text-white">
                        <Sparkles size={11} /> AUDIO + VIDEO
                      </div>
                    )}

                    {!isRecommended && !isUltra && (
                      <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                        <Icon strokeWidth={1.75} className={`w-4 h-4 ${style.icon}`} />
                      </div>
                    )}
                  </div>

                  {/* Plan Title & Subtitle */}
                  <div className="mb-5">
                    <h3 className="text-2xl md:text-3xl font-poster font-black text-white uppercase tracking-tighter leading-none mb-2">
                      {service.title}
                    </h3>
                    <p
                      className={`text-sm leading-snug ${
                        isRecommended ? "text-white/90 font-medium" : "text-slate-300"
                      }`}
                    >
                      {service.subtitle}
                    </p>
                  </div>

                  {/* Price + Installments Highlight */}
                  <div
                    className={`mb-6 pb-6 border-b ${
                      isRecommended ? "border-white/25" : "border-white/10"
                    }`}
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl md:text-5xl font-black text-white font-poster tracking-tighter leading-none">
                        {service.price}
                      </span>
                      <span
                        className={`text-xs font-bold tracking-widest uppercase ${
                          isRecommended ? "text-white/80" : "text-slate-400"
                        }`}
                      >
                        {service.priceUnit}
                      </span>
                    </div>

                    {service.installments && (
                      <div
                        className={`mt-4 px-3.5 py-2 rounded-xl border text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${style.installmentBox}`}
                      >
                        <CreditCard size={14} className="shrink-0" />
                        <span>{service.installments}</span>
                      </div>
                    )}
                  </div>

                  {/* Who is this for box */}
                  {service.idealFor && (
                    <div
                      className={`mb-6 p-3.5 rounded-xl border text-xs leading-relaxed ${
                        isRecommended
                          ? "bg-[#04060C]/20 border-white/20 text-white"
                          : "bg-white/[0.03] border-white/10 text-slate-300"
                      }`}
                    >
                      <span className="font-bold uppercase tracking-wider block mb-0.5 text-white">
                        ¿Para quién es?
                      </span>
                      {service.idealFor}
                    </div>
                  )}

                  {/* Deliverables List */}
                  <ul className="space-y-3.5 mb-8 flex-grow">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 group">
                        <div
                          className={`mt-0.5 rounded-full p-1 shrink-0 ${
                            isRecommended
                              ? "bg-[#04060C]/30 border border-white/30"
                              : "bg-white/5 border border-white/10"
                          }`}
                        >
                          <Check
                            size={12}
                            className={style.icon}
                            strokeWidth={3}
                          />
                        </div>
                        <span
                          className={`text-sm tracking-wide leading-snug ${
                            feature.includes("Video Sesión Visualizer")
                              ? "text-blue-300 font-bold"
                              : style.text
                          }`}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {service.deliveryTime && (
                    <div
                      className={`flex items-center gap-1.5 text-[11px] font-semibold mb-3 ${
                        isRecommended ? "text-white/85" : "text-slate-400"
                      }`}
                    >
                      <Clock
                        size={12}
                        className={isRecommended ? "text-white" : "text-blue-400"}
                      />
                      <span>{service.deliveryTime}</span>
                    </div>
                  )}

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-auto w-full py-4 rounded-xl font-black tracking-widest text-xs uppercase transition-all duration-300 text-center flex items-center justify-center gap-2 group ${style.button}`}
                  >
                    {service.ctaText}
                    <ArrowRight
                      size={16}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Guarantee / Revisions Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto mb-16 rounded-2xl border border-white/15 bg-[#EAEAE4] text-[#04060C] p-6 md:p-7 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl"
        >
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-xl bg-brand-blue text-white flex items-center justify-center shrink-0">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="text-base md:text-lg font-poster font-black text-[#04060C] uppercase tracking-tight">
                TRABAJO PERSONALIZADO Y REVISIONES INCLUIDAS
              </h4>
              <p className="text-xs md:text-sm text-[#04060C]/80 font-medium">
                En todos los planes escuchamos la mezcla juntos y hacemos los
                ajustes necesarios hasta que estés 100% conforme con tu canción.
              </p>
            </div>
          </div>
          <a
            href="#quiz"
            className="shrink-0 px-5 py-3 rounded-xl bg-[#04060C] hover:bg-brand-blue text-[#EAEAE4] hover:text-white text-xs font-black uppercase tracking-widest transition-all"
          >
            AYUDAME A ELEGIR →
          </a>
        </motion.div>

        {/* Deluxe Plan (Horizontal layout in Gold) */}
        {deluxeService &&
          (() => {
            const Icon = icons[deluxeService.icon as keyof typeof icons];
            const whatsappMessage = encodeURIComponent(
              `Buenas Alejo! Quería consultarte sobre el Plan ${deluxeService.title} para armar un proyecto completo.`,
            );
            const whatsappUrl = `https://wa.me/5492216248756?text=${whatsappMessage}`;

            return (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="max-w-5xl mx-auto mt-12 relative group"
              >
                <div className="relative border border-[#FACC15]/35 bg-gradient-to-b from-[#171200] to-[#080600] rounded-[2rem] overflow-hidden shadow-2xl">
                  <div className="flex flex-col md:flex-row">
                    <div className="w-full md:w-5/12 p-8 md:p-10 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#FACC15]/20 relative overflow-hidden">
                      <div className="relative z-10">
                        <div className="flex items-center justify-between mb-6">
                          <span className="text-xs font-poster font-black tracking-widest text-[#FACC15]">
                            04 / PROYECTO INTEGRAL
                          </span>
                          <GeometricAsterisk className="w-4 h-4 text-[#FACC15]" />
                        </div>

                        <div className="flex items-center gap-4 mb-5">
                          <div className="w-14 h-14 rounded-2xl bg-[#FACC15]/10 flex items-center justify-center border border-[#FACC15]/30">
                            <Icon className="w-7 h-7 text-[#FACC15]" />
                          </div>
                          <div>
                            <h3 className="text-2xl md:text-3xl font-poster font-black text-white tracking-tighter uppercase leading-none">
                              {deluxeService.title}
                            </h3>
                            <div className="text-[#FACC15] text-xs font-bold tracking-[0.15em] uppercase mt-1">
                              {deluxeService.subtitle}
                            </div>
                          </div>
                        </div>

                        <div className="mb-6">
                          <span className="text-3xl md:text-4xl font-poster font-black text-white tracking-tighter uppercase">
                            {deluxeService.price}
                          </span>
                          <span className="text-slate-400 text-xs font-bold tracking-widest uppercase block mt-1">
                            {deluxeService.priceUnit}
                          </span>
                        </div>

                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-4 rounded-xl font-black bg-[#FACC15] text-black hover:bg-[#EAB308] transition-all uppercase tracking-widest text-xs flex items-center justify-center gap-2 group/btn"
                        >
                          {deluxeService.ctaText}
                          <ArrowRight
                            size={16}
                            className="group-hover/btn:translate-x-1 transition-transform"
                          />
                        </a>
                      </div>
                    </div>

                    <div className="w-full md:w-7/12 p-8 md:p-10 relative">
                      <h4 className="text-xs font-black text-[#FACC15] tracking-[0.2em] mb-5 flex items-center gap-4 uppercase">
                        <span>La Experiencia Ejecutiva Completa</span>
                        <span className="h-[1px] flex-grow bg-[#FACC15]/30"></span>
                      </h4>

                      {deluxeService.idealFor && (
                        <p className="text-xs text-slate-300 mb-6 bg-white/5 border border-[#FACC15]/20 rounded-xl p-3.5">
                          {deluxeService.idealFor}
                        </p>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                        {deluxeService.features.map((feature, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <div className="mt-0.5 shrink-0 w-5 h-5 rounded-full bg-[#FACC15]/10 border border-[#FACC15]/30 flex items-center justify-center">
                              <Check
                                size={11}
                                strokeWidth={3}
                                className="text-[#FACC15]"
                              />
                            </div>
                            <span
                              className={`text-sm leading-snug font-medium tracking-wide ${
                                feature.includes("DT.Bilardo")
                                  ? "text-white font-bold"
                                  : "text-slate-300"
                              }`}
                            >
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })()}
      </div>
    </section>
  );
};

export default Pricing;
