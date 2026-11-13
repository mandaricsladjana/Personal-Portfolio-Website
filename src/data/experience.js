/*
|--------------------------------------------------------------------------
| EXPERIENCE TIMELINE DATA
|--------------------------------------------------------------------------
|
| Each entry is one card on the Experience timeline, in display order.
| To add an experience, add an entry here; no component needs editing.
|
| side          "left" starts a new timeline row; a following "right" entry
|               joins that row. A "right" entry with no open row gets a row
|               of its own (and widens across the full timeline when opened).
| period, role, company, description, technologies   shown on the card
| current       shows the "Current" badge and the pulsing timeline dot
| learning      shows the "Learning" badge (and the lighter card background)
| metrics       "Key impact" shown when the card is expanded
| skills        extra skill chips shown when the card is expanded (optional)
| highlights    short bullet points; used when detail.achievements is missing
| detail        content for the expanded card and the full-screen window:
|                 achievements   bullet list shown in the expanded card
|                 layout         optional: "continental" | "logistics" | "standard"
|                                adds a "Full case study" button that opens the
|                                full-screen window with that layout
|                 tagline, overview, gallery, skillGroups   used by that window
| path          related /experience/... page (used by the window footer link)
|--------------------------------------------------------------------------
*/

export const experience = [
  {
    id: "ads-management",
    side: "left",
    period: "2026 - Present",
    role: "Google & Instagram Ads Management",
    company: "Freelance",
    description:
      "Ads Management, tracking, campaign creation and optimization.",
    technologies: ["Google Analytics 4", "Google Ads", "Meta Ads"],
    current: true,
    path: "/experience/ads",
    metrics: "3.2x Average ROAS",
    highlights: [
      "Designed data-driven marketing funnels across Meta and Google",
      "Configured advanced GA4 conversion event tracking & attribution",
      "A/B tested campaign creatives achieving consistent positive ROI",
    ],
    detail: {
      tagline:
        "Maximizing ROI with precise GA4 event tracking and multi-platform campaign tuning.",
      overview:
        "Specialized in performance marketing, crafting tailored ad strategies for Meta and Google, combined with deep GA4 conversion attribution setup.",
      achievements: [
        "Managed performance marketing budgets delivering consistent >3x return on ad spend.",
        "Implemented custom Google Tag Manager tags and server-side tracking.",
        "Executed multi-variant creative testing strategies across demographic segments.",
      ],
      gallery: [
        {
          label: "GA4 Funnel Breakdown",
          placeholder: "Analytics Conversion Path",
        },
        {
          label: "Campaign Performance Overview",
          placeholder: "Ad Spend & ROAS Metrics",
        },
      ],
    },
  },
  {
    id: "web-dev",
    side: "right",
    period: "2026",
    role: "Web Development",
    company: "Independent Learning & Projects",
    description:
      "Learned web development through hands-on projects, building responsive websites and working with modern web technologies.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    current: false,
    learning: true,
    logos: ["web"],
    metrics: "10+ Modern Web Apps",
    highlights: [
      "Mastered component architecture, state management and custom hooks",
      "Crafted responsive glassmorphism and animated web applications",
      "Integrated REST APIs with asynchronous JavaScript workflows",
    ],
    detail: {
      tagline:
        "Building modern, fluid, and visually captivating interactive web experiences.",
      overview:
        "Deep-dived into front-end modern web stack development, focusing on React component modularity, custom hooks, and high-performance UI/UX design.",
      achievements: [
        "Engineered multiple glassmorphism single-page web applications.",
        "Implemented smooth micro-interactions, responsive grids, and dark theme UI systems.",
        "Integrated client-side state management and interactive visualizations.",
      ],
      gallery: [
        {
          label: "Portfolio Interactive Components",
          placeholder: "React UI Showcase",
        },
        {
          label: "Responsive Layout Preview",
          placeholder: "Tailwind CSS Design System",
        },
      ],
    },
  },
  {
    id: "data-analytics",
    side: "right",
    period: "2026 - Present",
    role: "Data Analytics",
    company: "Freelance",
    description:
      "KPI Management, Dashboard building & strategic business reporting.",
    technologies: ["Power BI", "SQL", "Git", "Github"],
    current: true,
    path: "/experience/data-analytics",
    metrics: "+40% Reporting Speed",
    highlights: [
      "Built interactive executive dashboards for key KPI monitoring",
      "Optimized complex SQL queries reducing data load times by 40%",
      "Implemented automated ETL data pipelines and version control",
    ],
    detail: {
      tagline:
        "Transforming raw data into actionable executive insights and automated KPI workflows.",
      overview:
        "As a freelance Data Analytics specialist, I collaborate with businesses to establish robust data infrastructure, design executive dashboards, and automate reporting pipelines.",
      achievements: [
        "Architected custom Power BI dashboards integrated with multi-source SQL databases.",
        "Created scalable data models using DAX and optimized complex SQL view performance.",
        "Automated weekly executive reporting workflows, saving 15+ manual hours per month.",
      ],
      gallery: [
        {
          label: "Executive Dashboard View",
          placeholder: "Interactive Power BI Canvas",
        },
        {
          label: "SQL Pipeline Architecture",
          placeholder: "Data Warehouse Schema",
        },
      ],
    },
  },
  {
    id: "quality-engineer",
    side: "left",
    period: "2025 - 2026",
    role: "Quality Engineer / Data Analyst",
    company: "Continental Automotive | Novi Sad, Serbia",
    description:
      "Quality KPI monitoring, Power BI reporting, data validation, QMS support, audit coordination, and continuous process improvement.",
    technologies: [
      "Power BI",
      "Excel",
      "SQL",
      "Azure SQL",
      "ETL Pipelines",
      "QMS",
    ],
    current: false,
    path: "/experience/quality-engineer",
    metrics: "Quality KPIs & Reporting",
    highlights: [
      "Developed and monitored KPIs across quality and production processes",
      "Maintained reporting solutions integrating Power BI and Azure SQL data",
      "Supported audits, QMS documentation, and continuous improvement",
    ],
    detail: {
      layout: "continental",
      tagline:
        "Connecting quality engineering, production performance, and data analytics to improve visibility, reliability, and operational decision-making.",
      overview:
        "At Continental in Novi Sad, I worked across quality engineering, data analytics, reporting, and operational support. My responsibilities included KPI monitoring, Power BI reporting, data validation, QMS documentation, audit coordination, competency reporting, and process improvement. I collaborated with quality management, team leaders, and cross-functional stakeholders to support consistent processes and data-informed decisions.",
      achievements: [
        "Developed and monitored key performance indicators (KPIs) to support quality performance monitoring, operational reporting, and data-driven decision-making across quality and production processes.",
        "Designed and maintained reporting solutions, including interactive Power BI dashboards integrating Azure SQL data and automated ETL pipelines, improving reporting efficiency and business visibility.",
        "Monitored data quality across accuracy, completeness, consistency, and duplication, supporting data validation, reconciliation, and alignment across multiple data sources.",
        "Supported Quality Management System (QMS) implementation, maintenance, and continuous improvement in alignment with internal procedures, applicable standards, and operational requirements.",
        "Coordinated audit preparation, tracking, and documentation, including follow-up on audit findings, corrective actions, and implementation of QMS requirements on the production shop floor.",
        "Supported internal and external audits, including smaller production audits, lead auditor activities, and preparation of documentation and materials for customer and supplier audit visits.",
        "Assisted with IATF documentation review, standards alignment, procedure updates, and preparation of quality documentation for audits.",
        "Collaborated with quality management, team leaders, and cross-functional stakeholders on process optimization, performance alignment, workforce planning, and operational priorities.",
        "Supported competency management and training activities, including training planning, skills tracking, competency reporting, and the development and improvement of training applications.",
        "Monitored quality-related budgets, purchase orders, and inventory to support resource allocation, cost visibility, and operational planning.",
        "Analyzed production inventory, quality inventory, and waste management processes to identify inefficiencies, improve material tracking, and support waste reduction initiatives.",
        "Prepared and optimized laboratory reports featuring product quality KPIs to improve visibility into product performance and facilitate quality monitoring.",
        "Supported the implementation of new QMS tools, process standardization, troubleshooting, and continuous improvement initiatives across quality and production operations.",
      ],
      skillGroups: [
        {
          title: "Quality Management & Compliance",
          icon: "quality",
          skills: [
            "Quality Management Systems (QMS)",
            "ISO 9001",
            "IATF 16949 Documentation",
            "Internal Audit Support",
            "Audit Preparation & Findings Tracking",
            "Corrective & Preventive Actions",
            "SOPs & Documentation",
            "Supplier & Customer Audit Support",
            "Data Quality Management",
          ],
        },
        {
          title: "Problem-Solving & Continuous Improvement",
          icon: "improvement",
          skills: [
            "Root Cause Analysis (RCA)",
            "8D Problem Solving",
            "FMEA",
            "5 Whys Analysis",
            "Ishikawa / Fishbone Diagrams",
            "PDCA Cycle",
            "DMAIC",
            "Kaizen",
            "Process Standardization",
            "Waste Reduction",
          ],
        },
        {
          title: "Data Analytics & Business Intelligence",
          icon: "analytics",
          skills: [
            "KPI Development & Monitoring",
            "Power BI Dashboards",
            "SQL Data Analysis",
            "Advanced Excel Analysis",
            "Data Validation & Reconciliation",
            "Automated Reporting",
            "ETL Pipelines",
            "Azure SQL",
            "Statistical Process Control (SPC)",
            "Quality & Competency Reporting",
          ],
        },
        {
          title: "Operations & Supply Chain",
          icon: "operations",
          skills: [
            "Inventory Management",
            "Waste Management",
            "Workforce & Resource Planning",
            "Budget & Purchase Order Tracking",
            "Lean Manufacturing",
            "Just-in-Time (JIT)",
            "Kanban",
            "Value Stream Mapping",
            "Supplier Quality Support",
            "Logistics Process Optimization",
          ],
        },
      ],
      gallery: [
        {
          label: "Business Intelligence & KPI Reporting",
          placeholder: "Power BI dashboards and performance monitoring",
          image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85",
        },
        {
          label: "Automotive Quality Engineering",
          placeholder: "Industrial quality control and manufacturing",
          image:
            "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=85",
        },
        {
          label: "Data Analysis & Reporting",
          placeholder: "Analytical workflows and business insights",
          image:
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85",
        },
        {
          label: "Production & Process Improvement",
          placeholder: "Manufacturing operations and process optimization",
          image:
            "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1400&q=85",
        },
      ],
    },
  },
  {
    id: "pbi-sql",
    side: "right",
    period: "2025 - 2026",
    role: "Power BI & SQL",
    company: "Learned & Applied at Continental",
    description:
      "Developed practical Power BI and SQL skills through quality engineering, data analysis, KPI reporting and process improvement work.",
    technologies: ["Power BI", "SQL", "DAX", "Data Modeling"],
    current: false,
    learning: true,
    logos: ["powerbi", "sql"],
    metrics: "15+ Production Dashboards",
    highlights: [
      "Wrote advanced DAX measures and custom dynamic data models",
      "Integrated SQL views with Power BI data flows for live refresh",
      "Engineered automated daily email reports for plant operations",
    ],
    detail: {
      tagline:
        "Mastering database querying, DAX calculations, and automated data visualizations.",
      overview:
        "Hands-on mastery of relational databases and Power BI report building, developed through real-world manufacturing environments at Continental.",
      achievements: [
        "Wrote complex multi-table SQL joins and optimized view execution speeds.",
        "Built sophisticated DAX measures for year-over-year KPI comparisons.",
        "Configured automatic enterprise gateway refreshes and user security roles.",
      ],
      gallery: [
        {
          label: "Data Model Relational Schema",
          placeholder: "Power BI Star Schema",
        },
        {
          label: "DAX Measures Workbench",
          placeholder: "SQL Query Optimization Workbench",
        },
      ],
    },
  },
  {
    id: "logistics",
    side: "right",
    period: "2023 - 2025",
    role: "Logistics & Supply Chain Manager",
    company: "Novus M Plus Trade | Novi Sad, Serbia",
    description:
      "Managed supply chain operations, inventory performance, logistics KPIs, and process optimization across international distribution networks.",
    technologies: ["SAP", "Excel", "Power BI", "SQL"],
    skills: ["Supply Chain", "Inventory Optimization", "SAP", "International Logistics"],
    current: false,
    path: "/experience/logistics",
    metrics: "18% Freight Cost Reduction",
    highlights: [
      "Managed end-to-end logistics operations and inventory coordination.",
      "Monitored operational KPIs to identify bottlenecks and improve process efficiency.",
      "Optimized distribution routes and supported cost-reduction initiatives.",
    ],
    detail: {
      tagline:
        "Connecting supply chain performance, operational data, and continuous process improvement.",
      overview:
        "Managed logistics and supply chain activities with a focus on inventory optimization, shipment coordination, supplier communication, and operational performance. Used SAP and structured reporting to support process visibility, identify inefficiencies, and improve logistics workflows across regional distribution networks.",
      achievements: [
        "Contributed to an 18% reduction in freight costs through distribution and logistics process optimization.",
        "Coordinated inventory tracking and shipment workflows using SAP to improve operational visibility.",
        "Monitored logistics performance indicators to identify delays, bottlenecks, and improvement opportunities.",
        "Supported supplier coordination, customs documentation, and international shipment planning.",
        "Improved workflow consistency through structured tracking, reporting, and cross-functional communication.",
      ],
      gallery: [
        {
          label: "Supply Chain Performance",
          placeholder: "Logistics KPI Dashboard",
        },
        {
          label: "Inventory & Distribution",
          placeholder: "Inventory Optimization View",
        },
      ],
    },
  },
];
