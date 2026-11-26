import { useState } from "react";
import { ArrowUpRight, Building2, GraduationCap } from "lucide-react";

import { PerspectivesPreview } from "@/components/perspectives/PerspectivesPreview";

export const Learning = () => {
    const [activeCreator, setActiveCreator] = useState(0);

    const certifications = [
        {
            title: "Data Analytics Professional Certificate",
            provider: "Google",
            category: "Data Analytics · Business Intelligence · SQL · Data Visualization",
            year: "2026",
            reference: "A10NUKA4RN5M",
            diplomaImage: "/ProfilePhotos/GoogleProf.webp",
            link: "https://www.coursera.org/account/accomplishments/specialization/A10NUKA4RN5M",
            linkText: "View Diploma",
        },
        {
            title: "Excel 2019 Expert",
            provider: "Microsoft IT Academy - MSITA",
            category: "Data Analytics · Microsooft Office",
            year: "2019",
            reference: "MSITA2019784392",
            diplomaImage: "/ProfilePhotos/ExcelDiploma.webp",
            link: "",
            linkText: "View Diploma",
        },
        {
            title: "Ads Search Certification",
            provider: "Google",
            category: "Digital Marketing",
            year: "2026",
            reference: "173775934",
            diplomaImage: "/ProfilePhotos/AdsDiploma.webp",
            link: "https://skillshop.credential.net/e976a9af-b7a0-465b-b478-2c507e99d48d#acc.eWr3mj0u",
            linkText: "View Diploma",
        },
        {
            title: "Cambridge English: Advanced",
            provider: "Cambridge English Language Assessment",
            category: "English Language · C1 Advanced",
            reference: "Certificate Number: 15AEA0010027",
            year: "2015",
            diplomaImage: "/ProfilePhotos/EngFCEproba.webp",
            link: "",
            linkText: "View Diploma",
        },
    ];

    const currentCourses = [
        {
            title: "Power BI Data Analyst Professional Certificate",
            provider: "Microsoft",
            category: "Power BI · Data Analytics · BI",
            status: "In Progress",
            direction: "Building deeper analytical and BI capabilities - Preparation for the PL-300 Exam",
            link: "https://www.coursera.org/professional-certificates/microsoft-power-bi-data-analyst",
        },
        {
            title: "Azure Data Fundamentals DP-900 Exam Prep Specialization",
            provider: "Microsoft",
            category: "Azure · Cloud · ETL · Data Engineering",
            status: "To be started",
            direction: "Expanding deeper into cloud-based data solutions",
            link: "https://learn.microsoft.com/en-us/credentials/certifications/exams/dp-900/",
        },
        {
            title: "Data Analysis with Python",
            provider: "IBM",
            category: "Python · Data Analysis · Automation",
            status: "To be started",
            direction: "Adding practical Python to my analytics toolkit",
            link: "https://www.coursera.org/learn/data-analysis-with-python",
        },
        {
            title: "AI Coding Tools for Professional Developers Specialization",
            provider: "SkillsBooster Accademy",
            category: "Data Engineering · AI · Web Development",
            status: "Pending",
            link: "https://www.coursera.org/specializations/ai-coding-tools-for-professional-developers",
            direction: "Using AI tools to enhance development and analytics workflows",
        },
    ];

    const creators = [
        {
            name: "Alex The Analyst",
            focus: "Data Analytics · SQL · Power BI",
            description:
                "I find his practical approach to data analytics, career development and portfolio building especially inspiring.",
            image: "https://unavatar.io/youtube/AlexTheAnalyst",
            website: "https://www.alextheanalyst.com/",
            youtube: "https://www.youtube.com/@AlexTheAnalyst",
        },
        {
            name: "Luke Barousse",
            focus: "Data Analytics · Careers · Projects",
            description:
                "His content inspires me to keep developing practical data skills and continuously improve as a data professional.",
            image: "https://unavatar.io/youtube/LukeBarousse",
            website: "https://www.lukebarousse.com/",
            youtube: "https://www.youtube.com/@LukeBarousse",
        },
        {
            name: "Kevin Powell",
            focus: "CSS · Frontend · Responsive Design",
            description:
                "I enjoy his approach to modern frontend development, especially the attention to clean layouts, CSS and responsive design.",
            image: "https://unavatar.io/youtube/kevinpowell",
            website: "https://www.kevinpowell.co/",
            youtube: "https://www.youtube.com/@KevinPowell",
        },
        {
            name: "Fireship",
            focus: "Web Development · Technology · AI",
            description:
                "His fast-paced approach to modern technology keeps me curious about new tools, frameworks and the future of development.",
            image: "https://unavatar.io/youtube/Fireship",
            website: "https://fireship.dev/",
            youtube: "https://www.youtube.com/@Fireship",
        },
    ];

    const goals = [
        {
            number: "01",
            title: "Go deeper into Data & BI",
            text: "Continue developing advanced analytics skills concentrating on Python and its vast possibilities in data analytics, BI, data engineering and cloud technologies .",
        },
        {
            number: "02",
            title: "Build more ambitious digital products",
            text: "Turn my knowledge into more complex dashboards and end-to-end digital products, while developing my skills in building full-package websites with features such as shopping carts, subscriptions and analytics integrations.",
        },
        {
            number: "03",
            title: "Build a personal brand with a strong digital presence",
            text: "Combine my BI, data analytics, digital marketing and web development skills with creativity while documenting the process, sharing what I learn and building a strong, authentic digital presence.",
        },
        {
            number: "04",
            title: "Keep experimenting with AI",
            text: "Explore AI, automation and emerging technologies and find practical ways to make them work for me and make work more efficient and productive.",
        },
    ];

    const creator = creators[activeCreator];

    const nextCreator = () => {
        setActiveCreator((prev) => (prev + 1) % creators.length);
    };

    const previousCreator = () => {
        setActiveCreator((prev) => (prev - 1 + creators.length) % creators.length);
    };

    return (
        <div className="relative">
            {/* 🔒 BULLETPROOF FIXED & STATIC BACKGROUND */}
            <div
                aria-hidden="true"
                style={{ position: "fixed", inset: 0, transform: "none" }}
                className="pointer-events-none overflow-hidden -z-50 bg-[#09050D]"
            >
                <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#09050D] via-[#09050D]/80 to-transparent z-10" />
                <div className="absolute inset-0 opacity-[0.1] bg-[linear-gradient(rgba(196,181,253,0.45)_1px,transparent_1px),linear-gradient(90deg,rgba(196,181,253,0.45)_1px,transparent_1px)] bg-[size:80px_80px]" />
                <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[900px] h-[450px] rounded-full bg-purple-600/10 blur-[240px]" />
                <div className="absolute left-1/2 top-2/3 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-purple-600/12 blur-[200px]" />
                <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full bg-violet-500/12 blur-[180px]" />
                <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#09050D] via-[#09050D]/80 to-transparent z-10" />
            </div>

            <section
                id="learning"
                className="
                    relative
                    py-12
                    overflow-hidden
                    text-white
                "
            >
                <div className="relative z-10 mx-auto w-full max-w-6xl px-6">

                    {/* ================= SECTION HEADER ================= */}
                    <div className="mx-auto mb-20 max-w-3xl text-center">
                        <span
                            className="
                                inline-flex
                                items-center
                                px-4
                                py-2
                                rounded-full
                                bg-purple-500/10
                                border
                                border-purple-500/20
                                text-base
                                text-purple-400
                                mb-5
                            "
                        >
                            Learning & Perspectives
                        </span>

                        <h2
                            className="
                                text-4xl
                                md:text-6xl
                                font-bold
                                text-white
                                leading-tight
                                mb-6
                            "
                        >
                            Future In Focus 
                        </h2>

                        <p
                            className="
                                text-lg
                                md:text-xl
                                text-white/60
                                leading-8
                                max-w-2xl
                                mx-auto
                            "
                        >
                            I believe growth comes from continuously learning,
                            experimenting and turning knowledge into something
                            practical. These are the skills, people and ideas
                            shaping where I want to go next.
                        </p>
                    </div>

                    {/* ================= CERTIFICATIONS + CURRENT LEARNING (compact) ================= */}
                    <div className="mb-20">
                        <div className="flex flex-col gap-14">

                            {/* ================= CERTIFICATIONS ================= */}
                            <div>
                                <div className="mb-5 text-center">
                                    <p className="mb-1.5 text-sm font-semibold uppercase tracking-widest text-purple-400">
                                        Credentials
                                    </p>
                                    <h3 className="text-3xl font-bold text-white md:text-4xl">
                                        Certifications
                                    </h3>
                                </div>

                                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                                    {certifications.map((certificate) => (
                                        <div
                                            key={certificate.title}
                                            className="group flex flex-col rounded-2xl border border-white/10 bg-[#100a20]/80 p-4 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-500/40 hover:bg-purple-500/[0.04]"
                                        >
                                            <div className="flex items-start gap-3">
                                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-purple-500/20 bg-purple-500/10 text-purple-300">
                                                    <GraduationCap className="h-4 w-4" />
                                                </span>
                                                <div className="min-w-0">
                                                    <h4 className="text-lg font-bold leading-snug text-white">
                                                        {certificate.title}
                                                    </h4>
                                                    <p className="mt-0.5 text-sm text-white/45">
                                                        {certificate.provider} · {certificate.year}
                                                    </p>
                                                </div>
                                            </div>
                                            <p className="mt-2 text-xs font-semibold uppercase leading-relaxed tracking-wider text-purple-400/90">
                                                {certificate.category}
                                            </p>
                                            {certificate.reference && (
                                                <p className="mt-1 text-xs text-white/30">
                                                    {certificate.reference}
                                                </p>
                                            )}

                                            {(certificate.diplomaImage || certificate.link) && (
                                                <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-3 text-sm font-semibold">
                                                    {certificate.diplomaImage && (
                                                        <a
                                                            href={certificate.diplomaImage}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center gap-1 text-purple-400 transition-colors hover:text-purple-200"
                                                        >
                                                            Diploma
                                                            <ArrowUpRight className="h-3.5 w-3.5" />
                                                        </a>
                                                    )}
                                                    {certificate.link && (
                                                        <a
                                                            href={certificate.link}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center gap-1 text-purple-400 transition-colors hover:text-purple-200"
                                                        >
                                                            Verify
                                                            <ArrowUpRight className="h-3.5 w-3.5" />
                                                        </a>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                {/* ================= INTERNAL PROFESSIONAL TRAINING ================= */}
                                <div className="mt-3 flex flex-col gap-4 rounded-2xl border border-purple-500/20 bg-[#100a20]/80 p-4 backdrop-blur-xl transition-all duration-300 hover:border-purple-500/40 sm:flex-row sm:items-center">
                                    <div className="flex min-w-0 flex-1 items-start gap-3">
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-300">
                                            <Building2 className="h-4 w-4" />
                                        </span>
                                        <div className="min-w-0">
                                            <p className="text-lg font-bold text-white">
                                                Continental Automotive
                                            </p>
                                            <p className="mt-0.5 text-sm leading-relaxed text-white/45">
                                                Internal professional training in quality management, quality tools, SQL and Power BI.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-1.5">
                                        {["QMS Tools", "Quality Tools", "SQL", "Power BI"].map((item) => (
                                            <span
                                                key={item}
                                                className="rounded-full border border-purple-500/20 bg-purple-500/10 px-2.5 py-1 text-xs text-purple-300"
                                            >
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* ================= CURRENTLY LEARNING ================= */}
                            <div className="flex flex-col">
                                <div className="mb-5 text-center">
                                    <p className="mb-1.5 text-sm font-semibold uppercase tracking-widest text-purple-400">
                                        In Progress
                                    </p>
                                    <h3 className="text-3xl font-bold text-white md:text-4xl">
                                        Currently Learning
                                    </h3>
                                </div>

                                <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#100a20]/80 backdrop-blur-xl">
                                    <div className="flex items-center gap-2.5 border-b border-white/10 px-4 py-3">
                                        <span className="h-2 w-2 animate-pulse rounded-full bg-purple-500 shadow-lg shadow-purple-500/50" />
                                        <span className="text-sm font-semibold text-purple-300">
                                            Building my next skill set in analytics, BI and cloud
                                        </span>
                                    </div>

                                    <ul className="flex flex-1 flex-col divide-y divide-white/10">
                                        {currentCourses.map((course) => (
                                            <li key={course.title} className="flex flex-1">
                                                <a
                                                    href={course.link || undefined}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="group flex flex-1 items-center gap-3 px-4 py-3.5 transition-colors duration-300 hover:bg-purple-500/[0.05]"
                                                >
                                                    <div className="min-w-0 flex-1">
                                                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                                            <p className="text-base font-semibold leading-snug text-white transition-colors group-hover:text-purple-200">
                                                                {course.title}
                                                            </p>
                                                        </div>
                                                        <p className="mt-0.5 text-sm text-white/40">
                                                            {course.provider}
                                                        </p>
                                                        <p className="mt-1.5 text-sm leading-relaxed text-white/55">
                                                            {course.direction}
                                                        </p>
                                                    </div>

                                                    <div className="flex shrink-0 flex-col items-end gap-2">
                                                        <span
                                                            className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                                                                course.status === "In Progress"
                                                                    ? "border-purple-400/40 bg-purple-500/20 text-purple-200"
                                                                    : "border-purple-500/20 bg-purple-500/10 text-purple-300/80"
                                                            }`}
                                                        >
                                                            {course.status}
                                                        </span>
                                                        {course.link && (
                                                            <ArrowUpRight className="h-3.5 w-3.5 text-purple-300/60 transition-colors group-hover:text-white" />
                                                        )}
                                                    </div>
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* ================= PERSPECTIVES (compact) ================= */}
                    <PerspectivesPreview />

                    {/* ================= INSPIRING CREATORS SECTION ================= */}
                    <div className="mb-20">
                        <div className="mx-auto mb-5 max-w-3xl text-center">
                            <p className="mb-1.5 text-sm font-semibold uppercase tracking-widest text-purple-400">
                                Inspiration
                            </p>
                            <h3 className="text-3xl font-bold text-white md:text-4xl">
                                Creators Who Inspire My Growth
                            </h3>
                            <p className="mt-2 text-base text-white/60">
                                Exceptional educators and professionals whose content keeps me pushing forward.
                            </p>
                        </div>

                        <div className="grid gap-5 lg:grid-cols-2">
                            {/* CREATOR CARD CAROUSEL/VIEW */}
                            <div
                                className="
                                    flex
                                    flex-col
                                    rounded-2xl
                                    border
                                    border-purple-500/20
                                    bg-[#100a20]/90
                                    backdrop-blur-xl
                                    p-6
                                    md:p-7
                                    relative
                                    overflow-hidden
                                    shadow-2xl
                                    shadow-purple-950/40
                                "
                            >
                                <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-purple-600/10 blur-3xl pointer-events-none" />

                                <div className="flex items-center gap-4 mb-5 relative z-10">
                                    <img
                                        loading="lazy"
                                        decoding="async"
                                        src={creator.image}
                                        alt={creator.name}
                                        className="w-14 h-14 rounded-xl object-cover border-2 border-purple-500/30 shadow-lg"
                                    />
                                    <div>
                                        <h4 className="text-2xl font-bold text-white">
                                            {creator.name}
                                        </h4>
                                        <p className="text-base text-purple-400 font-medium mt-1">
                                            {creator.focus}
                                        </p>
                                    </div>
                                </div>

                                <p className="text-white/70 text-lg leading-relaxed mb-6 relative z-10">
                                    "{creator.description}"
                                </p>

                                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10 relative z-10">
                                    <div className="flex items-center gap-3">
                                        {creator.website && (
                                            <a
                                                href={creator.website}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-4 py-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-sm font-semibold text-purple-300 hover:bg-purple-500/20 transition-all"
                                            >
                                                Website ↗
                                            </a>
                                        )}
                                        {creator.youtube && (
                                            <a
                                                href={creator.youtube}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/20 text-sm font-semibold text-red-300 hover:bg-red-500/20 transition-all"
                                            >
                                                YouTube Channel ↗
                                            </a>
                                        )}
                                    </div>

                                    {/* CONTROLS */}
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={previousCreator}
                                            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-purple-500/20 hover:border-purple-500/40 transition-all cursor-pointer"
                                            aria-label="Previous creator"
                                        >
                                            ←
                                        </button>
                                        <button
                                            onClick={nextCreator}
                                            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-purple-500/20 hover:border-purple-500/40 transition-all cursor-pointer"
                                            aria-label="Next creator"
                                        >
                                            →
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* CREATOR SELECTION LIST */}
                            <div className="grid gap-2.5">
                                {creators.map((c, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setActiveCreator(idx)}
                                        className={`w-full text-left px-4 py-3 rounded-2xl border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                                            activeCreator === idx
                                                ? "bg-purple-500/15 border-purple-500/50 shadow-lg shadow-purple-900/20"
                                                : "bg-[#100a20]/60 border-white/10 hover:border-white/20 hover:bg-purple-500/[0.04]"
                                        }`}
                                    >
                                        <div className="flex items-center gap-4">
                                            <img
                                                loading="lazy"
                                                decoding="async"
                                                src={c.image}
                                                alt={c.name}
                                                className="w-10 h-10 rounded-lg object-cover border border-white/10"
                                            />
                                            <div>
                                                <h5 className="font-bold text-white text-base">
                                                    {c.name}
                                                </h5>
                                                <p className="text-sm text-white/50 mt-0.5">
                                                    {c.focus}
                                                </p>
                                            </div>
                                        </div>
                                        <span className="text-sm font-bold text-purple-400">
                                            {activeCreator === idx ? "Viewing" : "Select"}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* ================= LONG-TERM GOALS ================= */}
                    <div>
                        <div className="mx-auto mb-5 max-w-3xl text-center">
                            <p className="mb-1.5 text-sm font-semibold uppercase tracking-widest text-purple-400">
                                Vision
                            </p>
                            <h3 className="text-3xl font-bold text-white md:text-4xl">
                                Goals & Direction
                            </h3>
                            <p className="mt-2 text-base text-white/60">
                                Where I am steering my professional and personal development.
                            </p>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                            {goals.map((goal, index) => (
                                <div
                                    key={index}
                                    className="
                                        rounded-2xl
                                        border
                                        border-white/10
                                        bg-[#100a20]/80
                                        backdrop-blur-xl
                                        p-5
                                        flex
                                        flex-col
                                        justify-between
                                        hover:border-purple-500/40
                                        hover:bg-purple-500/[0.04]
                                        transition-all
                                        duration-300
                                    "
                                >
                                    <div>
                                        <span className="text-2xl font-black text-purple-400/50 font-mono">
                                            {goal.number}
                                        </span>
                                        <h4 className="text-lg font-bold text-white mt-2 mb-2">
                                            {goal.title}
                                        </h4>
                                        <p className="text-sm text-white/50 leading-relaxed">
                                            {goal.text}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>
        </div>
    );
};