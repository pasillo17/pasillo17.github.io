import React, { useState, useEffect } from "react";
import { Send, CheckCircle2, MessageCircle, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SERVICE_IMAGES, PASILLO17_LOGO } from "../constants";

interface FooterProps {
  preselectedPlan?: string;
}

const PLAN_OPTIONS = [
  "Todavía no decidí (quiero que me guíen)",
  "BÁSICO ($77.000)",
  "ESTÁNDAR ($180.000 · 2 pagos sin interés)",
  "DELUXE (Consultar · DT.Bilardo + @FourPolo)",
];

const Footer: React.FC<FooterProps> = ({ preselectedPlan }) => {
  const [name, setName] = useState("");
  const [project, setProject] = useState("");
  const [plan, setPlan] = useState(PLAN_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedPlan) {
      const firstWord = preselectedPlan.split(" ")[0].toUpperCase();
      const matched = PLAN_OPTIONS.find((opt) =>
        opt.toUpperCase().includes(firstWord)
      );
      setPlan(matched || preselectedPlan);
    }
  }, [preselectedPlan]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim() || "un artista";
    const projectLine = project.trim()
      ? `\n• Nombre artístico: ${project.trim()}`
      : "";
    const detailLine = message.trim()
      ? `\n• Consulta: ${message.trim()}`
      : "";

    const text = `Buenas Alejo! Soy ${cleanName}.${projectLine}\n• Plan que me interesa: ${plan}${detailLine}\n\nTe escribo desde la web de Pasillo17 para coordinar fecha.`;

    const link = document.createElement("a");
    link.href = `https://wa.me/5492216248756?text=${encodeURIComponent(text)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.click();

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3800);
  };

  return (
    <div id="contacto" className="bg-[#EEF2F7] text-[#0B0D14]">
      {/* Giant Rounded Electric Blue Closing Card (`cierre`) */}
      <section className="py-14 sm:py-18 md:py-22">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="cierre-bg rounded-[30px] sm:rounded-[32px] p-5 sm:p-10 md:p-12 text-white shadow-[0_28px_64px_-24px_rgba(0,102,255,0.48)] overflow-hidden">
            <div className="grid lg:grid-cols-[1fr_1.05fr] gap-8 lg:gap-10 items-center">
              {/* Left: Tilted Studio Photo + Headline + Direct WhatsApp Pill */}
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <img
                    src={SERVICE_IMAGES.standard}
                    alt="Estudio Pasillo17 La Plata"
                    className="w-18 h-18 sm:w-22 sm:h-22 rounded-2xl object-cover -rotate-3 border-2 border-white/25 shadow-[0_20px_36px_-14px_rgba(4,12,38,0.7)] shrink-0"
                  />
                  <div>
                    <div className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-white/85">
                      ¿Te quedó alguna duda?
                    </div>
                    <div className="font-black italic text-lg sm:text-xl tracking-tight leading-snug mt-0.5">
                      Charlamos por WhatsApp
                    </div>
                  </div>
                </div>

                <h2 className="font-black italic text-3xl sm:text-4xl md:text-[42px] leading-[1.0] tracking-[-0.03em] text-balance">
                  Traé tu canción. La dejamos sonando firme.
                </h2>

                <p className="mt-4 text-sm sm:text-base text-white/88 font-medium leading-relaxed max-w-md">
                  Escribime directo o completá estos datos rápidos para abrir
                  WhatsApp con el mensaje listo y coordinar tu día en La Plata
                  (o mezcla online).
                </p>

                <div className="mt-6">
                  <a
                    href="https://wa.me/5492216248756?text=Buenas%20Alejo!%20Estuve%20viendo%20la%20web%20de%20Pasillo17%20y%20quer%C3%ADa%20consultar%20disponibilidad."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto min-h-[50px] px-6 py-3.5 rounded-full bg-[#0B0D14] hover:bg-[#171B29] text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-[0_16px_34px_-12px_rgba(11,13,20,0.65)]"
                  >
                    <MessageCircle size={17} />
                    <span>Hablar directo por WhatsApp</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>

              {/* Right: Clean White Consultation Card */}
              <form
                onSubmit={handleSubmit}
                className="rounded-[24px] bg-white text-[#0B0D14] p-5 sm:p-7 shadow-[0_24px_48px_-20px_rgba(4,12,38,0.45)]"
              >
                <div className="mb-4 pb-3 border-b border-[#0B0D14]/10 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-black italic text-lg sm:text-xl tracking-[-0.02em]">
                      Mandá tu consulta rápida
                    </h3>
                    <p className="text-xs font-medium text-[#424756]">
                      Abre WhatsApp con tu resumen pre-armado
                    </p>
                  </div>
                  <span className="w-8 h-8 rounded-xl bg-[#0066FF] text-white font-black italic text-xs flex items-center justify-center shrink-0">
                    17
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-3 mb-3">
                  <div>
                    <label
                      htmlFor="p17-name"
                      className="block text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#424756] mb-1.5"
                    >
                      Tu nombre *
                    </label>
                    <input
                      id="p17-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej: Lucas"
                      className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#EEF2F7] border border-[#0B0D14]/12 text-sm font-semibold text-[#0B0D14] placeholder:text-[#424756]/55 focus:outline-none focus:border-[#0066FF]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="p17-aka"
                      className="block text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#424756] mb-1.5"
                    >
                      Nombre artístico
                    </label>
                    <input
                      id="p17-aka"
                      type="text"
                      value={project}
                      onChange={(e) => setProject(e.target.value)}
                      placeholder="Opcional"
                      className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#EEF2F7] border border-[#0B0D14]/12 text-sm font-semibold text-[#0B0D14] placeholder:text-[#424756]/55 focus:outline-none focus:border-[#0066FF]"
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label
                    htmlFor="p17-plan"
                    className="block text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#424756] mb-1.5"
                  >
                    Plan que te interesa
                  </label>
                  <select
                    id="p17-plan"
                    value={plan}
                    onChange={(e) => setPlan(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#EEF2F7] border border-[#0B0D14]/12 text-sm font-bold text-[#0B0D14] focus:outline-none focus:border-[#0066FF]"
                  >
                    {PLAN_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-4">
                  <label
                    htmlFor="p17-msg"
                    className="block text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#424756] mb-1.5"
                  >
                    Contame tu idea
                  </label>
                  <textarea
                    id="p17-msg"
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ej: Tengo pista y quiero grabar voces, o quiero armar un tema desde cero..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#EEF2F7] border border-[#0B0D14]/12 text-sm font-medium text-[#0B0D14] placeholder:text-[#424756]/55 focus:outline-none focus:border-[#0066FF] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[50px] py-3.5 px-5 rounded-full bg-[#0066FF] hover:bg-[#0B0D14] text-white font-extrabold text-xs uppercase tracking-[0.1em] inline-flex items-center justify-center gap-2 transition-colors active:scale-[0.98]"
                >
                  {submitted ? (
                    <>
                      <CheckCircle2 size={16} />
                      <span>Abriendo WhatsApp...</span>
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      <span>Enviar por WhatsApp</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Obsidian Contrasting Footer (`pie`) */}
      <footer className="border-t border-white/10 bg-[#090C14] text-white">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-10 pb-12 md:py-10 flex flex-col sm:flex-row items-center justify-between gap-5 text-xs text-white/65">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 font-extrabold text-white">
            <img
              src={PASILLO17_LOGO}
              alt="Pasillo17 Estudio"
              className="h-6 sm:h-7 w-auto object-contain"
            />
            <span className="font-medium text-white/55">
              · La Plata · © {new Date().getFullYear()} Karim ABL
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 font-bold">
            <a href="#trabajos" className="hover:text-[#60A5FA] transition-colors">
              Audios
            </a>
            <a href="#proceso" className="hover:text-[#60A5FA] transition-colors">
              Cómo trabajamos
            </a>
            <a href="#planes" className="hover:text-[#60A5FA] transition-colors">
              Planes
            </a>
            <Link to="/trabajos" className="hover:text-[#60A5FA] transition-colors">
              Catálogo
            </Link>
            <Link to="/cursos" className="hover:text-[#60A5FA] transition-colors">
              Cursos
            </Link>
            <a
              href="https://www.instagram.com/pasillo17.estudio/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#60A5FA] transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
