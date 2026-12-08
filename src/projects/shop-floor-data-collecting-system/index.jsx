import GenericLayout from "../layouts/GenericLayout";
import content from "./content";

// Page text and data: ./content.js. Card data: src/data/projects.js.
export default function ShopFloorDataCollectingSystemPage({ project }) {
    return <GenericLayout project={project} details={content} />;
}
