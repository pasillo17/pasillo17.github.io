import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, ArrowUpRight } from "lucide-react";
import Navbar from "./Navbar";
import { COURSES } from "../constants";

const CoursesPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const buildCourseNotifyHref = (title: string) => {
    const msg = `Buenas Alejo! Vi el curso "${title}" en Pasillo17 Academy. ¿Me avisás cuando se abra la inscripción?`;
    return `https://wa.me/5492216248756?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#0B0D14] pb-24">
      <Navbar />

      <main className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-24 md:pt-28">
        <div className="mb-7">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[#424756] hover:text-[#0066FF] transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Volver al estudio</span>
          </Link>
        </div>

        <div className="max-w-2xl mb-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0066FF]">
            Pasillo17 Academy · Próximamente
          </p>
          <h1 className="mt-1.5 font-black italic text-4xl sm:text-5xl leading-[0.98] tracking-[-0.03em] text-balance">
            Cursos prácticos para artistas y productores
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#424756] font-medium leading-relaxed">
            Todo lo que aplicamos todos los días en el estudio, explicado paso a
            paso y sin vueltas para que lo uses en tus propias canciones.
          </p>
        </div>

        {/* Soundy Product-Style 2-Column Courses Grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {COURSES.map((course, index) => (
            <div
              key={course.id}
              className="rounded-[24px] bg-white border border-[#0B0D14]/10 overflow-hidden flex flex-col justify-between shadow-[0_14px_34px_-22px_rgba(11,13,20,0.18)]"
            >
              <div>
                <div className="tarjeta-img-bg relative aspect-[16/9] p-4 flex items-center justify-center">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover rounded-[14px] shadow-[0_16px_26px_-10px_rgba(4,12,38,0.45)]"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#0B0D14] text-[#60A5FA] text-[11px] font-black">
                    0{index + 1} · Próximamente
                  </span>
                </div>

                <div className="p-6">
                  <h2 className="font-black italic uppercase text-2xl tracking-[-0.02em] leading-tight text-[#0B0D14]">
                    {course.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#424756] font-medium leading-relaxed">
                    {course.description}
                  </p>

                  <ul className="mt-4 pt-4 border-t border-[#0B0D14]/10 space-y-2">
                    {course.features.map((feat, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-[13px] font-semibold text-[#0B0D14]/85"
                      >
                        <Check size={15} className="text-[#0066FF] mt-0.5 shrink-0" strokeWidth={2.8} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-[#0B0D14]/10 flex items-center justify-between gap-4">
                <div className="font-black text-2xl tracking-tight text-[#0B0D14] tabular-nums">
                  {course.price}
                </div>
                <a
                  href={buildCourseNotifyHref(course.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-full bg-[#0B0D14] hover:bg-[#0066FF] text-white font-extrabold text-xs uppercase tracking-[0.06em] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Avisarme cuando salga</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default CoursesPage;
