import React from "react";
import {
  CheckCircle2,
  Sparkles,
  BarChart2,
  Calendar,
  Building2,
  Layers,
  Database,
  Workflow,
  Factory,
  TrendingUp,
} from "lucide-react";

/* =========================================================
   LOGISTICS & SUPPLY CHAIN EDITORIAL / MAGAZINE LAYOUT
========================================================= */

const LogisticsMagazine = ({ exp, achievements }) => {
  const gallery = exp.detail?.gallery || [];

  const logisticsKeywords =
    /\b(supply chain|inventory|SAP|logistics|freight costs|freight|distribution|operational performance|operational visibility|KPI|KPIs|process optimization|shipment coordination|supplier coordination|customs documentation|reporting|cost reduction|Power BI|SQL|Excel|international distribution|bottlenecks|workflow consistency)\b/gi;

  const renderHighlightedText = (text) => {
    const parts = text.split(logisticsKeywords);

    return parts.map((part, index) =>
      part.match(logisticsKeywords) ? (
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

      {/* EDITORIAL HERO */}
      <section className="relative isolate overflow-hidden border-b border-purple-300/20 pb-8 sm:pb-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -right-12 top-0 h-80 w-80 rounded-full bg-purple-600/15 blur-[120px]" />
          <div className="absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-violet-600/10 blur-[100px]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09050D] via-transparent to-purple-950/20" />
        </div>

        <div className="relative z-10">
          <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-purple-300/25 bg-purple-950/40 px-3.5 py-1.5 backdrop-blur-md">
            <Factory className="h-4 w-4 text-purple-200" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-purple-200">
              Supply Chain Experience Highlights
            </span>
          </div>

          <h1
            id="experience-modal-title"
            className="max-w-4xl text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Logistics & Supply Chain
            <span className="mt-1 block font-serif font-normal italic text-purple-300 sm:mt-2">
              Manager
            </span>
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5 sm:mt-7">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-white/75 sm:text-sm">
              <Calendar className="h-4 w-4 text-purple-300" />
              {exp.period}
            </span>

            <span className="hidden h-4 w-px bg-purple-300/25 sm:block" />

            <span className="inline-flex items-center gap-2 text-xs font-medium text-white/75 sm:text-sm">
              <Building2 className="h-4 w-4 text-purple-300" />
              Novus M Plus Trade
            </span>

            <span className="hidden h-4 w-px bg-purple-300/25 sm:block" />

            <span className="inline-flex items-center gap-2 text-xs font-medium text-white/75 sm:text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-300" />
              Novi Sad, Serbia
            </span>
          </div>

          {/* INTRODUCTION + IMPACT */}
          <div className="mt-9 grid items-start gap-7 lg:mt-12 lg:grid-cols-[1fr_0.8fr] lg:gap-12">
            <div>
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-purple-300 sm:text-[11px]">
                Behind the operation
              </p>

              <p className="max-w-xl font-serif text-lg italic leading-relaxed text-purple-100/90 sm:text-xl lg:text-2xl">
                {exp.detail?.tagline || exp.description}
              </p>

              <div className="my-5 h-px w-20 bg-gradient-to-r from-purple-300/80 to-transparent sm:my-6" />

              <p className="max-w-2xl text-xs leading-[1.9] text-gray-300 sm:text-sm sm:leading-[2]">
                {exp.detail?.overview || exp.description}
              </p>
            </div>

            {/* KEY BUSINESS IMPACT */}
            <div className="relative overflow-hidden rounded-2xl border border-purple-300/25 bg-gradient-to-br from-[#211438] via-[#150c25] to-[#0c0716] p-6 shadow-[0_25px_70px_rgba(0,0,0,0.4)] sm:p-8">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-purple-500/20 blur-[65px]" />

              <div className="relative">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-300/25 bg-purple-400/10">
                  <TrendingUp className="h-5 w-5 text-purple-200" />
                </div>

                <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.25em] text-purple-300">
                  Key business impact
                </p>

                <h2 className="mt-2 text-3xl font-bold leading-tight text-white sm:text-4xl">
                  {exp.metrics || "Supply Chain Performance"}
                </h2>

                <p className="mt-4 text-xs leading-relaxed text-gray-300 sm:text-sm">
                  Supporting cost-conscious distribution, inventory visibility,
                  operational reporting, and continuous workflow improvement.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {["Supply Chain", "Inventory", "Distribution"].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-purple-300/20 bg-purple-400/[0.08] px-3 py-1.5 text-[10px] text-purple-100"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CINEMATIC OPERATIONS VISUAL */}
      <section className="relative overflow-hidden rounded-2xl border border-purple-300/20 bg-gradient-to-br from-[#1b122f] via-[#100a1b] to-[#0c0716]">
        <div className="relative grid lg:grid-cols-[1fr_0.8fr]">
          <div className="relative flex min-h-[260px] flex-col justify-end overflow-hidden p-6 sm:min-h-[340px] sm:p-9">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_15%,rgba(139,92,246,0.25),transparent_55%),linear-gradient(135deg,rgba(76,29,149,0.15),transparent_70%)]" />

            <div className="absolute right-8 top-8 opacity-20">
              <Workflow className="h-24 w-24 text-purple-300 sm:h-32 sm:w-32" />
            </div>

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-purple-300/30 bg-black/20 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-purple-100">
                <Factory className="h-3.5 w-3.5" />
                Operations & Distribution
              </span>

              <h2 className="mt-4 max-w-lg font-serif text-2xl italic leading-tight text-white sm:text-4xl">
                From inventory movement to operational insight.
              </h2>

              <p className="mt-3 max-w-lg text-xs leading-relaxed text-white/70 sm:text-sm">
                Coordinating logistics activities, tracking performance, and
                using structured information to identify opportunities for
                more efficient supply chain workflows.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-px border-t border-purple-300/15 bg-purple-300/10 lg:border-l lg:border-t-0">
            {[
              {
                icon: Database,
                title: "Inventory visibility",
                text: "Structured tracking of inventory and shipment activity.",
              },
              {
                icon: BarChart2,
                title: "KPI monitoring",
                text: "Performance indicators for operational decision-making.",
              },
              {
                icon: Workflow,
                title: "Process improvement",
                text: "Identifying bottlenecks and improving workflows.",
              },
              {
                icon: Building2,
                title: "Coordination",
                text: "Supplier, shipment, and distribution coordination.",
              },
            ].map((item) => {
              const ItemIcon = item.icon;

              return (
                <article
                  key={item.title}
                  className="bg-[#100a1b]/80 p-4 transition-colors hover:bg-purple-500/[0.08] sm:p-6"
                >
                  <ItemIcon className="h-5 w-5 text-purple-300" />

                  <h3 className="mt-4 text-xs font-semibold text-white sm:text-sm">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-[10px] leading-relaxed text-gray-400 sm:text-xs">
                    {item.text}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* RESPONSIBILITIES */}
      <section>
        <div className="mb-5">
          <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-purple-300">
            The work behind the results
          </p>

          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Key responsibilities & achievements
          </h2>

          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-gray-400 sm:text-sm">
            Supply chain coordination, cost optimization, inventory management,
            and performance monitoring.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-purple-300/30 bg-gradient-to-br from-[#1b122f]/98 via-[#130b22]/98 to-[#0c0716]/98 p-5 shadow-[0_30px_100px_rgba(0,0,0,0.5)] sm:p-8">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple-600/15 blur-[80px]" />

          <div className="relative grid gap-x-8 md:grid-cols-2">
            {achievements.map((item, index) => (
              <article
                key={index}
                className={`group flex items-start gap-3.5 border-purple-300/[0.12] py-4 ${
                  index > 0 ? "border-t" : ""
                } ${
                  index >= 2
                    ? "md:border-t md:border-purple-300/[0.12]"
                    : ""
                }`}
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-purple-300/25 bg-purple-400/[0.12] transition-colors group-hover:bg-purple-400/20">
                  <CheckCircle2 className="h-4 w-4 text-purple-300" />
                </span>

                <p className="text-xs leading-[1.85] text-gray-200 sm:text-[13px]">
                  {renderHighlightedText(item)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LOGISTICS VISUAL GALLERY */}
      <section>
        <div className="mb-5">
          <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-purple-300">
            Visual perspective
          </p>

          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Supply chain & performance
          </h2>

          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-gray-400 sm:text-sm">
            Visual spaces for logistics reporting, inventory tracking, and
            distribution performance.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {gallery.map((media, index) => (
            <article
              key={media.label || index}
              className="group overflow-hidden rounded-xl border border-purple-400/20 bg-[#120a26]/80 transition-colors hover:border-purple-400/50"
            >
              <div className="relative flex aspect-[16/7] flex-col justify-end overflow-hidden bg-gradient-to-br from-[#291747] via-[#151020] to-[#0b0712] p-5 sm:p-7">
                <div className="pointer-events-none absolute -right-4 -top-10 opacity-20">
                  {index === 0 ? (
                    <BarChart2 className="h-32 w-32 text-purple-300" />
                  ) : (
                    <Layers className="h-32 w-32 text-purple-300" />
                  )}
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-[#09050D]/80 via-transparent to-transparent" />

                <div className="relative">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-purple-300">
                    {index === 0 ? "Performance analytics" : "Operations"}
                  </span>

                  <h3 className="mt-2 text-sm font-semibold text-white sm:text-base">
                    {media.label}
                  </h3>

                  <p className="mt-1.5 text-[10px] text-purple-100/65 sm:text-xs">
                    {media.placeholder}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* TOOLS & TECHNOLOGIES */}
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
              Efficient operations. Clear performance. Better decisions.
            </h2>

            <p className="mt-2 text-xs leading-relaxed text-gray-400 sm:text-sm">
              This experience combined supply chain coordination with structured
              reporting, inventory visibility, and a continuous improvement
              mindset.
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

export default LogisticsMagazine;
