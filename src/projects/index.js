
const detailModules = import.meta.glob(
    "./details/*.js",
    {
        eager: false,
        import: "default",
    }
);

const projectDetailFiles = {
    "sql-cleaning-nashville": "./details/sqlcleaning_nashville.js",
    "power-bi-nashville": "./details/powerbi_nashville.js",
    "azure-nashville": "./details/azure_nashville.js",
    "personal-portfolio-website": "./details/personal_portfoliowebsite.js",
    "shop-floor-data-collecting-system": "./details/shopfloor_datacollection_system.js",
    "glowbyanadu_webshop": "./details/glowbyanadu_webshop.js",
};

export const loadProjectDetails = async (projectId) => {
    const filePath = projectDetailFiles[projectId];

    if (!filePath || !detailModules[filePath]) {
        return null;
    }

    return await detailModules[filePath]();
};

// Backward-compatible export for older components.
// Data is loaded on demand rather than eagerly.
export const projectDetails = new Proxy({}, {
    get(_target, projectId) {
        if (typeof projectId !== "string") {
            return undefined;
        }

        return loadProjectDetails(projectId);
    },
});
