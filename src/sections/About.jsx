
import { useEffect, useRef } from "react";
import { ExternalLink } from "lucide-react";

const LABEL =
    "text-[10px] font-semibold uppercase tracking-[0.22em] text-purple-300/80";

const disciplines = [
    "Quality Engineering",
    "Data Analytics & BI",
    "Logistics & Supply Chain",
    "Process Improvement",
    "Digital & Automation",
];

const degrees = [
    {
        title: "Master of Engineering Management",
        thesisFile: "/Masters-Thesis.pdf",
    },
    {
        title: "Bachelor of Engineering Management",
    },
];

export const About = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const currentSection = sectionRef.current;
        if (!currentSection) return;

        const revealElements = currentSection.querySelectorAll(
            "[data-about-reveal]"
        );

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("about-reveal-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px",
            }
        );

        revealElements.forEach((element, index) => {
            element.classList.add("about-reveal");
            element.style.transitionDelay = `${(index % 5) * 100}ms`;
            observer.observe(element);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <div className="relative">

            {/* BACKGROUND */}

            <div
                aria-hidden="true"
                style={{ position: "fixed", inset: 0 }}
                className="pointer-events-none overflow-hidden -z-50 bg-[#09050D]"
            >
                <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#09050D] to-transparent z-10" />

                <div className="absolute inset-0 opacity-[0.1] bg-[linear-gradient(rgba(196,181,253,0.45)_1px,transparent_1px),linear-gradient(90deg,rgba(196,181,253,0.45)_1px,transparent_1px)] bg-[size:80px_80px]" />

                <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[900px] h-[450px] rounded-full bg-purple-600/10 blur-[240px]" />

                <div className="absolute left-1/2 top-2/3 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-purple-600/12 blur-[200px]" />

                <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full bg-violet-500/12 blur-[180px]" />

                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#09050D] to-transparent z-10" />
            </div>


            {/* ABOUT SECTION */}

            <section
                id="about"
                ref={sectionRef}
                className="min-h-[100svh] pt-20 pb-6 relative text-white flex flex-col justify-center"
            >
                <div className="container mx-auto px-5 lg:px-8 relative z-10 max-w-[1250px]">


                    <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16 max-w-[1100px] mx-auto">

                        {/* LEFT: INTRODUCTION */}
                        <div data-about-reveal>
                            <span className="text-purple-400 text-[11px] md:text-xs font-semibold tracking-[0.25em] uppercase">
                                My Journey
                            </span>

                            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
                                Curious by nature.
                                <br />
                                <span className="text-purple-300 italic font-serif">
                                    Driven by improvement.
                                </span>
                            </h2>

                            <p className="mt-7 max-w-xl text-gray-300 text-sm md:text-base leading-[1.85]">
                                I'm an engineer by training and an analyst by practice. My path
                                has moved through logistics, quality engineering and data
                                analytics, and what connects it is a habit of asking how a
                                process really works, where it loses time or quality, and how
                                better data can improve the decisions behind it.
                            </p>

                            <blockquote className="mt-8 max-w-xl border-l-2 border-purple-400/70 pl-5">
                                <p className="font-serif italic text-lg md:text-xl leading-snug text-white">
                                    Analytics should change what happens next, not just describe
                                    what happened.
                                </p>
                                <footer className="mt-2 text-[11px] uppercase tracking-[0.2em] text-purple-300/80">
                                    My approach
                                </footer>
                            </blockquote>
                        </div>

                        {/* RIGHT: AT A GLANCE */}
                        <aside
                            data-about-reveal
                            aria-label="At a glance"
                            className="rounded-2xl border border-purple-300/20 bg-gradient-to-br from-[#2b1745]/90 via-[#1c102c]/90 to-[#110a1c]/90 p-6 md:p-8 backdrop-blur-xl"
                        >
                            <div className="space-y-6 divide-y divide-white/10 [&>*:not(:first-child)]:pt-6">

                                <div>
                                    <p className={LABEL}>Disciplines</p>
                                    <ul className="mt-3 flex flex-wrap gap-2">
                                        {disciplines.map((item) => (
                                            <li
                                                key={item}
                                                className="rounded-full border border-purple-400/25 bg-purple-500/10 px-3 py-1 text-xs text-purple-100"
                                            >
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div>
                                    <p className={LABEL}>Education</p>
                                    <ul className="mt-3 space-y-2">
                                        {degrees.map((degree) => (
                                            <li key={degree.title} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                                                <span className="text-sm font-semibold text-white">
                                                    {degree.title}
                                                </span>
                                                {degree.thesisFile && (
                                                    <a
                                                        href={degree.thesisFile}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-1 text-xs font-semibold text-purple-300 hover:text-white transition-colors"
                                                    >
                                                        Thesis
                                                        <ExternalLink className="w-3 h-3" />
                                                    </a>
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                    <p className="mt-2 text-xs text-white/50">
                                        Faculty of Technical Sciences, University of Novi Sad
                                    </p>
                                </div>

                                <div>
                                    <p className={LABEL}>Beyond work</p>
                                    <p className="mt-3 text-sm text-white/80 leading-relaxed">
                                        Built a hobby Pinterest profile to
                                        <span className="font-semibold text-white"> 20K+ followers </span>
                                        and
                                        <span className="font-semibold text-white"> 12M+ monthly views</span>,
                                        where visual communication meets audience data.
                                    </p>
                                </div>

                            </div>
                        </aside>

                    </div>
                </div>


                {/* ANIMATIONS */}

                <style>{`
                    .about-reveal {
                        opacity: 0;
                        transform: translateY(28px);
                        transition:
                            opacity 850ms cubic-bezier(0.16, 1, 0.3, 1),
                            transform 850ms cubic-bezier(0.16, 1, 0.3, 1);
                        will-change: opacity, transform;
                    }

                    .about-reveal.about-reveal-visible {
                        opacity: 1;
                        transform: translateY(0);
                    }

                    @media (prefers-reduced-motion: reduce) {
                        .about-reveal {
                            opacity: 1 !important;
                            transform: none !important;
                            transition: none !important;
                            will-change: auto;
                        }
                    }

                    @media (min-width: 1024px) and (max-height: 850px) {
                        #about {
                            padding-top: 5rem;
                            padding-bottom: 1rem;
                        }

                        #about .container {
                            max-width: 1150px;
                        }
                    }
                `}</style>

            </section>
        </div>
    );
};

export default About;
