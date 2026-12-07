// Case study content for /projects/nashville-traditional-vs-ai.
// Source: the project's README and report
// (github.com/mandaricsladjana/Nashville-Real-Estate-Traditional-vs-AI-Reporting). The layout lives in ./index.jsx.

export default {
    hero: {
        eyebrow: "Power BI · Traditional vs AI-enhanced",
        title: "Nashville Real Estate: Traditional vs AI-Enhanced Reporting",
        subtitle:
            "This is not only a market analysis. It is an experiment: I took my own traditionally built Nashville data quality dashboard and rebuilt it with AI (Claude) as a pair-programmer, on the same data and the same Azure SQL views, to see what changes in scope, design, interactivity and the way a report is built.",
        note:
            "The original, traditionally built version stays unchanged in its own repository, so both can be compared side by side.",
        status: "Completed",
        image: "/ProfilePhotos/nashville-ai-overview.webp",
        imageAlt: "Overview page of the AI-enhanced Nashville report with KPI cards, a key insights ribbon, a trend line and custom bar and column charts",
        imageCaption: "Overview page: KPI cards with sparklines, a Key Insights ribbon and custom interactive charts.",
    },

    facts: [
        { value: "56,477", label: "Nashville housing sales records, 2013–2016" },
        { value: "1 → 11", label: "report pages: one dashboard became a full report app" },
        { value: "18", label: "custom HTML/SVG charts, all clickable to filter the page" },
        { value: "2 in 1", label: "data quality analysis and real estate market analysis" },
        { value: "~6–7 h", label: "of active work for the AI-enhanced rebuild" },
    ],

    twoSides: {
        eyebrow: "What the project is",
        title: "Two analyses and one comparison",
        text:
            "The report answers two business questions on one dataset, and the project as a whole answers a third: how much does AI change the way a BI developer works?",
        items: [
            {
                title: "Data quality analysis",
                text: "How complete and trustworthy are the records? Critical gaps, the biggest missing fields, validation rules, city scorecards and a record explorer.",
                pages: ["Overview", "City insights", "Record explorer", "Field completeness"],
            },
            {
                title: "Market analysis",
                text: "What do the sales say about the Nashville market? Price trends and seasonality, price vs assessed value, anomalies, repeat sales and price drivers.",
                pages: ["Market trends", "Price vs assessed", "Anomalies", "Repeat sales", "Price drivers"],
            },
            {
                title: "Traditional vs AI comparison",
                text: "The same source data, rebuilt with an AI pair-programmer. The original stays untouched, so every difference in the result comes from the way it was built.",
                pages: ["Original dashboard", "AI-enhanced report", "Methodology"],
            },
        ],
    },

    comparison: {
        eyebrow: "Traditional vs AI-enhanced",
        title: "Same data, a different way of building",
        rows: [
            {
                aspect: "Data layer",
                traditional: "Azure SQL cleaning views, built by hand",
                ai: "The same Azure SQL views. SQL refinements drafted and documented as proposals",
            },
            {
                aspect: "Report format",
                traditional: "A single .pbix file",
                ai: "PBIP project (TMDL model + PBIR report): readable, diffable text under version control",
            },
            {
                aspect: "Scope",
                traditional: "One data quality dashboard",
                ai: "11 pages: data quality, market analysis and methodology",
            },
            {
                aspect: "Visuals",
                traditional: "Built-in Power BI charts",
                ai: "Custom HTML/SVG visuals: rounded bars and columns, line charts with stat chips and peak, low and latest markers, KPI cards with sparklines",
            },
            {
                aspect: "Interactivity",
                traditional: "Native cross-filtering",
                ai: "Click any bar, column or point to filter the page, with hover tooltips, grow-in animations and a slide-in filters drawer",
            },
            {
                aspect: "Explaining the numbers",
                traditional: "KPI values on their own",
                ai: "A Key Insights ribbon: each headline figure with two lines explaining what it means",
            },
            {
                aspect: "Build method",
                traditional: "Manual clicks in Power BI Desktop",
                ai: "Pages and DAX measures generated from Python scripts, so layout changes are repeatable",
            },
        ],
    },

    solution: {
        eyebrow: "How it was built",
        title: "From the original dashboard to a report app",
        text:
            "I stayed in charge of the analysis, the design decisions and the checks. The AI drafted code, generated pages and measures, and helped debug, while every page was verified in Power BI Desktop.",
        steps: [
            {
                title: "Same source",
                text: "The Azure SQL views from the original project: vw_HousingMasterData, vw_MissingFieldsCount and vw_HousingDataCLEAN.",
            },
            {
                title: "PBIP as code",
                text: "The report was converted to PBIP, so the model (TMDL) and every page (PBIR JSON) became editable text.",
            },
            {
                title: "Generated pages",
                text: "Python generators build the layout, navigation, filters drawer and bookmarks for all 11 pages.",
            },
            {
                title: "Custom charts",
                text: "DAX measures render HTML/SVG charts: a frame measure for the card plus a per-category measure that makes each bar clickable.",
            },
            {
                title: "Verified in Desktop",
                text: "Each change was checked in Power BI Desktop: values, sorting, cross-filtering, hover tips and layout.",
            },
        ],
    },

    gallery: {
        eyebrow: "Inside the report",
        title: "A few of the 11 pages",
        images: [
            { src: "/ProfilePhotos/nashville-ai-market-trends.webp", title: "Market trends", text: "Median price by month with peak, low and latest markers, seasonality columns, and city and land-use rankings." },
            { src: "/ProfilePhotos/nashville-ai-price-drivers.webp", title: "Price drivers", text: "How bedrooms, bathrooms, year built and tax district relate to the median sale price." },
            { src: "/ProfilePhotos/nashville-ai-city-insights.webp", title: "City insights", text: "A city scorecard with completeness, critical gaps and a rating, plus the critical-missing rate by city." },
        ],
    },

    learned: {
        eyebrow: "What the comparison shows",
        title: "AI changed the speed and the reach, not the responsibility",
        items: [
            {
                title: "Far more scope in the same time",
                text: "One dashboard became an 11-page report covering two analyses in about 6–7 active hours.",
            },
            {
                title: "Visuals beyond the built-in charts",
                text: "Custom HTML/SVG charts that would be hard to justify by hand became practical, while staying interactive.",
            },
            {
                title: "Repeatable instead of manual",
                text: "Because pages and measures are generated from scripts, a layout change is re-run, not re-clicked.",
            },
            {
                title: "Analyst judgement still decides",
                text: "Which KPIs matter, how a gap is defined and whether a number is right were checked by me against the data, every time.",
            },
        ],
    },

    status: {
        eyebrow: "Project status",
        title: "Complete and open source",
        text:
            "The AI-enhanced PBIP project, its Python generators and the SQL proposals are in a public repository. The original, traditionally built dashboard is kept separately for comparison.",
        original: { id: "power-bi-nashville", label: "See the original, traditional dashboard" },
    },

    stack: ["Power BI", "DAX", "PBIP / TMDL / PBIR", "Python", "Azure SQL", "HTML / SVG", "Claude (AI)"],
};
