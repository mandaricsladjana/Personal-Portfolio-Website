import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import { completedProjects, upcomingProjects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { NextIssue } from "@/components/projects/UpcomingFeature";

// Scope areas in display order. Only areas that at least one project
// belongs to (its `category` in data/projects.js) get a filter button.
const SCOPE_AREAS = [
    "Data Analytics",
    "Business Intelligence",
    "SQL",
    "Cloud & Data Engineering",
    "Web Development",
    "Process Automation",
    "Manufacturing",
    "Marketing & Ads",
    "Digital Marketing",
    "E-Commerce",
];

const inScope = (project, area) =>
    area === "Data Analytics"
        ? project.category?.includes("Data Analytics") ||
          project.category?.includes("Azure")
        : project.category?.includes(area);

const countIn = (area) =>
    completedProjects.filter((project) => inScope(project, area)).length;

const filters = [
    "All",
    ...SCOPE_AREAS.filter((area) => countIn(area) > 0),
];

// Years that have projects, newest first
const yearFilters = [
    "All",
    ...[...new Set(completedProjects.map((project) => project.year).filter(Boolean))].sort(
        (a, b) => b.localeCompare(a)
    ),
];

const yearCount = (year) =>
    year === "All"
        ? completedProjects.length
        : completedProjects.filter((project) => project.year === year).length;

export const AllProjects = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const categoriesFromUrl = searchParams.getAll("category");

    const [activeFilter, setActiveFilter] = useState(
        categoriesFromUrl.length > 0
            ? categoriesFromUrl
            : ["All"]
    );

    const [activeYear, setActiveYear] = useState("All");

    // "work" = Case Studies (grid + filters), "pipeline" = upcoming projects.
    // The tab lives in the URL (?view=pipeline), so it can be linked to.
    const activeTab = searchParams.get("view") === "pipeline" ? "pipeline" : "work";

    const selectTab = (tabId) => {
        const next = new URLSearchParams(searchParams);

        if (tabId === "pipeline") {
            next.set("view", "pipeline");
        } else {
            next.delete("view");
        }

        setSearchParams(next, { replace: true });
    };

    const tabs = [
        { id: "work", label: "Case Studies", count: completedProjects.length },
        { id: "pipeline", label: "In the Pipeline", count: upcomingProjects.length },
    ];

    const handleFilterClick = (filter, event) => {
        if (event.ctrlKey) {
            if (filter === "All") {
                setActiveFilter(["All"]);
                return;
            }

            setActiveFilter((current) => {
                let updatedFilters = current.filter(
                    (item) => item !== "All"
                );

                if (updatedFilters.includes(filter)) {
                    updatedFilters = updatedFilters.filter(
                        (item) => item !== filter
                    );
                } else {
                    updatedFilters = [...updatedFilters, filter];
                }

                if (updatedFilters.length === 0) {
                    return ["All"];
                }

                return updatedFilters;
            });
        } else {
            setActiveFilter([filter]);
        }
    };

    const filteredProjects =
        activeFilter.includes("All")
            ? (
                activeYear === "All"
                    ? completedProjects
                    : completedProjects.filter(
                        (project) => project.year === activeYear
                    )
            )
            : completedProjects.filter((project) => {
                const matchesCategory = activeFilter.some((filter) =>
                    inScope(project, filter)
                );

                const matchesYear =
                    activeYear === "All" ||
                    project.year === activeYear;

                return matchesCategory && matchesYear;
            });

    return (
        <div className="relative min-h-screen">
            {/* ================= FIXED CONTINUOUS BACKGROUND ================= */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden -z-50 bg-[#09050D]">
                {/* Seamless Top Blend */}
                <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#09050D] to-transparent z-10" />

                {/* Grid Pattern */}
                <div className="absolute inset-0 opacity-[0.1] bg-[linear-gradient(rgba(196,181,253,0.45)_1px,transparent_1px),linear-gradient(90deg,rgba(196,181,253,0.45)_1px,transparent_1px)] bg-[size:80px_80px]" />

                {/* Purple Background Auras */}
                <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[900px] h-[450px] rounded-full bg-purple-600/10 blur-[240px]" />
                <div className="absolute left-1/2 top-2/3 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-purple-600/12 blur-[200px]" />
                <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full bg-violet-500/12 blur-[180px]" />

                {/* Seamless Bottom Blend */}
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#09050D] to-transparent z-10" />
            </div>

            <section className="relative overflow-hidden text-white min-h-screen">

                {/* ================= CONTENT ================= */}
                <div className="container mx-auto px-6 md:px-10 lg:px-16 relative z-10">

                    {/* ================= PAGE TITLE ================= */}
                    <div className="pt-32 pb-10 text-center">
                        <span className="text-primary text-sm font-semibold tracking-[0.25em] uppercase">
                            My Work
                        </span>

                        <h1 className="text-5xl md:text-6xl font-bold leading-tight mt-3 text-white">
                            All{" "}
                            <span className="text-primary italic font-serif">
                                Projects
                            </span>
                        </h1>

                        <p className="text-gray-400 max-w-2xl mx-auto mt-4 text-base md:text-lg leading-relaxed">
                            Explore my projects, from data analytics and business
                            intelligence to cloud solutions and web development.
                        </p>
                    </div>

                    {/* ================= TABS + YEAR (one row) ================= */}
                    <div className="mb-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
                        <div
                            role="tablist"
                            aria-label="Project status"
                            className="inline-flex rounded-full border border-purple-300/25 bg-white/[0.04] p-1.5 backdrop-blur-md"
                        >
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={activeTab === tab.id}
                                    onClick={() => selectTab(tab.id)}
                                    className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 sm:px-7 ${
                                        activeTab === tab.id
                                            ? "bg-primary text-white shadow-[0_0_20px_rgba(124,58,237,0.45)]"
                                            : "text-gray-300 hover:text-white"
                                    }`}
                                >
                                    {tab.label}
                                    <span className="ml-2 text-xs font-medium opacity-70">
                                        {tab.count}
                                    </span>
                                </button>
                            ))}
                        </div>

                        {activeTab === "work" && (
                            <div className="flex flex-wrap items-center justify-center gap-3">
                                <span aria-hidden="true" className="hidden h-8 w-px bg-purple-300/25 sm:block" />
                            {yearFilters.map((year) => (
                                <button
                                    key={year}
                                    type="button"
                                    onClick={() => setActiveYear(year)}
                                    className={`
                                        px-5
                                        py-2.5
                                        rounded-full
                                        text-sm
                                        font-semibold
                                        border-2
                                        transition-all
                                        duration-300
                                        ease-in-out
                                        ${
                                            activeYear === year
                                                ? "bg-primary text-white border-primary shadow-[0_0_18px_rgba(124,58,237,0.35)]"
                                                : "bg-white/10 text-gray-300 border-white/20 backdrop-blur-md hover:bg-white/20 hover:text-white hover:border-purple-400"
                                        }
                                    `}
                                >
                                    {year === "All" ? "All Years" : year}
                                    <span className="ml-2 text-xs font-medium opacity-70">
                                        {yearCount(year)}
                                    </span>
                                </button>
                            ))}
                            </div>
                        )}
                    </div>

                    {activeTab === "work" && (
                    <>
                    {/* ================= SCOPE FILTERS ================= */}
                    <div className="flex flex-wrap justify-center gap-3 mb-12">
                        {filters.map((filter) => (
                            <button
                                key={filter}
                                type="button"
                                onClick={(event) =>
                                    handleFilterClick(filter, event)
                                }
                                className={`
                                    px-5
                                    py-2.5
                                    rounded-full
                                    text-sm
                                    font-semibold
                                    border-2
                                    transition-all
                                    duration-300
                                    ease-in-out
                                    ${
                                        activeFilter.includes(filter)
                                            ? "bg-primary text-white border-primary shadow-[0_0_18px_rgba(124,58,237,0.35)]"
                                            : "bg-white/10 text-gray-300 border-white/20 backdrop-blur-md hover:bg-white/20 hover:text-white hover:border-purple-400"
                                    }
                                `}
                            >
                                {filter}
                                <span className="ml-2 text-xs font-medium opacity-70">
                                    {filter === "All" ? completedProjects.length : countIn(filter)}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* ================= PROJECT GRID ================= */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 pb-20">
                        {filteredProjects.map((project) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                variant="catalog"
                            />
                        ))}
                    </div>

                    {/* ================= NO PROJECTS MESSAGE ================= */}
                    {filteredProjects.length === 0 && (
                        <div className="text-center pb-20">
                            <p className="text-gray-400 text-lg">
                                No projects match this year and scope yet.
                            </p>
                        </div>
                    )}
                    </>
                    )}

                    {/* ================= IN THE PIPELINE ================= */}
                    {activeTab === "pipeline" && (
                        <div role="tabpanel" className="pb-24">
                            <p className="mx-auto mb-10 max-w-2xl text-center text-base leading-relaxed text-gray-400">
                                Projects I'm planning and building next. Each one shows its planned
                                scope today; results are published once it launches.
                            </p>

                            <NextIssue projects={upcomingProjects} showDivider={false} />
                        </div>
                    )}

                </div>
            </section>
        </div>
    );
};