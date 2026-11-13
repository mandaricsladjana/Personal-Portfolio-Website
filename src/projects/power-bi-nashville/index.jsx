import NashvilleLayout from "../layouts/NashvilleLayout";
import content from "./content";

// Page text and data: ./content.js. Card data: src/data/projects.js.
export default function PowerBiNashvillePage({ project }) {
    return <NashvilleLayout project={project} details={content} />;
}
