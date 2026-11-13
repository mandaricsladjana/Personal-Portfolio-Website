import CloudLayout from "../layouts/CloudLayout";
import content from "./content";

// Page text and data: ./content.js. Card data: src/data/projects.js.
export default function AzureNashvillePage({ project }) {
    return <CloudLayout project={project} details={content} />;
}
