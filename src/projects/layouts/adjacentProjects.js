import { completedProjects as projects } from "@/data/projects";

/*
| Previous / next project links for the detail pages, in the order of
| src/data/projects.js (wrapping around at both ends).
*/
export const getAdjacentProjects = (projectId) => {
    const index = projects.findIndex((item) => item.id === projectId);

    if (index < 0 || projects.length < 2) {
        return { previousProject: null, nextProject: null };
    }

    return {
        previousProject: projects[(index - 1 + projects.length) % projects.length],
        nextProject: projects[(index + 1) % projects.length],
    };
};
