/*
| Project cards. Order here = order on /pages and for previous/next links.
| addedOn (YYYY-MM-DD): the home page shows the 4 newest projects first.
| stage: "upcoming" + preview: shown under "In the Pipeline" on /pages instead of a card.
| The detail page lives in src/projects/<id>/index.jsx.
*/
export const projects = [
    {
        id: "sql-cleaning-nashville",
        addedOn: "2026-09-05",
        title: "Building a SQL Cleaning & Preparation Layer for Power BI",
        year: "2026",
        description:
            "Complete analytical process, from importing and understanding raw real estate data, performing data profiling and quality checks, and identifying critical data issues using SQL with a goal to create a consistent and reusable cleaning data layer for Power BI.",
        image: "/ProfilePhotos/nashville-cover1.webp",
        tags: ["SQL Management Studio", "SQL Views"],
        category: ["Data Analytics", "SQL"],
        link: "https://medium.com/p/0eb32dbc058c/edit",
        github: "https://github.com/mandaricsladjana/Real-Estate-Investment-and-Market-Analytics-Project",
        status: "Finished",
        progress: 100,
    },

    {
        id: "power-bi-nashville",
        addedOn: "2026-09-05",
        title: "Real Estate Data Quality Power BI Visualization",
        year: "2026",
        description:
            "A hands-on look at dynamic KPIs, interactive filters, custom navigation buttons, dynamic titles, selected-record previews, detailed tables, and city-level data quality analysis for the real estate dataset.",
        image: "/ProfilePhotos/nashville-dashboard.webp",
        tags: ["SQL Management Studio", "Power BI"],
        category: ["Data Analytics", "Business Intelligence", "SQL"],
        link: "https://medium.com/p/0eb32dbc058c/edit",
        github: "https://github.com/mandaricsladjana/Real-Estate-Investment-and-Market-Analytics-Project",
        status: "Finished",
        progress: 100,
    },

    {
        id: "azure-nashville",
        addedOn: "2026-09-05",
        title: "From Excel to Power BI: Creating an Automated Data Pipeline Using Azure",
        year: "2026",
        description:
            "The result was a cloud-based data workflow built on Azure, connecting Real Estate Data in Excel through SQL to a Power BI dashboard with automated refresh — cutting manual update work by roughly 90%.",
        image: "/ProfilePhotos/nashville-cover3.webp",
        tags: [
            "Microsoft Azure",
            "Blob Storage",
            "Azure SQL Database",
            "Azure Data Factory",
            "Power BI"
        ],
        category: ["Cloud & Data Engineering", "Business Intelligence"],
        link: "https://medium.com/p/0eb32dbc058c/edit",
        github: "https://github.com/mandaricsladjana/Real-Estate-Investment-and-Market-Analytics-Project",
        status: "Finished",
        progress: 100,
    },

    {
        id: "personal-portfolio-website",
        addedOn: "2026-09-05",
        title: "My First Portfolio Website",
        year: "2026",
        description:
            "How I built my first personal portfolio website using React, Tailwind CSS and Vite.",
        image: "/ProfilePhotos/cover4.webp",
        tags: ["React", "Tailwind CSS", "Vite", "Node.js"],
        category: ["Web Development"],
        link: "https://medium.com/",
        github: "https://github.com/mandaricsladjana/personal-portfolio-website",
        status: "Ongoing",
        progress: 90
    },

    {
        id: "shop-floor-data-collecting-system",
        addedOn: "2026-09-06",
        // Upcoming work: shown under "In the Pipeline", not in the project grids.
        stage: "upcoming",
        preview: {
            title: "Shop Floor Reporting System",
            eyebrow: "Manufacturing analytics",
            deck:
                "A recreation of previous professional work: standardising how shop-floor work data from multiple external companies is collected, and turning fragmented Excel files into continuously available operational statistics.",
            demonstrates: [
                { title: "Data standardisation", text: "One structure for data from several external companies" },
                { title: "Process automation", text: "Less manual collection and consolidation" },
                { title: "Operational reporting", text: "Continuously available statistics and KPIs" },
            ],
            stackLabel: "Focus areas",
            stack: ["Data Quality", "Process Automation", "KPI Analysis", "Reporting"],
            milestones: ["Brief", "Design", "Build", "Launch"],
            completedMilestones: 1,
            status: "In planning",
            note: "Results will be published after launch.",
        },
        title: "Shop Floor Data Collection & Reporting System (Recreation of Previous Professional Work)",
        year: "2026",
        category: [
            "Data Analytics",
            "Process Automation",
            "Manufacturing"
        ],
        description:
            "Automated the collection, standardization and reporting of shop-floor work data from multiple external companies, transforming fragmented Excel-based information into continuously available operational statistics.",
        tags: [
            "Data Analytics",
            "Process Automation",
            "Data Quality",
            "Reporting",
            "Manufacturing",
            "KPI Analysis"
        ],
        image: "/ProfilePhotos/cover5.webp",
        link: "",
        github: "",
        status: "To be started",
        progress: 0,
    },

    {
        id: "glowbyanadu_webshop",
        addedOn: "2026-09-10",
        // Upcoming work: shown in the "Next issue" feature, not in the project grids.
        stage: "upcoming",
        preview: {
            title: "Boutique Webshop",
            eyebrow: "Fashion e-commerce",
            deck:
                "An online store I'm designing and building for a clothing boutique, from product catalogue and checkout to a custom CMS, SEO and GA4 tracking.",
            demonstrates: [
                { title: "Web development", text: "Storefront, cart, checkout and CMS" },
                { title: "Analytics & tracking", text: "GA4 and GTM across the customer journey" },
                { title: "Digital marketing", text: "SEO structure ready for paid campaigns" },
            ],
            stack: ["React", "Tailwind CSS", "Custom CMS", "SEO", "GA4", "GTM"],
            milestones: ["Brief", "Design", "Build", "Launch"],
            completedMilestones: 1,
            status: "In planning",
            note: "Results will be published after launch.",
        },
        title: "Building a Fully Functional Boutique Webshop with a Custom CMS, SEO Optimized and Integrated GA4",
        year: "2026",
        description:
            "Building a fully functional boutique webshop with a custom CMS, covering the complete e-commerce experience from product browsing and category filtering to product details, shopping cart functionality, checkout flow and content management, with a focus on responsive design, SEO optimization and GA4 integration for tracking user behavior and conversions.",
        image: "/ProfilePhotos/webshop-cover.webp",
        tags: [
            "Custom CMS",
            "SEO",
            "GA4",
            "Web Development",
            "E-Commerce"
        ],
        category: ["Web Development", "E-Commerce", "Digital Marketing"],
        link: "",
        github: "",
        status: "To be started",
        progress: 0,
    },

    {
        id: "centralised-kpi-dashboard",
        addedOn: "2026-11-14",
        title: "Centralised Manufacturing Quality KPI Reporting System",
        year: "2026",
        description:
            "One governed data platform for five departments: a validated Python ETL, a SQL Server star schema on Azure and an 8-page Power BI report with one definition per KPI.",
        image: "/ProfilePhotos/kpi-dashboard-cover.webp",
        tags: [
            "Python",
            "SQL Server",
            "Azure",
            "Power BI",
            "DAX"
        ],
        category: ["Data Analytics", "Business Intelligence", "SQL", "Cloud & Data Engineering"],
        link: "",
        github: "https://github.com/mandaricsladjana/Centralised-Management-Reporting-KPI-Automation-System",
        status: "Ongoing",
        progress: 75,
    },

    {
        id: "3d-shopfloor-tracking-system",
        addedOn: "2026-12-07",
        title: "3D Shopfloor Tracking System",
        year: "2026",
        description:
            "A live, rotatable 3D factory showing the quality status of 10 production lines, in a React web app and inside Power BI through a custom visual, fed by a SQL Server pipeline with 18 data-quality checks.",
        image: "/ProfilePhotos/shopfloor-3d-cover.webp",
        tags: [
            "Power BI",
            "DAX",
            "SQL Server",
            "React",
            "Three.js"
        ],
        category: ["Data Analytics", "Business Intelligence", "SQL", "Web Development", "Manufacturing"],
        link: "",
        github: "https://github.com/mandaricsladjana/3D-Shopfloor-Tracking-System",
        status: "Finished",
        progress: 100,
    },

    {
        id: "nashville-traditional-vs-ai",
        addedOn: "2026-12-07",
        title: "Nashville Real Estate: Traditional vs AI-Enhanced Reporting",
        year: "2026",
        description:
            "More than a market analysis: the same Nashville housing data and Azure SQL views, rebuilt with AI as a pair-programmer into an 11-page, app-style Power BI report, and compared side by side with the original, traditionally built dashboard.",
        image: "/ProfilePhotos/nashville-ai-cover.webp",
        tags: [
            "Power BI",
            "DAX",
            "PBIP / TMDL",
            "Python",
            "Azure SQL",
            "AI-assisted"
        ],
        category: ["Data Analytics", "Business Intelligence", "SQL"],
        link: "",
        github: "https://github.com/mandaricsladjana/Nashville-Real-Estate-Traditional-vs-AI-Reporting",
        status: "Finished",
        progress: 100,
    },
];

// Upcoming work is shown in the "Next issue" feature, not in project grids.
export const isUpcoming = (project) => project?.stage === "upcoming";

export const completedProjects = projects.filter((project) => !isUpcoming(project));

export const upcomingProjects = projects.filter(isUpcoming);
