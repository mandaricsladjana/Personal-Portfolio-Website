// Case study content for /projects/3d-shopfloor-tracking-system.
// Source: the project's README, data-pipeline documentation and validation results
// (github.com/mandaricsladjana/3D-Shopfloor-Tracking-System). The layout lives in ./index.jsx.

export default {
    hero: {
        eyebrow: "Manufacturing Analytics · 3D Visualisation",
        title: "3D Shopfloor Tracking System",
        subtitle:
            "A live, rotatable 3D factory that shows the quality status of every production line, in a web app and inside Power BI, fed by a SQL Server data-preparation layer with built-in quality gates.",
        note:
            "Built on a realistic simulation of an automotive plant, Plant North · Vehicle & Components (fictional): 10 production lines, 3 shifts and 26 weeks of synthetic data.",
        status: "Completed",
        image: "/ProfilePhotos/shopfloor-3d-powerbi.webp",
        imageAlt: "Power BI Shopfloor page: the live 3D factory hall with each production line coloured by status, plant KPI cards and the line status board",
        imageCaption: "The Shopfloor page in Power BI: the live 3D factory, where each line's bay is coloured by its quality status, next to the plant KPIs and the line status board.",
    },

    facts: [
        { value: "10", label: "production lines in one live, rotatable 3D scene" },
        { value: "3.79M", label: "units produced, traced through MES and QMS records" },
        { value: "18 / 18", label: "data-quality checks passing before any export" },
        { value: "118", label: "DAX measures in the Power BI semantic model" },
        { value: "11 / 11", label: "KPIs matching across SQL, DAX and the web app" },
    ],

    problem: {
        eyebrow: "The business problem",
        title: "Quality data in five systems, and no picture of the floor",
        text:
            "Production counts came from the MES, defects from the QMS, customer complaints from the CRM and corrective actions from a CAPA tool. Each system used its own codes, date formats and conventions, so nobody could see at a glance which line needed attention right now. A static floor plan with coloured dots was the best available view.",
        goal:
            "Goal: one trusted set of quality KPIs per line and one interactive 3D view of the shopfloor, where a manager can spot a critical line, see its numbers and open its dashboard in one click.",
        sources: [
            {
                department: "MES · production",
                file: "Shift report per line and shift",
                issues: "Line codes LINE-01 instead of L01; DD.MM.YYYY dates; re-sent export batches; shift codes with stray spaces and casing",
            },
            {
                department: "QMS · defects",
                file: "One row per detected defect",
                issues: "Disposition written as SCRAP, Scrap or scrap; training-line TEST events; night-shift defects dated to the next day",
            },
            {
                department: "CRM · complaints",
                file: "Customer complaints with claim cost",
                issues: "External failures need linking to the responsible line, defect and 8D report",
            },
            {
                department: "CAPA · actions & 8D",
                file: "Corrective actions and 8D reports",
                issues: "Open dates, due dates and closures only meaningful against the defect history",
            },
            {
                department: "Master data & layout",
                file: "Lines, targets, defect catalogue, hall layout",
                issues: "Targets and the 3D position of every line have to agree with the reporting model",
            },
        ],
    },

    solution: {
        eyebrow: "The solution",
        title: "From raw extracts to a live 3D factory",
        text:
            "A layered SQL Server pipeline cleans and validates the source extracts and builds a star schema. A semantic layer of views feeds one Power BI model, while the web app and a custom Power BI visual share the same three.js scene.",
        steps: [
            {
                title: "Source extracts",
                text: "MES, QMS, CRM and CAPA files plus master data and the shopfloor layout, loaded as-is into a raw layer.",
            },
            {
                title: "Staging & cleaning",
                text: "Eight cleaning rules: code harmonisation, date parsing, de-duplication, night-shift re-dating, test-data exclusion.",
            },
            {
                title: "Star schema & quality gate",
                text: "5 dimensions and 5 facts; 18 checks, including MES-to-QMS reconciliation shift by shift, must pass before export.",
            },
            {
                title: "Semantic model",
                text: "Reporting views become the Power BI model: 13 tables, 118 DAX measures, one definition per KPI.",
            },
            {
                title: "3D report & web app",
                text: "A custom Power BI visual runs the same live 3D scene as the web app, coloured by each line's status.",
            },
        ],
    },

    resolved: {
        eyebrow: "What it delivers",
        title: "Built so the numbers can be trusted, and the floor can be seen",
        items: [
            {
                title: "A live 3D factory inside Power BI",
                text: "Drag to rotate, scroll to zoom, hover a line for PPM, yield, scrap and cost of poor quality, click to focus, right-click to drill through.",
            },
            {
                title: "Data-quality gate",
                text: "18 checks on typing, business rules, referential integrity and control totals. Nothing is exported if one fails.",
            },
            {
                title: "One KPI definition everywhere",
                text: "PPM, first pass yield, scrap and rework rates, COPQ and line status are calculated identically in SQL, DAX and JavaScript.",
            },
            {
                title: "Reconciled end to end",
                text: "11 of 11 KPI checks match the web app's engine, and all 9 model tables are identical between SQL and Power BI.",
            },
            {
                title: "Status that drives action",
                text: "Each line is green, amber or red from the worst of its PPM and scrap rate against target, so attention goes where it is needed.",
            },
            {
                title: "Reproducible from code",
                text: "The semantic model and report are generated as PBIP files (TMDL and PBIR) and versioned in Git with the pipeline.",
            },
        ],
    },

    report: {
        eyebrow: "The Power BI report",
        title: "Five pages, each answering one question",
        pages: [
            { name: "Shopfloor", question: "Which line needs attention right now?" },
            { name: "Line Quality Dashboard", question: "How is this line performing against its targets?" },
            { name: "Line Quality Management", question: "Are corrective actions and 8Ds under control?" },
            { name: "Line Comparison", question: "How do the lines rank on defects, yield and cost?" },
            { name: "Management Overview", question: "Where must management act this period?" },
        ],
    },

    status: {
        eyebrow: "Project status",
        title: "Complete and open source",
        text:
            "The web app, the Power BI project with its custom 3D visual and the SQL data pipeline are all in one public repository, with documentation for running each part. All data is synthetic, so the whole process can be explored end to end.",
    },

    stack: ["Power BI", "DAX", "SQL Server", "T-SQL", "React", "Three.js", "TypeScript", "PowerShell"],
};
