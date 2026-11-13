import { useState } from "react";
import {
  ArrowUpRight,
  BarChart2,
  CheckCircle2,
  Sparkles,
  X,
} from "lucide-react";

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

/*
|--------------------------------------------------------------------------
| EXPERIENCE CARD
|--------------------------------------------------------------------------
|
| Presentation only: everything it shows comes from one entry in
| src/data/experience.js. Its width is controlled by the timeline row
| (ExperienceTimeline); the card only switches between three states:
|
|   normal     period, role, company, description, technologies
|   expanded   + achievements, key impact, skills, actions
|   compact    the row partner of an expanded card (lg and up only):
|              description and technologies fold away
|
| Hover keeps the original lift / glow styling.
|--------------------------------------------------------------------------
*/

export const ExperienceCard = ({
  exp,
  isExpanded = false,
  isCompact = false,
  onToggle,
  onHoverChange,
  onOpenCaseStudy,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const isActive = isHovered || isExpanded;

  const achievements = exp.detail?.achievements || exp.highlights || [];
  const hasCaseStudy = Boolean(exp.detail?.layout);

  const handleKeyDown = (event) => {
    if (event.target !== event.currentTarget) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onToggle?.();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-expanded={isExpanded}
      onClick={onToggle}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => {
        setIsHovered(true);
        onHoverChange?.(true);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        onHoverChange?.(false);
      }}
      className={`
        group relative rounded-2xl border cursor-pointer overflow-hidden p-6 backdrop-blur-2xl
        transition-all duration-500 ${EASE} transform-gpu
        focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300/70
        ${
          exp.learning && exp.logos?.includes("powerbi")
            ? "border-purple-400/35 bg-[#140b2a]/90 shadow-[0_8px_30px_rgba(124,58,237,0.2)]"
            : exp.learning
              ? "border-purple-400/25 bg-[#120a26]/85 shadow-[0_8px_30px_rgba(124,58,237,0.15)]"
              : "border-purple-400/20 bg-[#100a20]/90 shadow-[0_10px_40px_rgba(0,0,0,0.3)]"
        }
        ${
          isActive
            ? "-translate-y-2 border-purple-400/80 shadow-[0_20px_60px_rgba(147,51,234,0.35)] z-40 bg-[#170c32]"
            : "hover:border-purple-400/40"
        }
      `}
    >
      {/* HOVER BACKGROUND */}
      <div
        className={`absolute inset-0 bg-gradient-to-br from-purple-600/15 via-purple-500/5 to-transparent pointer-events-none transition-opacity duration-500 ${
          isActive ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        className={`absolute -right-20 -top-20 w-44 h-44 rounded-full bg-purple-500/20 blur-3xl transition-all duration-700 pointer-events-none ${
          isActive ? "scale-150 opacity-100" : "opacity-0"
        }`}
      />

      {/* PERIOD AND BADGES */}
      <div className="relative z-10 flex items-center justify-between gap-2 mb-3">
        <span className="text-xs font-semibold tracking-wider text-purple-300 uppercase flex items-center gap-1.5">
          <Sparkles
            className={`w-3.5 h-3.5 transition-transform duration-500 ${
              isActive ? "rotate-45 text-purple-200" : "text-purple-400"
            }`}
          />
          {exp.period}
        </span>

        <div className="flex items-center gap-2">
          {exp.current && (
            <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 border border-purple-400/40 text-[10px] font-semibold tracking-wide text-purple-200 shadow-[0_0_10px_rgba(168,85,247,0.3)]">
              Current
            </span>
          )}

          {exp.learning && (
            <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 border border-purple-300/30 text-[10px] font-semibold uppercase tracking-widest text-purple-100/80">
              Learning
            </span>
          )}

          <div
            className={`w-7 h-7 shrink-0 rounded-full border border-purple-400/30 flex items-center justify-center transition-all duration-500 ${
              isActive
                ? `bg-purple-500 text-white border-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.8)] scale-110 ${
                    isExpanded ? "rotate-0" : "rotate-45"
                  }`
                : "bg-purple-950/40 text-purple-300"
            }`}
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>

      {/* EXPERIENCE DETAILS */}
      <div className="relative z-10">
        <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-purple-100">
          {exp.role}
        </h3>

        <p className="text-xs font-medium text-purple-300/80 mb-3">
          {exp.company}
        </p>

        {/* Folds away when this card is the compact partner of an expanded card */}
        <div
          className={`grid transition-all duration-[600ms] ${EASE} ${
            isCompact
              ? "grid-rows-[1fr] opacity-100 lg:grid-rows-[0fr] lg:opacity-0"
              : "grid-rows-[1fr] opacity-100"
          }`}
        >
          <div className="overflow-hidden">
            <p className="text-gray-300 text-xs md:text-sm leading-relaxed mb-4">
              {exp.description}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-2">
              {exp.technologies?.map((tech, i) => (
                <span
                  key={i}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border backdrop-blur-sm transition-all duration-300 ${
                    isActive
                      ? "bg-purple-500/25 text-purple-100 border-purple-400/40 shadow-[0_0_8px_rgba(168,85,247,0.2)]"
                      : "bg-purple-500/10 text-purple-300 border-purple-500/20"
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* EXPANDED CONTENT */}
      <div
        className={`relative z-10 grid transition-all duration-500 ${EASE} ${
          isExpanded
            ? "grid-rows-[1fr] opacity-100 pt-5 mt-4 border-t border-purple-400/20"
            : "grid-rows-[0fr] opacity-0 pt-0 mt-0 border-t-0"
        }`}
        aria-hidden={!isExpanded}
      >
        <div className="overflow-hidden">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            {achievements.length > 0 && (
              <div>
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-purple-300/70">
                  Key achievements
                </p>

                <ul className="space-y-2">
                  {achievements.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs md:text-[13px] leading-relaxed text-gray-300"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="space-y-4">
              {exp.metrics && (
                <div>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-purple-300/70">
                    Impact
                  </p>

                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-purple-500/15 border border-purple-400/30 text-purple-200 text-xs font-semibold">
                    <BarChart2 className="w-3.5 h-3.5 text-purple-300" />
                    <span>
                      Key Impact:{" "}
                      <strong className="text-white">{exp.metrics}</strong>
                    </span>
                  </div>
                </div>
              )}

              {exp.skills?.length > 0 && (
                <div>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-purple-300/70">
                    Skills
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-purple-400/20 bg-purple-500/[0.08] px-2.5 py-1 text-[10px] font-medium text-purple-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {hasCaseStudy && (
                  <button
                    type="button"
                    tabIndex={isExpanded ? 0 : -1}
                    onClick={(event) => {
                      event.stopPropagation();
                      onOpenCaseStudy?.();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:bg-purple-600 hover:shadow-[0_0_20px_rgba(124,58,237,0.5)]"
                  >
                    Full case study
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}

                <button
                  type="button"
                  tabIndex={isExpanded ? 0 : -1}
                  onClick={(event) => {
                    event.stopPropagation();
                    onToggle?.();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-purple-300/30 bg-purple-500/[0.08] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-purple-100 transition-all duration-300 hover:border-purple-300/60 hover:bg-purple-500/20 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
