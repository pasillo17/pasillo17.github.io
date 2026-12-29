import React from "react";
import { Check, ArrowUpRight, Sparkles, CreditCard, Crown, Mic2, Sliders } from "lucide-react";
import { SERVICES, SERVICE_IMAGES } from "../constants";

interface PricingProps {
  onSelectPlan?: (planTitle: string) => void;
}

const CONFETTI_PIECES = [
  { x: "10%", d: "0.3s", t: "6.4s", r: "20deg", c: "#0066FF", w: "7px", h: "12px" },
  { x: "26%", d: "1.9s", t: "5.8s", r: "140deg", c: "#60A5FA", w: "9px", h: "6px" },
  { x: "45%", d: "1.1s", t: "7.0s", r: "45deg", c: "#DBEAFE", w: "6px", h: "11px" },
  { x: "66%", d: "2.8s", t: "6.1s", r: "220deg", c: "#0066FF", w: "8px", h: "8px" },
  { x: "82%", d: "0.7s", t: "6.7s", r: "90deg", c: "#93C5FD", w: "6px", h: "13px" },
  { x: "92%", d: "3.3s", t: "5.6s", r: "310deg", c: "#FFFFFF", w: "7px", h: "7px" },
];

const Pricing: React.FC<PricingProps> = ({ onSelectPlan }) => {
  const buildWhatsAppUrl = (planTitle: string, price: string) => {
    const msg = `Buenas Alejo! Estuve viendo la web de Pasillo17 y me interesa el Plan ${planTitle} (${price}). ¿Qué disponibilidad tenés para coordinar?`;
    return `https://wa.me/5492216248756?text=${encodeURIComponent(msg)}`;
  };

  const getCornerLabel = (id: string) => {
    if (id === "basic") return "2 h de sesión";
    if (id === "standard") return "4 h + Beat desde cero";
    return "DT.Bilardo + @FourPolo";
  };

  const renderPlanIcon = (id: string) => {
    if (id === "basic") return <Mic2 size={16} className="text-[#60A5FA]" />;
    if (id === "standard") return <Sliders size={16} className="text-white" />;
    return <Crown size={16} className="text-[#93C5FD]" />;
  };

  return (
    <section
      id="planes"
      className="relative py-18 sm:py-22 md:py-28 bg-[#090C14] text-white overflow-hidden"
    >
      {/* Controlled Electric Blue Stage Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full opacity-25 blur-[130px]"
        style={{ background: "radial-gradient(circle, #0066FF 0%, transparent 70%)" }}
      />

      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 md:mb-14">
          <div className="max-w-xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#60A5FA]">
              06 · Planes y precios
            </p>
            <h2 className="mt-1.5 font-black italic text-3xl sm:text-5xl md:text-[3.4rem] tracking-[-0.03em] leading-[0.98] text-white text-balance">
              Ahora sí, elegí tu plan
            </h2>
          </div>

          <p className="text-sm sm:text-base text-white/78 font-medium leading-relaxed max-w-md md:text-right">
            Tres opciones claras según en qué etapa está tu canción. En el{" "}
            <strong className="text-white font-extrabold">Plan Estándar</strong>{" "}
            podés abonar en{" "}
            <strong className="text-[#60A5FA] font-extrabold">
              hasta 2 pagos sin interés de $90.000
            </strong>
            .
          </p>
        </div>

        {/* 3 Eye-Catching Dimensional Plan Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {SERVICES.map((service) => {
            const isStandard = service.id === "standard";
            const isDeluxe = service.id === "deluxe";

            return (
              <div
                key={service.id}
                className={`group relative rounded-[28px] overflow-hidden flex flex-col justify-between transition-all duration-300 ${
                  isStandard
                    ? "bg-gradient-to-b from-[#0E1E4A] via-[#0C142B] to-[#0A0E1B] border-2 border-[#0066FF] shadow-[0_0_0_5px_rgba(0,102,255,0.2),0_32px_72px_-20px_rgba(0,102,255,0.62)] lg:-translate-y-3"
                    : isDeluxe
                    ? "bg-gradient-to-b from-[#151D36] via-[#101629] to-[#0B0F1C] border border-[#60A5FA]/35 hover:border-[#60A5FA] shadow-[0_24px_54px_-24px_rgba(0,0,0,0.85)] hover:-translate-y-1.5"
                    : "bg-gradient-to-b from-[#141928] to-[#0E121D] border border-white/15 hover:border-[#60A5FA]/70 shadow-[0_24px_54px_-24px_rgba(0,0,0,0.8)] hover:-translate-y-1.5"
                }`}
              >
                {/* Confetti + Sparkle Bursts on Featured Estándar Card */}
                {isStandard && (
                  <div
                    className="absolute inset-0 pointer-events-none overflow-hidden z-0"
                    aria-hidden="true"
                  >
                    {CONFETTI_PIECES.map((p, i) => (
                      <i
                        key={i}
                        className="confeti-piece"
                        style={
                          {
                            "--x": p.x,
                            "--d": p.d,
                            "--t": p.t,
                            "--r": p.r,
                            "--c": p.c,
                            "--w": p.w,
                            "--h": p.h,
                          } as React.CSSProperties
                        }
                      />
                    ))}
                    <b
                      className="confeti-burst"
                      style={{ "--x": "16%", "--y": "24%", "--d": "0s" } as React.CSSProperties}
                    />
                    <b
                      className="confeti-burst"
                      style={{ "--x": "80%", "--y": "68%", "--d": "1.9s" } as React.CSSProperties}
                    />
                  </div>
                )}

                {/* Top Visual Showcase Frame */}
                <div className="relative z-10">
                  <div
                    className={`relative aspect-[16/10] p-3.5 sm:p-4 flex items-center justify-center overflow-hidden ${
                      isStandard
                        ? "bg-gradient-to-br from-[#2575FF] via-[#0066FF] to-[#003CB3]"
                        : isDeluxe
                        ? "bg-gradient-to-br from-[#1E3A8A] via-[#0F2461] to-[#0B0F1C]"
                        : "tarjeta-img-bg"
                    }`}
                  >
                    <img
                      src={SERVICE_IMAGES[service.id]}
                      alt={`Plan ${service.title} Pasillo17`}
                      className="w-full h-full object-cover rounded-[16px] shadow-[0_18px_32px_-10px_rgba(4,10,28,0.65)] group-hover:scale-[1.04] transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#090C14]/90 backdrop-blur-sm text-[#93C5FD] text-[11px] font-black tracking-[0.02em] border border-white/10">
                      {getCornerLabel(service.id)}
                    </span>

                    {isStandard && (
                      <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#090C14] text-white font-black italic uppercase text-[11px] tracking-[0.06em] rotate-[3deg] border border-[#60A5FA]/60 shadow-[0_10px_24px_-6px_rgba(0,0,0,0.8)] inline-flex items-center gap-1">
                        <Sparkles size={12} className="text-[#60A5FA]" />
                        <span>¡Más elegido!</span>
                      </span>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="p-5 sm:p-7">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-2">
                        <span
                          className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                            isStandard
                              ? "bg-[#0066FF] text-white shadow-[0_8px_18px_-4px_rgba(0,102,255,0.75)]"
                              : "bg-white/10"
                          }`}
                        >
                          {renderPlanIcon(service.id)}
                        </span>
                        <h3 className="font-black italic uppercase text-2xl sm:text-[26px] tracking-[-0.02em] text-white leading-none">
                          Plan {service.title}
                        </h3>
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm text-white/75 font-medium leading-relaxed">
                      {service.subtitle}
                    </p>

                    {/* Price Block */}
                    <div className="mt-5 p-4 rounded-2xl bg-white/[0.05] border border-white/10">
                      <div className="flex items-baseline justify-between gap-2">
                        <div className="font-black text-3xl sm:text-4xl tracking-[-0.03em] text-white tabular-nums leading-none">
                          {service.price}
                        </div>
                        <span className="text-xs font-bold text-white/60">
                          {service.priceUnit}
                        </span>
                      </div>

                      {service.installments && (
                        <div
                          className={`mt-2.5 inline-flex items-center gap-1.5 text-xs font-extrabold ${
                            isStandard ? "text-[#60A5FA]" : "text-[#93C5FD]"
                          }`}
                        >
                          <CreditCard size={14} className="shrink-0" />
                          <span>{service.installments}</span>
                        </div>
                      )}
                      {service.deliveryTime && (
                        <div className="text-[11px] font-medium text-white/55 mt-1">
                          {service.deliveryTime}
                        </div>
                      )}
                    </div>

                    {/* Deliverables */}
                    <ul className="mt-5 space-y-2.5">
                      {service.features.map((feat, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-[13.5px] text-white/90 font-medium leading-snug"
                        >
                          <span
                            className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                              isStandard
                                ? "bg-[#0066FF] text-white"
                                : "bg-[#0066FF]/25 text-[#60A5FA]"
                            }`}
                          >
                            <Check size={12} strokeWidth={3} />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom Actions (Full 50px thumb-friendly targets) */}
                <div className="relative z-10 px-5 sm:px-7 pb-6 sm:pb-7 pt-4 border-t border-white/10 space-y-2.5">
                  <a
                    href={buildWhatsAppUrl(service.title, service.price)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full min-h-[50px] py-3.5 px-5 rounded-full font-extrabold text-xs sm:text-[13px] uppercase tracking-[0.08em] inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
                      isStandard
                        ? "bg-[#0066FF] hover:bg-[#2575FF] text-white shadow-[0_14px_32px_-8px_rgba(0,102,255,0.85)]"
                        : "bg-white hover:bg-[#0066FF] text-[#0B0D14] hover:text-white shadow-[0_12px_26px_-10px_rgba(0,0,0,0.65)]"
                    }`}
                  >
                    <span>{service.ctaText}</span>
                    <ArrowUpRight size={16} />
                  </a>

                  {onSelectPlan && (
                    <button
                      type="button"
                      onClick={() => onSelectPlan(`${service.title} (${service.price})`)}
                      className="w-full min-h-[40px] py-1.5 text-xs font-bold text-white/65 hover:text-[#60A5FA] transition-colors"
                    >
                      Consultar por el formulario
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
