import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

/*
|--------------------------------------------------------------------------
| PROJECT CARD
|--------------------------------------------------------------------------
|
| One card for every project listing. Data comes from src/data/projects.js.
|
|   variant="featured"   home page "Selected Projects" (larger cover,
|                        "View Case Study" button, GitHub icon)
|   variant="catalog"    /pages "All Projects" (year badge, progress bar,
|                        "View Project" and "GitHub" buttons)
|
| Optional project fields (video, github, progress, tags) are skipped
| when missing.
|--------------------------------------------------------------------------
*/

const ProjectCover = ({ project, mediaClassName }) =>
    project.video ? (
        <video
            src={project.video}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className={mediaClassName}
        />
    ) : (
        <img
            loading="lazy"
            decoding="async"
            src={project.image}
            alt={project.title}
            className={mediaClassName}
        />
    );

const FeaturedContent = ({ project }) => (
    <>
        {/* MEDIA COVER LINK */}
        <Link
            to={`/projects/${project.id}`}
            className="relative z-10 block overflow-hidden"
        >
            <div className="relative h-64 md:h-72 w-full overflow-hidden bg-[#09050D]">
                <ProjectCover
                    project={project}
                    mediaClassName="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0717] via-[#0d0717]/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5" />
                </div>
            </div>
        </Link>

        {/* PROJECT DETAILS */}
        <div className="p-7 md:p-8 flex flex-1 flex-col relative z-10">
            <Link to={`/projects/${project.id}`} className="block mb-3">
                <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-purple-300">
                    {project.title}
                </h3>
            </Link>

            <p className="text-gray-300/90 leading-relaxed text-sm md:text-base mb-6 line-clamp-3">
                {project.description}
            </p>

            <div className="mt-auto flex flex-wrap gap-2 mb-8">
                {project.tags?.map((tag, tagIndex) => (
                    <span
                        key={tagIndex}
                        className="px-3 py-1 rounded-lg text-xs font-medium bg-purple-500/10 text-purple-300 border border-purple-500/20 backdrop-blur-sm"
                    >
                        {tag}
                    </span>
                ))}
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <Link
                    to={`/projects/${project.id}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary text-white text-sm font-semibold transition-all duration-300 hover:bg-purple-600 hover:shadow-[0_0_20px_rgba(124,58,237,0.5)]"
                >
                    <span>View Case Study</span>
                    <ArrowUpRight className="w-4 h-4" />
                </Link>

                {project.github && (
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300"
                    >
                        <FaGithub className="w-5 h-5" />
                    </a>
                )}
            </div>
        </div>
    </>
);

const CatalogContent = ({ project }) => (
    <>
        {/* ================= PROJECT COVER ================= */}
        <Link
            to={`/projects/${project.id}`}
            className="relative z-10 block overflow-hidden"
        >
            <div className="relative w-full h-52 overflow-hidden bg-[#09050D]">
                <ProjectCover
                    project={project}
                    mediaClassName="
                        absolute
                        inset-0
                        w-full
                        h-full
                        object-cover
                        transition-transform
                        duration-700
                        ease-out
                        group-hover:scale-105
                    "
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0717] via-[#0d0717]/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
            </div>
        </Link>

        {/* ================= PROJECT CONTENT ================= */}
        <div className="p-7 flex flex-col flex-1 relative z-10">
            {/* ================= YEAR ================= */}
            {project.year && (
                <div className="mb-3">
                    <span
                        className="
                            inline-flex
                            items-center
                            px-3
                            py-1
                            rounded-lg
                            text-xs
                            font-medium
                            bg-purple-500/10
                            text-purple-300
                            border
                            border-purple-500/20
                            backdrop-blur-sm
                        "
                    >
                        {project.year}
                    </span>
                </div>
            )}

            {/* ================= TITLE ================= */}
            <Link to={`/projects/${project.id}`}>
                <h2
                    className="
                        text-xl
                        font-bold
                        text-white
                        mb-3
                        transition-colors
                        duration-300
                        group-hover:text-purple-300
                    "
                >
                    {project.title}
                </h2>
            </Link>

            {/* ================= DESCRIPTION ================= */}
            <p className="text-gray-300/90 leading-relaxed text-sm mb-5 line-clamp-3">
                {project.description}
            </p>

            {/* ================= BOTTOM PROJECT AREA ================= */}
            <div className="mt-auto flex flex-col">
                {/* ================= TAGS ================= */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags?.map((tag, tagIndex) => (
                        <span
                            key={tagIndex}
                            className="
                                px-3
                                py-1
                                rounded-lg
                                text-xs
                                font-medium
                                bg-purple-500/10
                                text-purple-300
                                border
                                border-purple-500/20
                                backdrop-blur-sm
                            "
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* ================= PROJECT PROGRESS ================= */}
                {project.progress !== undefined && (
                    <div className="mb-6">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                Progress
                            </span>
                            <span className="text-xs font-bold text-purple-300">
                                {project.progress}%
                            </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                            <div
                                className="
                                    h-full
                                    rounded-full
                                    bg-primary
                                    transition-all
                                    duration-700
                                    ease-out
                                "
                                style={{
                                    width: `${project.progress}%`,
                                }}
                            />
                        </div>
                    </div>
                )}

                {/* ================= PROJECT BUTTONS ================= */}
                <div className="flex flex-wrap gap-2.5 pt-4 border-t border-white/10">
                    {/* VIEW PROJECT */}
                    <Link
                        to={`/projects/${project.id}`}
                        className="
                            inline-flex
                            items-center
                            justify-center
                            px-4
                            py-2
                            rounded-xl
                            bg-primary
                            text-white
                            text-xs
                            font-semibold
                            transition-all
                            duration-300
                            hover:bg-purple-600
                            hover:shadow-[0_0_20px_rgba(124,58,237,0.5)]
                        "
                    >
                        View Project
                    </Link>

                    {/* GITHUB */}
                    {project.github && (
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                                inline-flex
                                items-center
                                justify-center
                                px-4
                                py-2
                                rounded-xl
                                bg-white/5
                                border
                                border-white/10
                                text-gray-300
                                text-xs
                                font-semibold
                                hover:text-white
                                hover:bg-white/10
                                hover:border-white/20
                                transition-all
                                duration-300
                            "
                        >
                            GitHub
                        </a>
                    )}
                </div>
            </div>
        </div>
    </>
);

export const ProjectCard = ({ project, variant = "featured", className = "" }) => (
    <article
        className={`
            group
            relative
            flex
            flex-col
            bg-[#120a21]/60
            backdrop-blur-xl
            rounded-3xl
            overflow-hidden
            border border-white/10
            transition-all
            duration-500
            hover:border-purple-500/50
            hover:shadow-[0_20px_50px_rgba(124,58,237,0.25)]
            hover:-translate-y-1.5
            ${className}
        `}
    >
        {/* Ambient Hover Glow */}
        <div className="absolute -inset-px rounded-3xl bg-gradient-to-b from-purple-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0" />

        {variant === "catalog" ? (
            <CatalogContent project={project} />
        ) : (
            <FeaturedContent project={project} />
        )}
    </article>
);
