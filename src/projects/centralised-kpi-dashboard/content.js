// Case study content for /projects/centralised-kpi-dashboard.
// Source: the project's README and documentation (blueprint, ETL guide,
// Power BI model guide). The layout lives in ./index.jsx.

export default {
    hero: {
        eyebrow: "Business Intelligence · Data Engineering",
        title: "Centralised Manufacturing Quality KPI Reporting System",
        subtitle:
            "One governed data platform with one definition per KPI and one number per KPI, built end to end with Python, SQL Server, Azure and Power BI.",
        note:
            "Built on a realistic simulation of an automotive Tier-1 supplier, Danube Automotive Components (fictional): 6 production lines, 3 shifts, 3 vehicle programs and 24 months of synthetic data.",
        status: "In progress",
        image: "/ProfilePhotos/kpi-dashboard-kpi-cards.webp",
    },

    facts: [
        { value: "5 → 1", label: "department sources consolidated into one star schema" },
        { value: "159,324", label: "rows validated and loaded in about 35 seconds" },
        { value: "86", label: "DAX measures, each matching SQL to 6 decimals" },
        { value: "8", label: "report pages, from executive overview to audits" },
        { value: "10x", label: "less time to build with AI-assisted development" },
    ],

    problem: {
        eyebrow: "The business problem",
        title: "Three managers, three different scrap rates",
        text:
            "Five departments each kept their own Excel or CSV file. KPI definitions were never written down and every monthly workbook was calculated slightly differently, so the same month could produce three different scrap rates. Consolidating the numbers took around two days every month, and an overdue 8D was often noticed only at the monthly review.",
        goal:
            "Goal: one number per KPI, available every morning without manual consolidation, cutting monthly report preparation from about 2 days to zero.",
        sources: [
            {
                department: "Production",
                file: "Daily output per line and shift",
                issues: "Mixed date formats; line names written three different ways",
            },
            {
                department: "Quality Assurance",
                file: "Inspection results and defect log",
                issues: "Duplicate rows from re-exports; defect codes missing from the catalogue",
            },
            {
                department: "Rework",
                file: "Rework log with hours and cost",
                issues: "Missing costs; negative quantities from typos",
            },
            {
                department: "Corrective Actions",
                file: "8D tracker",
                issues: "Free-text status; missing closure dates; no link to production data",
            },
            {
                department: "Quality Management",
                file: "Monthly KPI workbook and audit findings",
                issues: "Definitions not written down; inconsistent finding classification",
            },
        ],
    },

    solution: {
        eyebrow: "The solution",
        title: "From scattered files to one governed source of truth",
        text:
            "A layered pipeline turns the department files into one SQL Server star schema and reports it through a single Power BI semantic model, on a local DEV database and an Azure SQL PROD database.",
        steps: [
            {
                title: "Department files",
                text: "Excel and CSV files land in Azure Blob Storage, in raw and archive containers.",
            },
            {
                title: "Python ETL",
                text: "Validates, standardises and conforms every row against a shared source-file contract.",
            },
            {
                title: "SQL star schema",
                text: "Staging, warehouse, audit and reporting layers, deployed by versioned scripts.",
            },
            {
                title: "Governed KPI layer",
                text: "SQL reporting views and a target table give every KPI one formula and one threshold.",
            },
            {
                title: "Power BI report",
                text: "86 measures feed an 8-page report with targets, RAG status and monthly trends.",
            },
        ],
    },

    resolved: {
        eyebrow: "How it was resolved",
        title: "Every root cause has a matching safeguard",
        items: [
            {
                title: "One definition per KPI",
                text: "A written KPI dictionary (FPY, FTY, defect, scrap and rework rates, COPQ, 8D and audit KPIs), with each formula implemented identically in SQL and DAX.",
            },
            {
                title: "Nothing dropped silently",
                text: "Every rejected row is stored with the rule it broke, and data-quality checks flag deviations against a 5% rejection limit per run.",
            },
            {
                title: "Incremental and repeatable",
                text: "Files are fingerprinted with SHA-256, so a rerun skips unchanged files and loads 0 new rows in about 2 seconds.",
            },
            {
                title: "Numbers that are proven",
                text: "All KPIs were reconciled between DAX and SQL for three sample months; every value matches to 6 decimals.",
            },
            {
                title: "Targets that can change",
                text: "Green, amber and red thresholds live in a target table, so targets change over time without editing DAX.",
            },
            {
                title: "Daily, not monthly",
                text: "Open and overdue 8Ds and audit findings are visible every day instead of at the monthly review.",
            },
        ],
    },

    report: {
        eyebrow: "The report",
        title: "8 pages, each answering one business question",
        pages: [
            { name: "Executive Quality Overview", question: "Are we on target this month?" },
            { name: "Production Quality Performance", question: "Where are FPY and FTY lost?" },
            { name: "Scrap & Rework Analysis", question: "What costs us money, and why?" },
            { name: "Defect Analysis", question: "Which defects, where and when?" },
            { name: "Corrective Action / 8D Tracking", question: "What is open or overdue, and who owns it?" },
            { name: "Line & Shift Performance", question: "Which line or shift underperforms?" },
            { name: "Historical Trends", question: "Are we improving year over year?" },
            { name: "Audit & Compliance", question: "Are we audit-ready?" },
        ],
    },

    aiEra: {
        eyebrow: "A new era of analytics",
        title: "10x less time to build, with higher precision",
        text:
            "This system was built with AI-assisted development using Claude Code. Compared with building this kind of reporting system by hand, it took around 10x less time, while the numbers became more precise rather than less.",
        points: [
            "Precision comes from automation: unit tests, data-quality checks and DAX-to-SQL reconciliation verify every number.",
            "Decisions stay human: the business case, KPI definitions and every architectural choice are recorded in a decision log.",
            "Time moves from manual consolidation to the business questions that the numbers should answer.",
        ],
    },

    status: {
        eyebrow: "Where it stands",
        title: "Data platform complete, report in final development",
        text:
            "The ETL pipeline, the SQL KPI layer and the Power BI semantic model are complete, and the 8 report pages are generated. Next come end-to-end testing, user documentation and a full case study with screenshots and a demo video.",
    },

    stack: [
        "Python",
        "pandas",
        "SQL Server",
        "Azure SQL",
        "Azure Blob Storage",
        "Power BI",
        "DAX",
        "pytest",
        "GitHub",
    ],
};
