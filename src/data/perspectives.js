/*
| Perspectives: short pieces shown in the Learning & Perspectives section.
| Order here = order on the page. One entry can be `featured: true`.
| The text of each piece lives in src/perspectives/<slug>/content.js and
| opens at /perspectives/<slug>.
|
| label: "My view" (an opinion piece) or "Observation".
*/

export const perspectives = [
    {
        slug: "preventing-defects",
        featured: true,
        label: "My view",
        date: "November 2026",
        minutes: 2,
        title: "From reporting defects to preventing them",
        intro:
            "Most quality reporting tells us what went wrong last month. Quality engineering has long held that prevention costs less than failure, yet our data systems are still built mostly to count failures. What would it take for analytics to catch the cause before the defect?",
    },
    {
        slug: "dashboard-is-not-a-solution",
        label: "My view",
        date: "November 2026",
        minutes: 2,
        title: "A dashboard is not a solution",
        intro:
            "A dashboard can show where a problem is, but not why it exists or who will act on it. The value of reporting is decided after someone reads it.",
    },
    {
        slug: "data-quality-is-engineering",
        label: "My view",
        date: "November 2026",
        minutes: 2,
        title: "Data quality is an engineering problem",
        intro:
            "Data is produced by processes, and quality engineering already knows how to judge whether a measurement can be trusted. Analysts and engineers should treat data the same way.",
    },
    {
        slug: "ai-and-analysts",
        label: "Observation",
        date: "November 2026",
        minutes: 2,
        title: "AI and the changing work of analysts and engineers",
        intro:
            "Using AI-assisted development changed where my time goes more than how much work gets done. What shifts, and what stays human.",
    },
];

export const featuredPerspective =
    perspectives.find((item) => item.featured) || perspectives[0];
