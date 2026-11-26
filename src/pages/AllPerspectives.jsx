import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { perspectives } from "@/data/perspectives";

/*
| /perspectives — a simple list of every piece. No categories or tags.
*/

export const AllPerspectives = () => (
    <main className="relative min-h-screen bg-[#09050D] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(700px_380px_at_50%_0%,rgba(147,51,234,0.18),transparent_70%)]" />

        <section className="relative mx-auto max-w-4xl px-6 pb-24 pt-28 md:pt-32">
            <Link
                to="/"
                state={{ scrollTo: "learning" }}
                className="mb-10 inline-flex items-center gap-2 text-sm text-purple-300 transition-colors hover:text-white"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to Learning & Perspectives
            </Link>

            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
                Learning & Perspectives
            </span>
            <h1 className="mt-3 text-5xl font-bold md:text-6xl">
                Perspectives
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-400">
                Short notes on how I think about analytics, engineering and the
                systems in between. Opinions are marked as my view; established
                methods are labelled as such.
            </p>

            <div className="mt-12 divide-y divide-white/10 rounded-3xl border border-white/10 bg-[#120a21]/50 backdrop-blur-xl">
                {perspectives.map((item) => (
                    <Link
                        key={item.slug}
                        to={`/perspectives/${item.slug}`}
                        className="group flex items-start justify-between gap-6 p-6 transition-colors duration-300 hover:bg-purple-500/[0.07] md:p-8"
                    >
                        <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-300/70">
                                {item.label} · {item.date} · {item.minutes} min read
                            </p>
                            <h2 className="mt-3 font-serif text-2xl italic leading-snug text-white transition-colors group-hover:text-purple-200 md:text-3xl">
                                {item.title}
                            </h2>
                            <p className="mt-3 max-w-2xl leading-relaxed text-gray-400">
                                {item.intro}
                            </p>
                        </div>
                        <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-purple-300/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                    </Link>
                ))}
            </div>
        </section>
    </main>
);
