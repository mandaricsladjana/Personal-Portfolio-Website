import { lazy, Suspense } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, BookOpen, Compass, Lightbulb } from "lucide-react";

import { perspectives } from "@/data/perspectives";

/*
|--------------------------------------------------------------------------
| PERSPECTIVE READING PAGE  (/perspectives/:slug)
|--------------------------------------------------------------------------
| Metadata: src/data/perspectives.js. Text: src/perspectives/<slug>/content.js
| (found automatically and loaded only when the piece is opened).
|--------------------------------------------------------------------------
*/

const Block = ({ block }) => {
    switch (block.type) {
        case "h2":
            return (
                <h2 className="mt-12 text-2xl font-bold tracking-tight text-white">
                    {block.text}
                </h2>
            );

        case "fact":
            return (
                <aside className="my-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <p className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-gray-400">
                        <BookOpen className="h-3.5 w-3.5" />
                        Established practice
                    </p>
                    <p className="leading-relaxed text-gray-300">{block.text}</p>
                </aside>
            );

        case "view":
            return (
                <aside className="my-8 border-l-2 border-purple-400 pl-5">
                    <p className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-purple-300">
                        <Lightbulb className="h-3.5 w-3.5" />
                        My view
                    </p>
                    <p className="font-serif text-xl italic leading-relaxed text-purple-50">
                        {block.text}
                    </p>
                </aside>
            );

        case "list":
            return (
                <ul className="my-6 space-y-3">
                    {block.items.map((item) => (
                        <li key={item} className="flex gap-3 leading-relaxed text-gray-300">
                            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" />
                            {item}
                        </li>
                    ))}
                </ul>
            );

        default:
            return <p className="mt-5 text-[17px] leading-relaxed text-gray-300">{block.text}</p>;
    }
};

const ArticleBody = ({ content }) => (
    <>
        {content.blocks.map((block, idx) => (
            <Block key={idx} block={block} />
        ))}

        {content.exploring?.length > 0 && (
            <div className="mt-14 rounded-3xl border border-dashed border-purple-300/40 bg-purple-500/[0.07] p-6">
                <p className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-purple-200">
                    <Compass className="h-4 w-4" />
                    What I'm still exploring
                </p>
                <ul className="space-y-2">
                    {content.exploring.map((item) => (
                        <li key={item} className="leading-relaxed text-gray-300">
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
        )}
    </>
);

// { "<slug>": LazyBody } — the text downloads only when a piece is opened
const bodies = Object.fromEntries(
    Object.entries(import.meta.glob("../perspectives/*/content.js")).map(
        ([path, load]) => [
            path.split("/")[2],
            lazy(() =>
                load().then((module) => ({
                    default: () => <ArticleBody content={module.default} />,
                }))
            ),
        ]
    )
);

export const PerspectivePage = () => {
    const { slug } = useParams();
    const item = perspectives.find((entry) => entry.slug === slug);
    const Body = bodies[slug];
    const more = perspectives.filter((entry) => entry.slug !== slug).slice(0, 3);

    return (
        <main className="relative min-h-screen bg-[#09050D] text-white">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(700px_380px_at_50%_0%,rgba(147,51,234,0.18),transparent_70%)]" />

            <article className="relative mx-auto max-w-3xl px-6 pb-20 pt-28 md:pt-32">
                <Link
                    to="/"
                    state={{ scrollTo: "learning" }}
                    className="mb-10 inline-flex items-center gap-2 text-sm text-purple-300 transition-colors hover:text-white"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Learning & Perspectives
                </Link>

                {!item || !Body ? (
                    <div className="py-20 text-center">
                        <h1 className="text-3xl font-bold">Perspective not found</h1>
                        <Link to="/perspectives" className="mt-6 inline-block text-purple-300 hover:text-white">
                            View all perspectives
                        </Link>
                    </div>
                ) : (
                    <>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-purple-300/80">
                            {item.label} · {item.date} · {item.minutes} min read
                        </p>

                        <h1 className="mt-5 font-serif text-4xl italic leading-tight md:text-5xl">
                            {item.title}
                        </h1>

                        <p className="mt-6 text-lg leading-relaxed text-gray-200">{item.intro}</p>

                        <div className="mt-8 h-px bg-gradient-to-r from-purple-400/50 via-purple-400/15 to-transparent" />

                        <Suspense fallback={<div className="min-h-[40vh]" />}>
                            <Body />
                        </Suspense>
                    </>
                )}

                {/* MORE */}
                {more.length > 0 && (
                    <div className="mt-20">
                        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-purple-300/70">
                            More perspectives
                        </p>
                        <div className="divide-y divide-white/10 rounded-3xl border border-white/10 bg-[#120a21]/50">
                            {more.map((entry) => (
                                <Link
                                    key={entry.slug}
                                    to={`/perspectives/${entry.slug}`}
                                    className="group flex items-center justify-between gap-4 p-5 transition-colors hover:bg-purple-500/[0.07]"
                                >
                                    <span className="font-semibold text-white group-hover:text-purple-200">
                                        {entry.title}
                                    </span>
                                    <ArrowUpRight className="h-4 w-4 shrink-0 text-purple-300/60 group-hover:text-white" />
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </article>
        </main>
    );
};
