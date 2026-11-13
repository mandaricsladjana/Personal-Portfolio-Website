import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";

const filters = [
    "All",
    "Data Analytics",
    "Business Intelligence",
    "SQL",
    "Cloud & Data Engineering",
    "Web Development",
    "Marketing & Ads",
];

const yearFilters = [
    "All",
    "2026",
    "2025",
];

export const AllProjects = () => {
    const [searchParams] = useSearchParams();

    const categoriesFromUrl = searchParams.getAll("category");

    const [activeFilter, setActiveFilter] = useState(
        categoriesFromUrl.length > 0
            ? categoriesFromUrl
            : ["All"]
    );

    const [activeYear, setActiveYear] = useState("All");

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
                    ? projects
                    : projects.filter(
                        (project) => project.year === activeYear
                    )
            )
            : projects.filter((project) => {
                const matchesCategory = activeFilter.some((filter) => {
                    if (filter === "Data Analytics") {
                        return (
                            project.category?.includes("Data Analytics") ||
                            project.category?.includes("Azure")
                        );
                    }

                    return project.category?.includes(filter);
                });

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

                    {/* ================= YEAR FILTERS ================= */}
                    <div className="flex flex-wrap justify-center gap-3 mb-5">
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
                            </button>
                        ))}
                    </div>

                    {/* ================= FILTERS ================= */}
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
                                No projects found in this category yet.
                            </p>
                        </div>
                    )}

                </div>
            </section>
        </div>
    );
};