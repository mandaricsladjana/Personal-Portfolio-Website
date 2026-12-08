import React from "react";
import {
  CheckCircle2,
  Sparkles,
  BarChart2,
  Image as ImageIcon,
  ExternalLink,
  Calendar,
  Building2,
  Database,
  ShieldCheck,
  Workflow,
  Factory,
  ClipboardCheck,
} from "lucide-react";

const CONTINENTAL_ASSETS = {
  logo: "/ProfilePhotos/Continental_transparent.png",
  shopfloor: "/ProfilePhotos/ContiShopfloor.webp",
  plant: "/ProfilePhotos/ContiPlant.webp",
};

const skillGroupIcons = {
  quality: ShieldCheck,
  improvement: Workflow,
  analytics: Database,
  operations: Factory,
};

/* =========================================================
    CONTINENTAL EDITORIAL / MAGAZINE LAYOUT
========================================================= */

const ContinentalMagazine = ({ exp, achievements }) => {
  const skillGroups = exp.detail?.skillGroups || [];

  const keywordPattern =
    /\b(Power BI|Azure SQL|ETL pipelines|key performance indicators \(KPIs\)|KPIs|data-driven decision-making|data quality|data validation|data reconciliation|Quality Management System \(QMS\)|QMS|continuous improvement|audit preparation|audit findings|corrective actions|internal and external audits|IATF documentation|cross-functional stakeholders|process optimization|competency management|training activities|quality-related budgets|purchase orders|inventory|waste reduction|laboratory reports|product quality KPIs|automated reporting|executive dashboards|DAX|SQL|data models|reporting efficiency|production processes|quality performance|operational planning|resource allocation|process standardization|quality documentation|workforce planning|operational priorities|training applications|manufacturing operations|freight expenses|SAP|Google Tag Manager|GA4|return on ad spend|React|JavaScript|Tailwind CSS)\b/gi;

  const renderHighlightedText = (text) => {
    const parts = text.split(keywordPattern);

    return parts.map((part, index) =>
      part.match(keywordPattern) ? (
        <strong
          key={index}
          className="font-semibold text-purple-200"
        >
          {part}
        </strong>
      ) : (
        <React.Fragment key={index}>{part}</React.Fragment>
      )
    );
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-10 pb-6 sm:space-y-14">

      {/* OPENING EDITORIAL HERO */}
      <section className="relative isolate overflow-hidden border-b border-purple-300/20 pb-8 sm:pb-12">

        {/* CONTINENTAL LOGO WATERMARK */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-start justify-center overflow-hidden"
        >
          <img
            loading="lazy"
            decoding="async"
            src="/ProfilePhotos/continental_transparent.png"
            alt=""
            className="absolute -right-8 top-0 w-[75%] max-w-[850px] object-contain opacity-[0.09] sm:-right-4 sm:top-[-3rem] sm:w-[68%] lg:right-0 lg:top-[-5rem] lg:w-[62%]"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#09050D] via-[#09050D]/70 to-[#09050D]/25" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#09050D]/20 to-[#09050D]" />
          <div className="absolute -right-20 top-0 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />
          <div className="absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-violet-600/[0.08] blur-[100px]" />
        </div>

        {/* MAIN TITLE AND ROLE INFORMATION */}
        <div className="relative z-10">

          {/* ROLE TITLE WITH BRAND WATERMARK BADGE */}
          <div className="max-w-4xl pt-2 sm:pt-5">
            <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-purple-300/25 bg-purple-950/40 px-3.5 py-1.5 backdrop-blur-md">
              <img
                loading="lazy"
                decoding="async"
                src="/ProfilePhotos/Continental_transparent.png"
                alt="Continental"
                className="h-4 w-4 object-contain opacity-80"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />

              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-purple-200">
                Continental Experience Highlights
              </span>
            </div>

            <h1
              id="experience-modal-title"
              className="max-w-4xl text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Quality Engineer
              <span className="mt-1 block font-serif font-normal italic text-purple-300 sm:mt-2">
                / Data Analyst
              </span>
            </h1>

            {/* TIMELINE AND LOCATION */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5 sm:mt-7">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-white/75 sm:text-sm">
                <Calendar className="h-4 w-4 shrink-0 text-purple-300" />
                {exp.period}
              </span>

              <span className="hidden h-4 w-px bg-purple-300/25 sm:block" />

              <span className="inline-flex items-center gap-2 text-xs font-medium text-white/75 sm:text-sm">
                <Building2 className="h-4 w-4 shrink-0 text-purple-300" />
                Continental Automotive
              </span>

              <span className="hidden h-4 w-px bg-purple-300/25 sm:block" />

              <span className="inline-flex items-center gap-2 text-xs font-medium text-white/75 sm:text-sm">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-purple-300" />
                Novi Sad, Serbia
              </span>
            </div>
          </div>

          {/* INTRODUCTORY EDITORIAL LAYOUT */}
          <div className="mt-9 grid items-start gap-7 lg:mt-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">

            {/* INTRODUCTION */}
            <div className="relative z-10">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-purple-300 sm:text-[11px]">
                Behind the process
              </p>

              <p className="max-w-xl font-serif text-lg italic leading-relaxed text-purple-100/90 sm:text-xl lg:text-2xl">
                {exp.detail?.tagline || exp.description}
              </p>

              <div className="my-5 h-px w-20 bg-gradient-to-r from-purple-300/80 to-transparent sm:my-6" />

              <p className="max-w-2xl text-xs leading-[1.9] text-gray-300 sm:text-sm sm:leading-[2]">
                {exp.detail?.overview || exp.description}
              </p>

              {/* ROLE FOCUS + VIEW TRACKED TASKS */}
              <div className="mt-6 flex flex-col items-start gap-4 sm:mt-8">

                {/* ROLE FOCUS */}
                <div className="inline-flex max-w-full items-center gap-3 border-l-2 border-purple-400/70 bg-purple-500/[0.06] py-3 pl-4 pr-4 sm:pr-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-300/20 bg-purple-400/[0.08]">
                    <BarChart2 className="h-5 w-5 text-purple-200" />
                  </div>

                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] text-purple-300/70">
                      Role focus
                    </p>

                    <p className="mt-1 text-xs font-semibold leading-relaxed text-white sm:text-sm">
                      Quality · Analytics · Process Improvement
                    </p>
                  </div>
                </div>

                {/* VIEW TRACKED TASKS LIST */}
                <a
                  href="https://sheer-toy-588.notion.site/Quality-Data-Work-Log-2025-ad9108b3e7c583338f5881c3280bba4c?pvs=74"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-purple-300/30 bg-purple-500/[0.08] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-purple-100 transition-all duration-300 hover:border-purple-300/60 hover:bg-purple-500/20 hover:text-white sm:text-[11px]"
                >
                  View Tracked Tasks List

                  <ExternalLink className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

              </div>
            </div>

            {/* SHOP-FLOOR PHOTOGRAPH */}
            <div className="relative min-w-0 pb-4 pl-2 sm:pb-6 sm:pl-4">
              <div className="absolute right-0 top-[-0.5rem] h-[65%] w-[72%] border-r border-t border-purple-300/25" />
              <div className="absolute bottom-0 left-0 h-32 w-32 rounded-full bg-purple-600/15 blur-[65px]" />

              <div className="relative aspect-[5/4] overflow-hidden border border-purple-300/20 bg-[#151020] shadow-[0_25px_70px_rgba(0,0,0,0.4)]">
                <img
                  loading="lazy"
                  decoding="async"
                  src={CONTINENTAL_ASSETS.shopfloor}
                  alt="Continental production shop floor"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09050D]/90 via-[#09050D]/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-purple-200">
                    Inside the operation
                  </p>

                  <h2 className="mt-1 font-serif text-xl italic text-white sm:text-2xl">
                    From shop floor to insights.
                  </h2>

                  <p className="mt-2 max-w-md text-[11px] leading-relaxed text-white/70 sm:text-xs">
                    Connecting operational processes, performance indicators,
                    and quality requirements through structured reporting.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* RESPONSIBILITIES + FULL-WIDTH CINEMATIC PLANT PHOTO HERO */}
      <section className="relative space-y-8">

        {/* FULL-WIDTH SCREEN-EDGE PLANT VISUAL */}
        <div className="relative -mx-4 overflow-hidden border-y border-purple-300/25 bg-[#151020] shadow-[0_30px_90px_rgba(0,0,0,0.6)] sm:-mx-6 lg:-mx-12">
          <div className="relative h-[320px] w-full sm:h-[420px] lg:h-[480px]">
            <img
              loading="lazy"
              decoding="async"
              src={CONTINENTAL_ASSETS.plant}
              alt="Continental plant and manufacturing environment"
              className="h-full w-full object-cover object-center transition-transform duration-1000 hover:scale-[1.02]"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />

            {/* CINEMATIC MULTI-STOP GRADIENT OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#09050D] via-[#09050D]/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#09050D]/60 via-transparent to-[#09050D]/60" />

            {/* FLOATING BANNER INSIDE THE WIDE PHOTO */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-col justify-between gap-4 sm:bottom-10 sm:left-12 sm:right-12 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-300/30 bg-black/45 px-3.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-purple-100 backdrop-blur-md">
                  <Factory className="h-3 w-3" />
                  Manufacturing environment
                </span>

                <h3 className="mt-3 font-serif text-2xl italic leading-tight text-white sm:text-4xl">
                  Every process tells a story.
                </h3>

                <p className="mt-2 max-w-xl text-xs leading-relaxed text-white/80 sm:text-sm">
                  Quality systems, process discipline, and reliable data work
                  together to support consistent operational performance across
                  the enterprise.
                </p>
             
              </div>
            </div>
          </div>
        </div>

        {/* PROFESSIONAL OVERLAPPING RESPONSIBILITIES CONTAINER */}
        <div className="relative z-20 mt-6 px-2 sm:mt-8 sm:px-6">
          <div className="mb-5">
            <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-purple-300">
              The work behind the results
            </p>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Key responsibilities
            </h2>

            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-gray-400 sm:text-sm">
              A combination of analytical reporting, quality systems, audit
              support, and operational improvement.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-purple-300/30 bg-gradient-to-br from-[#1b122f]/98 via-[#130b22]/98 to-[#0c0716]/98 p-6 shadow-[0_30px_100px_rgba(0,0,0,0.7)] backdrop-blur-2xl sm:p-8">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple-600/15 blur-[80px]" />
            <div className="pointer-events-none absolute bottom-0 left-0 top-8 w-[2px] bg-gradient-to-b from-purple-300/80 via-violet-500/30 to-transparent" />

            <div className="relative grid grid-cols-1 gap-x-8 gap-y-2 md:grid-cols-2">
              {achievements.map((item, index) => (
                <article
                  key={index}
                  className={`group flex items-start gap-3.5 border-purple-300/[0.12] py-4.5 ${
                    index > 0 ? "border-t" : ""
                  } ${
                    index >= 2
                      ? "md:border-t md:border-purple-300/[0.12]"
                      : ""
                  }`}
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-purple-300/25 bg-purple-400/[0.12] transition-colors duration-300 group-hover:border-purple-300/50 group-hover:bg-purple-400/20">
                    <CheckCircle2 className="h-4 w-4 text-purple-300" />
                  </span>

                  <p className="text-xs leading-[1.85] text-gray-200 sm:text-[13px]">
                    {renderHighlightedText(item)}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

      </section>

      {/* PROFESSIONAL SKILLS */}
      {skillGroups.length > 0 && (
        <section>
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-purple-300">
                Professional toolkit
              </p>

              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Skills & competencies
              </h2>
            </div>

          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {skillGroups.map((group) => {
              const GroupIcon =
                skillGroupIcons[group.icon] || ClipboardCheck;

              return (
                <article
                  key={group.title}
                  className="group relative overflow-hidden rounded-xl border border-purple-400/20 bg-gradient-to-br from-[#17102a] to-[#0e0918] p-4 transition-colors duration-300 hover:border-purple-300/40 sm:p-5"
                >
                  <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-purple-500/10 blur-3xl transition-opacity group-hover:opacity-100" />

                  <div className="relative">
                    <h3 className="mb-4 flex items-center gap-3 text-sm font-semibold leading-relaxed text-white">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/15">
                        <GroupIcon className="h-4 w-4 text-purple-300" />
                      </span>

                      {group.title}
                    </h3>

                    <div className="flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-purple-400/20 bg-purple-500/[0.08] px-2.5 py-1.5 text-[10px] leading-snug text-purple-100/90 sm:text-[11px]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* ANALYTICS VISUAL GALLERY */}
      <section>
        <div className="mb-5">
          <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-purple-300">
            Visual perspective
          </p>

          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Analytics & operations
          </h2>

          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-gray-400 sm:text-sm">
            Illustrative visual references connected to reporting, data
            analysis, and production operations.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(exp.detail?.gallery || []).map((media, index) => (
            <article
              key={index}
              className="group overflow-hidden rounded-xl border border-purple-400/20 bg-[#120a26]/80 transition-colors hover:border-purple-400/50"
            >
              {media.image ? (
                <div className="relative aspect-[4/3] overflow-hidden bg-[#151020]">
                  <img
                    src={media.image}
                    alt={media.label}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09050D]/70 to-transparent" />
                </div>
              ) : (
                <div className="flex aspect-[4/3] flex-col items-center justify-center bg-gradient-to-br from-purple-950/50 to-[#0d0915] p-5 text-center">
                  <ImageIcon className="mb-3 h-6 w-6 text-purple-300/70" />

                  <p className="text-xs font-semibold text-white">
                    {media.label}
                  </p>

                  <p className="mt-2 text-[10px] text-purple-200/60">
                    {media.placeholder}
                  </p>
                </div>
              )}

              <div className="p-3.5">
                <h3 className="text-xs font-semibold leading-relaxed text-white">
                  {media.label}
                </h3>

                <p className="mt-1.5 text-[10px] leading-relaxed text-purple-200/60">
                  {media.placeholder}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* TOOLS AND TECHNOLOGIES */}
      <section className="border-t border-purple-400/20 pt-6">
        <div className="grid gap-5 sm:grid-cols-[0.65fr_1.35fr] sm:items-start">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-purple-300">
              Working toolkit
            </p>

            <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
              Tools & technologies
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {exp.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-purple-400/30 bg-purple-500/10 px-3 py-2 text-[11px] font-medium text-purple-100 sm:text-xs"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL CLOSING */}
      <section className="relative overflow-hidden rounded-2xl border border-purple-300/20 bg-gradient-to-r from-[#1a102b] via-[#100a1b] to-[#171027] p-5 sm:p-7">
        <div className="pointer-events-none absolute -right-10 -top-20 h-48 w-48 rounded-full bg-purple-500/15 blur-[70px]" />

        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-purple-300">
              The bigger picture
            </p>

            <h2 className="mt-2 font-serif text-xl italic text-white sm:text-2xl">
              Reliable processes. Meaningful data. Continuous improvement.
            </h2>

            <p className="mt-2 text-xs leading-relaxed text-gray-400 sm:text-sm">
              This experience strengthened the connection between analytical
              thinking, operational understanding, and structured quality
              management.
            </p>
          </div>

          <div className="flex h-12 w-12 shrink-0 items-center justify-center self-start rounded-full border border-purple-300/25 bg-purple-400/10 sm:self-center">
            <Sparkles className="h-5 w-5 text-purple-200" />
          </div>
        </div>
      </section>

    </div>
  );
};

export default ContinentalMagazine;
