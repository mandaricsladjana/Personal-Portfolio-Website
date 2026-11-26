import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { featuredPerspective, perspectives } from "@/data/perspectives";

/*
|--------------------------------------------------------------------------
| PERSPECTIVES PREVIEW (inside the Learning & Perspectives section)
|--------------------------------------------------------------------------
| Deliberately compact: one featured card and up to three text rows.
| Everything else lives on /perspectives.
|--------------------------------------------------------------------------
*/

const MAX_ROWS = 3;

const Meta = ({ item }) => (
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-300/70">
        {item.label} · {item.minutes} min read
    </p>
);

export const PerspectivesPreview = () => {
    const featured = featuredPerspective;
    const others = perspectives
        .filter((item) => item.slug !== featured?.slug)
        .slice(0, MAX_ROWS);

    if (!featured) return null;

    return (
        <div className="mb-20">
            {/* Heading */}
            <div className="mb-5 flex flex-col items-center gap-3 text-center">
                <div>
                    <h3 className="text-3xl font-bold text-white md:text-4xl">
                        Perspectives
                    </h3>
                    <p className="mx-auto mt-2 max-w-2xl text-base text-white/60">
                        Short notes on ideas I'm exploring, where analytics,
                        engineering and new technology meet.
                    </p>
                </div>

                <Link
                    to="/perspectives"
                    className="group inline-flex items-center gap-2 text-base font-semibold text-purple-300 transition-colors hover:text-white"
                >
                    View all perspectives
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
            </div>

            <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
                {/* Featured */}
                <Link
                    to={`/perspectives/${featured.slug}`}
                    className="group relative overflow-hidden rounded-3xl border border-purple-400/25 bg-gradient-to-br from-[#2a1450]/70 via-[#170c32]/80 to-[#0d0717]/90 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-purple-300/60 hover:shadow-[0_24px_60px_rgba(124,58,237,0.28)] md:p-9"
                >
                    <div aria-hidden="true" className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-purple-500/20 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-70" />

                    <div className="relative">
                        <span className="rounded-full border border-purple-300/30 bg-purple-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-purple-200">
                            Featured perspective
                        </span>

                        <h4 className="mt-6 font-serif text-3xl italic leading-tight text-white md:text-4xl">
                            {featured.title}
                        </h4>

                        <p className="mt-4 max-w-xl leading-relaxed text-gray-300">
                            {featured.intro}
                        </p>

                        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                            <Meta item={featured} />

                            <span className="inline-flex items-center gap-2 text-base font-semibold text-purple-200 transition-colors group-hover:text-white">
                                Read the perspective
                                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </span>
                        </div>
                    </div>
                </Link>

                {/* Text rows */}
                <ol className="flex flex-col divide-y divide-white/10 rounded-3xl border border-white/10 bg-[#120a21]/50 backdrop-blur-xl">
                    {others.map((item, idx) => (
                        <li key={item.slug} className="flex-1">
                            <Link
                                to={`/perspectives/${item.slug}`}
                                className="group flex h-full items-start gap-4 p-5 transition-colors duration-300 hover:bg-purple-500/[0.07] md:p-6"
                            >
                                <span className="mt-1 text-sm font-semibold tabular-nums text-purple-400">
                                    {String(idx + 2).padStart(2, "0")}
                                </span>

                                <div className="min-w-0 flex-1">
                                    <p className="font-semibold leading-snug text-white transition-colors group-hover:text-purple-200">
                                        {item.title}
                                    </p>
                                    <div className="mt-2">
                                        <Meta item={item} />
                                    </div>
                                </div>

                                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-purple-300/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                            </Link>
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    );
};
