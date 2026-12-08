import { Link } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    BadgeCheck,
    Box,
    Database,
    FileSpreadsheet,
    Filter,
    GitBranch,
    Layers,
    LayoutDashboard,
    Server,
    ShieldCheck,
    Target,
    Workflow,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";

import { getAdjacentProjects } from "../layouts/adjacentProjects";
import content from "./content";

/*
|--------------------------------------------------------------------------
| 3D SHOPFLOOR TRACKING SYSTEM — CASE STUDY PAGE
|--------------------------------------------------------------------------
| Text and figures: ./content.js. Card data: src/data/projects.js.
|--------------------------------------------------------------------------
*/

const STEP_ICONS = [FileSpreadsheet, Filter, Database, Layers, Box];
const RESOLVED_ICONS = [Box, ShieldCheck, Target, BadgeCheck, LayoutDashboard, GitBranch];

const STATUS_LEGEND = [
    { label: "On target", color: "bg-green-400", ring: "shadow-[0_0_12px_rgba(74,222,128,0.8)]" },
    { label: "Requires attention", color: "bg-amber-400", ring: "shadow-[0_0_12px_rgba(251,191,36,0.8)]" },
    { label: "Critical", color: "bg-red-500", ring: "shadow-[0_0_12px_rgba(239,68,68,0.8)]" },
];

const Eyebrow = ({ children }) => (
    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-purple-300">
        {children}
    </p>
);

const SectionTitle = ({ children }) => (
    <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
        {children}
    </h2>
);

const Section = ({ children, className = "" }) => (
    <section className={`mx-auto max-w-6xl px-6 py-14 md:py-20 ${className}`}>
        {children}
    </section>
);

export default function ShopfloorTrackingPage({ project }) {
    const { hero, facts, problem, solution, resolved, report, status, stack } = content;
    const { previousProject, nextProject } = getAdjacentProjects(project?.id);

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#09050D] text-white">
            {/* BACKGROUND */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(rgba(196,181,253,0.45)_1px,transparent_1px),linear-gradient(90deg,rgba(196,181,253,0.45)_1px,transparent_1px)] bg-[size:80px_80px]" />
                <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-purple-600/15 blur-[200px]" />
                <div className="absolute top-[45%] -left-40 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[180px]" />
            </div>

            <div className="relative">
                {/* HERO */}
                <Section className="pt-28 md:pt-32">
                    <Link
                        to="/pages"
                        className="mb-10 inline-flex items-center gap-2 text-sm text-purple-300 transition-colors hover:text-white"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Projects
                    </Link>

                    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
                        <div>
                            <div className="mb-5 flex flex-wrap items-center gap-3">
                                <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-200">
                                    {hero.eyebrow}
                                </span>
                                <span className="inline-flex items-center gap-2 rounded-full border border-green-400/30 bg-green-500/10 px-3 py-1 text-[11px] font-semibold text-green-300">
                                    <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                                    {hero.status}
                                </span>
                            </div>

                            <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
                                {hero.title}
                            </h1>

                            <p className="mt-5 text-lg leading-relaxed text-gray-300">
                                {hero.subtitle}
                            </p>

                            <p className="mt-4 border-l-2 border-purple-400/50 pl-4 font-serif text-sm italic leading-relaxed text-purple-100/80">
                                {hero.note}
                            </p>

                            <div className="mt-6 flex flex-wrap gap-2">
                                {stack.map((tool) => (
                                    <span
                                        key={tool}
                                        className="rounded-lg border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-300"
                                    >
                                        {tool}
                                    </span>
                                ))}
                            </div>

                            {project?.github && (
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-purple-600 hover:shadow-[0_0_20px_rgba(124,58,237,0.5)]"
                                >
                                    <FaGithub className="h-4 w-4" />
                                    View the code on GitHub
                                </a>
                            )}
                        </div>

                        <figure className="overflow-hidden rounded-3xl border border-purple-400/25 bg-[#120a21] p-2 shadow-[0_30px_80px_rgba(124,58,237,0.25)]">
                            <img
                                src={hero.image || project?.image}
                                alt={hero.imageAlt}
                                fetchPriority="high"
                                className="w-full rounded-2xl"
                            />
                            <figcaption className="flex flex-wrap items-center justify-between gap-3 px-2 pb-1 pt-3 text-xs text-gray-400">
                                <span>{hero.imageCaption}</span>
                                <span className="flex items-center gap-3">
                                    {STATUS_LEGEND.map((s) => (
                                        <span key={s.label} className="inline-flex items-center gap-1.5">
                                            <span className={`h-2 w-2 rounded-full ${s.color} ${s.ring}`} />
                                            {s.label}
                                        </span>
                                    ))}
                                </span>
                            </figcaption>
                        </figure>
                    </div>

                    {/* KEY FIGURES */}
                    <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-5">
                        {facts.map((fact) => (
                            <div
                                key={fact.label}
                                className="rounded-2xl border border-white/10 bg-[#120a21]/70 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/50"
                            >
                                <p className="text-3xl font-bold text-white">{fact.value}</p>
                                <p className="mt-2 text-xs leading-relaxed text-gray-400">{fact.label}</p>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* THE PROBLEM */}
                <Section>
                    <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
                        <div>
                            <Eyebrow>{problem.eyebrow}</Eyebrow>
                            <SectionTitle>{problem.title}</SectionTitle>
                            <p className="mt-5 leading-relaxed text-gray-300">{problem.text}</p>
                            <p className="mt-6 rounded-2xl border border-purple-400/25 bg-purple-500/[0.08] p-5 text-sm font-medium leading-relaxed text-purple-100">
                                {problem.goal}
                            </p>
                        </div>

                        <div className="space-y-3">
                            {problem.sources.map((source) => (
                                <div
                                    key={source.department}
                                    className="rounded-2xl border border-white/10 bg-[#120a21]/60 p-4"
                                >
                                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                                        <p className="font-semibold text-white">{source.department}</p>
                                        <p className="text-xs text-purple-300/80">{source.file}</p>
                                    </div>
                                    <p className="mt-1.5 text-sm text-gray-400">{source.issues}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </Section>

                {/* THE SOLUTION */}
                <Section>
                    <div className="max-w-3xl">
                        <Eyebrow>{solution.eyebrow}</Eyebrow>
                        <SectionTitle>{solution.title}</SectionTitle>
                        <p className="mt-5 leading-relaxed text-gray-300">{solution.text}</p>
                    </div>

                    <ol className="mt-10 grid gap-4 md:grid-cols-5">
                        {solution.steps.map((step, idx) => {
                            const Icon = STEP_ICONS[idx] || Server;

                            return (
                                <li
                                    key={step.title}
                                    className="relative rounded-2xl border border-white/10 bg-[#120a21]/60 p-5"
                                >
                                    <div className="mb-4 flex items-center justify-between">
                                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/10 text-purple-200">
                                            <Icon className="h-5 w-5" />
                                        </span>
                                        <span className="text-xs font-semibold tabular-nums text-purple-400">
                                            {String(idx + 1).padStart(2, "0")}
                                        </span>
                                    </div>
                                    <p className="font-semibold text-white">{step.title}</p>
                                    <p className="mt-2 text-sm leading-relaxed text-gray-400">{step.text}</p>

                                    {idx < solution.steps.length - 1 && (
                                        <ArrowRight className="absolute -right-3.5 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-purple-400 md:block" />
                                    )}
                                </li>
                            );
                        })}
                    </ol>
                </Section>

                {/* WHAT IT DELIVERS */}
                <Section>
                    <Eyebrow>{resolved.eyebrow}</Eyebrow>
                    <SectionTitle>{resolved.title}</SectionTitle>

                    <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {resolved.items.map((item, idx) => {
                            const Icon = RESOLVED_ICONS[idx] || Workflow;

                            return (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-white/10 bg-[#120a21]/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/50 hover:shadow-[0_20px_50px_rgba(124,58,237,0.2)]"
                                >
                                    <Icon className="h-6 w-6 text-purple-300" />
                                    <p className="mt-4 font-semibold text-white">{item.title}</p>
                                    <p className="mt-2 text-sm leading-relaxed text-gray-400">{item.text}</p>
                                </div>
                            );
                        })}
                    </div>
                </Section>

                {/* THE REPORT */}
                <Section>
                    <Eyebrow>{report.eyebrow}</Eyebrow>
                    <SectionTitle>{report.title}</SectionTitle>

                    <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                        {report.pages.map((page, idx) => (
                            <div
                                key={page.name}
                                className="rounded-2xl border border-white/10 bg-[#120a21]/60 p-5"
                            >
                                <p className="text-xs font-semibold tabular-nums text-purple-400">
                                    Page {idx + 1}
                                </p>
                                <p className="mt-2 font-semibold text-white">{page.name}</p>
                                <p className="mt-1.5 text-sm italic text-gray-400">{page.question}</p>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* STATUS + NAVIGATION */}
                <Section className="pb-28">
                    <div className="max-w-3xl">
                        <Eyebrow>{status.eyebrow}</Eyebrow>
                        <SectionTitle>{status.title}</SectionTitle>
                        <p className="mt-5 leading-relaxed text-gray-300">{status.text}</p>
                    </div>

                    <div className="mt-14 grid gap-4 md:grid-cols-2">
                        {previousProject ? (
                            <Link
                                to={`/projects/${previousProject.id}`}
                                className="group rounded-3xl border border-white/10 bg-white/[0.035] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40"
                            >
                                <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/40 group-hover:text-purple-300">
                                    <ArrowLeft className="h-3.5 w-3.5" />
                                    Previous project
                                </p>
                                <p className="mt-3 text-lg font-bold text-white group-hover:text-purple-300">
                                    {previousProject.title}
                                </p>
                            </Link>
                        ) : (
                            <div />
                        )}

                        {nextProject && (
                            <Link
                                to={`/projects/${nextProject.id}`}
                                className="group rounded-3xl border border-white/10 bg-white/[0.035] p-5 text-right transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40"
                            >
                                <p className="flex items-center justify-end gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/40 group-hover:text-purple-300">
                                    Next project
                                    <ArrowRight className="h-3.5 w-3.5" />
                                </p>
                                <p className="mt-3 text-lg font-bold text-white group-hover:text-purple-300">
                                    {nextProject.title}
                                </p>
                            </Link>
                        )}
                    </div>

                    <div className="mt-8 text-center">
                        <Link
                            to="/pages"
                            className="inline-flex items-center gap-2 rounded-full border border-purple-400/40 px-6 py-3 text-sm font-semibold text-purple-200 transition-all duration-300 hover:bg-purple-500/15 hover:text-white"
                        >
                            View all projects
                        </Link>
                    </div>
                </Section>
            </div>
        </main>
    );
}
