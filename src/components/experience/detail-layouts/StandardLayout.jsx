import {
  CheckCircle2,
  Image as ImageIcon,
  Calendar,
  Building2,
} from "lucide-react";

/* =========================================================
   STANDARD EXPERIENCE CONTENT
========================================================= */

const StandardExperienceContent = ({ exp, achievements }) => {
  const gallery = exp.detail?.gallery || [];

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 pb-6 sm:space-y-12">
      <section className="relative overflow-hidden border-b border-purple-300/20 pb-8 sm:pb-10">
        <div className="pointer-events-none absolute -right-12 -top-12 h-72 w-72 rounded-full bg-purple-600/15 blur-[100px]" />

        <div className="relative">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-purple-300">
            Experience highlights
          </p>

          <h1
            id="experience-modal-title"
            className="max-w-4xl text-3xl font-bold leading-tight text-white sm:text-5xl"
          >
            {exp.role}
          </h1>

          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/70 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-purple-300" />
              {exp.period}
            </span>

            <span className="inline-flex items-center gap-2">
              <Building2 className="h-4 w-4 text-purple-300" />
              {exp.company}
            </span>
          </div>

          <p className="mt-7 max-w-3xl font-serif text-lg italic leading-relaxed text-purple-100/90 sm:text-2xl">
            {exp.detail?.tagline || exp.description}
          </p>

          <p className="mt-5 max-w-4xl text-xs leading-[1.9] text-gray-300 sm:text-sm">
            {exp.detail?.overview || exp.description}
          </p>
        </div>
      </section>

      {exp.metrics && (
        <section className="rounded-2xl border border-purple-300/25 bg-gradient-to-br from-[#211438] to-[#0c0716] p-5 sm:p-7">
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-purple-300">
            Key impact
          </p>

          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            {exp.metrics}
          </h2>
        </section>
      )}

      <section>
        <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-purple-300">
          The work behind the results
        </p>

        <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
          Key achievements
        </h2>

        <div className="mt-5 grid gap-x-8 md:grid-cols-2">
          {achievements.map((item, index) => (
            <article
              key={index}
              className="flex items-start gap-3 border-t border-purple-300/15 py-4"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-300" />

              <p className="text-xs leading-[1.85] text-gray-200 sm:text-[13px]">
                {item}
              </p>
            </article>
          ))}
        </div>
      </section>

      {gallery.length > 0 && (
        <section>
          <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-purple-300">
            Visual perspective
          </p>

          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            Project gallery
          </h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {gallery.map((media, index) => (
              <article
                key={media.label || index}
                className="overflow-hidden rounded-xl border border-purple-400/20 bg-[#120a26]/80"
              >
                {media.image ? (
                  <img
                    src={media.image}
                    alt={media.label}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[16/9] flex-col items-center justify-center bg-gradient-to-br from-purple-950/50 to-[#0d0915] p-5 text-center">
                    <ImageIcon className="mb-3 h-6 w-6 text-purple-300/70" />

                    <p className="text-sm font-semibold text-white">
                      {media.label}
                    </p>

                    <p className="mt-2 text-xs text-purple-200/60">
                      {media.placeholder}
                    </p>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="border-t border-purple-400/20 pt-6">
        <h2 className="text-xl font-bold text-white sm:text-2xl">
          Tools & technologies
        </h2>

        <div className="mt-4 flex flex-wrap gap-2">
          {exp.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-purple-400/30 bg-purple-500/10 px-3 py-2 text-[11px] font-medium text-purple-100 sm:text-xs"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
};

export default StandardExperienceContent;
