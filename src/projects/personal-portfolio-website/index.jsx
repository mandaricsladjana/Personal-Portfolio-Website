import PortfolioLayout from "../layouts/PortfolioLayout";
import content from "./content";

// Page text and data: ./content.js. Card data: src/data/projects.js.
export default function PersonalPortfolioWebsitePage({ project }) {
    return <PortfolioLayout project={project} details={content} />;
}
