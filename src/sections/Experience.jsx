import { useEffect, useRef, useState } from "react";

import { experience } from "@/data/experience";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";

/*
|--------------------------------------------------------------------------
| EXPERIENCE SECTION
|--------------------------------------------------------------------------
| Content lives in src/data/experience.js. Cards, widening and the
| full-screen case study window live in src/components/experience/.
|--------------------------------------------------------------------------
*/

export const Experience = () => {
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const currentSection = sectionRef.current;
    if (!currentSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(currentSection);
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -80px 0px",
      }
    );

    observer.observe(currentSection);

    return () => observer.unobserve(currentSection);
  }, []);

  return (
    <div className="relative font-sans selection:bg-purple-500 selection:text-white">
      {/* STATIC BACKGROUND LAYER */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none overflow-hidden -z-50 bg-[#09050D]"
      >
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#09050D] to-transparent z-10" />

        <div className="absolute inset-0 opacity-[0.12] bg-[linear-gradient(rgba(196,181,253,0.45)_1px,transparent_1px),linear-gradient(90deg,rgba(196,181,253,0.45)_1px,transparent_1px)] bg-[size:80px_80px]" />

        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[900px] h-[450px] rounded-full bg-purple-600/10 blur-[240px]" />

        <div className="absolute left-1/2 top-2/3 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-purple-600/12 blur-[200px]" />

        <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full bg-violet-500/12 blur-[180px]" />

        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#09050D] to-transparent z-10" />
      </div>

      <section
        id="experience"
        ref={sectionRef}
        className="relative overflow-hidden py-16 text-white"
      >
        <div className="container mx-auto px-6 relative z-10">
          {/* HEADER */}
          <div
            className={`max-w-3xl mx-auto text-center mb-16 transition-all duration-1000 ${
              isInView
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <div className="inline-flex items-center gap-3 px-5 py-1.5 rounded-full border border-purple-400/30 bg-purple-500/10 backdrop-blur-md text-purple-300 text-xs font-medium tracking-[0.2em] uppercase shadow-[0_0_30px_rgba(139,92,246,0.12)]">
              <span className="w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.9)] animate-pulse" />
              Career Journey
            </div>

            <h2 className="text-4xl md:text-6xl font-bold mt-5 text-white tracking-tight">
              From experience{" "}
              <span className="font-serif italic font-normal text-purple-300">
                to what comes next
              </span>
            </h2>

            <p className="mt-4 text-white/60 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              Hover to preview, click a card to expand it.
            </p>
          </div>

          {/* TIMELINE */}
          <ExperienceTimeline items={experience} isInView={isInView} />
        </div>
      </section>
    </div>
  );
};
