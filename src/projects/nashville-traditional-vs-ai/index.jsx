import { Link } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    BarChart3,
    Bot,
    Code2,
    Database,
    FileCode2,
    Gauge,
    Layers,
    MonitorCheck,
    MousePointerClick,
    Repeat,
    ShieldCheck,
    Sparkles,
    TrendingUp,
    UserCheck,
    Wrench,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";

import { getAdjacentProjects } from "../layouts/adjacentProjects";
import content from "./content";

/*
|--------------------------------------------------------------------------
| NASHVILLE: TRADITIONAL VS AI-ENHANCED REPORTING — CASE STUDY PAGE
|--------------------------------------------------------------------------
| Text and figures: ./content.js. Card data: src/data/projects.js.
|--------------------------------------------------------------------------
*/

const SIDE_ICONS = [ShieldCheck, TrendingUp, Bot];
const STEP_ICONS = [Database, FileCode2, Code2, BarChart3, MonitorCheck];
const LEARNED_ICONS = [Gauge, MousePointerClick, Repeat, UserCheck];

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

export default function NashvilleTraditionalVsAiPage({ project }) {
    const { hero, facts, twoSides, comparison, solution, gallery, learned, status, stack } = content;
    const { previousProject, nextProject } = getAdjacentProjects(project?.id);

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#09050D] text-white">
            {/* BACKGROUND */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(rgba(196,181,253,0.45)_1px,transparent_1px),linear-gradient(90deg,rgba(196,181,253,0.45)_1px,transparent_1px)] bg-[size:80px_80px]" />
                <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-purple-600/15 blur-[200px]" />
                <div className="absolute top-[40%] -right-40 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[180px]" />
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

                    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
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

                            <div className="mt-8 flex flex-wrap gap-3">
                                {project?.github && (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-purple-600 hover:shadow-[0_0_20px_rgba(124,58,237,0.5)]"
                                    >
                                        <FaGithub className="h-4 w-4" />
                                        View the code on GitHub
                                    </a>
                                )}
                                <Link
                                    to={`/projects/${status.original.id}`}
                                    className="inline-flex items-center gap-2 rounded-xl border border-purple-400/40 px-5 py-3 text-sm font-semibold text-purple-200 transition-all duration-300 hover:bg-purple-500/15 hover:text-white"
                                >
                                    {status.original.label}
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>

                        <figure className="overflow-hidden rounded-3xl border border-purple-400/25 bg-[#120a21] p-2 shadow-[0_30px_80px_rgba(124,58,237,0.25)]">
                            <img
                                src={hero.image || project?.image}
                                alt={hero.imageAlt}
                                fetchPriority="high"
                                className="w-full rounded-2xl"
                            />
                            <figcaption className="px-2 pb-1 pt-3 text-xs text-gray-400">
                                {hero.imageCaption}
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

                {/* TWO ANALYSES + ONE COMPARISON */}
                <Section>
                    <div className="max-w-3xl">
                        <Eyebrow>{twoSides.eyebrow}</Eyebrow>
                        <SectionTitle>{twoSides.title}</SectionTitle>
                        <p className="mt-5 leading-relaxed text-gray-300">{twoSides.text}</p>
                    </div>

                    <div className="mt-10 grid gap-4 md:grid-cols-3">
                        {twoSides.items.map((item, idx) => {
                            const Icon = SIDE_ICONS[idx] || Layers;
                            const highlight = idx === twoSides.items.length - 1;

                            return (
                                <div
                                    key={item.title}
                                    className={`rounded-2xl border p-6 ${
                                        highlight
                                            ? "border-purple-400/40 bg-purple-500/[0.10]"
                                            : "border-white/10 bg-[#120a21]/60"
                                    }`}
                                >
                                    <Icon className="h-6 w-6 text-purple-300" />
                                    <p className="mt-4 text-lg font-semibold text-white">{item.title}</p>
                                    <p className="mt-2 text-sm leading-relaxed text-gray-400">{item.text}</p>
                                    <div className="mt-4 flex flex-wrap gap-1.5">
                                        {item.pages.map((page) => (
                                            <span
                                                key={page}
                                                className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] text-gray-300"
                                            >
                                                {page}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </Section>

                {/* COMPARISON TABLE */}
                <Section>
                    <Eyebrow>{comparison.eyebrow}</Eyebrow>
                    <SectionTitle>{comparison.title}</SectionTitle>

                    <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-[#120a21]/60">
                        <div className="hidden grid-cols-[0.8fr_1fr_1.4fr] border-b border-white/10 text-xs font-semibold uppercase tracking-[0.15em] md:grid">
                            <p className="p-5 text-gray-500">Aspect</p>
                            <p className="flex items-center gap-2 p-5 text-gray-400">
                                <Wrench className="h-4 w-4" />
                                Traditional
                            </p>
                            <p className="flex items-center gap-2 bg-purple-500/[0.08] p-5 text-purple-200">
                                <Sparkles className="h-4 w-4" />
                                AI-enhanced
                            </p>
                        </div>

                        {comparison.rows.map((row, idx) => (
                            <div
                                key={row.aspect}
                                className={`grid gap-1 md:grid-cols-[0.8fr_1fr_1.4fr] md:gap-0 ${
                                    idx < comparison.rows.length - 1 ? "border-b border-white/10" : ""
                                }`}
                            >
                                <p className="px-5 pt-5 font-semibold text-white md:p-5">{row.aspect}</p>
                                <p className="px-5 text-sm leading-relaxed text-gray-400 md:p-5">
                                    <span className="mr-2 text-xs font-semibold uppercase tracking-wider text-gray-500 md:hidden">
                                        Traditional:
                                    </span>
                                    {row.traditional}
                                </p>
                                <p className="px-5 pb-5 text-sm leading-relaxed text-purple-100 md:bg-purple-500/[0.08] md:p-5">
                                    <span className="mr-2 text-xs font-semibold uppercase tracking-wider text-purple-300 md:hidden">
                                        AI-enhanced:
                                    </span>
                                    {row.ai}
                                </p>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* HOW IT WAS BUILT */}
                <Section>
                    <div className="max-w-3xl">
                        <Eyebrow>{solution.eyebrow}</Eyebrow>
                        <SectionTitle>{solution.title}</SectionTitle>
                        <p className="mt-5 leading-relaxed text-gray-300">{solution.text}</p>
                    </div>

                    <ol className="mt-10 grid gap-4 md:grid-cols-5">
                        {solution.steps.map((step, idx) => {
                            const Icon = STEP_ICONS[idx] || Layers;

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

                {/* GALLERY */}
                <Section>
                    <Eyebrow>{gallery.eyebrow}</Eyebrow>
                    <SectionTitle>{gallery.title}</SectionTitle>

                    <div className="mt-10 grid gap-6 lg:grid-cols-3">
                        {gallery.images.map((image) => (
                            <figure
                                key={image.title}
                                className="overflow-hidden rounded-2xl border border-white/10 bg-[#120a21]/60 p-2 transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/50"
                            >
                                <img
                                    src={image.src}
                                    alt={`${image.title} page of the AI-enhanced Nashville report`}
                                    loading="lazy"
                                    className="w-full rounded-xl"
                                />
                                <figcaption className="px-2 pb-2 pt-4">
                                    <p className="font-semibold text-white">{image.title}</p>
                                    <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{image.text}</p>
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                </Section>

                {/* WHAT THE COMPARISON SHOWS */}
                <Section>
                    <Eyebrow>{learned.eyebrow}</Eyebrow>
                    <SectionTitle>{learned.title}</SectionTitle>

                    <div className="mt-10 grid gap-4 md:grid-cols-2">
                        {learned.items.map((item, idx) => {
                            const Icon = LEARNED_ICONS[idx] || Sparkles;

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
