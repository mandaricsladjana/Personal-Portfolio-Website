import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { completedProjects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";

const HOME_PROJECT_COUNT = 4;

// Newest first by addedOn; projects added on the same day keep the
// later position in data/projects.js first.
const latestProjects = completedProjects
    .map((project, index) => ({ project, index }))
    .sort(
        (a, b) =>
            (b.project.addedOn || "").localeCompare(a.project.addedOn || "") ||
            b.index - a.index
    )
    .slice(0, HOME_PROJECT_COUNT)
    .map(({ project }) => project);

export const Projects = () => {
    const [isInView, setIsInView] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const currentSection = sectionRef.current;
        if (!currentSection) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                    observer.unobserve(currentSection);
                }
            },
            {
                threshold: 0.05,
                rootMargin: "0px 0px -150px 0px",
            }
        );

        observer.observe(currentSection);

        return () => {
            if (currentSection) observer.unobserve(currentSection);
        };
    }, []);

    return (
        <div className="relative">
            <div className="fixed inset-0 pointer-events-none overflow-hidden -z-50 bg-[#09050D]">
                <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#09050D] to-transparent z-10" />
                <div className="absolute inset-0 opacity-[0.1] bg-[linear-gradient(rgba(196,181,253,0.45)_1px,transparent_1px),linear-gradient(90deg,rgba(196,181,253,0.45)_1px,transparent_1px)] bg-[size:80px_80px]" />
                <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[900px] h-[450px] rounded-full bg-purple-600/10 blur-[240px]" />
                <div className="absolute left-1/2 top-2/3 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-purple-600/12 blur-[200px]" />
                <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full bg-violet-500/12 blur-[180px]" />
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#09050D] to-transparent z-10" />
            </div>

            <section
                id="projects"
                ref={sectionRef}
                className="relative isolate overflow-hidden text-white py-24 md:py-28"
            >
                <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
                    <div
                        className={`pb-16 text-center max-w-3xl mx-auto transition-all ${
                            isInView ? "hero-fade-in-up" : "opacity-0"
                        }`}
                        style={{ animationDelay: "0.1s" }}
                    >
                        <span className="text-primary text-xs md:text-sm font-semibold tracking-[0.25em] uppercase">
                            Featured Works
                        </span>
                        <h2 className="text-5xl md:text-6xl font-bold leading-tight mt-3 text-white tracking-tight">
                            Selected{" "}
                            <span className="text-primary italic font-serif">
                                Projects
                            </span>
                        </h2>
                        <p className="text-gray-400 mt-4 text-base md:text-lg leading-relaxed">
                            A showcase of engineered data pipelines, interactive dashboards, and modern web applications.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
                        {latestProjects.map((project) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                variant="featured"
                                className={isInView ? "hero-fade-in-up" : "opacity-0"}
                            />
                        ))}
                    </div>

                    {/* All projects, with year and scope filters */}
                    <div className="mt-14 flex justify-center">
                        <Link
                            to="/pages"
                            className="group inline-flex items-center gap-3 rounded-full border-2 border-purple-400/50 bg-purple-500/10 px-8 py-3.5 text-base font-semibold text-purple-100 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-300 hover:bg-purple-500/20 hover:text-white hover:shadow-[0_0_25px_rgba(168,85,247,0.35)]"
                        >
                            View all projects
                            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};
export default Projects;