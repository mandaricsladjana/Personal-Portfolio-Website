import { useState } from "react";
import {
  ArrowUpRight,
  BarChart2,
  Check,
  GraduationCap,
  TrendingUp,
  Target,
  Trophy,
  X,
} from "lucide-react";

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";
const LABEL =
  "mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-purple-300/70";

// Upper limits keep every opened card a predictable size; longer lists
// belong in the full case-study window (detail.achievements).
const MAX_CONTRIBUTIONS = 6;
const MAX_ACHIEVEMENTS = 4;
const MAX_LEARNING_POINTS = 4;
const MAX_IMAGES = 2;
const MAX_TOOLS = 10;

/*
|--------------------------------------------------------------------------
| EXPERIENCE CARD
|--------------------------------------------------------------------------
|
| Presentation only: everything it shows comes from one entry in
| src/data/experience.js. Its width is controlled by the timeline row
| (ExperienceTimeline); the card switches between three states:
|
|   normal     period, badges, role, company, description, tool chips
|   expanded   badges become a close (X) button, extra skills join the
|              tool chips, and the details below open:
|                experience: summary, overview, up to 4 key achievements,
|                            up to 6 contributions, up to 2 photos,
|                            case study
|                learning:   summary, learning focus, why it matters,
|                            where it was applied
|   compact    the row partner of an expanded card (lg and up only):
|              description and tool chips fold away
|
| Hover lifts, scales and lights up the card so it reads as clickable.
|--------------------------------------------------------------------------
*/

const limit = (items, max) => (items || []).slice(0, max);

// Shows figures such as "20%", "10–15%", "30+" or "€75,000" in bold white
const FIGURE =
  /((?:€\s?)?\d(?:[\d.,]*\d)?(?:\s?[–-]\s?(?:€\s?)?\d(?:[\d.,]*\d)?)?(?:%|\+)?)/g;

const highlightFigures = (text) =>
  text.split(FIGURE).map((part, idx) =>
    idx % 2 === 1 ? (
      <strong key={idx} className="font-semibold text-white">
        {part}
      </strong>
    ) : (
      part
    )
  );

// technologies first, then any skills not already listed
const toolChips = (exp, includeSkills) => {
  const seen = new Set();
  const tools = [];

  [...(exp.technologies || []), ...(includeSkills ? exp.skills || [] : [])].forEach(
    (tool) => {
      const key = tool.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        tools.push(tool);
      }
    }
  );

  return tools.slice(0, MAX_TOOLS);
};

/* ---------- Professional experience details ---------- */

const ExperienceDetails = ({ exp, isExpanded, onOpenCaseStudy }) => {
  const contributions = limit(
    exp.highlights?.length ? exp.highlights : exp.detail?.achievements,
    MAX_CONTRIBUTIONS
  );
  const images = limit(exp.images, MAX_IMAGES);
  const achievements = limit(exp.keyAchievements, MAX_ACHIEVEMENTS);

  return (
    <>
      {exp.summary && (
        <p className="mb-4 border-l-2 border-purple-400/50 pl-4 font-serif text-base italic leading-relaxed text-purple-100/90 lg:text-[17px]">
          {exp.summary}
        </p>
      )}

      {exp.overview && (
        <p className="mb-6 text-sm leading-relaxed text-gray-300">
          {exp.overview}
        </p>
      )}

      {achievements.length > 0 && (
        <div className="mb-6 rounded-xl border border-purple-400/30 bg-gradient-to-br from-purple-500/[0.14] via-purple-500/[0.06] to-transparent p-4 shadow-[0_0_25px_rgba(124,58,237,0.12)]">
          <p className="mb-3 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-purple-300/80">
            <Trophy className="w-3.5 h-3.5 text-purple-300" />
            Key achievements
          </p>

          <ul className="grid gap-x-6 gap-y-3 lg:grid-cols-2">
            {achievements.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <TrendingUp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-purple-300" />
                <span className="text-[13px] leading-relaxed text-gray-200">
                  {highlightFigures(item)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {contributions.length > 0 && (
        <div>
          <p className={LABEL}>Key contributions</p>

          <ol className="grid gap-x-8 gap-y-3.5 lg:grid-cols-2">
            {contributions.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="mt-0.5 shrink-0 text-[11px] font-semibold tabular-nums tracking-wider text-purple-400">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-[13px] leading-relaxed text-gray-300">
                  {item}
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {images.length > 0 && (
        <div className="mt-6 grid grid-cols-2 gap-3">
          {images.map((image) => (
            <figure
              key={image.src}
              className="overflow-hidden rounded-xl border border-purple-400/20 bg-[#151020] shadow-[0_15px_40px_rgba(0,0,0,0.35)]"
            >
              <img
                loading="lazy"
                decoding="async"
                src={image.src}
                alt={image.alt || ""}
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </figure>
          ))}
        </div>
      )}

      {exp.detail?.layout && onOpenCaseStudy && (
        <div className="mt-6">
          <button
            type="button"
            tabIndex={isExpanded ? 0 : -1}
            onClick={(event) => {
              event.stopPropagation();
              onOpenCaseStudy();
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:bg-purple-600 hover:shadow-[0_0_20px_rgba(124,58,237,0.5)]"
          >
            Full case study
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </>
  );
};

/* ---------- Learning details ---------- */

const LearningDetails = ({ exp }) => {
  const learned = limit(
    exp.learned?.length ? exp.learned : exp.highlights,
    MAX_LEARNING_POINTS
  );

  return (
    <>
      {exp.summary && (
        <div className="mb-6 flex items-start gap-3">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-purple-300/30 bg-purple-500/10 text-purple-200 shadow-[0_0_15px_rgba(168,85,247,0.15)]">
            <GraduationCap className="h-4 w-4" />
          </span>

          <p className="text-[15px] font-medium leading-relaxed text-purple-50/90">
            {exp.summary}
          </p>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-8">
        {learned.length > 0 && (
          <div>
            <p className={LABEL}>Learning focus</p>

            <ul className="space-y-2.5">
              {learned.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border border-purple-400/40 bg-purple-500/15">
                    <Check className="h-3 w-3 text-purple-200" />
                  </span>
                  <span className="text-[13px] leading-relaxed text-gray-300">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="space-y-5">
          {exp.whyItMatters && (
            <div className="rounded-xl border border-dashed border-purple-300/35 bg-purple-500/[0.06] p-4">
              <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-purple-300/80">
                <Target className="w-3.5 h-3.5 text-purple-300" />
                Why it matters
              </p>

              <p className="mt-2 text-[13px] leading-relaxed text-gray-200">
                {exp.whyItMatters}
              </p>
            </div>
          )}

          {exp.metrics && (
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
              <BarChart2 className="w-3.5 h-3.5 text-purple-300" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-purple-300/70">
                {exp.metricsLabel || "Applied in"}
              </span>
              <span className="font-semibold text-white">{exp.metrics}</span>
            </p>
          )}
        </div>
      </div>
    </>
  );
};

/* ---------- Card ---------- */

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
  const isPopped = isHovered && !isExpanded;

  const baseTools = toolChips(exp, false);
  const tools = toolChips(exp, isExpanded);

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
          isPopped
            ? "-translate-y-3 scale-[1.025] border-purple-300/90 ring-1 ring-purple-400/50 shadow-[0_28px_70px_rgba(147,51,234,0.5)] z-40 bg-[#1a0d38]"
            : isExpanded
              ? "-translate-y-2 border-purple-400/80 shadow-[0_20px_60px_rgba(147,51,234,0.35)] z-40 bg-[#170c32]"
              : "hover:border-purple-400/40"
        }
        active:scale-[0.995]
      `}
    >
      {/* HOVER BACKGROUND */}
      <div
        className={`absolute inset-0 bg-gradient-to-br from-purple-600/20 via-purple-500/5 to-transparent pointer-events-none transition-opacity duration-500 ${
          isActive ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        className={`absolute -right-20 -top-20 w-44 h-44 rounded-full bg-purple-500/25 blur-3xl transition-all duration-700 pointer-events-none ${
          isActive ? "scale-150 opacity-100" : "opacity-0"
        }`}
      />

      {/* PERIOD + BADGES (or close button when opened) */}
      <div className="relative z-10 flex items-center justify-between gap-2 mb-3">
        <span className="text-xs font-semibold tracking-wider text-purple-300 uppercase">
          {exp.period}
        </span>

        {isExpanded ? (
          <button
            type="button"
            aria-label={`Close ${exp.role} details`}
            onClick={(event) => {
              event.stopPropagation();
              onToggle?.();
            }}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-purple-300/40 bg-purple-500/15 text-purple-100 transition-all duration-300 hover:rotate-90 hover:bg-purple-500 hover:text-white hover:shadow-[0_0_15px_rgba(168,85,247,0.8)] animate-fade-in"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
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
                  ? "bg-purple-500 text-white border-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.8)] scale-110 rotate-45"
                  : "bg-purple-950/40 text-purple-300"
              }`}
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </div>
        )}
      </div>

      {/* ROLE, COMPANY, INTRO, TOOLS */}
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
              {tools.map((tool, i) => (
                <span
                  key={tool}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border backdrop-blur-sm transition-all duration-300 ${
                    isActive
                      ? "bg-purple-500/25 text-purple-100 border-purple-400/40 shadow-[0_0_8px_rgba(168,85,247,0.2)]"
                      : "bg-purple-500/10 text-purple-300 border-purple-500/20"
                  } ${i >= baseTools.length ? "animate-fade-in" : ""}`}
                >
                  {tool}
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
          {exp.learning ? (
            <LearningDetails exp={exp} />
          ) : (
            <ExperienceDetails
              exp={exp}
              isExpanded={isExpanded}
              onOpenCaseStudy={onOpenCaseStudy}
            />
          )}
        </div>
      </div>
    </div>
  );
};
