import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import { COURSES } from "../constants";

const GeometricAsterisk = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M11 2h2v20h-2V2zm8.66 4l1 1.73-17.32 10-1-1.73 17.32-10zM3.34 7.73l1-1.73 17.32 10-1 1.73-17.32-10z" />
  </svg>
);

const CoursesPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#04060C] text-[#EAEAE4] font-sans selection:bg-brand-blue selection:text-white pb-20">
      {/* Top Bar */}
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
          <span>PASILLO 17 ACADEMY</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-14 relative z-10">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-8 border-b border-white/10 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <GeometricAsterisk className="w-5 h-5 text-brand-blue" />
              <span className="text-[11px] font-bold tracking-[0.25em] text-blue-400 uppercase">
                FORMACIÓN EN PRODUCCIÓN MUSICAL
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-poster font-bold text-[#EAEAE4] uppercase tracking-tight leading-[0.88]">
              CURSOS PARA ARTISTAS{" "}
              <span className="text-brand-blue">& PRODUCTORES</span>
            </h1>
          </div>
          <p className="text-slate-400 text-sm md:text-base max-w-md font-medium leading-relaxed">
            Conocimientos prácticos de estudio explicados paso a paso para
            aplicar en tus propias producciones.
          </p>
        </div>

        {/* Courses Poster Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {COURSES.map((course, index) => {
            const isBone = index % 2 === 1;
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`rounded-[1.75rem] border p-7 pb-16 flex flex-col justify-between relative overflow-hidden shadow-2xl ${
                  isBone
                    ? "bg-[#EAEAE4] text-[#04060C] border-white/20"
                    : "bg-[#080D1A] text-[#EAEAE4] border-white/15"
                }`}
              >
                <div
                  className={`flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] pb-4 mb-6 border-b ${
                    isBone
                      ? "border-[#04060C]/15 text-[#04060C]/70"
                      : "border-white/10 text-slate-400"
                  }`}
                >
                  <span>0{index + 1} / PROGRAMA</span>
                  <GeometricAsterisk className="w-3.5 h-3.5 text-brand-blue" />
                  <span>{course.price}</span>
                </div>

                <div className="grid sm:grid-cols-12 gap-6 items-center relative z-10">
                  <div className="sm:col-span-5 aspect-square rounded-2xl overflow-hidden bg-[#04060C]">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="sm:col-span-7 flex flex-col justify-between">
                    <h3 className="text-3xl font-poster font-bold uppercase tracking-tight leading-none mb-2">
                      {course.title}
                    </h3>
                    <p
                      className={`text-xs mb-4 leading-relaxed font-medium ${
                        isBone ? "text-[#04060C]/80" : "text-slate-400"
                      }`}
                    >
                      {course.description}
                    </p>

                    <ul className="space-y-2 mb-6">
                      {course.features.map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs font-semibold"
                        >
                          <Check
                            size={14}
                            className="text-brand-blue mt-0.5 shrink-0"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      disabled
                      className={`w-full py-3 rounded-xl font-black text-xs uppercase tracking-[0.2em] cursor-not-allowed border ${
                        isBone
                          ? "bg-[#04060C]/10 text-[#04060C]/60 border-[#04060C]/15"
                          : "bg-white/5 text-slate-400 border-white/10"
                      }`}
                    >
                      PRÓXIMAMENTE...
                    </button>
                  </div>
                </div>

                <div
                  className={`absolute -bottom-5 left-3 right-3 font-poster font-bold text-[5rem] leading-[0.74] uppercase tracking-tighter select-none pointer-events-none whitespace-nowrap overflow-hidden ${
                    isBone ? "text-[#04060C]/[0.06]" : "text-white/[0.04]"
                  }`}
                >
                  ACADEMY * 17
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;
