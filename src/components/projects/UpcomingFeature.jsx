import { Link } from "react-router-dom";
import { ArrowRight, Check, PenLine } from "lucide-react";

/*
|--------------------------------------------------------------------------
| UPCOMING WORK ("NEXT ISSUE")
|--------------------------------------------------------------------------
|
| Projects with stage: "upcoming" in src/data/projects.js are kept out of
| the project grids and shown here instead, clearly as future work:
| no progress bar, no "View Case Study", future-tense wording.
|
|   <NextIssue projects={...} />          spreads, on the All projects page
|                                         ("In the Pipeline" tab)
|   <UpcomingNotice />                    top of an upcoming project's page
|
| Text comes from each project's `preview` object.
|--------------------------------------------------------------------------
*/

const briefLink = (project) => `/projects/${project.id}`;

const StatusPill = ({ children }) => (
    <span className="inline-flex items-center gap-2 rounded-full border border-purple-300/35 bg-purple-500/15 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-purple-100">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-purple-400 shadow-[0_0_10px_rgba(192,132,252,1)]" />
        {children}
    </span>
);

const BriefButton = ({ project, label = "Read the project brief" }) => (
    <Link
        to={briefLink(project)}
        className="group/btn inline-flex items-center gap-2.5 rounded-full border border-purple-300/45 bg-purple-500/[0.12] px-5 py-3 text-sm font-semibold text-purple-100 transition-all duration-300 hover:bg-purple-500/25 hover:text-white hover:shadow-[0_0_22px_rgba(168,85,247,0.35)]"
    >
        {label}
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
    </Link>
);

// Blurred purple duotone of the cover, so it reads as concept art
const DuotoneImage = ({ src, className = "" }) => (
    <div aria-hidden="true" className={`absolute inset-0 overflow-hidden ${className}`}>
        {src && (
            <img
                src={src}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] max-w-none scale-110 object-cover object-[50%_78%] blur-[9px] brightness-[.7] grayscale transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.18]"
            />
        )}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600/75 via-purple-950/85 to-[#09050D]/95 mix-blend-multiply" />
        <div className="absolute inset-0 bg-[radial-gradient(500px_300px_at_30%_30%,rgba(216,180,254,0.25),transparent_70%)]" />
    </div>
);

const Milestones = ({ steps = [], completed = 0 }) => (
    <ol className="flex items-center">
        {steps.map((step, idx) => {
            const done = idx < completed;
            const current = idx === completed;

            return (
                <li key={step} className="flex flex-1 items-center last:flex-none">
                    <span
                        className={`flex items-center gap-2 whitespace-nowrap text-xs ${
                            done ? "text-white" : "text-gray-400"
                        }`}
                    >
                        <span
                            className={`flex h-[22px] w-[22px] items-center justify-center rounded-full border text-[11px] ${
                                done
                                    ? "border-purple-400 bg-primary text-white"
                                    : current
                                      ? "border-purple-400 text-purple-300 shadow-[0_0_0_4px_rgba(168,85,247,0.18)]"
                                      : "border-purple-300/35 text-purple-300"
                            }`}
                        >
                            {done ? <Check className="h-3 w-3" /> : idx + 1}
                        </span>
                        <span className={current || done ? "" : "hidden sm:inline"}>{step}</span>
                    </span>

                    {idx < steps.length - 1 && (
                        <span className="mx-2.5 h-px min-w-4 flex-1 bg-gradient-to-r from-purple-300/50 to-purple-300/15" />
                    )}
                </li>
            );
        })}
    </ol>
);

/* ---------- one editorial spread per upcoming project ---------- */

const Spread = ({ project }) => {
    const preview = project.preview || {};
    const title = preview.title || project.title;

    return (
        <article className="group relative grid overflow-hidden rounded-[28px] border border-purple-300/20 bg-gradient-to-br from-[#2a1450]/55 to-[#0d0717]/85 shadow-[0_30px_80px_rgba(0,0,0,0.45)] transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-purple-300/50 hover:shadow-[0_34px_90px_rgba(124,58,237,0.3)] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
            {/* VISUAL */}
            <div className="relative min-h-[280px] lg:min-h-[460px]">
                <DuotoneImage src={project.image} />

                <div className="absolute inset-0 flex flex-col justify-end p-7 md:p-10">
                    <span className="absolute left-7 top-6 rounded-full border border-purple-50/35 px-3 py-1.5 text-[11px] uppercase tracking-[0.3em] text-purple-50/70 md:left-10 md:top-8">
                        Coming next
                    </span>

                    {preview.eyebrow && (
                        <span className="text-[11px] uppercase tracking-[0.32em] text-purple-50/75">
                            {preview.eyebrow}
                        </span>
                    )}

                    <p className="mt-3 max-w-[10ch] font-serif text-5xl italic leading-[0.95] text-white md:text-6xl lg:text-7xl">
                        {title}
                    </p>
                </div>
            </div>

            {/* TEXT */}
            <div className="relative p-7 md:p-10 lg:p-12">
                <StatusPill>{preview.status || "In planning"}</StatusPill>

                {/* the image already carries the title on small screens */}
                <h3 className="mt-6 hidden font-serif text-5xl font-normal italic tracking-tight text-white lg:block">
                    {title}
                </h3>

                {preview.deck && (
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-200 md:text-[17px]">
                        {preview.deck}
                    </p>
                )}

                {preview.demonstrates?.length > 0 && (
                    <>
                        <p className="mb-3 mt-8 text-[10px] font-semibold uppercase tracking-[0.22em] text-purple-300/70">
                            What it will demonstrate
                        </p>
                        <div className="grid gap-2.5 sm:grid-cols-3">
                            {preview.demonstrates.map((item) => (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5"
                                >
                                    <p className="text-sm font-semibold text-white">{item.title}</p>
                                    <p className="mt-1 text-xs leading-relaxed text-gray-400">{item.text}</p>
                                </div>
                            ))}
                        </div>
                    </>
                )}

                {preview.stack?.length > 0 && (
                    <>
                        <p className="mb-3 mt-7 text-[10px] font-semibold uppercase tracking-[0.22em] text-purple-300/70">
                            {preview.stackLabel || "Planned stack"}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                            {preview.stack.map((tool) => (
                                <span
                                    key={tool}
                                    className="rounded-full border border-dashed border-purple-300/40 px-3 py-1 text-xs text-purple-200"
                                >
                                    {tool}
                                </span>
                            ))}
                        </div>
                    </>
                )}

                {preview.milestones?.length > 0 && (
                    <div className="mt-8">
                        <Milestones
                            steps={preview.milestones}
                            completed={preview.completedMilestones || 0}
                        />
                    </div>
                )}

                <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <BriefButton project={project} />
                    {preview.note && (
                        <span className="text-xs italic text-gray-400">{preview.note}</span>
                    )}
                </div>
            </div>
        </article>
    );
};

export const NextIssue = ({ projects = [], showDivider = true }) => {
    if (projects.length === 0) return null;

    return (
        <div className={showDivider ? "mt-20 md:mt-24" : ""}>
            {showDivider && (
            <div className="mb-9 flex items-center gap-4">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-purple-300/35" />
                <span className="whitespace-nowrap text-xs font-semibold uppercase tracking-[0.32em] text-purple-300">
                    <span className="mx-2.5 text-purple-500">✦</span>
                    Next issue
                    <span className="mx-2.5 text-purple-500">✦</span>
                </span>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-purple-300/35" />
            </div>
            )}

            <div className="space-y-6">
                {projects.map((project) => (
                    <Spread key={project.id} project={project} />
                ))}
            </div>
        </div>
    );
};

/* ---------- top of an upcoming project's own page ---------- */

export const UpcomingNotice = () => (
    // The negative bottom margin lets the page's own top padding sit under
    // this notice, so the page keeps its usual spacing below it.
    <div className="relative z-10 -mb-[4.5rem] bg-[#08060B] px-4 pt-24 sm:-mb-20 sm:px-6 sm:pt-28 lg:px-8">
        <div className="mx-auto flex max-w-6xl items-start gap-4 rounded-2xl border border-dashed border-purple-300/45 bg-purple-600/10 px-5 py-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-500/20 text-purple-200">
                <PenLine className="h-4 w-4" />
            </span>
            <div>
                <p className="text-sm font-semibold text-white">Project brief · In planning</p>
                <p className="mt-1 text-sm leading-relaxed text-gray-300">
                    This page describes the planned scope of a project in development. Outcomes will be added once it launches.
                </p>
            </div>
        </div>
    </div>
);
