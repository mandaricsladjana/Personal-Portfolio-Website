import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

/*
| Simple layout: overview, then each section's eyebrow, title, text
| and optional image. Used by projects without a dedicated layout.
*/
const GenericLayout = ({ project, details }) => {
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

export default GenericLayout;
