
import { lazy, Suspense, useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { projects } from "@/projects/projectdetailslist";
import { loadProjectDetails } from "@/projects";

const PersonalPortfolioProject = lazy(
    () => import("@/projects/details/PersonalPortfolioDetails")
);

const CloudProjectDetails = lazy(
    () => import("@/projects/details/CloudProjectDetails")
);

const NashvilleProjectDetails = lazy(
    () => import("@/projects/details/NashvilleProjectDetails")
);

const GlowByAnaduProject = lazy(
    () => import("@/projects/details/glowbyanaduDetails")
);

const NotFound = ({ title, description }) => (
    <section className="min-h-screen bg-gray-100 flex items-center justify-center px-6">
        <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {title}
            </h1>

            {description && (
                <p className="text-gray-600 mb-6">
                    {description}
                </p>
            )}

            <Link
                to="/pages"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-bold"
            >
                <ArrowLeft className="w-4 h-4" />
                Back to Projects
            </Link>
        </div>
    </section>
);

const ProjectLoading = () => (
    <div className="min-h-screen bg-[#09050D]" />
);

const GenericProjectDetails = ({ project, details }) => {
    const { overview, sections = [] } = details;

    return (
        <main className="min-h-screen bg-[#09050D] text-white">
            <section className="max-w-7xl mx-auto px-6 py-20">
                <Link
                    to="/pages"
                    className="inline-flex items-center gap-2 text-purple-300 hover:text-white transition-colors mb-12"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Projects
                </Link>

                {overview && (
                    <div className="max-w-4xl mb-16">
                        {overview.eyebrow && (
                            <p className="text-sm uppercase tracking-[0.25em] text-purple-300 mb-4">
                                {overview.eyebrow}
                            </p>
                        )}

                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            {overview.title || project.title}
                        </h1>

                        <p className="text-lg leading-relaxed text-gray-300">
                            {overview.text || project.description}
                        </p>
                    </div>
                )}

                {sections.map((section, index) => (
                    <section
                        key={section.id || index}
                        className="max-w-5xl mb-16"
                    >
                        {section.eyebrow && (
                            <p className="text-sm uppercase tracking-[0.2em] text-purple-300 mb-3">
                                {section.eyebrow}
                            </p>
                        )}

                        {section.title && (
                            <h2 className="text-2xl md:text-3xl font-bold mb-5">
                                {section.title}
                            </h2>
                        )}

                        {section.text && (
                            <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                                {section.text}
                            </p>
                        )}

                        {section.image && (
                            <img
                                src={section.image}
                                alt={section.title || project.title}
                                loading="lazy"
                                className="w-full rounded-2xl mt-8"
                            />
                        )}
                    </section>
                ))}
            </section>
        </main>
    );
};

export const ProjectDetails = () => {
    const { projectId } = useParams();

    const project = projects.find(
        (item) => item.id === projectId
    );

    if (!project) {
        return <NotFound title="Project Not Found" />;
    }

    return (
        <Suspense fallback={<ProjectLoading />}>
            <ProjectDetailsContent
                project={project}
                projectId={projectId}
            />
        </Suspense>
    );
};

const ProjectDetailsContent = ({ project, projectId }) => {
    const [details, setDetails] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;

        setLoading(true);
        setDetails(null);

        loadProjectDetails(projectId)
            .then((result) => {
                if (active) {
                    setDetails(result);
                    setLoading(false);
                }
            })
            .catch((error) => {
                console.error("Error loading project details:", error);

                if (active) {
                    setDetails(null);
                    setLoading(false);
                }
            });

        return () => {
            active = false;
        };
    }, [projectId]);

    if (loading) {
        return <ProjectLoading />;
    }

    if (
        projectId !== "glowbyanadu_webshop" &&
        !details
    ) {
        return (
            <NotFound
                title="Project Details Not Found"
                description="The project exists, but its detail information has not been configured yet."
            />
        );
    }

    switch (projectId) {
        case "personal-portfolio-website":
            return (
                <PersonalPortfolioProject
                    project={project}
                    details={details}
                />
            );

        case "power-bi-nashville":
            return (
                <NashvilleProjectDetails
                    project={project}
                    details={details}
                />
            );

        case "azure-nashville":
            return (
                <CloudProjectDetails
                    project={project}
                    details={details}
                />
            );

        case "glowbyanadu_webshop":
            return (
                <GlowByAnaduProject
                    project={project}
                />
            );

        default:
            return (
                <GenericProjectDetails
                    project={project}
                    details={details}
                />
            );
    }
};
