import { lazy, Suspense } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { isUpcoming, projects } from "@/data/projects";
import { UpcomingNotice } from "@/components/projects/UpcomingFeature";

/*
|--------------------------------------------------------------------------
| PROJECT DETAIL ROUTE  (/projects/:projectId)
|--------------------------------------------------------------------------
|
| Every folder in src/projects/ that has an index.jsx is a project page,
| named after its project id:
|
|     src/projects/power-bi-nashville/index.jsx   ->  /projects/power-bi-nashville
|
| Pages are found automatically and loaded only when opened, so adding a
| project never requires editing this file.
|--------------------------------------------------------------------------
*/

// { "power-bi-nashville": LazyPage, ... } — lazy() only downloads a page
// when it is first rendered.
const projectPages = Object.fromEntries(
    Object.entries(import.meta.glob("./*/index.jsx")).map(
        ([path, loadPage]) => [path.split("/")[1], lazy(loadPage)]
    )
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

export const ProjectPage = () => {
    const { projectId } = useParams();

    const project = projects.find((item) => item.id === projectId);

    if (!project) {
        return <NotFound title="Project Not Found" />;
    }

    const Page = projectPages[projectId];

    if (!Page) {
        return (
            <NotFound
                title="Project Details Not Found"
                description="The project exists, but its detail information has not been configured yet."
            />
        );
    }

    return (
        <>
            {isUpcoming(project) && <UpcomingNotice />}

            <Suspense fallback={<ProjectLoading />}>
                <Page project={project} />
            </Suspense>
        </>
    );
};
