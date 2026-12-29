import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { FAQS } from "../constants";

const FAQEquipment: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(2);

  return (
    <section
      id="preguntas"
      className="py-16 sm:py-20 md:py-24 bg-[#EEF2F7] text-[#0B0D14] border-t border-[#0B0D14]/8"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0066FF]">
            05 · Antes de ver los precios
          </p>
          <h2 className="mt-1.5 font-black italic text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.02]">
            Sacate todas las dudas
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#424756] font-medium leading-relaxed">
            Respondemos lo que más nos preguntan por Instagram para que llegues
            con todo claro.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-[22px] border overflow-hidden transition-all ${
                  isOpen
                    ? "bg-white border-[#0066FF]/45 shadow-[0_16px_32px_-20px_rgba(0,102,255,0.28)]"
                    : "bg-white/90 border-[#0B0D14]/10 hover:bg-white"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full min-h-[60px] px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left"
                >
                  <span className="font-extrabold text-[14.5px] sm:text-base text-[#0B0D14] leading-snug">
                    {faq.question}
                  </span>
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-[#0066FF] text-white"
                        : "bg-[#EEF2F7] text-[#0B0D14]"
                    }`}
                  >
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-0 text-sm sm:text-[15px] text-[#424756] font-medium leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQEquipment;
